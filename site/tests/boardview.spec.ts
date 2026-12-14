// The Boardview tab as a React view of the site (docs/SITE.md, "React Boardview"): it opens without scrolling the
// page, a pad selects its net on both sides, a part shows its pins, search, the URL state (and the old tab's links),
// the theme, full screen, the panels, phones, every board, the lazy load, and the raw files in Downloads.
import { expect, test, type Page } from "@playwright/test";

type BvHook = {
  board: string; screenOf: (x: number, y: number) => [number, number]; padAt: (ref: string, pin: string) => [number, number] | null;
  describeAt: (X: number, Y: number) => string; view: () => { z: number; cx: number; cy: number; rot: number }; draws: () => number;
};
// [part, num, x, y, side, shape, w, h, angle, rratio, poly, net, tht]
type PadRow = [number, string, number, number, string, string, number, number, number, number, unknown, number, number];
type BvData = { nets: string[]; pads: PadRow[]; parts: { ref: string; side: string; value: string; bb: number[] }[]; loops: number[][][] };

const B = "Nano_PCB5070_REV_8";
const BOARDS = ["Mosaic_PCB604_REV_B", "Compact_PN_297_REV_2", "Compact_Pro_PN_714_REV_D", "Nano_PCB5070_REV_8", "S206_32FPS",
  "S206_8FPS", "S304_18FPS", "S304_9FPS", "S304_Nano_27FPS"];
const PINK = [255, 71, 214];

const errors = (page: Page) => {
  const list: string[] = [];
  page.on("console", (m) => { if (m.type() === "error") list.push(m.text()); });
  page.on("pageerror", (e) => list.push(String(e)));
  return list;
};
const site = (page: Page) => page.evaluate(() => (window as unknown as { __site: { query: Record<string, string> } }).__site.query);
const desktopOnly = () => test.skip(test.info().project.name === "mobile", "desktop layout");
const phoneOnly = () => test.skip(test.info().project.name !== "mobile", "phone layout");
const viewBox = async (page: Page, sel: string) => (await page.locator(sel).first().boundingBox())!;
// the view's test hook (src/components/Boardview.tsx: window.__bv); no eval in the page (its CSP)
const padAt = (page: Page, ref: string, pin: string) =>
  page.evaluate(([r, p]) => (window as unknown as { __bv: BvHook }).__bv.padAt(r, p), [ref, pin]);
const screenOf = (page: Page, x: number, y: number) =>
  page.evaluate(([a, b]) => (window as unknown as { __bv: BvHook }).__bv.screenOf(a, b), [x, y]);
const describeAt = (page: Page, X: number, Y: number) =>
  page.evaluate(([a, b]) => (window as unknown as { __bv: BvHook }).__bv.describeAt(a, b), [X, Y]);
const view = (page: Page) => page.evaluate(() => (window as unknown as { __bv: BvHook }).__bv.view());
// the view of this board drawn at least once
const ready = (page: Page, board = B) => page.waitForFunction((b) => {
  const h = (window as unknown as { __bv?: BvHook }).__bv;
  return !!h && h.board === b && document.querySelector(".bv-view")?.getAttribute("data-board") === b && h.draws() > 0;
}, board);
const draws = (page: Page) => page.evaluate(() => (window as unknown as { __bv: BvHook }).__bv.draws());
// the canvas pixel at a point of the view (CSS px, relative to the view)
const pixel = (page: Page, X: number, Y: number) => page.locator(".bv-cv").evaluate((c, [x, y]) => {
  const cv = c as HTMLCanvasElement, k = cv.width / cv.clientWidth;
  return [...cv.getContext("2d")!.getImageData(Math.round(x * k), Math.round(y * k), 1, 1).data];
}, [X, Y]);
const near = (a: number[], b: number[], tol = 10) => b.every((v, i) => Math.abs(a[i] - v) <= tol);
const data = async (page: Page, board = B): Promise<BvData> => (await page.request.get(`data/boards/${board}/boardview/boardview.json`)).json();
const clickView = async (page: Page, X: number, Y: number) => {
  const b = await viewBox(page, ".bv-view");
  await page.mouse.click(b.x + X, b.y + Y);
};
const info = (page: Page) => page.locator(".bv-info");

test("opening the tab and clicking the board do not scroll the page", async ({ page }) => {
  const errs = errors(page);
  for (const q of ["", "?rot=90&fh=1"]) {
    await page.goto(`./#/b/${B}${q}`);
    await expect(page.locator(".renders img").first()).toBeVisible();
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    await page.locator(".tabs a", { hasText: "Boardview" }).click();
    await ready(page);
    await page.waitForTimeout(800);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    const b = await viewBox(page, ".bv-view");
    const vp = page.viewportSize()!;
    await page.mouse.click(b.x + b.width * 0.35, b.y + Math.min(b.height, vp.height - b.y) * 0.5);
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    // the view is the whole visible box on a desktop: no page scroll needed to see it
    if (test.info().project.name !== "mobile") expect(b.y + b.height).toBeLessThanOrEqual(vp.height);
  }
  expect(errs).toEqual([]);
});

test("a pad selects its net on both sides (the other side's pads too), the clicked pad and its part in the panel", async ({ page }) => {
  const errs = errors(page);
  const d = await data(page);
  await page.goto(`./#/b/${B}/boardview?labels=0`);
  await ready(page);
  // a net with an SMD pad on each side, not GND (C22.1 / C2.2 on +2V8 today), found from the data
  let pick: { net: string; top: PadRow; bot: PadRow } | null = null;
  for (let n = 0; n < d.nets.length && !pick; n++) {
    if (d.nets[n] === "GND") continue;
    const ps = d.pads.filter((p) => p[11] === n && !p[12] && Math.min(p[6], p[7]) >= 0.5);
    const top = ps.find((p) => p[4] === "T"), bot = ps.find((p) => p[4] === "B");
    if (top && bot) pick = { net: d.nets[n], top, bot };
  }
  expect(pick).not.toBeNull();
  const { net, top, bot } = pick!;
  const ref = d.parts[top[0]].ref, bref = d.parts[bot[0]].ref;
  const [X, Y] = (await padAt(page, ref, top[1]))!;
  expect(await describeAt(page, X, Y)).toContain(`${ref}.${top[1]}`);
  await clickView(page, X, Y);
  await expect(info(page).locator("h3").first()).toHaveText(net);
  await expect(info(page)).toContainText(`clicked: pad ${ref}.${top[1]}`);
  const q = await site(page);
  expect([q.net, q.part, q.pin]).toEqual([net, ref, top[1]]);
  // the panel lists the net's pads on both sides
  await expect(info(page).locator("tr").filter({ has: page.getByRole("button", { name: bref, exact: true }) })).toContainText("bot");
  await expect.poll(() => pixel(page, X, Y).then((c) => near(c, PINK))).toBe(true);
  // the other side: the same net, its bottom pad drawn in the net's colour
  await page.getByRole("button", { name: "bottom", exact: true }).click();
  await expect.poll(async () => (await site(page)).side).toBe("bottom");
  await expect(info(page).locator("h3").first()).toHaveText(net);
  const [bx, by] = (await padAt(page, bref, bot[1]))!;
  await expect.poll(() => pixel(page, bx, by).then((c) => near(c, PINK))).toBe(true);
  // a via of the net (if any) also selects it
  expect(errs).toEqual([]);
});

test("a part shows its value, order code and pins; a pin's net link selects the net", async ({ page }) => {
  const d = await data(page);
  await page.goto(`./#/b/${B}/boardview`);
  await ready(page);
  // a point on a top part's body that is no pad (the part itself under the pointer)
  let hit: { ref: string; X: number; Y: number } | null = null;
  for (const pt of d.parts.filter((p) => p.side === "T" && d.pads.filter((q) => d.parts[q[0]] === p).length >= 3)) {
    const [x0, y0, x1, y1] = pt.bb;
    for (let i = 1; i < 6 && !hit; i++) for (let j = 1; j < 6 && !hit; j++) {
      const [X, Y] = await screenOf(page, x0 + ((x1 - x0) * i) / 6, y0 + ((y1 - y0) * j) / 6);
      if ((await describeAt(page, X, Y)).startsWith(pt.ref + "  ")) hit = { ref: pt.ref, X, Y };
    }
    if (hit) break;
  }
  expect(hit).not.toBeNull();
  await clickView(page, hit!.X, hit!.Y);
  const part = d.parts.find((p) => p.ref === hit!.ref)!;
  await expect(info(page).locator("h3").first()).toHaveText(part.ref);
  if (part.value) await expect(info(page).locator("table.facts")).toContainText(part.value);
  const n = d.pads.filter((q) => d.parts[q[0]].ref === part.ref).length;
  await expect(info(page).locator("table.bv-pins tbody tr")).toHaveCount(n);
  expect((await site(page)).part).toBe(part.ref);
  // U2 (the MCU): its order code; a pin's net
  await page.goto(`./#/b/${B}/boardview?part=U2`);
  await expect(info(page).locator("table.facts")).toContainText("LPC4330");
  await expect(info(page).locator("table.bv-pins tbody tr")).toHaveCount(100);
  await info(page).locator("table.bv-pins tbody tr", { hasText: "SPIFI_SCK" }).getByRole("button").click();
  await expect(info(page).locator("h3").first()).toHaveText("/MCU/SPIFI_SCK");
  expect((await site(page)).net).toBe("/MCU/SPIFI_SCK");
});

test("search: a part, a net, several nets (a list), an MPN, nothing", async ({ page }) => {
  await page.goto(`./#/b/${B}/boardview`);
  await ready(page);
  const s = page.getByLabel("Search parts and nets");
  if (test.info().project.name === "mobile") await s.scrollIntoViewIfNeeded();
  await s.fill("u3");
  await s.press("Enter");
  await expect(info(page).locator("h3").first()).toHaveText("U3");
  expect((await site(page)).part).toBe("U3");
  expect((await site(page)).z).toBeDefined();          // zoomed to it
  await s.fill("vbus");
  await s.press("Enter");
  await expect(info(page).locator("h3").first()).toHaveText("VBUS");
  await s.fill("SPIFI");
  await s.press("Enter");
  await expect(info(page).locator("h3").first()).toHaveText('Nets matching "SPIFI"');
  await expect(info(page).locator(".bv-list li")).toHaveCount(6);
  await info(page).getByRole("button", { name: "/MCU/SPIFI_MOSI" }).click();
  await expect(info(page).locator("h3").first()).toHaveText("/MCU/SPIFI_MOSI");
  await s.fill("LPC4330");
  await s.press("Enter");
  await expect(info(page).locator("h3").first()).toHaveText("U2");
  await s.fill("no-such-thing");
  await s.press("Enter");
  await expect(info(page).locator("h3").first()).toHaveText("Not found");
  // typing keys in the field moves nothing
  await s.fill("");
  await s.press("r");
  expect((await site(page)).rot).toBeUndefined();
});

test("URL state: the old tab's links (orientation), side=B, the selection, the camera on reload, shared with Layers", async ({ page, isMobile }) => {
  // the links the old tab made: side / rot / fh / fv
  await page.goto(`./#/b/${B}/boardview?side=bottom&rot=90&fh=1&fv=1`);
  await ready(page);
  await expect(page.getByRole("button", { name: "bottom", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Flip left-right" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Flip up-down" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".bv .lv-info")).toContainText("rotated 90°");
  expect((await view(page)).rot).toBe(90);
  await page.getByRole("button", { name: "Rotate 90 degrees clockwise" }).click();
  await expect.poll(async () => (await site(page)).rot).toBe("180");
  await page.getByRole("button", { name: "reset" }).click();
  await expect.poll(async () => (await site(page)).rot).toBeUndefined();
  expect((await site(page)).fh).toBeUndefined();
  // the old page's own side value (its hash had side=B)
  await page.goto(`./#/b/${B}/boardview?side=B`);
  await ready(page);
  await expect.poll(async () => (await site(page)).side).toBe("bottom");
  await expect(page.locator(".bv-view")).toHaveAttribute("data-side", "B");
  // a clicked pad's link; a net; a part that is not on the board
  await page.goto(`./#/b/${B}/boardview?net=GND&part=U2&pin=A1`);
  await ready(page);
  await expect(info(page).locator("h3").first()).toHaveText("GND");
  await expect(info(page)).toContainText("clicked: pad U2.A1");
  await page.goto(`./#/b/${B}/boardview?part=ZZ9`);
  await ready(page);
  await expect(info(page)).toContainText("Not on this board: part ZZ9");
  // the camera: written after a pan / zoom, restored by the link (a mouse; the phone test pans and pinches by touch)
  await page.goto(`./#/b/${B}/boardview`);
  await ready(page);
  const b = await viewBox(page, ".bv-view");
  if (!isMobile) {
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    await page.mouse.wheel(0, -400);
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    await page.mouse.down();
    await page.mouse.move(b.x + b.width / 2 + 80, b.y + b.height / 2 + 30, { steps: 6 });
    await page.mouse.up();
    await expect.poll(async () => (await site(page)).z).toBeDefined();
    await expect.poll(async () => (await site(page)).cx).toBeDefined();
    await page.waitForTimeout(700);                     // the last pan's write (350 ms after the move)
    const v0 = await view(page);
    await page.reload();
    await ready(page);
    const v1 = await view(page);
    expect(Math.abs(v1.z - v0.z) / v0.z).toBeLessThan(0.005);
    expect(Math.abs(v1.cx - v0.cx)).toBeLessThan(0.002);
    expect(Math.abs(v1.cy - v0.cy)).toBeLessThan(0.002);
  }
  // Layers and Boardview share the side, the selection and the camera (board-frame mm in both)
  await page.goto(`./#/b/${B}/boardview?side=bottom&net=VBUS&z=40&cx=8&cy=10`);
  await ready(page);
  await page.locator(".tabs a", { hasText: "Layers" }).click();
  await expect.poll(async () => { const s = await site(page); return [s.side, s.net, s.z, s.cx, s.cy].join(); }).toBe("bottom,VBUS,40,8,10");
  await page.locator(".tabs a", { hasText: "Boardview" }).click();
  await ready(page);
  await expect(info(page).locator("h3").first()).toHaveText("VBUS");
  // back: a selection is a history entry
  await page.goto(`./#/b/${B}/boardview?net=VBUS`);
  await ready(page);
  await page.getByLabel("Search parts and nets").fill("U2");
  await page.getByLabel("Search parts and nets").press("Enter");
  await expect.poll(async () => (await site(page)).part).toBe("U2");
  await page.goBack();
  await expect.poll(async () => (await site(page)).net).toBe("VBUS");
  await expect(info(page).locator("h3").first()).toHaveText("VBUS");
});

test("keys: Space side, r / R rotate, h / v flip, 0 fit, Esc clears; hover names the pad", async ({ page }) => {
  desktopOnly();
  // right after the tab link is clicked (the focus on the link): the keys work, as on the old page
  await page.goto(`./#/b/${B}?net=VBUS`);
  await page.locator(".tabs a", { hasText: "Boardview" }).click();
  await ready(page);
  await page.keyboard.press("Space");
  await expect.poll(async () => (await site(page)).side).toBe("bottom");
  await page.keyboard.press("Space");
  await expect.poll(async () => (await site(page)).side).toBeUndefined();
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await page.goto(`./#/b/${B}/boardview?net=VBUS`);
  await ready(page);
  await page.locator(".bv-view").focus();
  await page.keyboard.press("Space");
  await expect.poll(async () => (await site(page)).side).toBe("bottom");
  await page.keyboard.press("r");
  await expect.poll(async () => (await site(page)).rot).toBe("90");
  await page.keyboard.press("R");
  await expect.poll(async () => (await site(page)).rot).toBeUndefined();
  await page.keyboard.press("h");
  await expect.poll(async () => (await site(page)).fh).toBe("1");
  await page.keyboard.press("v");
  await expect.poll(async () => (await site(page)).fv).toBe("1");
  await page.keyboard.press("+");
  await expect.poll(async () => (await site(page)).z).toBeDefined();
  await page.keyboard.press("0");
  await expect.poll(async () => (await site(page)).z).toBeUndefined();
  await page.keyboard.press("Escape");
  await expect.poll(async () => (await site(page)).net).toBeUndefined();
  // hover: the tooltip names the pad under the pointer (top side, U2.A1)
  await page.goto(`./#/b/${B}/boardview`);
  await ready(page);
  const [X, Y] = (await padAt(page, "U2", "A1"))!;
  const b = await viewBox(page, ".bv-view");
  await page.mouse.move(b.x + X, b.y + Y);
  await expect(page.locator(".bv .lv-tip")).toBeVisible();
  await expect(page.locator(".bv .lv-tip")).toContainText("U2.A1");
});

test("theme: the panels follow the site's theme, the stage stays dark", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto(`./#/b/${B}/boardview`);
  await ready(page);
  const bg = (sel: string) => page.locator(sel).first().evaluate((e) => getComputedStyle(e).backgroundColor);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await bg(".bv-info")).toBe("rgb(23, 28, 34)");
  const stage = await bg(".bv-view");
  const d = await data(page);
  // the board's fill inside the outline, away from pads: the board colour in both themes
  const [x0, y0, x1, y1] = d.loops[0].reduce((b, [x, y]) => [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)], [1e9, 1e9, -1e9, -1e9]);
  const probe = async () => {
    const out: number[][] = [];
    for (let i = 1; i < 10; i++) {
      const [X, Y] = await screenOf(page, x0 + ((x1 - x0) * i) / 10, (y0 + y1) / 2);
      out.push(await pixel(page, X, Y));
    }
    return out.filter((c) => near(c, [15, 51, 33], 3)).length;
  };
  expect(await probe()).toBeGreaterThan(0);
  await page.getByRole("button", { name: "Switch to the light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect(await bg(".bv-info")).toBe("rgb(255, 255, 255)");
  const stageLight = await bg(".bv-view");
  // the site's stage colour (dark in both themes)
  for (const s of [stage, stageLight]) expect(s.match(/\d+/g)!.slice(0, 3).every((v) => Number(v) < 40)).toBe(true);
  expect(await probe()).toBeGreaterThan(0);
  await page.getByRole("button", { name: "Switch to the dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("full screen (Fullscreen API): F, the panels as drawers, the canvas fills the screen", async ({ page }) => {
  await page.goto(`./#/b/${B}/boardview?part=U2`);
  await ready(page);
  await page.locator("h1").click();
  await page.keyboard.press("f");
  await expect.poll(() => page.evaluate(() => document.fullscreenElement?.className ?? "")).toContain("bv");
  const vp = page.viewportSize()!;
  await expect.poll(async () => Math.round((await viewBox(page, ".bv-view")).width)).toBe(vp.width);
  await expect.poll(() => page.locator(".bv-cv").evaluate((c) => (c as HTMLCanvasElement).clientWidth)).toBe(vp.width);
  // the drawers: closed at first, they float over the view
  await expect(info(page)).toBeHidden();
  await page.getByRole("button", { name: "Show the Info panel" }).click();
  await expect(info(page)).toBeVisible();
  await expect(info(page).locator("h3").first()).toHaveText("U2");
  expect(Math.round((await viewBox(page, ".bv-view")).width)).toBe(vp.width);
  await page.getByRole("button", { name: "Leave full screen (Esc)" }).click();
  await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(false);
  await expect(page.locator(".bv[data-fs]")).toHaveCount(0);
});

test("full screen fallback (no Fullscreen API): a fixed full window, Esc leaves and keeps the selection", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(Document.prototype, "fullscreenEnabled", { get: () => false });
    Object.defineProperty(Document.prototype, "webkitFullscreenEnabled", { get: () => false });
  });
  await page.goto(`./#/b/${B}/boardview?part=U2`);
  await ready(page);
  await page.locator("h1").click();
  await page.keyboard.press("f");
  await expect(page.locator('.bv[data-fs="fallback"]')).toHaveCount(1);
  const vp = page.viewportSize()!;
  const b = await viewBox(page, ".bv-view");
  expect([Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)]).toEqual([0, 0, vp.width, vp.height]);
  await page.keyboard.press("Escape");
  await expect(page.locator(".bv[data-fs]")).toHaveCount(0);
  expect((await site(page)).part).toBe("U2");
  await page.getByRole("button", { name: "Full screen (F)" }).click();
  await expect(page.locator('.bv[data-fs="fallback"]')).toHaveCount(1);
  await page.getByRole("button", { name: "Leave full screen (Esc)" }).click();
  await expect(page.locator(".bv[data-fs]")).toHaveCount(0);
});

test("panels: hiding the Info panel widens the view and refits it; kept on reload", async ({ page }) => {
  desktopOnly();
  await page.goto(`./#/b/${B}/boardview`);
  await ready(page);
  const w0 = (await viewBox(page, ".bv-view")).width;
  await page.getByRole("button", { name: "Hide the Info panel" }).click();
  await expect.poll(async () => (await viewBox(page, ".bv-view")).width).toBeGreaterThan(w0 + 200);
  const b = await viewBox(page, ".bv-view");
  await expect.poll(() => page.locator(".bv-cv").evaluate((c) => (c as HTMLCanvasElement).clientWidth)).toBe(Math.round(b.width));
  // fitted again: the outline's centre in the middle of the wider view
  const d = await data(page);
  const xs = d.loops.flat().map((p) => p[0]), ys = d.loops.flat().map((p) => p[1]);
  // (the view's size follows by its ResizeObserver, a frame after the CSS)
  await expect.poll(async () => {
    const [X, Y] = await screenOf(page, (Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2);
    return Math.abs(X - b.width / 2) + Math.abs(Y - b.height / 2);
  }).toBeLessThan(3);
  await page.reload();
  await ready(page);
  await expect(page.getByRole("button", { name: "Show the Info panel" })).toBeVisible();
  await page.getByRole("button", { name: "Show the Info panel" }).click();
  await expect(info(page)).toBeVisible();
  await page.getByRole("button", { name: "Hide the View panel" }).click();
  await expect(page.locator(".bv .lv-panel")).toBeHidden();
  await page.getByRole("button", { name: "Show the View panel" }).click();
  await expect(page.locator(".bv .lv-panel")).toBeVisible();
});

test("phones: the view first, the panels below, no sideways scroll; a tap selects, two fingers zoom", async ({ page }) => {
  phoneOnly();
  await page.addInitScript(() => {
    for (const k of ["boardview-left", "boardview-right"]) localStorage.setItem("seek-thermal-pcb-redraw:panel:" + k, "closed");
  });
  await page.goto(`./#/b/${B}/boardview`);
  await ready(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  const v = await viewBox(page, ".bv-view"), i = await viewBox(page, ".bv-info"), c = await viewBox(page, ".bv .lv-panel");
  expect(i.y).toBeGreaterThan(v.y + v.height - 1);            // the info right under the view
  expect(c.y).toBeGreaterThan(i.y);
  await expect(info(page)).toBeVisible();                   // whatever the stored panel state
  // a tap on a pad: its net in the panel below
  const [X, Y] = (await padAt(page, "C22", "1"))!;
  await page.touchscreen.tap(v.x + X, v.y + Y);
  await expect(info(page).locator("h3").first()).toHaveText("+2V8");
  // two fingers apart: zoom in, no selection change
  const z0 = (await view(page)).z;
  await page.locator(".bv-view").evaluate((el) => {
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const ev = (type: string, id: number, x: number) => el.dispatchEvent(new PointerEvent(type, {
      pointerId: id, clientX: x, clientY: cy, pointerType: "touch", isPrimary: id === 1, bubbles: true }));
    ev("pointerdown", 11, cx - 20);
    ev("pointerdown", 12, cx + 20);
    for (let k = 1; k <= 10; k++) ev("pointermove", 12, cx + 20 + k * 8);
    ev("pointerup", 12, cx + 100);
    ev("pointerup", 11, cx - 20);
  });
  await expect.poll(async () => (await view(page)).z).toBeGreaterThan(z0 * 2);
  // one finger: pan (the board point under it follows the finger), no selection change
  const c0 = await view(page);
  await page.locator(".bv-view").evaluate((el) => {
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const ev = (type: string, y: number) => el.dispatchEvent(new PointerEvent(type, {
      pointerId: 21, clientX: cx, clientY: y, pointerType: "touch", isPrimary: true, bubbles: true }));
    ev("pointerdown", cy);
    for (let k = 1; k <= 10; k++) ev("pointermove", cy + k * 10);
    ev("pointerup", cy + 100);
  });
  await expect.poll(async () => Math.round((await view(page)).cy * c0.z - c0.cy * c0.z)).toBe(-100);
  expect((await site(page)).net).toBe("+2V8");
  await expect(page.locator(".bv-flip")).toBeVisible();
  await page.locator(".bv-flip").tap();
  await expect.poll(async () => (await site(page)).side).toBe("bottom");
});

test("every board's boardview loads and draws, no console errors", async ({ page }) => {
  test.slow();
  const errs = errors(page);
  for (const board of BOARDS) {
    await page.goto(`./#/b/${board}/boardview`);
    await ready(page, board);
    await expect(info(page).locator("h3").first()).toHaveText(board);
    const d = await data(page, board);
    await expect(info(page)).toContainText(`${d.parts.length} parts, ${d.pads.length} pads, ${d.nets.length} nets`);
    // something drawn where the board is
    const [x, y] = d.loops[0][0];
    const [X, Y] = await screenOf(page, x, y);
    expect((await pixel(page, X, Y))[3]).toBeGreaterThan(0);
    // the bottom side too
    const n0 = await draws(page);
    await page.getByRole("button", { name: "Show the bottom side (Space)" }).click();
    await expect.poll(() => draws(page)).toBeGreaterThan(n0);
  }
  expect(errs).toEqual([]);
});

test("lazy: the Boardview's code and data load only when the tab opens", async ({ page }) => {
  const urls: string[] = [];
  page.on("request", (r) => urls.push(r.url()));
  await page.goto(`./#/b/${B}`);
  await expect(page.locator(".renders img").first()).toBeVisible();
  await page.waitForTimeout(500);
  expect(urls.filter((u) => /boardview|Boardview/.test(u))).toEqual([]);
  await page.locator(".tabs a", { hasText: "Boardview" }).click();
  await ready(page);
  expect(urls.some((u) => u.endsWith(`/data/boards/${B}/boardview/boardview.json`))).toBe(true);
  expect(urls.some((u) => /\/assets\/Boardview-[^/]+\.js$/.test(u))).toBe(true);
  expect(urls.some((u) => /\.html$/.test(u) && /boardview/i.test(u))).toBe(false);
});

test("downloads: the raw boardview files (.brd, IPC-D-356), no HTML page", async ({ page }) => {
  await page.goto(`./#/b/${B}/downloads`);
  const brd = page.locator(".downloads a", { hasText: `${B}.brd` });
  await expect(brd).toBeVisible();
  await expect(page.locator(".downloads a", { hasText: `${B}.d356` })).toBeVisible();
  await expect(page.locator(".downloads li", { hasText: `${B}.brd` })).toContainText("OpenBoardView");
  for (const a of await page.locator("a").all()) expect((await a.getAttribute("href")) ?? "").not.toMatch(/\.html$/i);
  await expect(page.getByText(/Boardview page/i)).toHaveCount(0);
  const r = await page.request.get(new URL((await brd.getAttribute("href"))!, page.url()).toString());
  expect(r.ok()).toBe(true);
  expect((await r.text()).startsWith("str_length:")).toBe(true);
  const d356 = await page.request.get(`data/boards/${B}/boardview/${B}.d356`);
  expect((await d356.text()).startsWith("P  JOB")).toBe(true);
  // and from the tab itself
  await page.goto(`./#/b/${B}/boardview`);
  await ready(page);
  await expect(page.locator(".bv-files a", { hasText: `${B}.brd` })).toHaveAttribute("download", "");
});
