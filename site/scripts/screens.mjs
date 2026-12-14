// npm run screens [-- BASE_URL]: screenshots of every phase-A feature at desktop and mobile widths (docs/SITE.md),
// into ../work/site/screens/ (git-ignored), plus a report of console errors. Needs a running server (default the dev
// server, http://localhost:5178/). Uses the installed Edge (PW_CHANNEL, default msedge): no browser download.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, "..", "..", "work", "site", "screens");
fs.mkdirSync(out, { recursive: true });
const base = process.argv[2] || "http://localhost:5178/";
const channel = process.env.PW_CHANNEL || "msedge";
const shots = [
  ["01_home", "#/"],
  ["02_overview", "#/b/Nano_PCB5070_REV_8"],
  ["03_3d", "#/b/Nano_PCB5070_REV_8/3d"],
  ["04_3d_sensor_bottom", "#/b/S304_Nano_27FPS/3d"],
  ["05_layers_swipe", "#/b/Nano_PCB5070_REV_8/layers?l=In2.Cu&x=0.5&o=100"],
  ["06_layers_both_zoom", "#/b/Nano_PCB5070_REV_8/layers?l=F.Cu&o=55&z=60&cx=9.5&cy=8.5"],
  ["07_layers_xray", "#/b/S304_Nano_27FPS/layers?l=In1.Cu&o=50"],
  ["08_layers_bottom", "#/b/S304_Nano_27FPS/layers?l=B.SilkS&side=bottom&o=70"],
  ["09_boardview", "#/b/Nano_PCB5070_REV_8/boardview"],
  ["10_schematic_pdf", "#/b/Nano_PCB5070_REV_8/schematic"],
  ["11_downloads", "#/b/Nano_PCB5070_REV_8/downloads"],
  ["12_pair", "#/pair/S304_Nano_27FPS+Nano_PCB5070_REV_8"],
  ["13_about", "#/about"],
];
const report = {};
const browser = await chromium.launch({ channel, args: ["--enable-unsafe-swiftshader"] });
for (const [dev, opts] of [
  ["desktop", { viewport: { width: 1440, height: 900 } }],
  ["mobile", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }],
]) {
  const ctx = await browser.newContext(opts);
  for (const [name, hash] of shots) {
    const page = await ctx.newPage();
    const errs = [];
    page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    page.on("pageerror", (e) => errs.push(String(e)));
    await page.goto(base + hash, { waitUntil: "networkidle" });
    if (name.startsWith("03") || name.startsWith("04")) {
      const gate = page.getByRole("button", { name: /Load the 3D model/ });
      if (await gate.count()) await gate.click();
      await page.waitForSelector(".m3d-view canvas", { timeout: 30000 });
      await page.waitForFunction(() => !document.querySelector(".m3d-status"), null, { timeout: 60000 });
      if (name.startsWith("04")) await page.getByRole("button", { name: "bottom", exact: true }).click();
      await page.waitForTimeout(1500);
    }
    if (name.startsWith("09")) await page.waitForTimeout(1500);
    if (name.startsWith("05") || name.startsWith("06") || name.startsWith("07") || name.startsWith("08")) {
      await page.waitForFunction(() => [...document.querySelectorAll(".lv-photo")].every((i) => i.complete), null, { timeout: 30000 });
      await page.waitForTimeout(800);
    }
    if (name.startsWith("10")) await page.waitForTimeout(2500);
    const f = path.join(out, `${name}_${dev}.png`);
    await page.screenshot({ path: f, fullPage: name === "01_home" || name === "02_overview" || name === "11_downloads" || name === "12_pair" || name === "13_about" });
    report[`${name}_${dev}`] = errs;
    console.log(`${name}_${dev}: ${errs.length ? errs.length + " console errors" : "ok"}`);
    await page.close();
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync(path.join(out, "console_errors.json"), JSON.stringify(report, null, 1));
