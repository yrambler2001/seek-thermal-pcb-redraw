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

test("3D: the board surface choice is in the URL", async ({ page }) => {
  await page.goto("./#/b/S304_Nano_27FPS/3d?skin=photo");
  await expect(page.getByRole("button", { name: "photos", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "KiCad", exact: true }).click();
  const st = await page.evaluate(() => (window as unknown as { __site: { query: Record<string, string> } }).__site.query);
  expect(st.skin).toBe("kicad");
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
  await expect(page.locator(".m3d-view canvas")).toBeVisible();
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
    await expect(page.locator(".m3d-view canvas")).toBeVisible();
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

test("pair: each board preview links to its board at the joined pin", async ({ page }) => {
  await page.goto("./#/pair/S304_Nano_27FPS+Nano_PCB5070_REV_8?jp=1");
  const link = page.locator(".mini").nth(1).getByRole("link", { name: "in Layers" });
  await expect(link).toHaveAttribute("href", /#\/b\/Nano_PCB5070_REV_8\/layers\?part=J3&pin=23&net=PCLK/);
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
