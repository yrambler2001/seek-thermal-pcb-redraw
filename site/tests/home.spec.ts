// The home tiles' four invisible hover zones (the owner, 2026-12-14; docs/SITE.md section 40): top left = our render of
// the front, top right = our render of the back (seen from below), bottom left = the photo of the front, bottom right
// = the photo of the back; no hover / keyboard focus = the front render. All four images in one pixel box (the board
// stays in place), a 200 ms crossfade; the first load fetches the front renders only, the rest on a tile's first
// pointer enter or when idle (hover devices); touch screens: a tap opens the board, nothing more is loaded.
import { expect, test, type Page } from "@playwright/test";

const errors = (page: Page) => {
  const list: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") list.push(m.text()); });
  page.on("pageerror", (e) => list.push(String(e)));
  return list;
};
const ZONES = [["rf", 0.25, 0.25], ["rb", 0.75, 0.25], ["pf", 0.25, 0.75], ["pb", 0.75, 0.75]] as const;
type Tile = { id: string; thumb: string; thumb_bottom: string; photo_thumb: string; photo_thumb_bottom: string;
  thumb_size: [number, number]; thumb_board_px: [number, number, number, number] };
const srcOf = (b: Tile, z: string) => ({ rf: b.thumb, rb: b.thumb_bottom, pf: b.photo_thumb, pb: b.photo_thumb_bottom })[z]!;
const extra = (u: string) => /render3d\/(thumb_bottom|thumb_photo|thumb_photo_bottom)\.avif/.test(u);

test("home: four invisible zones per tile show our render / the photo, front / back, in one frame (all nine boards)", async ({ page, isMobile }) => {
  test.skip(isMobile, "phones have no hover");
  test.slow();                                      // nine tiles x four images read back: minutes in software WebGL
  const errs = errors(page);
  await page.goto("./");
  const index = await page.evaluate(async () => (await fetch("data/index.json")).json());
  const tiles = page.locator(".tile");
  await expect(tiles).toHaveCount(9);
  for (let i = 0; i < 9; i++) {
    const b = index.boards[i] as Tile;
    for (const k of ["thumb", "thumb_bottom", "photo_thumb", "photo_thumb_bottom"] as const) expect(b[k], `${b.id} ${k}`).toBeTruthy();
    const tile = tiles.nth(i);
    await tile.scrollIntoViewIfNeeded();
    const box = (await tile.locator(".thumb").boundingBox())!;
    for (const [z, fx, fy] of ZONES) {
      await page.mouse.move(box.x + fx * box.width, box.y + fy * box.height);
      await expect(tile, `${b.id} ${z}`).toHaveAttribute("data-zone", z);
      const shown = tile.locator(".thumb img:not(.hide)");
      await expect(shown).toHaveCount(1);
      await expect(shown).toHaveAttribute("data-z", z);
      expect(await shown.getAttribute("src"), `${b.id} ${z}`).toContain(srcOf(b, z));
      await expect.poll(() => shown.evaluate((e) => getComputedStyle(e).opacity)).toBe("1");
    }
    // the four images: one pixel box (thumb_size), one screen box; the photos' boards (alpha) at thumb_board_px and on
    // their render's solid pixels (front on the front render, back on the back render)
    // (read in the page; only the numbers come back)
    const r = await tile.locator(".thumb img").evaluateAll(async (els) => {
      const res = await Promise.all(els.map(async (e) => {
        const img = e as HTMLImageElement;
        await img.decode();
        const c = document.createElement("canvas");
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const g = c.getContext("2d", { willReadFrequently: true })!;
        g.drawImage(img, 0, 0);
        const d = g.getImageData(0, 0, c.width, c.height).data;
        const solid = new Uint8Array(c.width * c.height);
        let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0;
        for (let y = 0; y < c.height; y++)
          for (let x = 0; x < c.width; x++)
            if (d[(y * c.width + x) * 4 + 3] >= 128) {
              solid[y * c.width + x] = 1;
              x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x + 1); y1 = Math.max(y1, y + 1);
            }
        const q = img.getBoundingClientRect();
        return { z: img.dataset.z!, rect: [q.x, q.y, q.width, q.height], size: [c.width, c.height], box: [x0, y0, x1, y1], solid };
      }));
      const by = Object.fromEntries(res.map((x) => [x.z, x]));
      // the share of a photo's board pixels on its render's solid pixels
      const on = (p: string, rr: string) => {
        const a = by[p]?.solid, b = by[rr]?.solid;
        if (!a || !b || a.length !== b.length) return 0;
        let n = 0, both = 0;
        for (let k = 0; k < a.length; k++) if (a[k]) { n++; if (b[k]) both++; }
        return n ? both / n : 0;
      };
      return { imgs: res.map(({ z, rect, size, box }) => ({ z, rect, size, box })), on: { pf: on("pf", "rf"), pb: on("pb", "rb") } };
    });
    const by = Object.fromEntries(r.imgs.map((x) => [x.z, x]));
    expect(Object.keys(by).sort(), b.id).toEqual(["pb", "pf", "rb", "rf"]);
    for (const z of ["rb", "pf", "pb"]) {
      expect(by[z].size, `${b.id} ${z} size`).toEqual(b.thumb_size);
      for (let k = 0; k < 4; k++) expect(Math.abs(by[z].rect[k] - by.rf.rect[k]), `${b.id} ${z} screen box`).toBeLessThan(0.5);
    }
    for (const [p, rr] of [["pf", "rf"], ["pb", "rb"]] as const) {
      for (let k = 0; k < 4; k++) expect(Math.abs(by[p].box[k] - b.thumb_board_px[k]), `${b.id} ${p} board box`).toBeLessThanOrEqual(1.01);
      expect(r.on[p], `${b.id}: the ${p} photo's board on the ${rr} render's`).toBeGreaterThan(0.97);
    }
    // leaving the picture (or pointing at the text): the front render
    await page.mouse.move(box.x + box.width / 2, box.y + box.height + 30);
    await expect(tile).toHaveAttribute("data-zone", "rf");
  }
  // the crossfade: 200 ms, none with reduced motion
  const fade = await tiles.first().locator(".thumb img").first().evaluate((e) => parseFloat(getComputedStyle(e).transitionDuration));
  expect(fade).toBeGreaterThanOrEqual(0.15);
  expect(fade).toBeLessThanOrEqual(0.25);
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await tiles.first().locator(".thumb img").first().evaluate((e) => parseFloat(getComputedStyle(e).transitionDuration))).toBe(0);
  expect(errs).toEqual([]);
});

test("home: keyboard focus shows the front render; the zones are not in the accessibility tree", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard");
  await page.goto("./");
  const tile = page.locator(".tile").first();
  await expect(tile.locator(".thumb img").first()).toBeVisible();
  await tile.locator("a").focus();
  await expect(tile.locator("a")).toBeFocused();
  await expect(tile).toHaveAttribute("data-zone", "rf");
  await expect(tile.locator(".thumb img:not(.hide)")).toHaveAttribute("data-z", "rf");
  // one alt text per tile (the front render's); the other images and the zones are hidden from assistive technology
  const name = await tile.locator("a").evaluate((a) => [...a.querySelectorAll("img")].filter((i) => i.alt).length);
  expect(name).toBe(1);
  expect(await tile.locator(".zone").evaluateAll((z) => z.every((e) => e.getAttribute("aria-hidden") === "true"))).toBe(true);
});

test("home: the first load fetches the front renders only; a tile's other images on its first pointer enter, all when idle", async ({ page, isMobile }) => {
  const reqs: string[] = [];
  page.on("request", (r) => { if (/render3d\//.test(r.url())) reqs.push(r.url()); });
  await page.goto("./");
  await expect(page.locator(".tile")).toHaveCount(9);
  const index = await page.evaluate(async () => (await fetch("data/index.json")).json());
  // the nine front renders come first, before any other tile image
  await expect.poll(() => reqs.filter((u) => /render3d\/thumb\.avif/.test(u)).length).toBe(9);
  const firstExtra = reqs.findIndex(extra);
  const fronts = reqs.map((u, i) => [u, i] as const).filter(([u]) => /render3d\/thumb\.avif/.test(u)).map(([, i]) => i);
  if (firstExtra >= 0) expect(Math.max(...fronts), "every front render before the first other image").toBeLessThan(firstExtra);
  if (isMobile) {
    // touch: no zones, nothing more loaded (no idle loading); a tap opens the board
    await page.waitForTimeout(2500);
    expect(reqs.filter(extra)).toEqual([]);
    expect(await page.locator(".tile img").count()).toBe(9);
    await page.locator(".tile a").first().tap();
    await expect(page).toHaveURL(new RegExp(`#/b/${index.boards[0].id}$`));
    return;
  }
  // desktop: when idle, every tile's three other images (27)
  await expect.poll(() => new Set(reqs.filter(extra)).size, { timeout: 15_000 }).toBe(27);
  await expect(page.locator(".tile img")).toHaveCount(36);
});

test("home: a tile's other images load on its first pointer enter (before the page is idle)", async ({ page, isMobile }) => {
  test.skip(isMobile, "phones have no hover");
  // idle never comes: requestIdleCallback held back, the fallback timer too long for the test
  await page.addInitScript(() => {
    (window as unknown as { requestIdleCallback: () => number }).requestIdleCallback = () => 0;
  });
  const reqs: string[] = [];
  page.on("request", (r) => { if (extra(r.url())) reqs.push(r.url()); });
  await page.goto("./");
  await expect(page.locator(".tile")).toHaveCount(9);
  await page.waitForTimeout(500);
  expect(reqs).toEqual([]);
  const tile = page.locator(".tile").nth(2);
  const id = (await tile.locator("strong").textContent())!;
  const box = (await tile.locator(".thumb").boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height * 0.75);
  await expect.poll(() => reqs.length).toBe(3);
  expect(reqs.every((u) => u.includes(`/boards/${id}/`))).toBe(true);
  await expect(tile).toHaveAttribute("data-zone", "pb");
});

test("home: a dot marks the hovered zone's corner, in the picture's margin (none without a hover, none on keyboard focus)", async ({ page, isMobile }) => {
  test.skip(isMobile, "phones have no hover");
  await page.goto("./");
  for (const theme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme: theme });
    await page.reload();
    const tile = page.locator(".tile").nth(2);
    await tile.scrollIntoViewIfNeeded();
    const dot = tile.locator(".zone-dot");
    await expect(dot).toHaveCount(0);
    const box = (await tile.locator(".thumb").boundingBox())!;
    const img = (await tile.locator('.thumb img[data-z="rf"]').boundingBox())!;
    for (const [z, fx, fy] of ZONES) {
      await page.mouse.move(box.x + fx * box.width, box.y + fy * box.height);
      await expect(dot, `${theme} ${z}`).toHaveCount(1);
      await expect(dot).toHaveAttribute("data-dot", z);
      const d = (await dot.boundingBox())!;
      const cx = d.x + d.width / 2, cy = d.y + d.height / 2;
      // in the hovered zone's corner: within 16 px of that corner of the picture ...
      const ex = fx < 0.5 ? box.x : box.x + box.width, ey = fy < 0.5 ? box.y : box.y + box.height;
      expect(Math.abs(cx - ex), `${theme} ${z} x`).toBeLessThan(16);
      expect(Math.abs(cy - ey), `${theme} ${z} y`).toBeLessThan(16);
      // ... and outside the image's box (the margin): never over the board
      const inside = d.x + d.width > img.x && d.x < img.x + img.width && d.y + d.height > img.y && d.y < img.y + img.height;
      expect(inside, `${theme} ${z} over the image`).toBe(false);
      // visible: the accent colour, not transparent
      expect(await dot.evaluate((e) => getComputedStyle(e).backgroundColor), `${theme} ${z}`).not.toMatch(/rgba\(0, 0, 0, 0\)|transparent/);
    }
    // leaving the picture: no dot; keyboard focus: no dot
    await page.mouse.move(box.x + box.width / 2, box.y + box.height + 30);
    await expect(dot).toHaveCount(0);
    await tile.locator("a").focus();
    await expect(dot).toHaveCount(0);
  }
});

test("home: the intro's hover sentence only where a pointer hovers; the dot inside the margin on a narrow mouse window", async ({ page, isMobile }) => {
  await page.goto("./");
  const intro = page.locator(".intro p");
  await expect(intro).toBeVisible();
  if (isMobile) { await expect(intro).not.toContainText("Point at a tile"); return; }
  await expect(intro).toContainText("Point at a tile");
  // 420 px window, mouse: ~194 px pictures (11.6 px margin): the dot still outside the image's box (site review 7, N3)
  await page.setViewportSize({ width: 420, height: 900 });
  const tile = page.locator(".tile").nth(1);
  await tile.scrollIntoViewIfNeeded();
  const box = (await tile.locator(".thumb").boundingBox())!;
  const img = (await tile.locator('.thumb img[data-z="rf"]').boundingBox())!;
  for (const [z, fx, fy] of ZONES) {
    await page.mouse.move(box.x + fx * box.width, box.y + fy * box.height);
    const d = (await tile.locator(".zone-dot").boundingBox())!;
    const inside = d.x + d.width > img.x && d.x < img.x + img.width && d.y + d.height > img.y && d.y < img.y + img.height;
    expect(inside, `${z}: the dot over the image's box (${JSON.stringify(d)} vs ${JSON.stringify(img)})`).toBe(false);
    expect(d.x >= box.x - 0.5 && d.y >= box.y - 0.5 && d.x + d.width <= box.x + box.width + 0.5 && d.y + d.height <= box.y + box.height + 0.5, `${z} inside the picture`).toBe(true);
  }
});
