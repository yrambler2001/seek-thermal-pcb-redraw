// The 3D tab's camera and the parts' gloss (docs/SITE.md section 37): the projection is the look's field of view
// (`fv`, default 45 degrees, the owner's choice; 0 = orthographic as KiCad's renders; a dolly zoom keeps the board's
// size), the parts' shine the look's `pg` (default 0.60, the owner's choice; 1.00 = the parts as loaded). The tokens
// round-trip; the default writes neither; the drawer's sliders, "Start from" and "apply to every board" carry them;
// cam links, the view buttons, the axis legend, zoom limits, picking, full screen and the phone sheet work at a wide
// angle; the angled shot uses KiCad's camera.
import { expect, test, type Page } from "@playwright/test";

const errors = (page: Page) => {
  const list: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") list.push(m.text()); });
  page.on("pageerror", (e) => list.push(String(e)));
  return list;
};
const desktopOnly = () => test.skip(test.info().project.name === "mobile", "desktop layout");
type Proj = { ortho: boolean; fov: number; position: number[]; distance: number; near: number; far: number; k: number; dir: number[] };
type M3d = {
  ready: () => boolean; frames: () => number; centreOnScreen: () => [number, number];
  cameraState: () => { position: number[]; target: number[]; up: number[] };
  gizmoBalls: () => Record<string, [number, number]>; projection: () => Proj;
  screenOfKicad: (x: number, y: number, mid?: boolean) => [number, number];
  axisView: (v: string | number[]) => void;
  partMaterials: () => { kind: string; roughness: number; metalness: number }[];
};
/** a viewer hook's result: `m3d(page, "projection")` = __m3d.projection() */
const m3d = <K extends keyof M3d>(page: Page, name: K, ...args: unknown[]) => page.evaluate(([n, a]) => {
  const h = (window as unknown as { __m3d: Record<string, (...x: unknown[]) => unknown> }).__m3d;
  return h[n as string](...(a as unknown[]));
}, [name, args] as const) as Promise<ReturnType<M3d[K]>>;
const open3d = async (page: Page, url: string) => {
  await page.goto(url);
  if (test.info().project.name === "mobile") await page.getByRole("button", { name: /Load the 3D model/ }).click();
  const board = decodeURIComponent(/#\/b\/([^/?]+)/.exec(url)![1]);
  await page.waitForFunction((b) => {
    const h = (window as unknown as { __m3d?: M3d }).__m3d;
    const v = document.querySelector(".m3d-view") as HTMLElement | null;
    return !!h && h.ready() && v?.dataset.board === b && v.dataset.ready === "1";
  }, board, { timeout: 60000 });
};
const settled = (page: Page) => page.waitForFunction(() => (window as unknown as { __m3d: M3d }).__m3d.ready());
const frames = async (page: Page, n = 2) => {
  const f0 = await m3d(page, "frames");
  await page.waitForFunction((f) => (window as unknown as { __m3d: M3d }).__m3d.frames() >= f, f0 + n);
};
const site = (page: Page) => Object.fromEntries(new URLSearchParams(new URL(page.url()).hash.split("?")[1] ?? ""));
const viewData = (page: Page) => page.locator(".m3d-view").evaluate((e) => ({ ...(e as HTMLElement).dataset }));
/** a new look in the URL without reloading the page (the model stays, the camera too) */
const setLook = async (page: Page, look: string | null) => {
  await page.evaluate((l) => {
    const [path, q] = location.hash.split("?");
    const sp = new URLSearchParams(q ?? "");
    if (l) sp.set("look", l); else sp.delete("look");
    location.hash = path + (sp.toString() ? "?" + sp.toString() : "");
  }, look);
  await expect.poll(() => site(page).look).toBe(look ?? undefined);
  await frames(page);                              // the look is applied before the next frame
};
const BLUE = "L2-PB-E0-s1.00-c0.00-g0.30-w4.0-pl1.60";
const GREEN = "L2-PG-E0-s1.00-c0.00-g0.30-w4.0-pl1.60";
/** the board outline's box (KiCad mm) on its top face, on the screen: four corners */
const corners = (page: Page, B: string) => page.evaluate(async (b) => {
  const meta = await (await fetch(`data/boards/${b}/board.json`)).json();
  const h = (window as unknown as { __m3d: M3d }).__m3d;
  const xs: number[] = [], ys: number[] = [];
  for (const poly of meta.skin.outline_mm as number[][][]) for (let i = 0; i + 1 < poly[0].length; i += 2) { xs.push(poly[0][i]); ys.push(poly[0][i + 1]); }
  const [ox, oy] = meta.frame.origin_kicad_mm as number[];
  const x0 = ox + Math.min(...xs), x1 = ox + Math.max(...xs), y0 = oy + Math.min(...ys), y1 = oy + Math.max(...ys);
  return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => h.screenOfKicad(x, y));
}, B);
/** the size of a projected quad on the screen: sqrt(area), CSS px */
const quadSize = (c: number[][]) => {
  let a = 0;
  for (let i = 0; i < 4; i++) a += c[i][0] * c[(i + 1) % 4][1] - c[(i + 1) % 4][0] * c[i][1];
  return Math.sqrt(Math.abs(a) / 2);
};

test("3D look tokens: fv / pg round-trip, the defaults are not written, old links get 45 degrees and parts gloss 0.60", async ({ page }) => {
  desktopOnly();
  const errs = errors(page);
  // the default look: a 45 degree perspective, the parts as loaded, neither token in its code
  await open3d(page, "./#/b/Nano_PCB5070_REV_8/3d");
  let d = await viewData(page);
  expect(d.look).toBe(BLUE);
  expect(d.projection).toBe("perspective 45");
  expect(await m3d(page, "projection")).toMatchObject({ ortho: false, fov: 45 });
  // both tokens: kept as written (normalised), the projection follows
  await setLook(page, `${BLUE}-fv35-pg2.50`);
  d = await viewData(page);
  expect(d.look).toBe(`${BLUE}-fv35-pg2.50`);
  expect(d.projection).toBe("perspective 35");
  const pr = await m3d(page, "projection");
  expect(pr.ortho).toBe(false);
  expect(pr.fov).toBe(35);
  await expect(page.getByRole("button", { name: /Customise/ }).first()).toContainText("•");
  // the defaults written out are dropped: the same as the default look (no dot)
  await open3d(page, `./#/b/Nano_PCB5070_REV_8/3d?look=${BLUE}-fv45-pg0.60`);
  expect((await viewData(page)).look).toBe(BLUE);
  await expect(page.getByRole("button", { name: /Customise/ }).first()).not.toContainText("•");
  // orthographic (KiCad's projection) is written: fv0
  await setLook(page, `${BLUE}-fv0`);
  expect((await viewData(page)).look).toBe(`${BLUE}-fv0`);
  expect((await viewData(page)).projection).toBe("orthographic");
  expect((await m3d(page, "projection")).ortho).toBe(true);
  // the parts as loaded (gloss 1.00) are written: pg1.00
  await setLook(page, `${BLUE}-pg1.00`);
  expect((await viewData(page)).look).toBe(`${BLUE}-pg1.00`);
  // out of range: clamped (70 degrees, 3.00); a short link without fv / pg = 45 degrees, parts gloss 0.60
  await setLook(page, "L1-P1-E1-fv99-pg9");
  expect((await viewData(page)).look).toMatch(/^L1-P1-E1-.*-fv70-pg3\.00$/);
  await setLook(page, "L1-P1-E1");
  d = await viewData(page);
  expect(d.look).not.toMatch(/fv|pg/);
  expect(d.projection).toBe("perspective 45");
  expect(errs).toEqual([]);
});

test("3D Customise: the Field of view and Parts gloss sliders write fv / pg; Start from and apply to every board carry them", async ({ page }) => {
  test.slow();                                  // two 3D loads, ~15 changes: over a minute in software WebGL on 4 CPUs
  const errs = errors(page);
  await open3d(page, "./#/b/Compact_PN_297_REV_2/3d");
  await page.getByRole("button", { name: /Customise/ }).first().click();
  const drawer = page.getByRole("complementary", { name: "Customise the 3D render" });
  const fovL = drawer.locator("label.lk-slider", { hasText: "Field of view" });
  const glossL = drawer.locator("label.lk-slider", { hasText: "Parts gloss" });
  const fov = fovL.getByRole("slider"), gloss = glossL.getByRole("slider");
  // next to "Parts lightness"; the values shown: 45° / 1.00 by default, with hints that say what they do
  const names = await drawer.locator("label.lk-slider > span").allTextContents();
  expect(names.indexOf("Parts gloss")).toBe(names.indexOf("Parts lightness") + 1);
  await expect(fovL.locator("code")).toHaveText("45°");
  await expect(glossL.locator("code")).toHaveText("0.60");
  expect(await glossL.getAttribute("title")).toMatch(/plastic bodies, metal pins and the coil/);
  expect(await fovL.getAttribute("title")).toMatch(/orthographic.*keeps its size/);
  // the keyboard moves them (step 5 degrees / 0.05): Home = orthographic (its value fits its box)
  await fov.focus();
  await page.keyboard.press("Home");
  await expect.poll(async () => site(page).look ?? "").toMatch(/^L2-PG-E0-.*-fv0$/);
  await expect(fovL.locator("code")).toHaveText("ortho\u00ADgraphic");
  expect(await fovL.locator("code").evaluate((e) => e.scrollWidth <= e.clientWidth + 1)).toBe(true);
  await expect.poll(async () => (await viewData(page)).projection).toBe("orthographic");
  for (let i = 0; i < 7; i++) await page.keyboard.press("ArrowRight");
  await expect.poll(async () => site(page).look ?? "").toMatch(/^L2-PG-E0-.*-fv35$/);
  await expect(fovL.locator("code")).toHaveText("35°");
  await expect.poll(async () => (await viewData(page)).projection).toBe("perspective 35");
  await gloss.focus();
  await page.keyboard.press("End");
  await expect.poll(async () => site(page).look ?? "").toMatch(/-fv35-pg3\.00$/);
  await expect(glossL.locator("code")).toHaveText("3.00");
  await expect(drawer.getByLabel("Start from")).toHaveValue("yours");
  // apply to every board: the kept look has both; another board shows them
  await drawer.getByLabel("apply to every board").check();
  const KEY = "seek-thermal-pcb-redraw:look-all-boards";
  await expect.poll(() => page.evaluate((k) => localStorage.getItem(k), KEY)).toMatch(/-fv35-pg3\.00$/);
  await open3d(page, "./#/b/S304_18FPS/3d");
  await expect.poll(async () => (await viewData(page)).look).toMatch(/-fv35-pg3\.00$/);
  expect((await viewData(page)).projection).toBe("perspective 35");
  // Start from: the board's default (45 degrees, parts as loaded), then the orthographic preset (KiCad's projection)
  await page.getByRole("button", { name: /Customise/ }).first().click();
  await drawer.getByLabel("Start from").selectOption({ label: "This board's default" });
  await expect.poll(async () => (await viewData(page)).look).toBe(BLUE);
  await drawer.getByLabel("Start from").selectOption({ label: "Orthographic camera (as KiCad's renders)" });
  await expect.poll(async () => (await viewData(page)).look).toBe(`${BLUE}-fv0`);
  await expect(drawer.getByLabel("Start from")).toHaveValue("orthographic");
  expect((await viewData(page)).projection).toBe("orthographic");
  // reset: no look, 45 degrees again, the kept look gone
  await drawer.getByRole("button", { name: "reset to default" }).click();
  await expect.poll(async () => (await viewData(page)).projection).toBe("perspective 45");
  expect(site(page).look).toBeUndefined();
  expect(await page.evaluate((k) => localStorage.getItem(k), KEY)).toBeNull();
  expect(errs).toEqual([]);
});

test("3D field of view: the board keeps its size on screen from orthographic to 70 degrees (top and angled views)", async ({ page }) => {
  desktopOnly();
  test.slow();                                  // twelve looks drawn: about a minute in software WebGL on 4 CPUs
  const B = "Compact_Pro_PN_714_REV_D";
  await open3d(page, `./#/b/${B}/3d`);
  const sizes: Record<string, Record<number, number>> = {};
  for (const v of ["top", "angled"]) {
    await page.getByRole("button", { name: v, exact: true }).click();
    await settled(page);
    sizes[v] = {};
    let ctr0: number[] | null = null;
    for (const fv of [0, 15, 35, 45, 50, 70]) {
      await setLook(page, `${GREEN}-fv${fv}`);
      expect((await m3d(page, "projection")).fov).toBe(fv);
      const c = await corners(page, B);
      sizes[v][fv] = quadSize(c);
      // the board's centre stays at the same place on the screen
      const ctr = await m3d(page, "centreOnScreen");
      ctr0 ??= ctr;
      expect(Math.hypot(ctr[0] - ctr0[0], ctr[1] - ctr0[1]), `${v} fv ${fv}`).toBeLessThan(2);
    }
  }
  console.log("board size on screen (sqrt of the outline box's area, px) by fov: " + JSON.stringify(sizes));
  for (const v of ["top", "angled"]) {
    for (const fv of [15, 35, 45, 50, 70]) {
      const r = sizes[v][fv] / sizes[v][0];
      expect(Math.abs(r - 1), `${v} fv ${fv}: ${r.toFixed(4)}`).toBeLessThan(0.03);
    }
  }
});

// The owner (2026-12-14): "when i rotate the 3d view and view is at the side of pcb when going through the straight
// angle ... pcb is becoming smaller". The dolly's k was matched to each view direction (the board box's area), so it
// jumped up near every edge-on view; k is one number per field of view now. Two points on the board's middle plane, on
// the axis the drag turns about (not foreshortened), keep their distance on screen through the edge-on view; the side
// views of the axis legend show the board at the top view's scale.
test("3D: turning through an edge-on (side) view keeps the scale, at every field of view (the owner's bug)", async ({ page }) => {
  desktopOnly();
  test.slow();                                  // three fields of view, ~25 steps each
  const B = "Compact_Pro_PN_714_REV_D";
  const meta = await (async () => { await page.goto("./"); return page.evaluate(async (b) => (await fetch(`data/boards/${b}/board.json`)).json(), B); })();
  const xs: number[] = [], ys: number[] = [];
  for (const poly of meta.skin.outline_mm as number[][][]) for (let i = 0; i + 1 < poly[0].length; i += 2) { xs.push(poly[0][i]); ys.push(poly[0][i + 1]); }
  const [ox, oy] = meta.frame.origin_kicad_mm as number[];
  const cx = ox + (Math.min(...xs) + Math.max(...xs)) / 2, cy = oy + (Math.min(...ys) + Math.max(...ys)) / 2;
  const a = (Math.max(...xs) - Math.min(...xs)) * 0.4, b = (Math.max(...ys) - Math.min(...ys)) * 0.4;
  const span = async (p: number[], q: number[]) => {
    const [s0, s1] = [await m3d(page, "screenOfKicad", p[0], p[1], true), await m3d(page, "screenOfKicad", q[0], q[1], true)];
    return Math.hypot(s1[0] - s0[0], s1[1] - s0[1]);
  };
  for (const fv of [0, 45, 70]) {
    await open3d(page, `./#/b/${B}/3d?look=${GREEN}-fv${fv}`);
    // from 20 degrees above the board's front edge, a drag down through the edge-on view to ~30 degrees below it, in
    // ~2.6 degree steps: it turns about the screen's horizontal axis = the board's x axis through its centre
    const up = Math.sin((20 * Math.PI) / 180), fw = Math.cos((20 * Math.PI) / 180);
    await m3d(page, "axisView", [0, up, fw]);
    await settled(page);
    const box = (await page.locator(".m3d-view canvas:not(.axis-gizmo)").boundingBox())!;
    const x = box.x + box.width / 2, y0 = box.y + box.height * 0.7;
    const d: number[] = [], elev: number[] = [];
    await page.mouse.move(x, y0);
    await page.mouse.down();
    for (let i = 1; i <= 20; i++) {
      await page.mouse.move(x, y0 - i * 8);
      d.push(await span([cx - a, cy], [cx + a, cy]));
      const c = await m3d(page, "cameraState");
      elev.push(Math.atan2(c.position[1] - c.target[1], Math.hypot(c.position[0] - c.target[0], c.position[2] - c.target[2])));
    }
    await page.mouse.up();
    expect(Math.max(...elev), `fv ${fv}`).toBeGreaterThan(0);              // the drag went through the edge-on view
    expect(Math.min(...elev), `fv ${fv}`).toBeLessThan(-0.2);
    const r = Math.max(...d) / Math.min(...d) - 1;
    console.log(`fv ${fv}: through the edge-on view the board's x span on screen varies by ${(r * 100).toFixed(3)} % (${Math.min(...d).toFixed(1)}-${Math.max(...d).toFixed(1)} px)`);
    expect(r, `fv ${fv}`).toBeLessThan(0.01);
    // the axis legend's views: from the right (edge-on) the board's y span is the top view's
    await m3d(page, "axisView", "top");
    const top = await span([cx, cy - b], [cx, cy + b]);
    await m3d(page, "axisView", "right");
    const side = await span([cx, cy - b], [cx, cy + b]);
    await m3d(page, "axisView", "front");
    const front = await span([cx - a, cy], [cx + a, cy]);
    await m3d(page, "axisView", "top");
    const top2 = await span([cx - a, cy], [cx + a, cy]);
    expect(Math.abs(side / top - 1), `fv ${fv}: right vs top`).toBeLessThan(0.01);
    expect(Math.abs(front / top2 - 1), `fv ${fv}: front vs top`).toBeLessThan(0.01);
  }
});

test("3D at a wide field of view: cam links, view buttons, the axis legend, zoom limits, picking and full screen work", async ({ page }) => {
  desktopOnly();
  test.slow();                                  // two passes of ~60 interactions: 3 min in software WebGL on 4 CPUs (Linux)
  const errs = errors(page);
  const B = "Compact_Pro_PN_714_REV_D";
  for (const fv of [0, 65]) {
    const look = `&look=${GREEN}-fv${fv}`;
    // a cam link: the reference camera is placed as written, whatever the field of view
    await open3d(page, `./#/b/${B}/3d?cam=40.00,60.00,50.00,0.00,0.00,0.00,0.000,1.000,0.000${look}`);
    const s = await m3d(page, "cameraState");
    expect(s.position.map((x) => Math.round(x)), `fv ${fv}`).toEqual([40, 60, 50]);
    const p = await m3d(page, "projection");
    expect(p.ortho, `fv ${fv}`).toBe(fv === 0);
    // the drawing camera looks the same way
    const dirRef = s.position.map((x, i) => x - s.target[i]);
    const cos = dirRef.reduce((a, x, i) => a + x * p.dir[i], 0) / Math.hypot(...dirRef);
    expect(cos, `fv ${fv}`).toBeGreaterThan(0.99999);
    // a straight horizontal drag keeps the board's centre on a straight line (the dolly scales about the board's
    // centre: the link's target is elsewhere)
    const cb = (await page.locator(".m3d-view canvas:not(.axis-gizmo)").boundingBox())!;
    const ys: number[] = [];
    await page.mouse.move(cb.x + cb.width * 0.3, cb.y + cb.height * 0.55);
    await page.mouse.down();
    for (let i = 1; i <= 8; i++) {
      await page.mouse.move(cb.x + cb.width * 0.3 + i * 45, cb.y + cb.height * 0.55);
      ys.push((await m3d(page, "centreOnScreen"))[1]);
    }
    await page.mouse.up();
    expect(Math.max(...ys) - Math.min(...ys), `fv ${fv}: the centre's drift`).toBeLessThan(3);
    // the view buttons: top looks straight down
    await page.getByRole("button", { name: "top", exact: true }).click();
    await settled(page);
    const t = await m3d(page, "cameraState");
    expect((t.position[1] - t.target[1]) / Math.hypot(...t.position.map((x, i) => x - t.target[i])), `fv ${fv}`).toBeGreaterThan(0.9999);
    // picking: a click on the biggest top-side part selects it
    const part = await page.evaluate(async (b) => {
      const pj = await (await fetch(`data/boards/${b}/parts.json`)).json();
      const meta = await (await fetch(`data/boards/${b}/board.json`)).json();
      // a real part (in the BOM; not a mounting hole or the "mask windows" pseudo part)
      const top = (pj.parts as { ref: string; side: string; bom: boolean; fp: string; bbox_um?: number[] }[])
        .filter((q) => q.side === "F" && q.bbox_um && q.bom && !/^MH_|Mounting/.test(q.fp))
        .sort((a, c) => (c.bbox_um![2] - c.bbox_um![0]) * (c.bbox_um![3] - c.bbox_um![1]) - (a.bbox_um![2] - a.bbox_um![0]) * (a.bbox_um![3] - a.bbox_um![1]))[0];
      const [ox, oy] = meta.frame.origin_kicad_mm as number[];
      const bb = top.bbox_um!;
      return { ref: top.ref, x: ox + (bb[0] + bb[2]) / 2000, y: oy + (bb[1] + bb[3]) / 2000 };
    }, B);
    const at = await m3d(page, "screenOfKicad", part.x, part.y);
    await page.mouse.click(at[0], at[1]);
    await expect.poll(() => site(page).part, `fv ${fv}`).toBe(part.ref);
    await expect(page.locator(".m3d-pick strong")).toHaveText(part.ref);
    // the axis legend: X+ looks from the right
    const balls = await m3d(page, "gizmoBalls");
    await page.mouse.click(balls["X+"][0], balls["X+"][1]);
    await expect.poll(async () => {
      const c = await m3d(page, "cameraState");
      return (c.position[0] - c.target[0]) / Math.hypot(...c.position.map((x, i) => x - c.target[i]));
    }, `fv ${fv}`).toBeGreaterThan(0.999);
    await settled(page);
    // wheel zoom (x 1.35 a turn: the wheel's step is clamped): out to the limit (6 x the fit; more turns change
    // nothing), then far in (the drawing camera keeps a valid near / far)
    const box = (await page.locator(".m3d-view canvas:not(.axis-gizmo)").boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    const dist = async () => { const c = await m3d(page, "cameraState"); return Math.hypot(...c.position.map((v, i) => v - c.target[i])); };
    for (let i = 0; i < 8; i++) await page.mouse.wheel(0, 400);
    await frames(page);
    const dMax = await dist();
    for (let i = 0; i < 2; i++) await page.mouse.wheel(0, 400);
    await frames(page);
    expect(Math.abs((await dist()) / dMax - 1), `fv ${fv}: the zoom-out limit`).toBeLessThan(1e-6);
    for (let i = 0; i < 14; i++) await page.mouse.wheel(0, -400);
    await frames(page);
    const zin = await m3d(page, "projection");
    expect(zin.near, `fv ${fv}`).toBeGreaterThan(0);
    expect(zin.far, `fv ${fv}`).toBeGreaterThan(zin.near);
    expect(dMax / (await dist()), `fv ${fv}`).toBeGreaterThan(20);
    // full screen: the board's centre stays in the middle of the bigger view
    await page.getByRole("button", { name: "top", exact: true }).click();
    await settled(page);
    await page.keyboard.press("f");
    await expect.poll(async () => (await page.locator(".m3d-view").boundingBox())!.height, `fv ${fv}`).toBeGreaterThan(850);
    await frames(page);
    const vb = (await page.locator(".m3d-view").boundingBox())!;
    const ctr = await m3d(page, "centreOnScreen");
    expect(Math.abs(ctr[0] - (vb.x + vb.width / 2)), `fv ${fv}`).toBeLessThan(vb.width * 0.03);
    expect(Math.abs(ctr[1] - (vb.y + vb.height / 2)), `fv ${fv}`).toBeLessThan(vb.height * 0.03);
    await page.keyboard.press("f");
    await expect.poll(async () => (await page.locator(".m3d-view").boundingBox())!.height, `fv ${fv}`).toBeLessThan(850);
  }
  expect(errs).toEqual([]);
});

test("3D on phones at a wide field of view: the board stays in view above the Customise sheet", async ({ page }) => {
  test.skip(test.info().project.name !== "mobile", "the phone's bottom sheet");
  const B = "Compact_Pro_PN_714_REV_D";
  await page.setViewportSize({ width: 390, height: 844 });
  await open3d(page, `./#/b/${B}/3d?look=${GREEN}-fv65`);
  expect((await viewData(page)).projection).toBe("perspective 65");
  await page.getByRole("button", { name: /Customise/ }).first().click();
  const sheet = page.getByRole("complementary", { name: "Customise the 3D render" });
  await expect(sheet).toBeVisible();
  const v = (await page.locator(".m3d-view").boundingBox())!;
  const sb = (await sheet.boundingBox())!;
  await expect.poll(async () => (await corners(page, B)).every(([x, y]) => x >= v.x && x <= v.x + v.width && y >= v.y && y <= sb.y)).toBe(true);
  const ctr = await m3d(page, "centreOnScreen");
  expect(Math.abs(ctr[1] - (v.y + (sb.y - v.y) / 2))).toBeLessThan((sb.y - v.y) * 0.12);
});

test("3D parts gloss: the default 0.60 = the loaded roughness ^ 0.6; 1.00 = the parts as loaded; a change moves the parts' pixels, not the board's", async ({ page }) => {
  desktopOnly();
  test.slow();                                  // six full-canvas reads and looks: minutes in software WebGL on 4 CPUs
  const B = "S304_Nano_27FPS";                     // the coil (copper metal), plastic, metal pins
  await open3d(page, `./#/b/${B}/3d`);
  await page.getByRole("button", { name: "angled", exact: true }).click();
  await settled(page);
  await frames(page);
  // the roughness the GLB fix-up and the looks give each part (the parts as loaded, before this slider existed)
  const loaded: Record<string, number[]> = { other: [0.32, 0.42, 0.5], copper: [0.42], gold: [0.35] };
  const drawnAt = (mats: { kind: string; roughness: number }[], pg: number) => mats.every((m) =>
    loaded[m.kind].some((r) => Math.abs(r ** pg - m.roughness) < 1e-6));
  // the default (the owner's 0.60): every part at r ^ 0.6
  const mats = await m3d(page, "partMaterials");
  expect(drawnAt(mats, 0.6), JSON.stringify(mats.slice(0, 5))).toBe(true);
  expect(mats.some((m) => m.kind === "copper")).toBe(true);
  // the canvas's pixels stay in the page (window.__px[name]); compared there
  const grab = (name: string) => page.evaluate((n) => {
    const gl = document.querySelector(".m3d-view canvas:not(.axis-gizmo)") as HTMLCanvasElement;
    const c = document.createElement("canvas"); c.width = gl.width; c.height = gl.height;
    const x = c.getContext("2d")!; x.drawImage(gl, 0, 0);
    const w = window as unknown as { __px?: Record<string, Uint8ClampedArray> };
    (w.__px ??= {})[n] = x.getImageData(0, 0, c.width, c.height).data;
  }, name);
  /** against base: the parts' pixels (hiding the parts changes them clearly) and the board's (hiding them changes
   *  nothing at all) */
  const compare = (name: string) => page.evaluate((n) => {
    const px = (window as unknown as { __px: Record<string, Uint8ClampedArray> }).__px;
    const base = px.base, bare = px.bare, now = px[n];
    const sad = (a: Uint8ClampedArray, b: Uint8ClampedArray, i: number) => Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]);
    let same = true, partN = 0, partDiff = 0, boardN = 0, boardMax = 0;
    for (let i = 0; i < base.length; i += 4) {
      const dd = sad(now, base, i) + Math.abs(now[i + 3] - base[i + 3]);
      if (dd) same = false;
      if (!bare) continue;
      const h = sad(base, bare, i);
      if (h > 24) { partN++; partDiff += dd; } else if (h === 0 && base[i + 3] > 0) { boardN++; boardMax = Math.max(boardMax, dd); }
    }
    return { same, partN, partMean: partDiff / Math.max(1, partN) / 3, boardN, boardMax };
  }, name);
  await grab("base");
  // pg0.60 written out = the default exactly (the same pixels)
  await setLook(page, `${BLUE}-pg0.60`);
  await grab("same");
  expect((await compare("same")).same).toBe(true);
  await page.getByLabel("parts").uncheck();
  await frames(page);
  await grab("bare");
  await page.getByLabel("parts").check();
  await frames(page);
  for (const pg of ["1.00", "3.00", "0.00"]) {
    await setLook(page, `${BLUE}-pg${pg}`);
    if (pg === "1.00") expect(drawnAt(await m3d(page, "partMaterials"), 1)).toBe(true);    // the parts as loaded
    await grab(pg);
    const r = await compare(pg);
    console.log(`parts gloss ${pg}: parts' mean |diff| ${r.partMean.toFixed(2)} levels over ${r.partN} px; `
      + `board max |diff| ${r.boardMax} over ${r.boardN} px`);
    expect(r.boardN, pg).toBeGreaterThan(20000);
    expect(r.partMean, pg).toBeGreaterThan(2);
    expect(r.boardMax, pg).toBeLessThanOrEqual(3);
  }
  const glossy = await m3d(page, "partMaterials");
  expect(Math.max(...glossy.map((m) => m.roughness))).toBe(1);                   // pg 0: all fully rough (matte)
});

test("3D shot: the angled frame uses KiCad's angled camera (direction, orthographic) and is framed by the board", async ({ page }) => {
  desktopOnly();
  const B = "Nano_PCB5070_REV_8";
  await page.goto(`./#/b/${B}/3d?shot=1`);
  await page.waitForFunction((b) => {
    const h = (window as unknown as { __m3d?: { ready: () => boolean; shot?: unknown } }).__m3d;
    const v = document.querySelector(".m3d-view") as HTMLElement | null;
    return !!h && !!h.shot && h.ready() && v?.dataset.board === b && v.dataset.ready === "1";
  }, B, { timeout: 120_000 });
  const r = await page.evaluate(() => {
    type Shot = { w: number; h: number; ortho: boolean; cut: Record<string, boolean>; fit_px: number[]; camera: { dir: number[]; up: number[]; fov: number } };
    const h = (window as unknown as { __m3d: { shot: (o: object) => Shot & { png?: string } } }).__m3d;
    const out = ["top", "iso"].map((view) => { const s = h.shot({ view, long: 480 }); delete s.png; return s; });
    return out;
  });
  const [top, iso] = r;
  // KiCad's `--rotate -40,0,30` (docs/SITE.md section 37): 50 degrees above the board, from its lower left; orthographic
  expect(iso.ortho).toBe(true);
  expect(iso.camera.fov).toBe(0);
  const want = [-Math.sin(Math.PI / 6) * Math.sin((40 * Math.PI) / 180), Math.cos((40 * Math.PI) / 180), Math.cos(Math.PI / 6) * Math.sin((40 * Math.PI) / 180)];
  iso.camera.dir.forEach((v, i) => expect(Math.abs(v - want[i])).toBeLessThan(1e-6));
  expect(iso.camera.up).toEqual([0, 1, 0]);
  // framed by the board: Nano's USB-C plug runs off the bottom (top view) / the bottom and right (angled)
  expect(top.cut).toEqual({ left: false, top: false, right: false, bottom: true });
  expect(iso.cut.bottom).toBe(true);
  // the board's extents fill the frame but for the 2 % margin
  for (const s of r) {
    const fw = (s.fit_px[2] - s.fit_px[0]) / s.w, fh = (s.fit_px[3] - s.fit_px[1]) / s.h;
    expect(Math.max(fw, fh)).toBeGreaterThan(0.95);
  }
});
