// The photos' caption strip and the Layers viewer's canvases (work/site/fix_photos/PROGRESS.md):
// - the published photos (photo/<B>/*.avif) carry a caption strip below the photo; the site's rectified photos
//   (tiles, previews: Layers, Overview, 3D photo skin, the layer stack, the home thumb) must not show any of it
//   (tools/site_data.py rectify samples the photo area only; --check check_photo_strip);
// - Layers holds exactly its three deck canvases, each the view's size, none with a lost context: React's StrictMode
//   (dev) mounts, unmounts and mounts the viewer before deck.gl's asynchronous device exists, and the first mount's
//   canvases stayed over the view as a white 300 x 150 block (Chrome's lost-context picture). The dev-server tests
//   start their own Vite dev server (own port, own cache folder) because only dev mode runs effects twice.
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test, type Page } from "@playwright/test";
import { createServer, type ViteDevServer } from "vite";

type LayersHook = { screenOf: (x: number, y: number) => [number, number]; ready: boolean };
const ready = (page: Page) => page.waitForFunction(() => (window as unknown as { __layers?: LayersHook }).__layers?.ready, null, { timeout: 60_000 });
const BOARDS = ["Mosaic_PCB604_REV_B", "Compact_PN_297_REV_2", "Compact_Pro_PN_714_REV_D", "Nano_PCB5070_REV_8",
  "S206_32FPS", "S206_8FPS", "S304_18FPS", "S304_9FPS", "S304_Nano_27FPS"];
const desktopOnly = () => test.skip(test.info().project.name === "mobile", "desktop layout");

/** The deck canvases in the view: how many, whether each has the view's size, how many lost their context (no view
 *  yet: n = -1; a hash link keeps the last board's `__layers.ready` while the next one mounts). */
const canvases = (page: Page) => page.evaluate(() => {
  const v = document.querySelector(".lv-view") as HTMLElement | null;
  if (!v) return { n: -1, sized: false, lost: -1 };
  const cs = [...v.querySelectorAll("canvas")];
  return {
    n: cs.length,
    sized: cs.every((c) => Math.abs(c.clientWidth - v.clientWidth) <= 1 && Math.abs(c.clientHeight - v.clientHeight) <= 1),
    lost: cs.filter((c) => c.getContext("webgl2")?.isContextLost()).length,
  };
});
const OK = { n: 3, sized: true, lost: 0 };

// ---- the caption strip

/** The band below the board (its bottom edge + 0.2 mm .. the frame's bottom) of every photo's preview: the published
 *  photos' caption strip lay there (the frame's 40 mil margin reaches past the photo on six boards). The strip's own
 *  mark: rows mostly of its flat neutral grey (24, 24, 24). Before the fix: 0.92-0.99 of a row on every affected photo
 *  (27 rows on Mosaic); now at most 0.66 (the X-rays' own dark grey backgrounds; work/site/fix_photos/grey_rows.py). */
test("photos: no caption strip below any board, in every photo's preview (Overview, 3D photos, layer stack, home)", async ({ page }) => {
  desktopOnly();
  await page.goto("./");
  const bad: string[] = [];
  let n = 0;
  for (const B of BOARDS) {
    const m = await (await page.request.get(`data/boards/${B}/board.json`)).json();
    const [, , , bh] = m.frame.box_mm as number[];
    const y0mm = (m.frame.margin_mil * 25.4) / 1000 + m.facts.size_mm[1] + 0.2;
    for (const p of m.photos as { id: string; previews: Record<string, { src: string }> }[]) {
      const share = await page.evaluate(async ([src, y0, h]) => {
        const img = new Image();
        img.src = src;
        await img.decode();
        const c = document.createElement("canvas");
        c.width = img.naturalWidth; c.height = img.naturalHeight;
        const g = c.getContext("2d")!;
        g.drawImage(img, 0, 0);
        const top = Math.ceil((y0 / h) * c.height);
        let worst = 0;
        for (let y = top; y < c.height; y++) {
          const d = g.getImageData(0, y, c.width, 1).data;
          let grey = 0;
          for (let i = 0; i < d.length; i += 4) {
            const hi = Math.max(d[i], d[i + 1], d[i + 2]), lo = Math.min(d[i], d[i + 1], d[i + 2]);
            if (hi <= 32 && lo >= 16 && hi - lo <= 6) grey++;
          }
          worst = Math.max(worst, grey / c.width);
        }
        return worst;
      }, ["data/" + p.previews["1024"].src, y0mm, bh] as [string, number, number]);
      n++;
      if (share > 0.85) bad.push(`${B} ${p.id}: a row ${(100 * share).toFixed(0)} % the strip's grey`);
    }
  }
  expect(n).toBeGreaterThan(60);
  expect(bad).toEqual([]);
});

// where the strip mapped into the frame (board mm, measured with tools/site_data.py strip_mask: S304_Nano_27FPS B.Cu
// 19.196-19.447 mm, Mosaic F.Cu 18.952-19.368 mm; the boards end at 18.43 / 18.42 mm): the owner's report and the
// board that showed the whole strip; x = the left part, where the text was
for (const [B, L, x0, x1, y0, y1] of [["S304_Nano_27FPS", "B.Cu", 0.5, 5.0, 19.22, 19.42], ["Mosaic_PCB604_REV_B", "F.Cu", 0.5, 5.0, 19.02, 19.30]] as const) {
  test(`layers: the photo canvas is black where the caption strip was (${B} ${L}, zoomed in)`, async ({ page }) => {
    desktopOnly();
    // the view centred just above the strip's place (the board's bottom in view too), 120 px per mm, photo only; the
    // board as drawn (rot=0: S304_Nano_27FPS opens turned since docs/SITE.md section 39; the boxes below are upright)
    const cy = (y0 + y1) / 2 - 0.5, cx = (x0 + x1) / 2;
    await page.goto(`./#/b/${B}/layers?l=${L}&m=photo&rot=0&cx=${cx.toFixed(3)}&cy=${cy.toFixed(3)}&z=120`);
    await ready(page);
    await page.waitForLoadState("networkidle");
    const at = (x: number, y: number) => page.evaluate(([a, b]) => (window as unknown as { __layers: LayersHook }).__layers.screenOf(a, b), [x, y]);
    const [X0, Y0] = await at(x0, y0), [X1, Y1] = await at(x1, y1);
    const [, B0] = await at(x0, y0 - 1.6), [, B1] = await at(x1, y0 - 1.0);    // the board's bottom (control: not black)
    const stats = (r: number[]) => page.evaluate(([a, b, c, d]) => {
      const src = document.querySelectorAll(".lv-deck")[0].querySelector("canvas") as HTMLCanvasElement;
      const k = src.width / src.clientWidth;
      const g = document.createElement("canvas");
      g.width = src.width; g.height = src.height;
      const x = g.getContext("2d")!;
      x.drawImage(src, 0, 0);
      const px = x.getImageData(Math.round(a * k), Math.round(b * k), Math.max(1, Math.round((c - a) * k)), Math.max(1, Math.round((d - b) * k))).data;
      let sum = 0, bright = 0;
      for (let i = 0; i < px.length; i += 4) { const v = Math.max(px[i], px[i + 1], px[i + 2]); sum += v; if (v > 40) bright++; }
      return { mean: sum / (px.length / 4), bright: bright / (px.length / 4) };
    }, r);
    // wait for the tiles: the board above shows
    await expect.poll(async () => (await stats([X0, B0, X1, B1])).mean, { timeout: 30_000 }).toBeGreaterThan(20);
    const s = await stats([X0 + 2, Y0 + 2, X1 - 2, Y1 - 2]);
    expect(s.mean).toBeLessThan(6);
    expect(s.bright).toBeLessThan(0.01);
  });
}

// ---- the Layers canvases (the built site)

test("layers: three deck canvases of the view's size, none lost (all nine boards)", async ({ page }) => {
  for (const B of BOARDS) {
    await page.goto("about:blank");          // a fresh page per board (a hash link would keep the last board's hook)
    await page.goto(`./#/b/${B}/layers`);
    await ready(page);
    await expect.poll(() => canvases(page), { message: B }).toEqual(OK);
  }
});

// ---- the dev server (React StrictMode: effects run twice)

let dev: ViteDevServer | null = null;
let devUrl = "";
const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cacheDir = path.join(site, "node_modules", `.vite-test-${process.pid}`);
const freePort = () => new Promise<number>((res, rej) => {
  const s = net.createServer();
  s.on("error", rej);
  s.listen(0, "127.0.0.1", () => { const p = (s.address() as net.AddressInfo).port; s.close(() => res(p)); });
});

test.describe("dev server", () => {
  test.describe.configure({ mode: "serial", timeout: 240_000 });
  test.beforeAll(async () => {
    if (test.info().project.name === "mobile") return;
    const port = await freePort();
    // its own cache folder: never the dependency cache (and lock) of a dev server already running on this project
    dev = await createServer({
      root: site, configFile: path.join(site, "vite.config.ts"), cacheDir, logLevel: "warn",
      server: { port, strictPort: true, host: "127.0.0.1", watch: { ignored: ["**/*"] } },
    });
    await dev.listen();
    devUrl = `http://127.0.0.1:${port}/`;
  });
  test.afterAll(async () => {
    await dev?.close();
    dev = null;
    fs.rmSync(cacheDir, { recursive: true, force: true });
  });

  test("layers (dev, StrictMode): no orphan canvas over the view on any board", async ({ page }) => {
    desktopOnly();
    for (const B of BOARDS) {
      await page.goto("about:blank");
      await page.goto(`${devUrl}#/b/${B}/layers`);
      await ready(page);
      // the first mount's canvases were removed (before: six, three of 300 x 150 with lost contexts)
      await expect.poll(() => canvases(page), { message: B, timeout: 30_000 }).toEqual(OK);
    }
  });

  test("layers (dev, StrictMode): still three sized canvases through theme, panels and full screen", async ({ page }) => {
    desktopOnly();
    await page.goto(`${devUrl}#/b/S304_Nano_27FPS/layers?l=B.Cu`);
    await ready(page);
    await expect.poll(() => canvases(page)).toEqual(OK);
    for (let i = 0; i < 2; i++) {          // the other theme, then back
      const before = await page.locator("html").getAttribute("data-theme");
      await page.locator(".theme-tgl").click();
      await expect(page.locator("html")).not.toHaveAttribute("data-theme", before ?? "");
      await expect.poll(() => canvases(page)).toEqual(OK);
    }
    const w0 = (await page.locator(".lv-view").boundingBox())!.width;
    await page.getByRole("button", { name: "Hide the Layers panel" }).click();
    await page.getByRole("button", { name: "Hide the Selection panel" }).click();
    await expect.poll(async () => (await page.locator(".lv-view").boundingBox())!.width).toBeGreaterThan(w0 + 400);
    await expect.poll(() => canvases(page)).toEqual(OK);
    await page.getByRole("button", { name: "Show the Layers panel" }).click();
    await page.getByRole("button", { name: "Show the Selection panel" }).click();
    await expect.poll(async () => Math.round((await page.locator(".lv-view").boundingBox())!.width)).toBe(Math.round(w0));
    await expect.poll(() => canvases(page)).toEqual(OK);
    await page.locator("h1").click();
    await page.keyboard.press("f");
    await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(true);
    await expect.poll(async () => Math.round((await page.locator(".lv-view").boundingBox())!.width)).toBe(page.viewportSize()!.width);
    await expect.poll(() => canvases(page)).toEqual(OK);
    await page.getByRole("button", { name: "Leave full screen (Esc)" }).click();
    await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(false);
    await expect.poll(() => canvases(page)).toEqual(OK);
    // another board in the same page (the viewer mounts again)
    await page.goto(`${devUrl}#/b/Mosaic_PCB604_REV_B/layers`);
    await ready(page);
    await expect.poll(() => canvases(page)).toEqual(OK);
  });
});
