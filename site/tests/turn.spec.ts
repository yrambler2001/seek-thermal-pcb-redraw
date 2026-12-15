// The site's board turn (docs/SITE.md section 39): S304_Nano_27FPS shows turned 90 degrees counter-clockwise (seen from
// its top, the coil side) in the site's views, like the other four sensor boards; board.json `turn` (from
// site/content/boards.yaml). The 2D views' rule: `rot` / `fh` / `fv` are ABSOLUTE (relative to the board as drawn); a
// link with none of them gets the board's default (top: rot 270, bottom: rot 90); the 3D views turn the camera rig, so
// `cam` links stay absolute. The Boardview tab, the KiCad files and the fab outputs stay as drawn.
import { expect, test, type Page } from "@playwright/test";

const errors = (page: Page) => {
  const list: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") list.push(m.text()); });
  page.on("pageerror", (e) => list.push(String(e)));
  return list;
};
const desktopOnly = () => test.skip(test.info().project.name === "mobile", "desktop layout");
const T = "S304_Nano_27FPS";                         // the turned board
const SENSORS = ["S206_32FPS", "S206_8FPS", "S304_18FPS", "S304_9FPS", "S304_Nano_27FPS"];
type LayersHook = { ready: boolean; screenOf: (x: number, y: number) => [number, number];
  orient: { rot: number; def: number; explicit: boolean; bottom: boolean; fh: boolean; fv: boolean } };
const layers = (page: Page) => page.evaluate(() => (window as unknown as { __layers: LayersHook }).__layers.orient);
const screenOf = (page: Page, x: number, y: number) =>
  page.evaluate(([a, b]) => (window as unknown as { __layers: LayersHook }).__layers.screenOf(a, b), [x, y] as const);
const query = (page: Page) => page.evaluate(() => (window as unknown as { __site: { query: Record<string, string> } }).__site.query);
// (a hash change keeps the document: wait for the hook of THIS board and query, not the last one's)
const openLayers = async (page: Page, url: string) => {
  await page.goto(url);
  const want = url.split("#")[1];
  await page.waitForFunction((w) => {
    const h = (window as unknown as { __layers?: LayersHook & { board: string; query: string } }).__layers;
    const [path, q] = w.split("?");
    return !!h?.ready && h.board === decodeURIComponent(path.split("/")[2]) && h.query === new URLSearchParams(q ?? "").toString();
  }, want);
};
const sizeOf = (page: Page, b: string) => page.evaluate(async (id) =>
  ((await (await fetch(`data/boards/${id}/board.json`)).json()).facts.size_mm) as [number, number], b);

test("turn: board.json / index.json carry the turn (S304_Nano_27FPS 90, the other boards 0)", async ({ page }) => {
  await page.goto("./");
  const index = await page.evaluate(async () => (await fetch("data/index.json")).json());
  for (const b of index.boards) {
    const m = await page.evaluate(async (id) => (await fetch(`data/boards/${id}/board.json`)).json(), b.id);
    expect(m.turn, b.id).toBe(b.id === T ? 90 : 0);
    expect(b.turn, b.id).toBe(m.turn);
  }
});

test("turn: the Overview's images (3D and KiCad) and the home tile show S304_Nano_27FPS turned like the other sensor boards", async ({ page }) => {
  await page.goto("./");
  const index = await page.evaluate(async () => (await fetch("data/index.json")).json());
  for (const B of SENSORS) {
    const m = await page.evaluate(async (id) => (await fetch(`data/boards/${id}/board.json`)).json(), B);
    const [w, h] = m.facts.size_mm as [number, number];
    // the board's box in the images: its long / short side follow the turn (a turned board: width <-> height)
    const turned = m.turn % 180 !== 0;
    const ratio = (bp: number[]) => (bp[2] - bp[0]) / (bp[3] - bp[1]);
    const want = turned ? h / w : w / h;
    expect(ratio(m.shot_frames.top.board_px), `${B} render3d/top`).toBeCloseTo(want, 2);
    expect(ratio(m.shot_frames.thumb.board_px), `${B} render3d/thumb`).toBeCloseTo(want, 1);
    expect(ratio(m.render_frames.top.board_px), `${B} render/top (KiCad)`).toBeCloseTo(want, 2);
    const tile = index.boards.find((x: { id: string }) => x.id === B);
    expect(ratio(tile.thumb_board_px), `${B} home tile`).toBeCloseTo(want, 1);
  }
});

test("turn: Layers opens S304_Nano_27FPS turned (top rot 270, bottom rot 90 = the top view mirrored), other boards as drawn", async ({ page }) => {
  desktopOnly();
  const errs = errors(page);
  await page.goto("./");
  const [w, h] = await sizeOf(page, T);
  await openLayers(page, `./#/b/${T}/layers?l=F.Cu`);
  let o = await layers(page);
  expect(o).toMatchObject({ rot: 270, def: 270, explicit: false, bottom: false });
  await expect(page.locator(".lv-info")).toContainText("turned 90° as the site shows this board");
  await expect(page.locator(".lv-panel").getByText(/rotation 270°/)).toBeVisible();
  // counter-clockwise: the board's top-right corner at the screen's top left, its bottom-left corner at the bottom right
  const tl = await screenOf(page, 0, 0), tr = await screenOf(page, w, 0), bl = await screenOf(page, 0, h), br = await screenOf(page, w, h);
  expect(tr[0]).toBeLessThan(br[0]); expect(tr[1]).toBeLessThan(tl[1]);           // top-right: left of / above
  expect(tl[0]).toBeLessThan(bl[0]); expect(tl[1]).toBeGreaterThan(tr[1]);
  expect(Math.abs(tr[0] - tl[0])).toBeLessThan(1); expect(Math.abs(tr[1] - br[1])).toBeLessThan(1);  // an upright box
  const top = await Promise.all([[0.2, 0.3], [0.7, 0.1], [0.5, 0.9]].map(([a, b]) => screenOf(page, a * w, b * h)));
  // the bottom side: rot 90 (the same physical turn seen from below) = the top view mirrored left-right on screen
  await openLayers(page, `./#/b/${T}/layers?l=B.Cu&side=bottom`);
  o = await layers(page);
  expect(o).toMatchObject({ rot: 90, def: 90, explicit: false, bottom: true });
  const bot = await Promise.all([[0.2, 0.3], [0.7, 0.1], [0.5, 0.9]].map(([a, b]) => screenOf(page, a * w, b * h)));
  const vw = await page.locator(".lv-view").evaluate((e) => e.clientWidth);
  for (let i = 0; i < 3; i++) {
    expect(Math.abs(bot[i][0] - (vw - top[i][0])), `point ${i}: x mirrored`).toBeLessThan(1);
    expect(Math.abs(bot[i][1] - top[i][1]), `point ${i}: y kept`).toBeLessThan(1);
  }
  // another sensor board: as drawn (rot 0), no turn note
  await openLayers(page, "./#/b/S206_32FPS/layers?l=F.Cu");
  expect(await layers(page)).toMatchObject({ rot: 0, def: 0, explicit: false });
  await expect(page.locator(".lv-info")).not.toContainText("turned");
  expect(errs).toEqual([]);
});

test("turn: links with rot / fh / fv keep their meaning (absolute); the buttons write rot whenever it is not the default", async ({ page }) => {
  desktopOnly();
  // an old link with an explicit rotation: as it was (rot 90 relative to the drawing), on the turned board too
  await openLayers(page, `./#/b/${T}/layers?l=F.Cu&rot=90`);
  expect(await layers(page)).toMatchObject({ rot: 90, explicit: true });
  await expect(page.locator(".lv-info")).toContainText("rotated 90°");
  // an old link with a flip only: rot 0 + the flip, as before (not the board's default turn)
  await openLayers(page, `./#/b/${T}/layers?l=F.Cu&fh=1`);
  expect(await layers(page)).toMatchObject({ rot: 0, fh: true, explicit: true });
  await expect(page.locator(".lv-info")).toContainText("as drawn in KiCad flipped left-right");
  // rot=0: as drawn
  await openLayers(page, `./#/b/${T}/layers?l=F.Cu&rot=0`);
  expect(await layers(page)).toMatchObject({ rot: 0, explicit: true });
  await expect(page.locator(".lv-info")).toContainText("as drawn in KiCad");
  // the default; rotate clockwise 90: 270 + 90 = 0 -> rot=0 written (not dropped: the default is 270)
  await openLayers(page, `./#/b/${T}/layers?l=F.Cu`);
  const reset = page.getByRole("button", { name: "reset" });
  await expect(reset).toBeDisabled();
  await page.getByRole("button", { name: "Rotate 90 degrees clockwise" }).click();
  await expect.poll(async () => (await query(page)).rot).toBe("0");
  expect(await layers(page)).toMatchObject({ rot: 0, explicit: true });
  await expect(reset).toBeEnabled();
  // back to the default by rotating: nothing written
  await page.getByRole("button", { name: "Rotate 90 degrees counter-clockwise" }).click();
  await expect.poll(async () => (await query(page)).rot).toBeUndefined();
  expect(await layers(page)).toMatchObject({ rot: 270, explicit: false });
  // a flip on the default keeps the turn: rot=270 written with fh=1
  await page.getByTitle("flip left-right (h)").click();
  await expect.poll(async () => (await query(page)).fh).toBe("1");
  expect((await query(page)).rot).toBe("270");
  expect(await layers(page)).toMatchObject({ rot: 270, fh: true });
  // the flip off again: back to the bare default (no rot)
  await page.getByTitle("flip left-right (h)").click();
  await expect.poll(async () => (await query(page)).fh).toBeUndefined();
  expect((await query(page)).rot).toBeUndefined();
  // reset from a rotated view: the default
  await openLayers(page, `./#/b/${T}/layers?l=F.Cu&rot=45&fv=1`);
  await page.getByRole("button", { name: "reset" }).click();
  await expect.poll(async () => (await query(page)).rot).toBeUndefined();
  expect(await layers(page)).toMatchObject({ rot: 270, fv: false, explicit: false });
  // a board without a turn: rot 0 is the default and never written (as before)
  await openLayers(page, "./#/b/S206_32FPS/layers?l=F.Cu&rot=270");
  await page.getByRole("button", { name: "Rotate 90 degrees clockwise" }).click();
  await expect.poll(async () => (await query(page)).rot).toBeUndefined();
});

test("turn: the Boardview tab stays as drawn on S304_Nano_27FPS", async ({ page }) => {
  desktopOnly();
  const errs = errors(page);
  await page.goto(`./#/b/${T}/boardview`);
  await expect(page.locator(".lv-panel").getByText(/rotation 0°/)).toBeVisible();
  await expect(page.getByRole("button", { name: "reset" })).toBeDisabled();
  expect(errs).toEqual([]);
});

type Cam = { position: number[]; target: number[]; up: number[] };
const camState = (page: Page) => page.evaluate(() => (window as unknown as { __m3d: { cameraState: () => Cam } }).__m3d.cameraState());
const open3d = async (page: Page, url: string, board: string) => {
  await page.goto(url);
  if (test.info().project.name === "mobile") await page.getByRole("button", { name: /Load the 3D model/ }).click();
  await page.waitForFunction((b) => {
    const h = (window as unknown as { __m3d?: { ready: () => boolean } }).__m3d;
    const v = document.querySelector(".m3d-view") as HTMLElement | null;
    return !!h && h.ready() && v?.dataset.board === b && v.dataset.ready === "1";
  }, board, { timeout: 60000 });
};
const settled = (page: Page) => page.waitForFunction(() => (window as unknown as { __m3d: { ready: () => boolean } }).__m3d.ready());
const near = (a: number[], b: number[], tol = 1e-3) => a.every((v, i) => Math.abs(v - b[i]) <= tol);

test("turn: the 3D tab's opening view and its top / bottom / angled buttons turn S304_Nano_27FPS; cam links stay absolute", async ({ page }) => {
  desktopOnly();
  const errs = errors(page);
  await open3d(page, `./#/b/${T}/3d`, T);
  // the opening view: the angled direction (0.5, 0.62, 0.75) turned by -90 degrees about the normal (the rig)
  let c = await camState(page);
  const dir = c.position.map((v, i) => v - c.target[i]), n = Math.hypot(...dir);
  expect(near(dir.map((v) => v / n), [-0.75, 0.62, 0.5].map((v) => v / Math.hypot(0.75, 0.62, 0.5)), 1e-3)).toBe(true);
  // the axis legend's top ball (Z+) looks with the turned up
  const balls = await page.evaluate(() => (window as unknown as { __m3d: { gizmoBalls: () => Record<string, [number, number]> } }).__m3d.gizmoBalls());
  await page.mouse.click(balls["Z+"][0], balls["Z+"][1]);
  await settled(page);
  c = await camState(page);
  expect(near(c.up, [1, 0, 0])).toBe(true);
  expect(c.position[1] - c.target[1]).toBeGreaterThan(0);
  // top: up = +X (KiCad x): the board's right edge at the top of the screen
  await page.getByRole("button", { name: "angled", exact: true }).click();
  await settled(page);
  await page.getByRole("button", { name: "top", exact: true }).click();
  await settled(page);
  c = await camState(page);
  expect(near(c.up, [1, 0, 0])).toBe(true);
  const m = await page.evaluate(async (b) => (await fetch(`data/boards/${b}/board.json`)).json(), T);
  const [ox, oy] = m.frame.origin_kicad_mm, [w, h] = m.facts.size_mm;
  const s = (x: number, y: number) => page.evaluate(([a, b]) =>
    (window as unknown as { __m3d: { screenOfKicad: (x: number, y: number) => [number, number] } }).__m3d.screenOfKicad(a, b), [x, y] as const);
  const right = await s(ox + w, oy + h / 2), left = await s(ox, oy + h / 2), topEdge = await s(ox + w / 2, oy), botEdge = await s(ox + w / 2, oy + h);
  expect(right[1]).toBeLessThan(left[1] - 50);         // the right edge above the left edge
  expect(botEdge[0]).toBeGreaterThan(topEdge[0] + 50);  // the bottom edge right of the top edge
  // bottom: the same up (the top view mirrored left-right)
  await page.getByRole("button", { name: "bottom", exact: true }).click();
  await settled(page);
  expect(near((await camState(page)).up, [1, 0, 0])).toBe(true);
  // a cam link (absolute, KiCad's frame): a straight top view with the board's top edge up, as linked
  await open3d(page, `./#/b/${T}/3d?cam=0.00,80.00,0.00,0.00,0.00,0.00,0.000,0.000,-1.000`, T);
  c = await camState(page);
  expect(near(c.up, [0, 0, -1])).toBe(true);
  // another board: not turned (top's up = -Z)
  await open3d(page, "./#/b/S206_32FPS/3d", "S206_32FPS");
  await page.getByRole("button", { name: "top", exact: true }).click();
  await settled(page);
  expect(near((await camState(page)).up, [0, 0, -1])).toBe(true);
  expect(errs).toEqual([]);
});

test("turn: the layer stack opens turned; the pair page's board turned on its side", async ({ page }) => {
  desktopOnly();
  const errs = errors(page);
  await page.goto(`./#/b/${T}/3d?stack=1`);
  await page.waitForFunction(() => !!(window as unknown as { __stack?: { camera?: unknown } }).__stack?.camera);
  const c = await page.evaluate(() => (window as unknown as { __stack: { camera: () => { position: number[] } } }).__stack.camera());
  const p = c.position, n = Math.hypot(...p);
  const want = [-1.05, 0.85, 0.55], wn = Math.hypot(...want);
  expect(near(p.map((v) => v / n), want.map((v) => v / wn), 2e-3)).toBe(true);
  await page.goto(`./#/b/S206_32FPS/3d?stack=1`);
  await page.waitForFunction(() => !!(window as unknown as { __stack?: { camera?: unknown } }).__stack?.camera);
  const c2 = await page.evaluate(() => (window as unknown as { __stack: { camera: () => { position: number[] } } }).__stack.camera());
  const w2 = [0.55, 0.85, 1.05], n2 = Math.hypot(...c2.position), wn2 = Math.hypot(...w2);
  expect(near(c2.position.map((v) => v / n2), w2.map((v) => v / wn2), 2e-3)).toBe(true);
  // the pair page: the sensor board's connector side (bottom) at rot 90, the main board as drawn
  await page.goto(`./#/pair/${T}+Nano_PCB5070_REV_8`);
  const minis = page.locator(".mini canvas");
  await expect(minis).toHaveCount(2);
  await expect(minis.first()).toHaveAttribute("data-rot", "90");
  await expect(minis.nth(1)).toHaveAttribute("data-rot", "0");
  expect(errs).toEqual([]);
});

test("turn: the Overview's photo strip is turned with the board (S304_Nano_27FPS), counter-clockwise, filling its frame; other boards as drawn", async ({ page }) => {
  const errs = errors(page);
  await page.goto(`./#/b/${T}`);
  const imgs = page.locator(".photostrip .ph img");
  await expect(imgs.first()).toBeVisible();
  const n = await imgs.count();
  expect(n).toBeGreaterThan(2);
  for (let i = 0; i < n; i++) {
    const img = imgs.nth(i);
    await img.scrollIntoViewIfNeeded();
    // the matrix of rotate(-90deg) (after the centring translate): a = cos = 0, b = sin(-90) = -1
    const m = await img.evaluate((e) => new DOMMatrix(getComputedStyle(e).transform));
    expect(Math.abs(m.a), `img ${i} cos`).toBeLessThan(1e-6);
    expect(m.b, `img ${i} counter-clockwise`).toBeCloseTo(-1, 6);
    // the turned image covers its 3 / 4 frame exactly (its own box swapped)
    const f = (await img.locator("xpath=..").boundingBox())!, b = (await img.boundingBox())!;
    for (const [k, d] of [["x", b.x - f.x], ["y", b.y - f.y], ["w", b.width - f.width], ["h", b.height - f.height]] as const)
      expect(Math.abs(d), `img ${i} ${k}`).toBeLessThan(1.5);
  }
  await page.goto("./#/b/S304_18FPS");
  await expect(page.locator(".photostrip .ph img").first()).toBeVisible();
  expect(await page.locator(".photostrip .ph img").evaluateAll((l) => l.every((e) => getComputedStyle(e).transform === "none"))).toBe(true);
  expect(errs).toEqual([]);
});
