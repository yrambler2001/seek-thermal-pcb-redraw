// npm run screens3d -- TAG [BASE_URL] [SKIN]: the 3D tab of three boards from four angles (top, bottom, angled,
// grazing) into ../work/site/screens/3d/<TAG>/<board>_<view>.png, for the before / after comparison of the 3D look.
// SKIN: the 3D tab's `skin` URL value (e.g. photo). Uses the installed Edge (PW_CHANNEL, default msedge).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const here = path.dirname(fileURLToPath(import.meta.url));
const tag = process.argv[2] || "now";
const base = process.argv[3] || "http://localhost:5178/";
const skin = process.argv[4] || "";
const out = path.resolve(here, "..", "..", "work", "site", "screens", "3d", tag);
fs.mkdirSync(out, { recursive: true });
const boards = ["Nano_PCB5070_REV_8", "Mosaic_PCB604_REV_B", "S304_Nano_27FPS"];
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || "msedge", args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"] });
// locale en-US: the site follows the browser's language (docs/SITE.md section 45); these screenshots are English
const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 }, locale: "en-US" });
for (const b of boards) {
  const meta = JSON.parse(await (await fetch(base + "data/boards/" + b + "/board.json")).text());
  const s = Math.max(meta.frame.size_um[0], meta.frame.size_um[1]) / 1000;
  const d = s * 0.5 / Math.tan((17.5 * Math.PI) / 180) * 1.25;
  const cams = {
    angled: [0.5, 0.62, 0.75], grazing: [0.95, 0.13, 0.55],
  };
  for (const view of ["top", "bottom", "angled", "grazing"]) {
    const page = await ctx.newPage();
    let q = skin ? `skin=${skin}` : "";
    if (cams[view]) {
      const v = cams[view], n = Math.hypot(...v);
      q += (q ? "&" : "") + "cam=" + [v[0] / n * d, v[1] / n * d, v[2] / n * d, 0, 0, 0].map((x) => x.toFixed(1)).join(",");
    }
    await page.goto(`${base}#/b/${b}/3d${q ? "?" + q : ""}`, { waitUntil: "networkidle" });
    await page.waitForSelector(".m3d-view canvas", { timeout: 30000 });
    await page.waitForFunction(() => !document.querySelector(".m3d-status"), null, { timeout: 60000 });
    if (!cams[view]) await page.getByRole("button", { name: view, exact: true }).click();
    await page.waitForTimeout(2500);
    await page.locator(".m3d-view").screenshot({ path: path.join(out, `${b}_${view}.png`) });
    await page.close();
    console.log(tag, b, view);
  }
}
await browser.close();
