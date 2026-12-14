// Layers' "part outlines" on all nine boards (docs/SITE.md section 41): each part's body by the Boardview's rule
// (geometry.json footprints[].body: the footprint's Fab drawing, else its courtyard, else the box of its pads, as the
// Boardview draws it); the checkbox is always shown and OFF by default (the owner); `outl=1` turns it on, an old
// `outl=0` link stays off.
import { expect, test, type Page } from "@playwright/test";

const errors = (page: Page) => {
  const list: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") list.push(m.text()); });
  page.on("pageerror", (e) => list.push(String(e)));
  return list;
};
const BOARDS = ["Mosaic_PCB604_REV_B", "Compact_PN_297_REV_2", "Compact_Pro_PN_714_REV_D", "Nano_PCB5070_REV_8",
  "S206_32FPS", "S206_8FPS", "S304_18FPS", "S304_9FPS", "S304_Nano_27FPS"];
type LayersHook = { ready: boolean; hl: string[]; screenOf: (x: number, y: number) => [number, number] };
const hook = (page: Page) => page.evaluate(() => {
  const h = (window as unknown as { __layers: LayersHook }).__layers;
  return { hl: h.hl, ready: h.ready };
});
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

test("outlines: the data: every part the Boardview draws has its outline in geometry.json, the Boardview's body (all nine boards)", async ({ page }) => {
  await page.goto("./");
  for (const B of BOARDS) {
    const [geo, bv] = await page.evaluate(async (b) => Promise.all([
      (await fetch(`data/boards/${b}/geometry.json`)).json(), (await fetch(`data/boards/${b}/boardview/boardview.json`)).json()]), B);
    const [ox, oy] = geo.origin_kicad_mm as [number, number];
    const fps = new Map((geo.footprints as { ref: string; side: string; body?: number[][]; body_kind?: string }[]).map((f) => [f.ref, f]));
    let n = 0;
    for (const p of bv.parts as { ref: string; side: string; body: number[][][]; bb: number[] }[]) {
      const f = fps.get(p.ref)!;
      expect(f, `${B} ${p.ref}`).toBeTruthy();
      expect(f.side, `${B} ${p.ref} side`).toBe(p.side === "B" ? "B" : "F");
      const want = p.body.length ? p.body : [[[p.bb[0], p.bb[1]], [p.bb[2], p.bb[1]], [p.bb[2], p.bb[3]], [p.bb[0], p.bb[3]], [p.bb[0], p.bb[1]]]];
      expect(f.body_kind, `${B} ${p.ref}`).toBe(p.body.length ? "body" : "box");
      expect(f.body!.length, `${B} ${p.ref} polylines`).toBe(want.length);
      want.forEach((pl, i) => {
        expect(f.body![i].length, `${B} ${p.ref} points`).toBe(pl.length * 2);
        pl.forEach(([x, y], k) => {
          expect(Math.abs(f.body![i][2 * k] - (x - ox) * 1000), `${B} ${p.ref} x`).toBeLessThanOrEqual(1);
          expect(Math.abs(f.body![i][2 * k + 1] - (y - oy) * 1000), `${B} ${p.ref} y`).toBeLessThanOrEqual(1);
        });
      });
      n++;
    }
    expect(n, B).toBeGreaterThan(10);
  }
});

test("outlines: the checkbox on every board, off by default; outl=1 on; an old outl=0 link off", async ({ page }) => {
  const errs = errors(page);
  for (const B of BOARDS) {
    await openLayers(page, `./#/b/${B}/layers?l=F.Cu`);
    const box = page.getByRole("checkbox", { name: "part outlines" });
    await expect(box, B).toBeVisible();
    await expect(box, B).not.toBeChecked();
    expect((await hook(page)).hl, B).not.toContain("part-outlines");
  }
  const B = "S304_Nano_27FPS";
  await openLayers(page, `./#/b/${B}/layers?l=F.Cu`);
  await page.getByRole("checkbox", { name: "part outlines" }).check();
  await expect.poll(async () => (await query(page)).outl).toBe("1");
  await expect.poll(async () => (await hook(page)).hl).toContain("part-outlines");
  await page.getByRole("checkbox", { name: "part outlines" }).uncheck();
  await expect.poll(async () => (await query(page)).outl).toBeUndefined();
  await openLayers(page, `./#/b/${B}/layers?l=F.Cu&outl=0`);
  await expect(page.getByRole("checkbox", { name: "part outlines" })).not.toBeChecked();
  await openLayers(page, `./#/b/${B}/layers?l=F.Cu&outl=1`);
  await expect(page.getByRole("checkbox", { name: "part outlines" })).toBeChecked();
  expect(errs).toEqual([]);
});

// the outlines drawn where the parts are: along each part's box edges (the "box" outlines: on 8 boards, one on Mosaic)
// or its Fab body (Mosaic), the picture with the outlines differs from the one without at the expected places
test("outlines: drawn at the parts (on screen, both sides, two boards)", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop layout");
  await page.goto("./");
  for (const [B, side] of [["Mosaic_PCB604_REV_B", "top"], ["S304_Nano_27FPS", "bottom"]] as const) {
    const sideQ = side === "bottom" ? "&side=bottom" : "";
    const geo = await page.evaluate(async (b) => (await fetch(`data/boards/${b}/geometry.json`)).json(), B);
    // render mode only (no photo), the drawing at 0 % so the stage is plain: only the outlines differ
    const shot = async (outl: boolean) => {
      await openLayers(page, `./#/b/${B}/layers?l=F.Cu&m=render&o=0${sideQ}${outl ? "&outl=1" : ""}`);
      await page.waitForTimeout(300);
      return page.locator(".lv-view").screenshot();
    };
    const off = await shot(false), on = await shot(true);
    const view = (await page.locator(".lv-view").boundingBox())!;
    const pts: [number, number][] = [];
    const S = side === "bottom" ? "B" : "F";
    for (const f of geo.footprints as { side: string; body?: number[][]; pads: number[] }[]) {
      if (f.side !== S || !f.body || !f.pads.length) continue;
      for (const pl of f.body) for (let i = 0; i + 3 < pl.length; i += 2) {
        const mx = (pl[i] + pl[i + 2]) / 2000, my = (pl[i + 1] + pl[i + 3]) / 2000;    // a segment's middle (mm)
        pts.push(await page.evaluate(([x, y]) => (window as unknown as { __layers: LayersHook }).__layers.screenOf(x, y), [mx, my] as const));
      }
    }
    expect(pts.length, B).toBeGreaterThan(20);
    const diff = await page.evaluate(async ([a, b, ps, w, h]) => {
      const load = async (u: string) => { const i = new Image(); i.src = u; await i.decode(); return i; };
      const [ia, ib] = await Promise.all([load(a as string), load(b as string)]);
      const px = (im: HTMLImageElement) => {
        const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight;
        const g = c.getContext("2d", { willReadFrequently: true })!; g.drawImage(im, 0, 0);
        return { d: g.getImageData(0, 0, c.width, c.height).data, W: c.width, k: c.width / (w as number) };
      };
      const A = px(ia), Bm = px(ib);
      let hit = 0;
      for (const [x, y] of ps as [number, number][]) {
        let best = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const X = Math.round(x * A.k) + dx, Y = Math.round(y * A.k) + dy;
          if (X < 0 || Y < 0 || X >= A.W || Y >= (h as number) * A.k) continue;
          const o = (Y * A.W + X) * 4;
          best = Math.max(best, Math.abs(A.d[o] - Bm.d[o]) + Math.abs(A.d[o + 1] - Bm.d[o + 1]) + Math.abs(A.d[o + 2] - Bm.d[o + 2]));
        }
        if (best > 60) hit++;
      }
      return hit / (ps as unknown[]).length;
    }, ["data:image/png;base64," + off.toString("base64"), "data:image/png;base64," + on.toString("base64"), pts, view.width, view.height] as const);
    expect(diff, `${B} ${side}: segment middles where the outline shows`).toBeGreaterThan(0.9);
  }
});
