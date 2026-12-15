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
  ["14_layers_xray_photos", "#/b/S304_Nano_27FPS/layers?l=photo%3AIn1.Cu-In2.Cu"],
  ["15_layers_rotated", "#/b/Nano_PCB5070_REV_8/layers?l=In2.Cu&rot=90&fh=1&x=0.5&o=100"],
  ["16_boardview_rotated", "#/b/Nano_PCB5070_REV_8/boardview?rot=90&fh=1"],
  ["17_3d_photo_skin", "#/b/S304_Nano_27FPS/3d?skin=photo"],
  ["18_layersB_net_all_layers", "#/b/Mosaic_PCB604_REV_B/layers?l=F.Cu&net=SCLK&o=80"],
  ["19_layersB_part", "#/b/Nano_PCB5070_REV_8/layers?l=F.Cu&part=U2&net=VBUS&m=render"],
  ["20_layersB_deep_zoom", "#/b/Nano_PCB5070_REV_8/layers?l=F.Cu&o=45&z=220&cx=7.9&cy=8.4"],
  ["21_layersB_stack", "#/b/Compact_Pro_PN_714_REV_D/layers?l=In2.Cu&show=In1.Cu%2CB.Cu&m=render&net=GND"],
  ["22_schematic_part", "#/b/Nano_PCB5070_REV_8/schematic?part=U2"],
  ["23_schematic_net", "#/b/Mosaic_PCB604_REV_B/schematic?net=SCLK"],
  ["24_3d_stack", "#/b/Nano_PCB5070_REV_8/3d?stack=1&net=SCLK"],
  ["25_3d_stack_photos", "#/b/S304_Nano_27FPS/3d?stack=1&sp=F.Mask%2CIn1.Cu&ex=80"],
  ["26_pair_join", "#/pair/S304_Nano_27FPS+Nano_PCB5070_REV_8?jp=1&part=S_P3&net=PCLK"],
];
const report = {};
const browser = await chromium.launch({ channel, args: ["--enable-unsafe-swiftshader"] });
for (const [dev, opts] of [
  ["desktop", { viewport: { width: 1440, height: 900 } }],
  ["mobile", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }],
]) {
  // locale en-US: the site follows the browser's language (docs/SITE.md section 45); these screenshots are English
  const ctx = await browser.newContext({ ...opts, locale: "en-US" });
  for (const [name, hash] of shots) {
    const page = await ctx.newPage();
    const errs = [];
    page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
    page.on("pageerror", (e) => errs.push(String(e)));
    await page.goto(base + hash, { waitUntil: "networkidle" });
    if (name.startsWith("03") || name.startsWith("04") || name.startsWith("17")) {
      const gate = page.getByRole("button", { name: /Load the 3D model/ });
      if (await gate.count()) await gate.click();
      await page.waitForSelector(".m3d-view canvas", { timeout: 30000 });
      await page.waitForFunction(() => !document.querySelector(".m3d-status"), null, { timeout: 60000 });
      if (name.startsWith("04")) await page.getByRole("button", { name: "bottom", exact: true }).click();
      await page.waitForTimeout(1500);
    }
    if (name.startsWith("09") || name.startsWith("16")) await page.waitForTimeout(2000);
    if (/^2[2-6]_/.test(name)) await page.waitForTimeout(name.startsWith("25") ? 7000 : 3500);
    if (/^(0[5-8]|1[458]|19|2\d)_/.test(name)) {
      await page.waitForFunction(() => (window).__layers?.ready || document.querySelector(".lv-photo"), null, { timeout: 30000 }).catch(() => undefined);
      await page.waitForTimeout(3500);
    }
    if (name.startsWith("10")) await page.waitForTimeout(2500);
    const f = path.join(out, `${name}_${dev}.png`);
    await page.screenshot({ path: f, fullPage: name === "01_home" || name === "02_overview" || name === "11_downloads" || name === "12_pair" || name === "13_about" || name === "26_pair_join" });
    report[`${name}_${dev}`] = errs;
    console.log(`${name}_${dev}: ${errs.length ? errs.length + " console errors" : "ok"}`);
    await page.close();
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync(path.join(out, "console_errors.json"), JSON.stringify(report, null, 1));
