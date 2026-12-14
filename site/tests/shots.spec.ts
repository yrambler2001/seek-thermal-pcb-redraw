// The Overview / home images made by the site's own 3D viewer in each board's default look (docs/SITE.md section 35;
// site/scripts/shots.mjs + tools/site_shots.py): the Overview shows them by default and KiCad's renders with
// `render=kicad` (a toggle, a URL form, both themes, phones); the home tile shows the 3D render with the hover photo on
// its board (smoke.spec.ts checks the alignment on all nine boards); the 3D tab's shot mode draws the default look.
import { expect, test, type Page } from "@playwright/test";

const errors = (page: Page) => {
  const list: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") list.push(m.text()); });
  page.on("pageerror", (e) => list.push(String(e)));
  return list;
};
const desktopOnly = () => test.skip(test.info().project.name === "mobile", "desktop layout");
const B = "Nano_PCB5070_REV_8";
const VIEWS = /^(3D|KiCad) render, (top|bottom \(seen from below\)|angled)$/;

type Img = { src: string; alt: string; cap: string; w: number; h: number; corners: number[]; edge: number };
/** The three Overview images of `kind` (the site's 3D render: render3d/, KiCad's: render/) once shown and decoded: src,
 *  alt, caption, size, the alpha at the corners and the most opaque pixel on the image's border (the model in frame: 0;
 *  AVIF's lossy alpha: a level or two). */
const renders = async (page: Page, kind: "3d" | "kicad"): Promise<Img[]> => {
  await expect(page.locator(`.renders img[src*="/${kind === "3d" ? "render3d" : "render"}/"]`)).toHaveCount(3);
  return page.locator(".renders figure").evaluateAll(async (figs) => Promise.all(figs.map(async (f) => {
    const img = f.querySelector("img") as HTMLImageElement;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.naturalWidth;
    c.height = img.naturalHeight;
    const g = c.getContext("2d", { willReadFrequently: true })!;
    g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data, W = c.width, H = c.height;
    const a = (x: number, y: number) => d[(y * W + x) * 4 + 3];
    let edge = 0;
    for (let x = 0; x < W; x++) edge = Math.max(edge, a(x, 0), a(x, H - 1));
    for (let y = 0; y < H; y++) edge = Math.max(edge, a(0, y), a(W - 1, y));
    return { src: img.getAttribute("src")!, alt: img.alt, cap: f.querySelector("figcaption")!.textContent!, w: W, h: H,
      corners: [a(0, 0), a(W - 1, 0), a(0, H - 1), a(W - 1, H - 1)], edge };
  })));
};
const query = (page: Page) => new URLSearchParams(new URL(page.url()).hash.split("?")[1] ?? "");

test("overview: the 3D render by default; the toggle shows KiCad's (render=kicad), back / reload / the link keep it", async ({ page }) => {
  const errs = errors(page);
  await page.goto(`./#/b/${B}`);
  const group = page.getByRole("group", { name: "Renders" });
  const r3d = group.getByRole("button", { name: "3D render", exact: true });
  const rk = group.getByRole("button", { name: "KiCad render", exact: true });
  // the default: the site's 3D view, no `render` in the URL
  let imgs = await renders(page, "3d");
  await expect(r3d).toHaveAttribute("aria-pressed", "true");
  await expect(rk).toHaveAttribute("aria-pressed", "false");
  expect(query(page).get("render")).toBeNull();
  for (const [i, v] of ["top", "bottom", "angled"].entries()) {
    expect(imgs[i].src).toContain(`/boards/${B}/render3d/`);
    expect(imgs[i].cap).toMatch(VIEWS);
    expect(imgs[i].cap.startsWith("3D render, " + (v === "bottom" ? "bottom (seen from below)" : v))).toBe(true);
    expect(imgs[i].alt).toBe(`3D render of ${B} (the site's 3D view, default look), ${v} view`);
    // transparent background (the theme's backdrop shows), the whole model in frame (nothing on the border), <= 1200 px
    expect(Math.max(...imgs[i].corners), imgs[i].src).toBeLessThanOrEqual(8);
    expect(imgs[i].edge, `${imgs[i].src}: the model touches the image's border`).toBeLessThanOrEqual(8);
    expect(Math.max(imgs[i].w, imgs[i].h)).toBeLessThanOrEqual(1200);
  }
  await expect(page.getByText("in this board's default look")).toBeVisible();
  // the toggle: KiCad's renders, render=kicad in the URL (a history entry)
  await rk.click();
  await expect.poll(() => query(page).get("render")).toBe("kicad");
  imgs = await renders(page, "kicad");
  await expect(rk).toHaveAttribute("aria-pressed", "true");
  for (const [i, v] of ["top", "bottom", "angled"].entries()) {
    expect(imgs[i].src).toContain(`/boards/${B}/render/`);
    expect(imgs[i].cap.startsWith("KiCad render, ")).toBe(true);
    expect(imgs[i].alt).toBe(`KiCad 3D render of ${B}, ${v} view`);
  }
  await expect(page.getByText("KiCad's own render (kicad-cli)")).toBeVisible();
  // a reload and the link itself keep KiCad's; back = the 3D render again
  await page.reload();
  await renders(page, "kicad");
  await page.goBack();
  await expect.poll(() => query(page).get("render")).toBeNull();
  await renders(page, "3d");
  await page.goto(`./#/b/${B}?render=kicad`);
  await renders(page, "kicad");
  // and back to the 3D render with its button: the URL loses `render`
  await page.getByRole("group", { name: "Renders" }).getByRole("button", { name: "3D render", exact: true }).click();
  await expect.poll(() => query(page).get("render")).toBeNull();
  await renders(page, "3d");
  // phones: the toggle and the images fit the screen (no sideways scroll)
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  expect(errs).toEqual([]);
});

test("overview: the renders sit on the theme's backdrop in both themes (transparent images)", async ({ page }) => {
  for (const scheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    for (const q of ["", "?render=kicad"]) {
      await page.goto(`./#/b/${B}${q}`);
      await renders(page, q ? "kicad" : "3d");
      // the site follows the system's theme (nothing chosen on this device), also live
      await expect(page.locator("html")).toHaveAttribute("data-theme", scheme);
      // the image's top-left corner pixel on screen (transparent there) = the figure's backdrop beside the image
      const fig = page.locator(".renders figure").first();
      const shot = await fig.screenshot();
      const box = (await fig.boundingBox())!, ib = (await fig.locator("img").boundingBox())!;
      const px = await page.evaluate(async ({ png, at }) => {
        const img = new Image();
        img.src = "data:image/png;base64," + png;
        await img.decode();
        const c = document.createElement("canvas");
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const g = c.getContext("2d")!;
        g.drawImage(img, 0, 0);
        return at.map(([x, y]: number[]) => Array.from(g.getImageData(Math.round(x), Math.round(y), 1, 1).data.slice(0, 3)));
      }, { png: shot.toString("base64"), at: [[ib.x - box.x + 2, ib.y - box.y + 2], [5, ib.y - box.y + 2]] });
      const lum = (p: number[]) => (p[0] + p[1] + p[2]) / 3;
      // the same backdrop under the image's corner as in the figure's corner (a slow gradient: within a few levels)
      for (let k = 0; k < 3; k++) expect(Math.abs(px[0][k] - px[1][k]), `${scheme}${q}`).toBeLessThanOrEqual(12);
      if (scheme === "dark") expect(lum(px[0])).toBeLessThan(80); else expect(lum(px[0])).toBeGreaterThan(190);
    }
  }
});

test("overview: all nine boards show their three 3D renders by default", async ({ page }) => {
  desktopOnly();
  const errs = errors(page);
  await page.goto("./");
  const index = await page.evaluate(async () => (await fetch("data/index.json")).json());
  expect(index.boards).toHaveLength(9);
  for (const b of index.boards as { id: string }[]) {
    await page.goto(`./#/b/${b.id}`);
    await expect(page.locator("h1")).toHaveText(b.id);
    const imgs = await renders(page, "3d");
    for (const im of imgs) {
      expect(im.src, b.id).toContain(`/boards/${b.id}/render3d/`);
      expect(Math.max(...im.corners), im.src).toBeLessThanOrEqual(8);
      expect(im.edge, `${im.src}: the model touches the image's border`).toBeLessThanOrEqual(8);
    }
  }
  expect(errs).toEqual([]);
});

test("overview: data without the shots shows KiCad's renders and no toggle", async ({ page }) => {
  await page.route(`**/data/boards/${B}/board.json`, async (route) => {
    const r = await route.fetch();
    const meta = await r.json();
    delete meta.shots;
    delete meta.shot_frames;
    await route.fulfill({ response: r, json: meta });
  });
  await page.goto(`./#/b/${B}`);
  const imgs = await renders(page, "kicad");
  for (const im of imgs) {
    expect(im.src).toContain("/render/");
    expect(im.cap.startsWith("KiCad render, ")).toBe(true);
  }
  await expect(page.getByRole("group", { name: "Renders" })).toHaveCount(0);
});

test("home: the tiles show the 3D render (alt text says so), the whole model in frame", async ({ page }) => {
  const errs = errors(page);
  await page.goto("./");
  const index = await page.evaluate(async () => (await fetch("data/index.json")).json());
  const tiles = page.locator(".tile");
  await expect(tiles).toHaveCount(9);
  for (let i = 0; i < 9; i++) {
    const b = index.boards[i];
    expect(b.thumb_kind, b.id).toBe("3d");
    expect(b.thumb, b.id).toBe(`boards/${b.id}/render3d/thumb.avif`);
    expect(b.photo_thumb, b.id).toBe(`boards/${b.id}/render3d/thumb_photo.avif`);
    const img = tiles.nth(i).locator(".thumb img").first();
    await expect(img).toHaveAttribute("alt", `3D render of ${b.id}, top side`);
    await img.scrollIntoViewIfNeeded();
    const r = await img.evaluate(async (e) => {
      const im = e as HTMLImageElement;
      await im.decode();
      const c = document.createElement("canvas");
      c.width = im.naturalWidth;
      c.height = im.naturalHeight;
      const g = c.getContext("2d", { willReadFrequently: true })!;
      g.drawImage(im, 0, 0);
      const d = g.getImageData(0, 0, c.width, c.height).data, W = c.width, H = c.height;
      const a = (x: number, y: number) => d[(y * W + x) * 4 + 3];
      let edge = 0;
      for (let x = 0; x < W; x++) edge = Math.max(edge, a(x, 0), a(x, H - 1));
      for (let y = 0; y < H; y++) edge = Math.max(edge, a(0, y), a(W - 1, y));
      return { size: [W, H], edge };
    });
    expect(r.size, b.id).toEqual(b.thumb_size);
    expect(Math.max(...r.size), b.id).toBeLessThanOrEqual(480);
    expect(r.edge, `${b.id}: the model touches the thumb's border`).toBeLessThanOrEqual(8);
  }
  expect(errs).toEqual([]);
});

// shot=1: the board's DEFAULT look even with a look kept for every board and a `look` in the URL; the toolbar hidden;
// __m3d.shot() returns a frame of the asked size with a transparent background and the board's box inside it
test("3D shot mode: the default look whatever is kept or linked; a frame of the asked size, the board's box in it", async ({ page }) => {
  desktopOnly();
  const errs = errors(page);
  await page.goto("./");
  await page.evaluate(() => localStorage.setItem("seek-thermal-pcb-redraw:look-all-boards", "L1-P3-E1-s1.00-c0.00-g0.00-w4.0-pl1.10"));
  await page.goto(`./#/b/${B}/3d?shot=1&look=L3-P2-E2&skin=photo&parts=0`);
  await page.waitForFunction((b) => {
    const h = (window as unknown as { __m3d?: { ready: () => boolean; shot?: unknown } }).__m3d;
    const v = document.querySelector(".m3d-view") as HTMLElement | null;
    return !!h && !!h.shot && h.ready() && v?.dataset.board === b && v.dataset.ready === "1";
  }, B, { timeout: 120_000 });
  const v = page.locator(".m3d-view");
  await expect(v).toHaveAttribute("data-look", "L2-PB-E0-s1.00-c0.00-g0.30-w4.0-pl1.60");
  await expect(v).toHaveAttribute("data-skin", "render");
  await expect(page.locator(".m3d-bar")).toBeHidden();
  await expect(page.locator(".axis-gizmo")).toBeHidden();
  const r = await page.evaluate(async () => {
    type Shot = { png: string; w: number; h: number; look: string; def: string; board_px: number[]; ortho: boolean };
    const h = (window as unknown as { __m3d: { shot: (o: object) => Shot } }).__m3d;
    const out = [];
    for (const view of ["top", "iso"]) {
      const s = h.shot({ view, long: 480 });
      const img = new Image();
      img.src = s.png;
      await img.decode();
      const c = document.createElement("canvas");
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const g = c.getContext("2d")!;
      g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, c.width, c.height).data;
      const a = (x: number, y: number) => d[(y * c.width + x) * 4 + 3];
      out.push({ view, w: s.w, h: s.h, img: [img.naturalWidth, img.naturalHeight], look: s.look, def: s.def, box: s.board_px,
        ortho: s.ortho, corners: [a(0, 0), a(c.width - 1, 0), a(0, c.height - 1), a(c.width - 1, c.height - 1)],
        centre: a(Math.round((s.board_px[0] + s.board_px[2]) / 2), Math.round((s.board_px[1] + s.board_px[3]) / 2)) });
    }
    return out;
  });
  for (const s of r) {
    expect(s.look, s.view).toBe(s.def);
    expect(Math.max(s.w, s.h), s.view).toBe(480);
    expect(s.img, s.view).toEqual([s.w, s.h]);
    expect(Math.max(...s.corners), s.view).toBe(0);
  }
  // top: orthographic, Nano's board box inside the frame (the plug below it), the board opaque at its centre
  const top = r[0];
  expect(top.ortho).toBe(true);
  expect(top.box[0]).toBeGreaterThan(0);
  expect(top.box[1]).toBeGreaterThan(0);
  expect(top.box[2]).toBeLessThan(top.w);
  expect(top.box[3]).toBeLessThan(top.h * 0.85);
  expect(top.centre).toBe(255);
  // the view itself is back as it was: the canvas at the view's size, frames drawn again
  const f0 = await page.evaluate(() => (window as unknown as { __m3d: { frames: () => number } }).__m3d.frames());
  await page.waitForFunction((f) => (window as unknown as { __m3d: { frames: () => number } }).__m3d.frames() >= f + 2, f0);
  const cv = await page.locator(".m3d-view canvas:not(.axis-gizmo)").evaluate((c) => {
    const e = c as HTMLCanvasElement, p = e.parentElement!;
    return [e.width / devicePixelRatio, e.height / devicePixelRatio, p.clientWidth, p.clientHeight];
  });
  expect(Math.abs(cv[0] - cv[2])).toBeLessThanOrEqual(1);
  expect(Math.abs(cv[1] - cv[3])).toBeLessThanOrEqual(1);
  // no camera written into the URL by the shot mode
  expect(new URLSearchParams(new URL(page.url()).hash.split("?")[1]).get("cam")).toBeNull();
  await page.evaluate(() => localStorage.removeItem("seek-thermal-pcb-redraw:look-all-boards"));
  expect(errs).toEqual([]);
});
