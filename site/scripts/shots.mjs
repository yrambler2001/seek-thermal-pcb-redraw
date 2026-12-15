// npm run shots [-- --data DIR] [--frames DIR] [--boards A,B] [--long N] [--frames-only] [--iso-fov DEG]
// The Overview / home images made by the site's own 3D viewer in each board's DEFAULT look (docs/SITE.md section 35):
// the browser half. Starts its own Vite dev server (a free port, its own cache folder, no file watching: a running dev
// server is not touched), opens every board's 3D tab with `shot=1` (the default look forced, the big class maps, no
// controls) in Chromium, waits for the viewer's ready hooks (never a fixed wait), and asks `__m3d.shot()` for six
// frames at ~2x the published size, each framed by the board (parts over it included; a part past the outline, as
// Nano's USB-C plug, runs off the edge): top and bottom (orthographic), iso (KiCad's angled camera: its direction and
// its orthographic projection, whatever the 3D tab's field of view; docs/SITE.md section 37), and top_bare /
// bottom_bare / iso_bare (the parts hidden: the checks' references: the home photo's alignment, front and back
// (section 40), the angled camera against KiCad's); every camera turned by the board's site turn (section 39). Writes
// PNG frames + frames.json to
// FRAMES/<board>/, then runs the Python half: tools/site_shots.py --data DIR --frames FRAMES --check (crop, resize,
// AVIF, the home photo in the new thumb's board box, board.json / index.json, the checks).
//   DIR     the site data: public/data if it exists (CI), else ../work/site/data (local); after `npm run glb`
//   FRAMES  ../work/site/shots/frames (git-ignored)
//   browser PW_CHANNEL (e.g. msedge; on Windows msedge by default), else Playwright's Chromium (CI); PW_SWIFTSHADER=1
//           draws in software as GitHub's runner does
//   python  PYTHON, else the project's .venv, else python3 / python
//   --iso-fov DEG  measurements only: the angled frames as a perspective at DEG degrees (35 = the angled shot before
//                  docs/SITE.md section 37: the 3D tab's fov at its fit distance); use with --frames DIR --frames-only
import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";
import { createServer } from "vite";

const here = path.dirname(fileURLToPath(import.meta.url));
const site = path.resolve(here, "..");
const root = path.resolve(site, "..");
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(`--${k}`); return i >= 0 && argv[i + 1] ? argv[i + 1] : d; };
const flag = (k) => argv.includes(`--${k}`);
const publicData = path.join(site, "public", "data");
const dataDir = path.resolve(opt("data", fs.existsSync(publicData) ? publicData : path.join(root, "work", "site", "data")));
const framesDir = path.resolve(opt("frames", path.join(root, "work", "site", "shots", "frames")));
const LONG = Number(opt("long", "2400"));              // the frame's long side: ~2x the published 1200 px
const ISO_FOV = opt("iso-fov", "") ? Number(opt("iso-fov", "")) : undefined;
if (!fs.existsSync(path.join(dataDir, "index.json"))) throw new Error(`no site data in ${dataDir} (tools/site_data.py first)`);
const index = JSON.parse(fs.readFileSync(path.join(dataDir, "index.json"), "utf8"));
const boards = opt("boards", "") ? opt("boards", "").split(",") : index.boards.map((b) => b.id);
const t0 = Date.now();
const secs = (t) => ((Date.now() - t) / 1000).toFixed(1);

const freePort = () => new Promise((res, rej) => {
  const s = net.createServer();
  s.on("error", rej);
  s.listen(0, "127.0.0.1", () => { const p = s.address().port; s.close(() => res(p)); });
});

// the dev server over this data folder (vite.config.ts serves SITE_DATA under /data/)
process.env.SITE_DATA = dataDir;
const port = await freePort();
const cacheDir = path.join(site, "node_modules", ".vite-shots");
const server = await createServer({
  root: site, configFile: path.join(site, "vite.config.ts"), cacheDir, logLevel: "warn",
  server: { port, strictPort: true, host: "127.0.0.1", watch: { ignored: ["**/*"] } },
});
await server.listen();
const base = `http://127.0.0.1:${port}/`;

const channel = process.env.PW_CHANNEL || (process.platform === "win32" ? "msedge" : undefined);
const sw = !!process.env.PW_SWIFTSHADER;
const browser = await chromium.launch({
  channel,
  args: sw ? ["--use-angle=swiftshader", "--use-gl=angle", "--enable-unsafe-swiftshader", "--disable-gpu"] : [],
});
const made = new Date().toISOString().slice(0, 10);
const browserName = `${browser.browserType().name()} ${browser.version()}${channel ? ` (${channel})` : ""}${sw ? " SwiftShader" : ""}`;

/** One board's four frames -> FRAMES/<B>/; a line for the log. A fresh context per board: nothing kept on "this
 *  device" (the look kept for every board, the theme). */
async function shoot(B) {
  const tb = Date.now();
  // locale en-US: the site follows the browser's language (docs/SITE.md section 45); the shots' page is English
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 1, locale: "en-US" });
  const page = await ctx.newPage();
  const errs = [];
  page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  page.on("pageerror", (e) => errs.push(String(e)));
  try {
    await page.goto(`${base}#/b/${encodeURIComponent(B)}/3d?shot=1`);
    await page.waitForFunction((b) => {
      const h = window.__m3d, v = document.querySelector(".m3d-view");
      return !!h && !!h.shot && h.ready() && v?.dataset.board === b && v.dataset.ready === "1";
    }, B, { timeout: 300_000, polling: 250 });
    const loadS = secs(tb);
    const fd = path.join(framesDir, B);
    fs.mkdirSync(fd, { recursive: true });
    const views = {};
    for (const [name, view, bare] of [["top", "top", false], ["bottom", "bottom", false], ["iso", "iso", false], ["top_bare", "top", true],
      ["bottom_bare", "bottom", true], ["iso_bare", "iso", true]]) {
      const ts = Date.now();
      const r = await page.evaluate(([v, long, b, fov]) => window.__m3d.shot({ view: v, long, bare: b, fov: fov ?? undefined }),
        [view, LONG, bare, view === "iso" ? ISO_FOV ?? null : null]);
      r.ms_all = Date.now() - ts;
      if (r.look !== r.def) throw new Error(`the shot's look ${r.look} is not the board's default ${r.def}`);
      fs.writeFileSync(path.join(fd, `${name}.png`), Buffer.from(r.png.replace(/^data:image\/png;base64,/, ""), "base64"));
      delete r.png;
      views[name] = r;
    }
    if (errs.length) throw new Error(`console errors: ${errs.slice(0, 3).join(" | ")}`);
    fs.writeFileSync(path.join(fd, "frames.json"), JSON.stringify({ board: B, made, browser: browserName, long: LONG, views }, null, 1) + "\n");
    return `${B}: ${Object.entries(views).map(([k, v]) => `${k} ${v.w}x${v.h} ${(v.ms_all / 1000).toFixed(1)} s`).join(", ")}; `
      + `loaded in ${loadS} s; ${views.top.look}; ${views.top.renderer} (${secs(tb)} s)`;
  } finally {
    await ctx.close();
  }
}

let failed = 0;
try {
  for (const B of boards) {
    // once more after a failure (e.g. the dev server's first dependency optimisation reloading the page on a fresh
    // cache, as in CI); a second failure fails the run
    for (let attempt = 1; ; attempt++) {
      try {
        console.log(await shoot(B));
        break;
      } catch (e) {
        const msg = e instanceof Error ? e.message.split("\n")[0] : String(e);
        if (attempt < 2) { console.warn(`${B}: attempt ${attempt} failed (${msg}); once more`); continue; }
        failed++;
        console.error(`${B}: FAILED: ${msg}`);
        break;
      }
    }
  }
} finally {
  await browser.close();
  await server.close();
}
console.log(`frames: ${boards.length - failed} / ${boards.length} boards in ${secs(t0)} s -> ${path.relative(root, framesDir) || framesDir}`);
if (failed) process.exit(1);
if (flag("frames-only")) process.exit(0);

// the Python half (tools/site_shots.py): the published images, the home photo, board.json / index.json, the checks
const venv = [path.join(root, ".venv", "Scripts", "python.exe"), path.join(root, ".venv", "bin", "python")].find((p) => fs.existsSync(p));
const py = process.env.PYTHON || venv || (process.platform === "win32" ? "python" : "python3");
const r = spawnSync(py, [path.join(root, "tools", "site_shots.py"), "--data", dataDir, "--frames", framesDir,
  "--boards", boards.join(","), "--check"], { stdio: "inherit" });
console.log(`npm run shots: ${secs(t0)} s in all`);
process.exit(r.status ?? 1);
