// The site's smoke test: every page and tab loads without console errors; deep links restore the view state.
import { expect, test, type Page } from "@playwright/test";

const errors = (page: Page) => {
  const list: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") list.push(m.text()); });
  page.on("pageerror", (e) => list.push(String(e)));
  return list;
};

test("home lists the nine boards and the five pairs", async ({ page }) => {
  const errs = errors(page);
  await page.goto("./");
  await expect(page.locator(".tile")).toHaveCount(9);
  await expect(page.locator(".pairs li")).toHaveCount(5);
  await expect(page.getByText("Not affiliated with Seek Thermal.").first()).toBeVisible();
  expect(errs).toEqual([]);
});

// The owner, 2026-12-14: the hover photo at the render's scale. The photo is resampled into the render thumb's pixel box
// (index.json thumb_board_px = the board's box in both; the render = the site's 3D view since docs/SITE.md section 35,
// tools/site_shots.py): both images get the same screen box, the photo's own board (its alpha) lies at thumb_board_px
// and on the render's solid pixels; a 150-250 ms crossfade, none with prefers-reduced-motion.
test("home: the hover photo shows the board at the render's place and scale", async ({ page, isMobile }) => {
  test.skip(isMobile, "phones have no hover");
  const errs = errors(page);
  await page.goto("./");
  const index = await page.evaluate(async () => (await fetch("data/index.json")).json());
  const tiles = page.locator(".tile");
  await expect(tiles).toHaveCount(9);
  for (let i = 0; i < 9; i++) {
    const b = index.boards[i];
    expect(b.thumb_board_px, b.id).toHaveLength(4);
    const tile = tiles.nth(i);
    await tile.scrollIntoViewIfNeeded();
    await tile.locator("a").hover();
    const imgs = tile.locator(".thumb img");
    await expect(imgs.nth(0)).toHaveClass(/hide/);
    await expect(imgs.nth(1)).not.toHaveClass(/hide/);
    await expect.poll(() => imgs.nth(1).evaluate((e) => getComputedStyle(e).opacity)).toBe("1");
    const [r, p, on] = await imgs.evaluateAll(async (els) => {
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
        return { rect: [q.x, q.y, q.width, q.height], size: [c.width, c.height], box: [x0, y0, x1, y1], solid };
      }));
      const [a, b] = [res[0].solid, res[1].solid];
      let n = 0, both = 0;
      if (a.length === b.length) for (let k = 0; k < b.length; k++) if (b[k]) { n++; if (a[k]) both++; }
      const strip = ({ rect, size, box }: { rect: number[]; size: number[]; box: number[] }) => ({ rect, size, box });
      return [strip(res[0]), strip(res[1]), n ? both / n : 0] as const;
    });
    // the same pixel box, shown in the same screen box
    expect(p.size, b.id).toEqual(r.size);
    expect(p.size, b.id).toEqual(b.thumb_size);
    for (let k = 0; k < 4; k++) expect(Math.abs(p.rect[k] - r.rect[k]), `${b.id} screen box`).toBeLessThan(0.5);
    // the photo's board at the recorded board box (1 px: its anti-aliased edge)
    for (let k = 0; k < 4; k++) expect(Math.abs(p.box[k] - b.thumb_board_px[k]), `${b.id} board box`).toBeLessThanOrEqual(1.01);
    // ... and on the render's solid pixels (the render's drilled holes and edge pixels aside)
    expect(on, `${b.id}: the photo's board on the render's`).toBeGreaterThan(0.97);
    await page.mouse.move(0, 0);
  }
  const fade = await tiles.first().locator(".thumb img").first().evaluate((e) => parseFloat(getComputedStyle(e).transitionDuration));
  expect(fade).toBeGreaterThanOrEqual(0.15);
  expect(fade).toBeLessThanOrEqual(0.25);
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(await tiles.first().locator(".thumb img").first().evaluate((e) => parseFloat(getComputedStyle(e).transitionDuration))).toBe(0);
  expect(errs).toEqual([]);
});

for (const board of ["Nano_PCB5070_REV_8", "S304_Nano_27FPS", "Mosaic_PCB604_REV_B"]) {
  test(`${board}: every tab loads`, async ({ page }) => {
    const errs = errors(page);
    for (const tab of ["", "/layers", "/boardview", "/schematic", "/downloads", "/3d"]) {
      await page.goto(`./#/b/${board}${tab}`);
      await expect(page.locator("h1")).toHaveText(board);
      await expect(page.locator('.tabs a[aria-current="page"]')).toHaveCount(1);
    }
    expect(errs).toEqual([]);
  });
}

test("a layers deep link restores layer, mode and side", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/layers?l=In2.Cu&m=render&side=bottom");
  const copper = page.locator("fieldset", { has: page.locator("legend", { hasText: "Copper" }) });
  await expect(copper.getByRole("button", { name: /In2\.Cu/ })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "KiCad", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "bottom", exact: true })).toHaveAttribute("aria-pressed", "true");
  const st = await page.evaluate(() => (window as unknown as { __site: { query: Record<string, string> } }).__site.query);
  expect(st.l).toBe("In2.Cu");
});

test("downloads: the board zip, the whole release and the site data zip", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/downloads");
  const tag = await page.evaluate(async () => (await (await fetch("data/index.json")).json()).release.tag);
  await expect(page.locator(".downloads a", { hasText: `site-data-${tag}.zip` })).toHaveAttribute("href", new RegExp(`/releases/download/${tag}/site-data-${tag}\\.zip$`));
  await expect(page.locator(".downloads a", { hasText: `-${tag}-Nano_PCB5070_REV_8.zip` })).toBeVisible();
  await expect(page.locator(".downloads .error")).toHaveCount(0);
});

test("a pair page shows the connector join map", async ({ page }) => {
  await page.goto("./#/pair/S304_Nano_27FPS+Nano_PCB5070_REV_8");
  await expect(page.locator("table.join tbody tr")).toHaveCount(24);
});

test("layers: the X-ray group (X-ray 1 raw + renders) and the photos on their own", async ({ page }) => {
  const errs = errors(page);
  await page.goto("./#/b/S304_Nano_27FPS/layers");
  const xr = page.locator("fieldset", { has: page.locator("legend", { hasText: "X-ray" }) });
  await expect(xr.getByRole("button")).toHaveCount(4);
  await expect(xr.getByRole("button").first()).toContainText("X-ray 1 raw");
  const photos = page.locator("fieldset", { has: page.locator("legend", { hasText: "Photos" }) });
  await expect(photos.getByRole("button", { name: /B\.Mask/ })).toBeVisible();
  await photos.getByRole("button", { name: /B\.Mask/ }).click();
  await expect(page.locator(".lv-info")).toContainText("B.Mask");
  const st = await page.evaluate(() => (window as unknown as { __site: { query: Record<string, string> } }).__site.query);
  expect(st.l).toBe("photo:B.Mask");
  expect(errs).toEqual([]);
});

test("layers: rotation and flips from the URL, reset", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/layers?l=F.Cu&rot=90&fh=1&fv=1");
  await expect(page.locator(".lv-info")).toContainText("rotated 90°");
  await expect(page.locator(".lv-info")).toContainText("flipped left-right");
  await expect(page.locator(".lv-info")).toContainText("flipped up-down");
  await page.getByRole("button", { name: "reset" }).click();
  await expect(page.locator(".lv-info")).not.toContainText("rotated");
  const st = await page.evaluate(() => (window as unknown as { __site: { query: Record<string, string> } }).__site.query);
  expect(st.rot).toBeUndefined();
  expect(st.fh).toBeUndefined();
});

test("boardview: orientation goes in through the URL and comes back", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/boardview?rot=90&fh=1");
  await expect(page.locator("iframe")).toHaveAttribute("src", /#rot=90&fh=1/);
  const f = page.frameLocator("iframe");
  await expect(f.locator("#rotv")).toHaveText("90°");
  await f.locator("#bRr").click();
  await expect.poll(async () => page.evaluate(() => (window as unknown as { __site: { query: Record<string, string> } }).__site.query.rot)).toBe("180");
});

test("3D: the board surface choice is in the URL; two choices, old skin links fall back to the 3D render", async ({ page }) => {
  const errs = errors(page);
  await page.goto("./#/b/S304_Nano_27FPS/3d?skin=photo");
  await expect(page.getByRole("button", { name: "photos", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("group", { name: "Board surface" }).getByRole("button")).toHaveCount(2);
  await expect(page.getByRole("button", { name: "KiCad", exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "3D render", exact: true }).click();
  const st = await page.evaluate(() => (window as unknown as { __site: { query: Record<string, string> } }).__site.query);
  expect(st.skin).toBeUndefined();
  for (const old of ["kicad", "measured"]) {
    await page.goto(`./#/b/S304_Nano_27FPS/3d?skin=${old}&o=${old}`);
    await expect(page.getByRole("button", { name: "3D render", exact: true })).toHaveAttribute("aria-pressed", "true");
  }
  expect(errs).toEqual([]);
});

// ---- phase B: the layers viewer
type LayersHook = { screenOf: (x: number, y: number) => [number, number]; describeAt: (X: number, Y: number) => string | null; ready: boolean;
  drawn: string[] };
const site = (page: Page) => page.evaluate(() => (window as unknown as { __site: { query: Record<string, string> } }).__site.query);

test("layers B: a net deep link selects it and lists its pads", async ({ page }) => {
  const errs = errors(page);
  await page.goto("./#/b/Mosaic_PCB604_REV_B/layers?l=F.Cu&net=GND");
  await page.waitForFunction(() => (window as unknown as { __layers?: LayersHook }).__layers?.ready);
  await expect(page.locator(".lv-sel h3").first()).toHaveText("Net GND");
  await expect(page.locator(".lv-pins li").first()).toBeVisible();
  expect(errs).toEqual([]);
});

test("layers B: search a part", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/layers");
  await page.getByLabel("Search parts and nets").fill("U2");
  await page.getByLabel("Search parts and nets").press("Enter");
  await expect(page.locator(".lv-sel h3").first()).toContainText("U2");
  expect((await site(page)).part).toBe("U2");
});

for (const orient of ["", "&rot=90&fh=1", "&side=bottom&rot=37"]) {
  test(`layers B: clicking a pad picks its net (orientation '${orient}')`, async ({ page }) => {
    await page.goto(`./#/b/Nano_PCB5070_REV_8/layers?l=F.Cu&m=render${orient}`);
    await page.waitForFunction(() => (window as unknown as { __layers?: LayersHook }).__layers?.ready);
    // C26 pad 1 on F.Cu (a 0402 capacitor): its centre from geometry.json
    const geo = await page.evaluate(async () => (await fetch("data/boards/Nano_PCB5070_REV_8/geometry.json")).json());
    const fi = geo.footprints.findIndex((f: { ref: string }) => f.ref === "C26");
    const pad = geo.pads[geo.footprints[fi].pads[0]];
    const [X, Y] = await page.evaluate(([x, y]) => (window as unknown as { __layers: LayersHook }).__layers.screenOf(x, y),
      [pad.at[0] / 1000, pad.at[1] / 1000]);
    const box = (await page.locator(".lv-view").boundingBox())!;
    await page.mouse.click(box.x + X, box.y + Y);
    await expect.poll(async () => (await site(page)).part).toBe("C26");
    expect((await site(page)).net).toBe(geo.nets[pad.net]);
  });
}

test("layers B: at 90 degrees, flip left-right mirrors the picture left-right (screen x), not up-down", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/layers?l=F.Cu&m=render&rot=90");
  await page.waitForFunction(() => (window as unknown as { __layers?: LayersHook }).__layers?.ready);
  const geo = await page.evaluate(async () => (await fetch("data/boards/Nano_PCB5070_REV_8/geometry.json")).json());
  const pad = geo.pads[geo.footprints[geo.footprints.findIndex((f: { ref: string }) => f.ref === "C26")].pads[0]];
  const at = [pad.at[0] / 1000, pad.at[1] / 1000];
  const s1 = await page.evaluate(([x, y]) => (window as unknown as { __layers: LayersHook }).__layers.screenOf(x, y), at);
  const box = (await page.locator(".lv-view").boundingBox())!;
  await page.getByRole("button", { name: "⇆" }).click();
  await expect.poll(async () => (await site(page)).fh).toBe("1");
  const s2 = await page.evaluate(([x, y]) => (window as unknown as { __layers: LayersHook }).__layers.screenOf(x, y), at);
  expect(Math.abs(s2[0] - (box.width - s1[0]))).toBeLessThan(2);
  expect(Math.abs(s2[1] - s1[1])).toBeLessThan(2);
});

// ---- phase C: schematic, layer stack, pairs
type SchHook = { screenOf: (x: number, y: number) => [number, number]; sheet: number };

test("schematic: a part deep link opens its sheet and panel; search", async ({ page }) => {
  const errs = errors(page);
  await page.goto("./#/b/Nano_PCB5070_REV_8/schematic?part=U2");
  await expect(page.locator(".lv-sel h3").first()).toContainText("U2");
  await expect(page.locator(".sch-stage img")).toBeVisible();
  await page.getByLabel("Search the schematic").fill("U7");
  await page.getByLabel("Search the schematic").press("Enter");
  await expect.poll(async () => (await site(page)).part).toBe("U7");
  expect(errs).toEqual([]);
});

test("schematic: a net from Layers is highlighted; clicking a pin picks its net", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/schematic?net=VBUS");
  await expect(page.locator(".lv-sel h3").first()).toHaveText("Net VBUS");
  await expect(page.locator(".sch-net").first()).toBeAttached();
  const data = await page.evaluate(async () => (await fetch("data/boards/Nano_PCB5070_REV_8/schematic/schematic.json")).json());
  const sheet = await page.evaluate(() => (window as unknown as { __sch: SchHook }).__sch.sheet);
  const sym = data.symbols.find((s: { s: number; ref: string; pins: { net: string }[] }) => s.s === sheet && /^R\d/.test(s.ref) && s.pins.every((q) => q.net));
  const pin = sym.pins[0];
  const [X, Y] = await page.evaluate(([x, y]) => (window as unknown as { __sch: SchHook }).__sch.screenOf(x, y), [pin.x, pin.y]);
  const box = (await page.locator(".sch-view").boundingBox())!;
  await page.mouse.click(box.x + X, box.y + Y);
  await expect.poll(async () => (await site(page)).part).toBe(sym.ref);
  expect((await site(page)).net).toBeTruthy();
});

test("layers -> schematic cross-probe link", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/layers?part=U7");
  await page.getByRole("link", { name: "in the schematic" }).click();
  await expect(page).toHaveURL(/schematic\?part=U7/);
  await expect(page.locator(".lv-sel h3").first()).toContainText("U7");
});

test("3D layer stack: loads, the pull-apart slider is in the URL", async ({ page }) => {
  const errs = errors(page);
  await page.goto("./#/b/S304_Nano_27FPS/3d?stack=1");
  await expect(page.locator(".m3d-view canvas:not(.axis-gizmo)")).toBeVisible();
  await page.locator(".m3d-bar input[type=range]").fill("90");
  await expect.poll(async () => (await site(page)).ex).toBe("90");
  await page.getByLabel("photos on the layers").check();
  await expect.poll(async () => (await site(page)).sp).toBe("1");
  expect(errs).toEqual([]);
});

test("pair: a join row selects the pin on both boards and in the schematic", async ({ page }) => {
  const errs = errors(page);
  await page.goto("./#/pair/S304_Nano_27FPS+Nano_PCB5070_REV_8");
  await page.locator("table.join tbody tr").first().click();
  await expect.poll(async () => (await site(page)).jp).toBe("1");
  await expect(page.locator("table.join tr.sel")).toHaveCount(1);
  await expect(page.locator(".mini p").first()).toContainText("P3.1");
  await expect(page.locator(".mini p").nth(1)).toContainText("J3.23");
  expect((await site(page)).part).toBe("S_P3");
  await expect(page.locator(".sch .lv-sel")).toContainText("S_P3");
  expect(errs).toEqual([]);
});

test("layers B: 150 rotation-slider steps keep the WebGL contexts (picking still works)", async ({ page }) => {
  const warn: string[] = [];
  page.on("console", (m) => { if (/WebGL contexts|CONTEXT_LOST/i.test(m.text())) warn.push(m.text()); });
  await page.goto("./#/b/Nano_PCB5070_REV_8/layers?l=F.Cu&m=render");
  await page.waitForFunction(() => (window as unknown as { __layers?: LayersHook }).__layers?.ready);
  const slider = page.locator("label.slider", { hasText: "rotation" }).locator("input");
  for (let i = 1; i <= 150; i++) await slider.fill(String((i * 7) % 360));
  await expect.poll(async () => (await site(page)).rot).toBe(String((150 * 7) % 360));
  const geo = await page.evaluate(async () => (await fetch("data/boards/Nano_PCB5070_REV_8/geometry.json")).json());
  const pad = geo.pads[geo.footprints[geo.footprints.findIndex((f: { ref: string }) => f.ref === "C26")].pads[0]];
  await page.waitForTimeout(500);
  const got = await page.evaluate(([x, y]) => {
    const h = (window as unknown as { __layers: LayersHook }).__layers;
    const [X, Y] = h.screenOf(x, y);
    return h.describeAt(X, Y);
  }, [pad.at[0] / 1000, pad.at[1] / 1000]);
  expect(got).toContain("C26.");
  const lost = await page.evaluate(() => [...document.querySelectorAll(".lv-deck canvas")].some((c) => (c as HTMLCanvasElement).getContext("webgl2")?.isContextLost()));
  expect(lost).toBe(false);
  expect(warn).toEqual([]);
});

test("layers B: search with no match says so", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/layers");
  await page.getByLabel("Search parts and nets").fill("zzzz-nothing");
  await page.getByLabel("Search parts and nets").press("Enter");
  await expect(page.getByRole("status")).toContainText("Nothing on Nano_PCB5070_REV_8 matches");
});

test("3D -> schematic / Layers links on a picked part", async ({ page }) => {
  await page.goto("./#/b/Mosaic_PCB604_REV_B/3d?part=U2");
  // phones get a "Load the 3D model" gate first
  if (test.info().project.name === "mobile") await page.getByRole("button", { name: /Load the 3D model/ }).click();
  await expect(page.locator(".m3d-pick")).toContainText("U2", { timeout: 30000 });
  await page.locator(".m3d-pick").getByRole("link", { name: "in the schematic" }).click();
  await expect(page).toHaveURL(/schematic\?part=U2/);
  await expect(page.locator(".lv-sel h3").first()).toContainText("U2");
});

test("viewers release their WebGL contexts: 10 Layers / 3D visits, no 'too many contexts'", async ({ page }) => {
  const warn: string[] = [];
  page.on("console", (m) => { if (/Too many active WebGL contexts/i.test(m.text())) warn.push(m.text()); });
  for (let i = 0; i < 10; i++) {
    await page.goto(`./#/b/Nano_PCB5070_REV_8/layers?i=${i}`);
    await page.waitForFunction(() => (window as unknown as { __layers?: LayersHook }).__layers?.ready);
    await page.goto(`./#/b/Nano_PCB5070_REV_8?i=${i}`);
    await page.goto(`./#/b/Nano_PCB5070_REV_8/3d?stack=1&i=${i}`);
    await expect(page.locator(".m3d-view canvas:not(.axis-gizmo)")).toBeVisible();
    await page.goto(`./#/b/Nano_PCB5070_REV_8?j=${i}`);
  }
  expect(warn).toEqual([]);
});

test("3D layer stack: the pull-apart slider moves the planes without drawing them again", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/3d?stack=1");
  await page.waitForFunction(() => ((window as unknown as { __stack?: { paints: number } }).__stack?.paints ?? 0) > 0);
  const before = await page.evaluate(() => (window as unknown as { __stack: { paints: number } }).__stack.paints);
  const slider = page.locator(".m3d-bar input[type=range]");
  for (let i = 0; i < 30; i++) await slider.fill(String(20 + i * 2));
  await expect.poll(async () => (await site(page)).ex).toBe("78");
  expect(await page.evaluate(() => (window as unknown as { __stack: { paints: number } }).__stack.paints)).toBe(before);
});

test("schematic: a click on another unit's pin stays on the sheet clicked", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/schematic?part=U7");
  await expect(page.locator(".lv-sel h3").first()).toContainText("U7");
  const sheet = await page.evaluate(() => (window as unknown as { __sch: SchHook }).__sch.sheet);
  const data = await page.evaluate(async () => (await fetch("data/boards/Nano_PCB5070_REV_8/schematic/schematic.json")).json());
  type Sym = { s: number; ref: string; unit: number; pins: { num: string; net: string; x: number; y: number }[] };
  // a unit of a multi-unit part on this sheet that is not the part's first unit
  const sym = (data.symbols as Sym[]).find((s) => s.s === sheet && s.ref === "U2" && (data.symbols as Sym[]).find((t) => t.ref === "U2")!.s !== sheet);
  expect(sym).toBeTruthy();
  const pin = sym!.pins.find((q) => q.net)!;
  // the same arrival (no sheet in the URL), the camera on that pin
  await page.goto(`./#/b/Nano_PCB5070_REV_8/schematic?part=U7&z=12&cx=${pin.x}&cy=${pin.y}`);
  await expect.poll(() => page.evaluate(() => (window as unknown as { __sch?: SchHook }).__sch?.sheet)).toBe(sheet);
  const [X, Y] = await page.evaluate(([x, y]) => (window as unknown as { __sch: SchHook }).__sch.screenOf(x, y), [pin.x, pin.y]);
  const box = (await page.locator(".sch-view").boundingBox())!;
  await page.mouse.click(box.x + X, box.y + Y);
  await expect.poll(async () => (await site(page)).part).toBe("U2");
  expect(Number((await site(page)).sheet)).toBe(sheet);
  expect(await page.evaluate(() => (window as unknown as { __sch: SchHook }).__sch.sheet)).toBe(sheet);
});

test("schematic: a sheet opened right after a zoom gets no camera from the sheet before (site review 6, S1)", async ({ page }) => {
  const errs = errors(page);
  await page.goto("./#/b/Mosaic_PCB604_REV_B/schematic");
  await expect.poll(() => schSheet(page)).toBe(0);
  const data = await (await page.request.get("data/boards/Mosaic_PCB604_REV_B/schematic/schematic.json")).json();
  const blk = (data.blocks as Block[]).find((b) => b.s === 0 && b.name === "Power")!;
  const [X, Y] = await schPoint(page, blk.x + blk.w / 2, blk.y + blk.h / 2);
  await page.mouse.move(X, Y);
  await page.mouse.wheel(0, -240);                                   // a zoom, its URL write still pending (350 ms)
  const [X2, Y2] = await schPoint(page, blk.x + blk.w / 2, blk.y + blk.h / 2);
  await page.mouse.click(X2, Y2);
  await expect.poll(() => schSheet(page)).toBe(blk.n);
  await page.waitForTimeout(700);                                    // past the old write's time
  const q = await site(page);
  expect(q.sheet).toBe(String(blk.n));
  expect([q.z, q.cx, q.cy]).toEqual([undefined, undefined, undefined]);
  // the breadcrumb: the same, the other way
  await page.mouse.move(X2, Y2);
  await page.mouse.wheel(0, -240);
  await page.getByRole("navigation", { name: "Sheet path" }).getByRole("button", { name: "root" }).click();
  await expect.poll(() => schSheet(page)).toBe(0);
  await page.waitForTimeout(700);
  const q2 = await site(page);
  expect([q2.sheet, q2.z, q2.cx, q2.cy]).toEqual(["0", undefined, undefined, undefined]);
  expect(errs).toEqual([]);
});

test("pair on phones: the two board previews never make the page wider than the screen (site review 6, S2)", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (let i = 0; i < 6; i++) {
    await page.goto(`./?n=${i}#/pair/S304_Nano_27FPS+Nano_PCB5070_REV_8`);
    // both previews drawn (a drawn canvas has its CSS size set)
    await expect.poll(() => page.locator(".mini-view canvas").evaluateAll((cs) => cs.filter((c) => (c as HTMLElement).style.width).length)).toBe(2);
    const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    expect(sw, `load ${i}`).toBeLessThanOrEqual(cw);
  }
});

test("overview: a photo of the original opens its own Photos entry in Layers (the photo alone, no KiCad drawing)", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8");
  const link = page.locator(".photostrip a").first();
  await expect(link).toHaveAttribute("href", /#\/b\/Nano_PCB5070_REV_8\/layers\?l=photo(%3A|:)F\.Cu$/);
  await link.click();
  await page.waitForFunction(() => (window as unknown as { __layers?: { ready: boolean } }).__layers?.ready);
  await expect.poll(async () => (await site(page)).l).toBe("photo:F.Cu");
  const show = page.getByRole("group", { name: "Show" });
  await expect(show.getByRole("button", { name: "photo", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(show.getByRole("button", { name: "KiCad", exact: true })).toBeDisabled();
  // an X-ray in the strip opens its X-ray entry
  await page.goto("./#/b/S304_Nano_27FPS");
  const xr = page.locator(".photostrip a", { hasText: "X-ray 2 global" });
  await expect(xr).toHaveAttribute("href", /l=photo(%3A|:)X-ray_2_global$/);
});

test("pair: each board preview links to its board at the joined pin", async ({ page }) => {
  await page.goto("./#/pair/S304_Nano_27FPS+Nano_PCB5070_REV_8?jp=1");
  const link = page.locator(".mini").nth(1).getByRole("link", { name: "in Layers" });
  await expect(link).toHaveAttribute("href", /#\/b\/Nano_PCB5070_REV_8\/layers\?part=J3&pin=23&net=PCLK/);
});

// ---- the hierarchy: sheet blocks open their sheets (docs/SITE.md section 31)
type Block = { s: number; n: number; name: string; x: number; y: number; w: number; h: number;
               pins: { name: string; x: number; y: number; net: string }[] };
const schSheet = (page: Page) => page.evaluate(() => (window as unknown as { __sch?: SchHook }).__sch?.sheet);
/** the screen point (page coordinates) of a sheet point (mm) on the schematic shown */
async function schPoint(page: Page, x: number, y: number): Promise<[number, number]> {
  const [X, Y] = await page.evaluate(([px, py]) => (window as unknown as { __sch: SchHook }).__sch.screenOf(px, py), [x, y]);
  const box = (await page.locator(".sch-view").boundingBox())!;
  return [box.x + X, box.y + Y];
}

test("schematic: a root sheet block opens its sheet (hover, click, back / forward, breadcrumb, keyboard)", async ({ page }) => {
  const errs = errors(page);
  await page.goto("./#/b/Mosaic_PCB604_REV_B/schematic");
  await expect.poll(() => schSheet(page)).toBe(0);
  const data = await (await page.request.get("data/boards/Mosaic_PCB604_REV_B/schematic/schematic.json")).json();
  const blk = (data.blocks as Block[]).find((b) => b.s === 0 && b.name === "Power")!;
  expect(data.sheets.find((s: { n: number }) => s.n === blk.n).path).toBe("/Power/");
  await expect(page.locator(".sch-crumbs")).toHaveCount(0);           // the root has nothing above it
  // hover: the pointer and the outline
  const [X, Y] = await schPoint(page, blk.x + blk.w / 2, blk.y + blk.h / 2);
  await page.mouse.move(X, Y);
  await expect(page.locator(".sch-block.on")).toHaveCount(1);
  expect(await page.locator(".sch-view").evaluate((el) => getComputedStyle(el).cursor)).toBe("pointer");
  await expect(page.locator(".sch-view .lv-info")).toContainText("Power: click to open");
  // click: the sheet opens, in the URL
  await page.mouse.click(X, Y);
  await expect.poll(async () => (await site(page)).sheet).toBe(String(blk.n));
  await expect.poll(() => schSheet(page)).toBe(blk.n);
  const crumbs = page.getByRole("navigation", { name: "Sheet path" });
  await expect(crumbs).toContainText("root");
  await expect(crumbs.locator('[aria-current="page"]')).toHaveText("Power");
  // back / forward
  await page.goBack();
  await expect.poll(() => schSheet(page)).toBe(0);
  await page.goForward();
  await expect.poll(() => schSheet(page)).toBe(blk.n);
  // the breadcrumb goes up
  await crumbs.getByRole("button", { name: "root" }).click();
  await expect.poll(async () => (await site(page)).sheet).toBe("0");
  await expect.poll(() => schSheet(page)).toBe(0);
  // the keyboard: a focused block opens with Enter
  const mcu = (data.blocks as Block[]).find((b) => b.s === 0 && b.name === "MCU")!;
  await page.locator('.sch-over [aria-label="Open sheet MCU"]').focus();
  await expect(page.locator(".sch-block.on")).toHaveCount(1);
  await page.keyboard.press("Enter");
  await expect.poll(() => schSheet(page)).toBe(mcu.n);
  expect(errs).toEqual([]);
});

test("pair schematic: the root's board block, then its sub-sheet block; the breadcrumb goes back", async ({ page }) => {
  const errs = errors(page);
  await page.goto("./#/pair/S304_Nano_27FPS+Nano_PCB5070_REV_8");
  await page.locator(".sch-view").scrollIntoViewIfNeeded();
  await expect.poll(() => schSheet(page)).toBe(0);
  const data = await (await page.request.get("data/pairs/S304_Nano_27FPS-Nano_PCB5070_REV_8/schematic/schematic.json")).json();
  const board = (data.blocks as Block[]).find((b) => b.s === 0 && b.name === "Nano_PCB5070_REV_8")!;
  let [X, Y] = await schPoint(page, board.x + board.w / 2, board.y + board.h / 2);
  await page.mouse.click(X, Y);
  await expect.poll(() => schSheet(page)).toBe(board.n);
  const power = (data.blocks as Block[]).find((b) => b.s === board.n && b.name === "Power")!;
  [X, Y] = await schPoint(page, power.x + power.w / 2, power.y + power.h / 2);
  await page.mouse.click(X, Y);
  await expect.poll(() => schSheet(page)).toBe(power.n);
  expect(data.sheets.find((s: { n: number }) => s.n === power.n).path).toBe("/Nano_PCB5070_REV_8/Power/");
  const crumbs = page.getByRole("navigation", { name: "Sheet path" });
  await expect(crumbs).toHaveText(/root\s*›\s*Nano_PCB5070_REV_8\s*›\s*Power/);
  await crumbs.getByRole("button", { name: "Nano_PCB5070_REV_8" }).click();
  await expect.poll(() => schSheet(page)).toBe(board.n);
  await page.goBack();
  await expect.poll(() => schSheet(page)).toBe(power.n);
  expect(errs).toEqual([]);
});

test("schematic: a sheet pin click selects its net (a pin put into the data), not the block", async ({ page }) => {
  // no hierarchy of the project has sheet pins (the sheets join by global labels): one is added to Mosaic's Power block
  let net = "";
  await page.route("**/boards/Mosaic_PCB604_REV_B/schematic/schematic.json", async (route) => {
    const res = await route.fetch();
    const j = await res.json();
    const b = (j.blocks as Block[]).find((x) => x.s === 0 && x.name === "Power")!;
    net = (j.wires as { s: number; net: string }[]).find((w) => w.s === b.n && w.net === "GND")!.net;
    b.pins.push({ name: "GND", x: b.x, y: b.y + 5.08, net });
    await route.fulfill({ response: res, json: j });
  });
  await page.goto("./#/b/Mosaic_PCB604_REV_B/schematic");
  await expect.poll(() => schSheet(page)).toBe(0);
  const data = await (await page.request.get("data/boards/Mosaic_PCB604_REV_B/schematic/schematic.json")).json();
  const b = (data.blocks as Block[]).find((x) => x.s === 0 && x.name === "Power")!;
  const [X, Y] = await schPoint(page, b.x, b.y + 5.08);
  await page.mouse.click(X, Y);
  await expect.poll(async () => (await site(page)).net).toBe("GND");
  expect((await site(page)).sheet).toBe("0");
  expect(await schSheet(page)).toBe(0);
  await expect(page.locator(".lv-sel h3").first()).toHaveText("Net GND");
  await expect(page.locator(".sch-over circle.sch-pin")).not.toHaveCount(0);
  await expect(page.locator(".sch-netblock").first()).toBeAttached();   // the blocks leading to the net
  expect(net).toBe("GND");
});

// ---- the small leftovers of the reviews (cp4 N1 / N2, cp2 N1)
test("schematic: long net names in the pin table wrap inside the panel (desktop and 390 px)", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/schematic?part=U2&pin=F1");
  const pins = page.locator(".sch .lv-sel .pins");
  await expect(pins).toContainText("unconnected-(U2D-USB0_ID-PadF1)");
  await expect(pins).toContainText("/USB/USB0_DM");
  const overflow = () => page.evaluate(() => {
    const sel = document.querySelector(".sch .lv-sel") as HTMLElement;
    const right = sel.getBoundingClientRect().left + sel.clientLeft + sel.clientWidth;
    const cells = [...sel.querySelectorAll(".pins td")].filter((td) => td.getBoundingClientRect().right > right + 0.5).map((td) => td.textContent);
    return { scroll: sel.scrollWidth - sel.clientWidth, cells };
  });
  expect(await overflow()).toEqual({ scroll: 0, cells: [] });
  await page.setViewportSize({ width: 390, height: 844 });
  await expect.poll(async () => (await overflow()).cells).toEqual([]);
  expect((await overflow()).scroll).toBe(0);
});

type StackHook = { paints: number; extent?: () => number };
test("3D layer stack: the whole stack stays in view at every pull-apart position (no new drawing)", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/3d?stack=1&ex=0");
  await page.waitForFunction(() => { const h = (window as unknown as { __stack?: StackHook }).__stack; return !!h?.extent && h.paints > 0; });
  const hook = () => page.evaluate(() => { const h = (window as unknown as { __stack: StackHook }).__stack; return { paints: h.paints, extent: h.extent!() }; });
  await expect.poll(async () => (await hook()).extent).toBeLessThanOrEqual(1);
  const first = await hook();
  const slider = page.locator(".m3d-bar input[type=range]");
  for (const v of ["25", "50", "75", "100"]) {
    await slider.fill(v);
    await expect.poll(async () => (await site(page)).ex).toBe(v);
    const h = await hook();
    expect(h.extent).toBeLessThanOrEqual(1);
    expect(h.extent).toBeGreaterThan(0.5);        // fitted, not just far away
    expect(h.paints).toBe(first.paints);
  }
});

test("layers: art.json is fetched only once a mask / silk / paste / fab layer is drawn", async ({ page }) => {
  const art: string[] = [];
  page.on("request", (r) => { if (r.url().includes("/art.json")) art.push(r.url()); });
  await page.goto("./#/b/Nano_PCB5070_REV_8/layers");
  await page.waitForFunction(() => (window as unknown as { __layers?: LayersHook }).__layers?.ready);
  const mask = page.locator("fieldset", { has: page.locator("legend", { hasText: "Solder mask" }) });
  // the mask layers are offered for drawing before art.json is there
  await expect(mask.getByRole("button", { name: "also draw F.Mask" })).toBeVisible();
  await page.waitForTimeout(300);
  expect(art).toEqual([]);
  await mask.getByRole("button", { name: "F.Mask", exact: true }).click();
  await expect.poll(() => art.length).toBe(1);
  await expect.poll(() => page.evaluate(() => (window as unknown as { __layers: LayersHook }).__layers.drawn)).toContain("a-F.Mask");
  expect((await site(page)).l).toBe("F.Mask");
});

// ---- layout (docs/SITE.md section 29): full width, collapsible panels, full screen, the theme, no page scroll
const desktopOnly = () => test.skip(test.info().project.name === "mobile", "desktop layout");
const viewBox = async (page: Page, sel: string) => (await page.locator(sel).first().boundingBox())!;

test("layout: the viewer tabs use the full width at 1920 px, the text pages keep theirs", async ({ page }) => {
  desktopOnly();
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto("./#/b/Nano_PCB5070_REV_8/schematic");
  await expect(page.locator(".sch-stage img")).toBeVisible();
  expect((await viewBox(page, ".main")).width).toBeGreaterThan(1880);
  // before: the 1600 px frame left the drawing ~1060 px
  expect((await viewBox(page, ".sch-view")).width).toBeGreaterThan(1300);
  await page.goto("./#/b/Nano_PCB5070_REV_8/layers");
  expect((await viewBox(page, ".lv-view")).width).toBeGreaterThan(1300);
  await page.goto("./#/b/Nano_PCB5070_REV_8/boardview");
  expect((await viewBox(page, ".bv-box iframe")).width).toBeGreaterThan(1850);
  await page.goto("./#/b/Nano_PCB5070_REV_8");
  await expect(page.locator(".renders img").first()).toBeVisible();
  expect((await viewBox(page, ".readable")).width).toBeLessThanOrEqual(1564);
  await page.goto("./");
  await expect(page.locator(".tile")).toHaveCount(9);
  expect((await viewBox(page, ".main")).width).toBeLessThanOrEqual(1180);
});

test("panels: collapsing a side panel widens the viewer and fits it again; the state is kept on reload", async ({ page }) => {
  desktopOnly();
  const meta = await (await page.request.get("data/boards/Nano_PCB5070_REV_8/board.json")).json();
  const [, , bw, bh] = meta.frame.box_mm as number[];
  const mm = (meta.frame.margin_mil * 25.4) / 1000;
  await page.goto("./#/b/Nano_PCB5070_REV_8/layers?l=F.Cu&m=render");
  await page.waitForFunction(() => (window as unknown as { __layers?: LayersHook }).__layers?.ready);
  const w0 = (await viewBox(page, ".lv-view")).width;
  await page.getByRole("button", { name: "Hide the Layers panel" }).click();
  await expect.poll(async () => (await viewBox(page, ".lv-view")).width).toBeGreaterThan(w0 + 200);
  const box = await viewBox(page, ".lv-view");
  // the decks follow the new size (their canvases) and the board is fitted to it again
  await expect.poll(() => page.evaluate(() => [...document.querySelectorAll(".lv-deck canvas")].map((c) => Math.round((c as HTMLCanvasElement).clientWidth))))
    .toEqual([Math.round(box.width), Math.round(box.width), Math.round(box.width)]);
  const centre = await page.evaluate(([x, y]) => (window as unknown as { __layers: LayersHook }).__layers.screenOf(x, y), [bw / 2 - mm, bh / 2 - mm]);
  expect(Math.abs(centre[0] - box.width / 2)).toBeLessThan(2);
  expect(Math.abs(centre[1] - box.height / 2)).toBeLessThan(2);
  // picking still lands on the drawing (C26 pad 1)
  const geo = await (await page.request.get("data/boards/Nano_PCB5070_REV_8/geometry.json")).json();
  const pad = geo.pads[geo.footprints[geo.footprints.findIndex((f: { ref: string }) => f.ref === "C26")].pads[0]];
  await page.waitForTimeout(300);
  expect(await page.evaluate(([x, y]) => { const h = (window as unknown as { __layers: LayersHook }).__layers; const [X, Y] = h.screenOf(x, y); return h.describeAt(X, Y); },
    [pad.at[0] / 1000, pad.at[1] / 1000])).toContain("C26.");
  // the right panel too; both remembered on this device
  await page.getByRole("button", { name: "Hide the Selection panel" }).click();
  await expect.poll(async () => (await viewBox(page, ".lv-view")).width).toBeGreaterThan(box.width + 200);
  await page.reload();
  await expect(page.getByRole("button", { name: "Show the Layers panel" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Show the Selection panel" })).toBeVisible();
  await expect(page.locator(".lv-panel")).toBeHidden();
  await page.getByRole("button", { name: "Show the Layers panel" }).click();
  await expect(page.locator(".lv-panel")).toBeVisible();
  // the side key is Space now (F is full screen)
  await page.locator(".lv-view").focus();
  await page.keyboard.press("Space");
  await expect.poll(async () => (await site(page)).side).toBe("bottom");
  // the schematic: its own panel kinds, the sheet fitted again
  await page.goto("./#/b/Nano_PCB5070_REV_8/schematic");
  await expect(page.locator(".sch-stage img")).toBeVisible();
  const s0 = (await viewBox(page, ".sch-view")).width;
  await page.getByRole("button", { name: "Hide the Selection panel" }).click();
  await expect.poll(async () => (await viewBox(page, ".sch-view")).width).toBeGreaterThan(s0 + 200);
  const sb = await viewBox(page, ".sch-view");
  const data = await (await page.request.get("data/boards/Nano_PCB5070_REV_8/schematic/schematic.json")).json();
  const sn = await page.evaluate(() => (window as unknown as { __sch: SchHook }).__sch.sheet);
  const sh = data.sheets.find((s: { n: number }) => s.n === sn);
  await expect.poll(async () => {
    const c = await page.evaluate(([x, y]) => (window as unknown as { __sch: SchHook }).__sch.screenOf(x, y), [sh.w / 2, sh.h / 2]);
    return Math.round(Math.abs(c[0] - sb.width / 2) + Math.abs(c[1] - sb.height / 2));
  }).toBeLessThan(3);
});

test("panels: on phones they stay below the viewer whatever the stored state", async ({ page }) => {
  test.skip(test.info().project.name !== "mobile", "phone layout");
  await page.addInitScript(() => {
    for (const k of ["layers-left", "layers-right"]) localStorage.setItem("seek-thermal-pcb-redraw:panel:" + k, "closed");
  });
  await page.goto("./#/b/Nano_PCB5070_REV_8/layers?net=VBUS");
  await expect(page.locator(".lv-panel")).toBeVisible();
  await expect(page.locator(".lv-sel")).toBeVisible();
  await expect(page.locator(".fold, .strip")).toHaveCount(2);
  for (const b of await page.locator(".fold, .strip").all()) await expect(b).toBeHidden();
  const v = await viewBox(page, ".lv-view"), p = await viewBox(page, ".lv-panel");
  expect(p.y).toBeGreaterThan(v.y + v.height - 1);
});

test("full screen (Fullscreen API): F on Layers, the panels as drawers, typing F in a field does not toggle", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/layers?net=VBUS");
  await page.waitForFunction(() => (window as unknown as { __layers?: LayersHook }).__layers?.ready);
  await page.locator("h1").click();
  await page.keyboard.press("f");
  await expect.poll(() => page.evaluate(() => document.fullscreenElement?.className ?? "")).toContain("lv");
  const vp = page.viewportSize()!;
  await expect.poll(async () => Math.round((await viewBox(page, ".lv-view")).width)).toBe(vp.width);
  // the drawers float over the viewer: opening one does not resize it
  await expect(page.locator(".lv-panel")).toBeHidden();
  await page.getByRole("button", { name: "Show the Layers panel" }).click();
  await expect(page.locator(".lv-panel")).toBeVisible();
  expect(Math.round((await viewBox(page, ".lv-view")).width)).toBe(vp.width);
  await page.getByLabel("Search parts and nets").fill("f");
  await page.getByLabel("Search parts and nets").press("f");
  expect(await page.evaluate(() => !!document.fullscreenElement)).toBe(true);
  await page.getByRole("button", { name: "Leave full screen (Esc)" }).click();
  await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(false);
  await expect(page.locator(".lv[data-fs]")).toHaveCount(0);
});

test("full screen fallback (no Fullscreen API, as on iPhone): a fixed full window, Esc and the close button leave", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(Document.prototype, "fullscreenEnabled", { get: () => false });
    Object.defineProperty(Document.prototype, "webkitFullscreenEnabled", { get: () => false });
  });
  await page.goto("./#/b/Nano_PCB5070_REV_8/schematic?part=U2");
  await expect(page.locator(".sch-stage img")).toBeVisible();
  await page.locator("h1").click();
  await page.keyboard.press("f");
  await expect(page.locator('.sch[data-fs="fallback"]')).toHaveCount(1);
  const vp = page.viewportSize()!;
  const b = await viewBox(page, ".sch-view");
  expect(Math.round(b.x)).toBe(0); expect(Math.round(b.y)).toBe(0);
  expect(Math.round(b.width)).toBe(vp.width); expect(Math.round(b.height)).toBe(vp.height);
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("hidden");
  await page.keyboard.press("Escape");
  await expect(page.locator(".sch[data-fs]")).toHaveCount(0);
  expect((await site(page)).part).toBe("U2");          // Esc left the full screen only
  await page.keyboard.press("F");
  await expect(page.locator('.sch[data-fs="fallback"]')).toHaveCount(1);
  await page.getByRole("button", { name: "Leave full screen (Esc)" }).click();
  await expect(page.locator(".sch[data-fs]")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");
});

test("full screen from inside the boardview page: its button asks the site; its panel becomes a drawer", async ({ page }) => {
  await page.goto("./#/b/Nano_PCB5070_REV_8/boardview");
  const f = page.frameLocator(".bv-box iframe");
  await expect(f.locator("#rotv")).toHaveText("0°");
  await f.locator("#bFs").click();
  await expect.poll(() => page.evaluate(() => document.fullscreenElement?.className ?? "")).toContain("bv-box");
  await expect(f.locator("body")).toHaveClass(/\bfs\b/);
  await expect(f.locator("#side")).toBeHidden();                 // a closed drawer at first
  await f.locator("#strip").click();
  await expect(f.locator("#side")).toBeVisible();
  await f.locator("#bFs").click();
  await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(false);
  await expect(f.locator("body")).not.toHaveClass(/\bfs\b/);
});

test("boardview: its side panel collapses (kept on reload)", async ({ page }) => {
  desktopOnly();
  await page.goto("./#/b/Nano_PCB5070_REV_8/boardview");
  const f = page.frameLocator(".bv-box iframe");
  await expect(f.locator("#rotv")).toHaveText("0°");
  const w0 = await f.locator("#cv").evaluate((c) => c.clientWidth);
  await f.locator("#fold").click();
  await expect(f.locator("#side")).toBeHidden();
  await expect.poll(() => f.locator("#cv").evaluate((c) => c.clientWidth)).toBe(w0 + 320 - 28);
  await page.reload();
  await expect(page.frameLocator(".bv-box iframe").locator("#strip")).toBeVisible();
  await page.frameLocator(".bv-box iframe").locator("#strip").click();
  await expect(page.frameLocator(".bv-box iframe").locator("#side")).toBeVisible();
});

test("boardview: opening the tab and clicking the board do not scroll the page", async ({ page }) => {
  for (const q of ["", "?rot=90&fh=1"]) {
    await page.goto(`./#/b/Nano_PCB5070_REV_8${q}`);
    await expect(page.locator(".renders img").first()).toBeVisible();
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    await page.locator(".tabs a", { hasText: "Boardview" }).click();
    await expect(page.frameLocator(".bv-box iframe").locator("#rotv")).toBeVisible();
    await page.waitForTimeout(1200);          // the iframe's load, where the old page scrolled to its end
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    const b = await viewBox(page, ".bv-box iframe");
    const vp = page.viewportSize()!;
    await page.mouse.click(b.x + b.width * 0.35, b.y + Math.min(b.height, vp.height - b.y) * 0.5);
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  }
});

test("theme: the system's by default, the header toggle switches and is kept; the boardview page follows", async ({ page }) => {
  // when React first draws, the theme is already set (public/theme.js): no flash of the other theme
  await page.addInitScript(() => {
    new MutationObserver((_, o) => {
      const r = document.getElementById("root");
      if (r && r.childElementCount) { (window as unknown as { __firstTheme: string }).__firstTheme = document.documentElement.dataset.theme ?? "none"; o.disconnect(); }
    }).observe(document, { childList: true, subtree: true });
  });
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("./");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.emulateMedia({ colorScheme: "dark" });
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await page.evaluate(() => (window as unknown as { __firstTheme: string }).__firstTheme)).toBe("dark");
  const bg = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(await bg()).toBe("rgb(15, 19, 23)");
  await page.getByRole("button", { name: "Switch to the light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect(await bg()).toBe("rgb(246, 247, 249)");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect(await page.evaluate(() => (window as unknown as { __firstTheme: string }).__firstTheme)).toBe("light");
  // the boardview page in the Boardview tab follows, also a change made while it is open
  await page.goto("./#/b/Nano_PCB5070_REV_8/boardview");
  const f = page.frameLocator(".bv-box iframe");
  await expect(f.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch to the dark theme" }).click();
  await expect(f.locator("html")).toHaveAttribute("data-theme", "dark");
  // back to the system's own theme: nothing stored, the site follows the system again
  expect(await page.evaluate(() => localStorage.getItem("seek-thermal-pcb-redraw:theme"))).toBeNull();
});

// ---- the 3D looks, the Customise drawer, free rotation, the axis legend (docs/SITE.md section 30)
type M3d = {
  ready: () => boolean; frames: () => number; centreOnScreen: () => [number, number]; boardCentreKicad: () => [number, number];
  targetKicad: () => [number, number]; gizmoBalls: () => Record<string, [number, number]>;
  cameraState: () => { position: number[]; target: number[]; up: number[] };
};
const hook = (page: Page) => page.evaluate(() => {
  const h = (window as unknown as { __m3d: M3d }).__m3d;
  return { centre: h.centreOnScreen(), target: h.targetKicad(), balls: h.gizmoBalls() };
});
const open3d = async (page: Page, url: string) => {
  await page.goto(url);
  if (test.info().project.name === "mobile") await page.getByRole("button", { name: /Load the 3D model/ }).click();
  // this URL's board (not the previous board's view, still there until the route changes), its surface loaded
  const board = decodeURIComponent(/#\/b\/([^/?]+)/.exec(url)![1]);
  await page.waitForFunction((b) => {
    const h = (window as unknown as { __m3d?: M3d }).__m3d;
    const v = document.querySelector(".m3d-view") as HTMLElement | null;
    return !!h && h.ready() && v?.dataset.board === b && v.dataset.ready === "1";
  }, board, { timeout: 60000 });
};
const cam = (page: Page) => page.evaluate(() => (window as unknown as { __m3d: M3d }).__m3d.cameraState());
const settled = (page: Page) => page.waitForFunction(() => (window as unknown as { __m3d: M3d }).__m3d.ready());
// the view drew `n` more frames, so a change made before is on the canvas. No fixed waits: software WebGL (SwiftShader,
// as on GitHub's runner) takes 0.3-0.65 s a frame (site review 5, M1)
const frames = async (page: Page, n = 2) => {
  const f0 = await page.evaluate(() => (window as unknown as { __m3d: M3d }).__m3d.frames());
  await page.waitForFunction((f) => (window as unknown as { __m3d: M3d }).__m3d.frames() >= f, f0 + n);
};
const viewData = (page: Page) => page.locator(".m3d-view").evaluate((e) => ({ ...(e as HTMLElement).dataset }));
const BLUE = "L2-PB-E0-s1.00-c0.00-g0.30-w4.0-pl1.60";
const GREEN = "L2-PG-E0-s1.00-c0.00-g0.30-w4.0-pl1.60";

test("3D looks: the default look follows the board's mask colour; look= overrides it", async ({ page }) => {
  desktopOnly();
  const errs = errors(page);
  for (const [b, fam, look] of [["Nano_PCB5070_REV_8", "blue", BLUE], ["S304_18FPS", "blue", BLUE],
    ["Compact_PN_297_REV_2", "green", GREEN], ["Mosaic_PCB604_REV_B", "green", GREEN]] as const) {
    await open3d(page, `./#/b/${b}/3d`);
    const d = await viewData(page);
    expect(d.family, b).toBe(fam);
    expect(d.look, b).toBe(look);
    expect((await site(page)).look, b).toBeUndefined();
    await expect(page.getByRole("button", { name: /Customise/ }).first()).not.toContainText("•");
  }
  await open3d(page, "./#/b/Nano_PCB5070_REV_8/3d?look=L1-P1-E1");
  expect((await viewData(page)).look).toMatch(/^L1-P1-E1-/);
  await expect(page.getByRole("button", { name: /Customise/ }).first()).toContainText("•");
  expect(errs).toEqual([]);
});

// site review 5, S1: at mount the old look's six AVIFs were fetched too (desktop, 0.3-0.6 MB a board) and their arrival
// set data-ready before the class maps were in
test("3D first load: only the look's class maps (no old-look AVIFs); data-ready waits for them", async ({ page }) => {
  desktopOnly();
  const skin: string[] = [];
  page.on("request", (r) => { if (r.url().includes("/skin/")) skin.push(r.url().replace(/^.*\/skin\//, "")); });
  let release = () => {};
  const held = new Promise<void>((r) => { release = r; });
  await page.route("**/skin/*_cls_*.webp", async (route) => { await held; await route.continue(); });
  await page.goto("./#/b/Nano_PCB5070_REV_8/3d");
  // the model is in and drawn, the class maps held back: not ready, and it says so
  await page.waitForFunction(() => (window as unknown as { __m3d?: M3d }).__m3d?.ready());
  await frames(page, 3);
  await expect(page.locator(".m3d-status")).toHaveText("Loading the board surface...");
  expect(await page.locator(".m3d-view").getAttribute("data-ready")).toBeNull();
  release();
  await expect(page.locator(".m3d-view")).toHaveAttribute("data-ready", "1");
  await expect(page.locator(".m3d-status")).toHaveCount(0);
  expect(skin.sort()).toEqual(["B_cls_4096.webp", "F_cls_4096.webp"]);
});

test("3D looks: the sensor die's bond wires and the gold contacts take the pads' colour (and its picker)", async ({ page }) => {
  desktopOnly();
  await open3d(page, "./#/b/S206_32FPS/3d");
  let d = await viewData(page);
  expect(d.pads).toBe("#E9C577");
  expect(d.gold).toBe(d.pads);
  expect(d.coil).toBe("#BE7A5B");
  await open3d(page, `./#/b/S206_32FPS/3d?look=${GREEN}-paAA5522`);
  await expect.poll(async () => (await viewData(page)).pads).toBe("#AA5522");
  d = await viewData(page);
  expect(d.gold).toBe("#AA5522");
});

test("3D: the photo surface shows the photo's own pixels (unlit, no tone mapping, no reflections)", async ({ page }) => {
  desktopOnly();
  const B = "S304_Nano_27FPS";
  await open3d(page, `./#/b/${B}/3d?skin=photo&parts=0`);
  await page.getByRole("button", { name: "top", exact: true }).click();
  await settled(page);
  await frames(page);
  const r = await page.evaluate(async (board) => {
    const mean = (d: Uint8ClampedArray, ok: (i: number) => boolean) => {
      const s = [0, 0, 0];
      let n = 0;
      for (let i = 0; i < d.length; i += 4) if (ok(i)) { s[0] += d[i]; s[1] += d[i + 1]; s[2] += d[i + 2]; n++; }
      return { rgb: s.map((v) => v / n), n };
    };
    // the render: the WebGL canvas (preserveDrawingBuffer), the board = its opaque pixels, 3 px in from the edge
    const gl = document.querySelector(".m3d-view canvas:not(.axis-gizmo)") as HTMLCanvasElement;
    const c = document.createElement("canvas");
    c.width = gl.width; c.height = gl.height;
    const x = c.getContext("2d")!;
    x.drawImage(gl, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height).data, W = c.width, k = 3;
    const op = (i: number) => d[i + 3] === 255;
    const render = mean(d, (i) => op(i) && op(i - 4 * k) && op(i + 4 * k) && op(i - 4 * W * k) && op(i + 4 * W * k));
    // the photo file: its pixels inside the board outline
    const meta = await (await fetch(`data/boards/${board}/board.json`)).json();
    const img = new Image();
    img.src = "data/" + meta.skin.F.photo["2048"];
    await img.decode();
    const p = document.createElement("canvas");
    p.width = img.naturalWidth; p.height = img.naturalHeight;
    const px = p.getContext("2d")!;
    px.drawImage(img, 0, 0);
    const pd = px.getImageData(0, 0, p.width, p.height).data;
    const mk = document.createElement("canvas");
    mk.width = p.width; mk.height = p.height;
    const mx = mk.getContext("2d")!;
    const [ox, oy] = meta.frame.origin_kicad_mm, [bx, by, bw, bh] = meta.frame.box_mm;
    const path = new Path2D();
    for (const poly of meta.skin.outline_mm as number[][][]) for (const ring of poly) {
      for (let i = 0; i + 1 < ring.length; i += 2) {
        const X = ((ox + ring[i] - bx) / bw) * p.width, Y = ((oy + ring[i + 1] - by) / bh) * p.height;
        if (i === 0) path.moveTo(X, Y); else path.lineTo(X, Y);
      }
      path.closePath();
    }
    mx.fill(path, "evenodd");
    const md = mx.getImageData(0, 0, p.width, p.height).data;
    const photo = mean(pd, (i) => md[i + 3] > 250);
    return { render, photo };
  }, B);
  const diff = r.render.rgb.map((v, i) => Math.abs(v - r.photo.rgb[i]));
  console.log(`photo pixel check ${B}: render ${r.render.rgb.map((v) => v.toFixed(1)).join(" / ")} (${r.render.n} px), `
    + `photo ${r.photo.rgb.map((v) => v.toFixed(1)).join(" / ")} (${r.photo.n} px), |diff| ${diff.map((v) => v.toFixed(2)).join(" / ")}`);
  expect(r.render.n).toBeGreaterThan(20000);
  for (const v of diff) expect(v).toBeLessThan(4);
});

test("3D Customise drawer: opens over the view (same size, URL unchanged), closes with x and Esc; a change shows the dot; reset", async ({ page }) => {
  const errs = errors(page);
  await page.goto("./#/b/Compact_PN_297_REV_2/3d");
  const btn = page.getByRole("button", { name: /Customise/ }).first();
  const view = page.locator(".m3d-view");
  const before = (await view.boundingBox())!;
  const url = page.url();
  await btn.click();
  const drawer = page.getByRole("complementary", { name: "Customise the 3D render" });
  await expect(drawer).toBeVisible();
  expect(page.url()).toBe(url);
  const after = (await view.boundingBox())!;
  // the same size (on phones the page scrolls the whole view on screen for the bottom sheet: its y may change)
  expect([after.x, after.width, after.height]).toEqual([before.x, before.width, before.height]);
  if (test.info().project.name !== "mobile") expect(after.y).toBe(before.y);
  const db = (await drawer.boundingBox())!;
  expect(db.x).toBeGreaterThanOrEqual(after.x - 1);
  expect(db.x + db.width).toBeLessThanOrEqual(after.x + after.width + 1);
  await expect(drawer.getByLabel("Start from")).toHaveValue("default");
  // plain names: no codes like L2 / P1 / E0 in the lists (only in the small print)
  for (const t of await drawer.locator("option").allTextContents()) expect(t).not.toMatch(/\b[LPE]\d\b/);
  await page.keyboard.press("Escape");
  await expect(drawer).toHaveCount(0);
  await btn.click();
  await drawer.getByRole("button", { name: "Close the customise panel" }).click();
  await expect(drawer).toHaveCount(0);
  await btn.click();
  await drawer.getByLabel("Lighting").selectOption({ label: "Unlit (exact colours)" });
  await expect.poll(async () => (await site(page)).look ?? "").toMatch(/^L1-PG-E0-/);
  await expect(btn).toContainText("•");
  await drawer.getByRole("button", { name: "reset to default" }).click();
  await expect.poll(async () => (await site(page)).look).toBeUndefined();
  await expect(btn).not.toContainText("•");
  await drawer.getByLabel("Start from").selectOption({ label: "KiCad colours" });
  await expect.poll(async () => (await site(page)).look ?? "").toMatch(/^L2-P3-E0-/);
  await drawer.locator("summary", { hasText: "Colours" }).click();
  await drawer.getByLabel("coil (hex)").fill("#123456");
  await expect.poll(async () => (await site(page)).look ?? "").toMatch(/-cm123456$/);
  // fits a phone: the drawer inside the viewport
  const vp = page.viewportSize()!;
  const d2 = (await drawer.boundingBox())!;
  expect(d2.x).toBeGreaterThanOrEqual(0);
  expect(d2.x + d2.width).toBeLessThanOrEqual(vp.width + 1);
  expect(errs).toEqual([]);
});

test("3D: turns freely past the pole (no wall), the view does not snap", async ({ page }) => {
  desktopOnly();
  await open3d(page, "./#/b/Mosaic_PCB604_REV_B/3d");
  const box = (await page.locator(".m3d-view canvas:not(.axis-gizmo)").boundingBox())!;
  const x = box.x + box.width / 2, y0 = box.y + box.height * 0.1;
  const elev = (s: { position: number[]; target: number[] }) => {
    const d = s.position.map((v, i) => v - s.target[i]);
    return Math.atan2(d[1], Math.hypot(d[0], d[2]));
  };
  const s0 = await cam(page);
  await page.mouse.move(x, y0);
  await page.mouse.down();
  const seq: number[] = [];
  const pz: number[] = [];
  for (let i = 1; i <= 40; i++) {              // drag down: the camera goes up over the top and down behind
    await page.mouse.move(x, y0 + (box.height * 0.8 * i) / 40);
    const s = await cam(page);
    seq.push(elev(s));
    pz.push(s.position[2] - s.target[2]);
  }
  await page.mouse.up();
  // the drag turned the camera by ~0.8 x 1.15 pi (~166 degrees) about the screen's horizontal axis: over the top,
  // continuously (no step bigger than 10 degrees), ending on the far side
  for (let i = 1; i < seq.length; i++) expect(Math.abs(seq[i] - seq[i - 1])).toBeLessThan((10 * Math.PI) / 180);
  expect(Math.max(...seq)).toBeGreaterThan((80 * Math.PI) / 180);
  expect(Math.sign(pz[pz.length - 1])).not.toBe(Math.sign(s0.position[2] - s0.target[2]));
});

test("3D: a straight horizontal drag keeps the board's centre on a straight line (no drift), also near the top view and after back", async ({ page }) => {
  desktopOnly();
  await open3d(page, "./#/b/Nano_PCB5070_REV_8/3d");
  const box = (await page.locator(".m3d-view canvas:not(.axis-gizmo)").boundingBox())!;
  const drag = async (y: number) => {
    const ys: number[] = [];
    await page.mouse.move(box.x + box.width * 0.3, y);
    await page.mouse.down();
    for (let i = 1; i <= 30; i++) {
      await page.mouse.move(box.x + box.width * 0.3 + i * 12, y);
      ys.push((await hook(page)).centre[1]);
    }
    await page.mouse.up();
    return Math.max(...ys) - Math.min(...ys);
  };
  expect(await drag(box.y + box.height * 0.6)).toBeLessThan(3);
  await page.getByRole("button", { name: "top", exact: true }).click();
  await settled(page);
  expect(await drag(box.y + box.height * 0.3)).toBeLessThan(3);
  // an old 6-number top-view link (up -Z, the old figure-8 case), then another view; back restores the first
  await page.evaluate(() => { location.hash = "#/b/Nano_PCB5070_REV_8/3d?cam=0.00,70.00,0.00,0.00,0.00,0.00"; });
  await settled(page);
  await page.evaluate(() => { location.hash = "#/b/Nano_PCB5070_REV_8/3d?cam=40.00,30.00,40.00,0.00,0.00,0.00"; });
  await settled(page);
  await page.goBack();
  await expect.poll(async () => (await cam(page)).up[2]).toBeLessThan(-0.99);
  expect(await drag(box.y + box.height * 0.5)).toBeLessThan(3);
});

test("3D: the pivot is the board's centre (not the model's), on opening and after the view buttons", async ({ page }) => {
  desktopOnly();
  const B = "Nano_PCB5070_REV_8";                  // its USB plug sticks far out
  await open3d(page, `./#/b/${B}/3d`);
  const meta = await page.evaluate(async (b) => (await fetch(`data/boards/${b}/board.json`)).json(), B);
  const xs: number[] = [], ys: number[] = [];
  for (const poly of meta.skin.outline_mm as number[][][]) for (let i = 0; i + 1 < poly[0].length; i += 2) { xs.push(poly[0][i]); ys.push(poly[0][i + 1]); }
  const want = [meta.frame.origin_kicad_mm[0] + (Math.min(...xs) + Math.max(...xs)) / 2, meta.frame.origin_kicad_mm[1] + (Math.min(...ys) + Math.max(...ys)) / 2];
  const near = (a: number[]) => a.every((v, i) => Math.abs(v - want[i]) < 0.05);
  expect(near((await hook(page)).target)).toBe(true);
  for (const v of ["top", "bottom", "angled"]) {
    await page.getByRole("button", { name: v, exact: true }).click();
    await settled(page);
    expect(near((await hook(page)).target), v).toBe(true);
  }
});

test("3D: the axis legend turns with the camera; clicking Z looks straight down, X from the right", async ({ page }) => {
  desktopOnly();
  await open3d(page, "./#/b/Mosaic_PCB604_REV_B/3d");
  await expect(page.locator(".m3d-view .axis-gizmo")).toBeVisible();
  const dir = async () => {
    const s = await cam(page);
    const d = s.position.map((v, i) => v - s.target[i]), n = Math.hypot(...d);
    return { d: d.map((v) => v / n), up: s.up };
  };
  // a click on a ball, then the camera ends looking along it (polled: the 380 ms turn takes ~1.2 s in software WebGL)
  const click = async (ball: string, axis: number, sign: 1 | -1) => {
    const b = (await hook(page)).balls;
    await page.mouse.click(b[ball][0], b[ball][1]);
    await expect.poll(async () => sign * (await dir()).d[axis]).toBeGreaterThan(0.999);
    await settled(page);
  };
  await click("Z+", 1, 1);
  expect((await dir()).up[2]).toBeLessThan(-0.999);
  // the camera is saved to the URL 400 ms after the turn ends (site review 5, M1: a fixed 600 ms wait failed there)
  await expect.poll(async () => (await site(page)).cam?.split(",").length).toBe(9);
  await click("X+", 0, 1);
  // with the drawer open the legend is still there and clickable
  await page.getByRole("button", { name: /Customise/ }).first().click();
  await click("Z-", 1, -1);
});

// site review 5, S2: the camera-save timer (400 ms) and the wheel's "end" timer (150 ms) outlived the view: a tab opened
// within 0.4 s of a drag or a wheel turn got `cam` in its own URL
test("3D: a drag or a wheel turn right before leaving writes no cam into the next tab's URL", async ({ page }) => {
  desktopOnly();
  for (const how of ["drag", "wheel"] as const) {
    await open3d(page, `./#/b/Mosaic_PCB604_REV_B/3d?how=${how}`);
    const box = (await page.locator(".m3d-view canvas:not(.axis-gizmo)").boundingBox())!;
    const x = box.x + box.width / 2, y = box.y + box.height / 2;
    await page.mouse.move(x, y);
    if (how === "drag") {
      await page.mouse.down();
      await page.mouse.move(x + 90, y + 30, { steps: 5 });
      await page.mouse.up();
    } else await page.mouse.wheel(0, -240);
    await page.evaluate(() => { location.hash = "#/b/Mosaic_PCB604_REV_B/layers"; });
    await expect(page.locator(".m3d-view")).toHaveCount(0);
    await page.waitForTimeout(1200);          // past both timers (proving an absence needs a wait)
    expect(page.url(), how).not.toContain("cam=");
    expect((await site(page)).cam, how).toBeUndefined();
  }
});

// site review 5, S3: on phones the Customise sheet covered 72 % of the view and the board sat under it (colours changed
// blind); now a 45 % sheet and the board framed in the free part above it, the camera itself not moved (no `cam`)
test("3D on phones: the board stays in view above the Customise sheet (390 x 844, 360 x 740)", async ({ page }) => {
  test.skip(test.info().project.name !== "mobile", "the phone's bottom sheet");
  type H = { screenOfKicad: (x: number, y: number) => [number, number] };
  for (const [w, h, B] of [[390, 844, "Nano_PCB5070_REV_8"], [360, 740, "Compact_Pro_PN_714_REV_D"]] as const) {
    await page.setViewportSize({ width: w, height: h });
    await page.goto("about:blank");
    await open3d(page, `./#/b/${B}/3d`);
    const meta = await page.evaluate(async (b) => (await fetch(`data/boards/${b}/board.json`)).json(), B);
    // the board outline's box (KiCad mm) on the screen: its top face's four corners
    const corners = () => page.evaluate((mt) => {
      const hk = (window as unknown as { __m3d: H }).__m3d;
      const xs: number[] = [], ys: number[] = [];
      for (const poly of mt.skin.outline_mm as number[][][]) for (let i = 0; i + 1 < poly[0].length; i += 2) { xs.push(poly[0][i]); ys.push(poly[0][i + 1]); }
      const [ox, oy] = mt.frame.origin_kicad_mm as number[];
      const x0 = ox + Math.min(...xs), x1 = ox + Math.max(...xs), y0 = oy + Math.min(...ys), y1 = oy + Math.max(...ys);
      return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => hk.screenOfKicad(x, y));
    }, meta);
    const url = page.url();
    await page.getByRole("button", { name: /Customise/ }).first().click();
    const sheet = page.getByRole("complementary", { name: "Customise the 3D render" });
    await expect(sheet).toBeVisible();
    const v = (await page.locator(".m3d-view").boundingBox())!;
    const sb = (await sheet.boundingBox())!;
    expect(sb.y - v.y, `${w}`).toBeGreaterThan(v.height * 0.5);              // the sheet leaves half the view free
    // the page scrolled the whole view on screen: the sheet at the screen's bottom, the free part above it
    expect(v.y, `${w}`).toBeGreaterThanOrEqual(0);
    expect(sb.y + sb.height, `${w}`).toBeLessThanOrEqual(h + 1);
    // the whole board in the free part above the sheet, and not shrunk away
    await expect.poll(async () => (await corners()).every(([x, y]) => x >= v.x && x <= v.x + v.width && y >= v.y && y <= sb.y), `${w}`).toBe(true);
    const c = await corners();
    expect(Math.max(...c.map((p) => p[0])) - Math.min(...c.map((p) => p[0])), `${w}`).toBeGreaterThan(v.width * 0.4);
    const ctr = (await hook(page)).centre;
    expect(Math.abs(ctr[1] - (v.y + (sb.y - v.y) / 2)), `${w}`).toBeLessThan((sb.y - v.y) * 0.12);
    expect(page.url()).toBe(url);                                           // the camera did not move
    // a colour change is seen as it is made: the copper in magenta, drawn in the free part above the sheet (both read
    // now: filling a field inside the sheet may scroll the page)
    const magenta = () => page.evaluate(() => {
      const gl = document.querySelector(".m3d-view canvas:not(.axis-gizmo)") as HTMLCanvasElement;
      const top = document.querySelector(".lk-drawer")!.getBoundingClientRect().top;
      const r = gl.getBoundingClientRect(), k = gl.width / r.width, rows = Math.max(1, Math.floor((top - r.top) * k));
      const c = document.createElement("canvas"); c.width = gl.width; c.height = rows;
      const x = c.getContext("2d")!; x.drawImage(gl, 0, 0);
      const d = x.getImageData(0, 0, c.width, rows).data;
      let n = 0;
      for (let i = 0; i < d.length; i += 4) if (d[i] > 200 && d[i + 1] < 70 && d[i + 2] > 200) n++;
      return n / (k * k);                                                   // CSS px
    });
    expect(await magenta()).toBeLessThan(50);
    await sheet.locator("summary", { hasText: "Colours" }).click();
    await sheet.getByLabel("copper under mask (hex)").fill("#FF00FF");
    await expect.poll(magenta, `${w}`).toBeGreaterThan(1500);
    const withLook = page.url();
    // closed: the board back at the view's centre
    await sheet.getByRole("button", { name: "Close the customise panel" }).click();
    await expect(sheet).toHaveCount(0);
    const v2 = (await page.locator(".m3d-view").boundingBox())!;           // (the page may have scrolled)
    await expect.poll(async () => Math.abs((await hook(page)).centre[1] - (v2.y + v2.height / 2)), `${w}`).toBeLessThan(v2.height * 0.06);
    expect(page.url()).toBe(withLook);
    expect(page.url()).not.toContain("cam=");
  }
});

// The v1.2.0 Pages run (docs/SITE.md section 35): two 3D tests failed only on GitHub's Linux Chromium. Its default
// sans-serif (DejaVu Sans) is wider than Windows' Segoe UI: (a) Mosaic's board line wrapped, the view (100vh - 260 px)
// ran 34 px below the 1440 x 900 window and the axis legend's lower ball was clicked outside it; (b) the 3D tab's
// two mode buttons (white-space: nowrap) made the phone page 398 px wide, so Chrome zoomed out. A wide font here too
// (Verdana on Windows, DejaVu Sans on Linux) shows both on any machine.
const WIDE_FONT = 'body { font-family: Verdana, "DejaVu Sans", sans-serif !important; }';
test("3D on desktop: the view ends inside the window, also when a wide font wraps the head (axis legend clickable)", async ({ page }) => {
  desktopOnly();
  for (const [B, q] of [["Mosaic_PCB604_REV_B", ""], ["Mosaic_PCB604_REV_B", "?stack=1"], ["Nano_PCB5070_REV_8", ""]] as const) {
    await page.goto(`./#/b/${B}/3d${q}`);
    await expect(page.locator(".m3d-view")).toBeVisible();
    // the font this machine has: Nano's head fits (one line), so its view keeps 100vh - 260 px exactly where it did
    if (B === "Nano_PCB5070_REV_8" && (await page.locator(".m3d-view").boundingBox())!.y + 19 <= 260) {
      await expect.poll(async () => Math.round((await page.locator(".m3d-view").boundingBox())!.height)).toBe(900 - 260);
    }
    await page.addStyleTag({ content: WIDE_FONT });
    await expect.poll(async () => {
      const v = (await page.locator(".m3d-view").boundingBox())!;
      return v.y + v.height <= 900 - 1;
    }, `${B}${q}`).toBe(true);
    if (!q) {
      const g = (await page.locator(".m3d-view .axis-gizmo").boundingBox())!;
      expect(g.y + g.height, B).toBeLessThanOrEqual(900);
    }
  }
});

test("3D on phones: the mode buttons fit a wide font (no sideways scroll, no zoom-out)", async ({ page }) => {
  test.skip(test.info().project.name !== "mobile", "phones");
  for (const [w, h] of [[390, 844], [360, 740]] as const) {
    await page.setViewportSize({ width: w, height: h });
    for (const q of ["", "?stack=1"]) {
      await page.goto("about:blank");
      await page.goto(`./#/b/Nano_PCB5070_REV_8/3d${q}`);
      await expect(page.getByRole("button", { name: "its layers, pulled apart" })).toBeVisible();
      await page.addStyleTag({ content: WIDE_FONT });
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth), `${w}${q}`).toBeLessThanOrEqual(w);
      expect(await page.evaluate(() => window.innerWidth), `${w}${q}`).toBe(w);
      const bb = (await page.getByRole("button", { name: "its layers, pulled apart" }).boundingBox())!;
      expect(bb.x + bb.width, `${w}${q}`).toBeLessThanOrEqual(w);
    }
  }
});

// site review 5, S4: with "apply to every board" on, a link with its own `look` replaced the look kept on this device
test("3D: a link's own look does not replace the look kept for every board; drawer changes do", async ({ page }) => {
  desktopOnly();
  const KEY = "seek-thermal-pcb-redraw:look-all-boards";
  const kept = () => page.evaluate((k) => localStorage.getItem(k), KEY);
  await open3d(page, "./#/b/Nano_PCB5070_REV_8/3d?look=L1-PB-E1");
  await page.getByRole("button", { name: /Customise/ }).first().click();
  await page.getByLabel("apply to every board").check();
  await expect.poll(kept).toBe("L1-PB-E1");
  // a link with its own look: shown there, the kept one unchanged
  await open3d(page, "./#/b/Mosaic_PCB604_REV_B/3d?look=L3-P3-E0");
  expect((await viewData(page)).look).toMatch(/^L3-P3-E0-/);
  expect(await kept()).toBe("L1-PB-E1");                 // (open3d waited for the view: its effects have run)
  // a board without `look` shows the kept one
  await open3d(page, "./#/b/S304_18FPS/3d");
  await expect.poll(async () => (await viewData(page)).look).toMatch(/^L1-PB-E1-/);
  // the drawer's own change is kept (for every board)
  await page.getByRole("button", { name: /Customise/ }).first().click();
  await page.getByRole("complementary", { name: "Customise the 3D render" }).getByLabel("Lighting").selectOption({ label: "Satin" });
  await expect.poll(kept).toMatch(/^L3-PB-E1-/);
  await open3d(page, "./#/b/Compact_PN_297_REV_2/3d");
  await expect.poll(async () => (await viewData(page)).look).toMatch(/^L3-PB-E1-/);
});

test("3D looks: every board of a family has the SAME default colours, both faces (the owner's Blue / Green sets)", async ({ page }) => {
  desktopOnly();
  // nine 3D loads: ~3.5-4.5 min in software WebGL on 4 CPUs (the Linux container of docs/SITE.md section 36), over
  // CI's 180 s; slow() triples the limit
  test.slow();
  const sets = {
    blue: { cu: "#005AB0", bare: "#112F56", edge: "#0A1E38", finish: "#E9C577", silk: "#F3F6F8" },
    green: { cu: "#24B96B", bare: "#11775B", edge: "#024B37", finish: "#E9C577", silk: "#F0F0EC" },
  };
  const family: Record<string, "blue" | "green"> = {
    Nano_PCB5070_REV_8: "blue", S304_18FPS: "blue", S304_9FPS: "blue", S304_Nano_27FPS: "blue",
    Compact_PN_297_REV_2: "green", Compact_Pro_PN_714_REV_D: "green", Mosaic_PCB604_REV_B: "green", S206_32FPS: "green", S206_8FPS: "green",
  };
  for (const [b, fam] of Object.entries(family)) {
    await open3d(page, `./#/b/${b}/3d`);
    const st = await page.evaluate(() => {
      const h = (window as unknown as { __m3d: { palettes: () => Record<string, Record<string, string>>; sideColour: () => string | null } }).__m3d;
      return { pal: h.palettes(), side: h.sideColour() };
    });
    for (const face of ["F", "B"]) {
      for (const [k, v] of Object.entries(sets[fam])) expect(st.pal[face][k], `${b} ${face} ${k}`).toBe(v);
    }
    expect(st.side, b).toBe("#6D744B");
    const d = await viewData(page);
    if (d.coil) expect(d.coil, b).toBe("#BE7A5B");
    // in the drawer every colour is the default (auto), and the button has no dot
    await page.getByRole("button", { name: /Customise/ }).first().click();
    await page.locator(".lk-colours > summary").click();
    await expect(page.locator(".lk-col.lk-manual")).toHaveCount(0);
    await expect(page.getByRole("button", { name: /Customise/ }).first()).not.toContainText("•");
  }
});

test("3D lighting: the parts are lit the same from every side (Compact_Pro: top = bottom = front = back = left = right)", async ({ page }) => {
  desktopOnly();
  test.slow();                                  // eight views, each drawn with and without the parts: > 180 s in software WebGL on 4 CPUs
  await open3d(page, "./#/b/Compact_Pro_PN_714_REV_D/3d");
  type H = { axisView: (n: string) => void; greyParts: () => void; ready: () => boolean; frames: () => number };
  const partsMean = async (view: string) => {
    await page.evaluate((v) => (window as unknown as { __m3d: H }).__m3d.axisView(v), view);
    await settled(page);
    await frames(page);
    // the pixels stay in the page: the parts' pixels = where the picture changes when the parts are hidden
    const grab = (keep: boolean) => page.evaluate((k) => {
      const gl = document.querySelector(".m3d-view canvas:not(.axis-gizmo)") as HTMLCanvasElement;
      const c = document.createElement("canvas"); c.width = gl.width; c.height = gl.height;
      const x = c.getContext("2d")!; x.drawImage(gl, 0, 0);
      const d = x.getImageData(0, 0, c.width, c.height).data;
      const w = window as unknown as { __on?: Uint8ClampedArray };
      if (k) { w.__on = d; return 0; }
      const on = w.__on!;
      let s = 0, n = 0;
      for (let i = 0; i < on.length; i += 4) {
        if (Math.abs(on[i] - d[i]) + Math.abs(on[i + 1] - d[i + 1]) + Math.abs(on[i + 2] - d[i + 2]) > 24) {
          s += 0.2126 * on[i] + 0.7152 * on[i + 1] + 0.0722 * on[i + 2];
          n++;
        }
      }
      return s / n;
    }, keep);
    await grab(true);
    await page.getByLabel("parts").uncheck();
    await expect.poll(async () => (await site(page)).parts).toBe("0");
    await frames(page);
    const mean = await grab(false);
    await page.getByLabel("parts").check();
    await expect.poll(async () => (await site(page)).parts).toBeUndefined();
    await frames(page);
    return mean;
  };
  // in their own colours (the parts differ between the faces: reported, not compared)
  const top = await partsMean("top"), bottom = await partsMean("bottom");
  console.log(`parts brightness Compact_Pro, own colours: top ${top.toFixed(1)}, bottom ${bottom.toFixed(1)}`);
  // the lighting alone: every part in one grey matte, seen along each axis
  await page.evaluate(() => (window as unknown as { __m3d: H }).__m3d.greyParts());
  await frames(page);
  const m: Record<string, number> = {};
  for (const v of ["top", "bottom", "front", "back", "left", "right"]) m[v] = await partsMean(v);
  console.log("parts brightness Compact_Pro, one grey: " + Object.entries(m).map(([k, v]) => `${k} ${v.toFixed(1)}`).join(", "));
  for (const v of Object.keys(m)) expect(Math.abs(m[v] - m.top) / m.top, v).toBeLessThan(0.05);
});

test("3D: the big round mask opening under the S304_9FPS sensor shows bare laminate, not the mask colour", async ({ page }) => {
  desktopOnly();
  await open3d(page, "./#/b/S304_9FPS/3d?parts=0");
  await page.getByRole("button", { name: "top", exact: true }).click();
  await settled(page);
  await frames(page);
  for (const [x, y] of [[112.44, 104.08], [112.85, 115.29]]) {
    const rgb = await page.evaluate(([X, Y]) => {
      const h = (window as unknown as { __m3d: { screenOfKicad: (a: number, b: number) => [number, number] } }).__m3d;
      const [sx, sy] = h.screenOfKicad(X, Y);
      const gl = document.querySelector(".m3d-view canvas:not(.axis-gizmo)") as HTMLCanvasElement;
      const r = gl.getBoundingClientRect(), k = gl.width / r.width;
      const c = document.createElement("canvas"); c.width = gl.width; c.height = gl.height;
      const cx = c.getContext("2d")!; cx.drawImage(gl, 0, 0);
      return Array.from(cx.getImageData(Math.round((sx - r.left) * k), Math.round((sy - r.top) * k), 1, 1).data.slice(0, 3));
    }, [x, y]);
    const dist = (hex: string) => Math.max(...[1, 3, 5].map((i, j) => Math.abs(parseInt(hex.slice(i, i + 2), 16) - rgb[j])));
    expect(dist("#5D5E36"), `(${x}, ${y}): ${rgb}`).toBeLessThan(8);          // the blue set's laminate
    expect(dist("#112F56"), `(${x}, ${y}): ${rgb}`).toBeGreaterThan(30);      // not the mask
  }
});
