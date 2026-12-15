// node scripts/shot.mjs OUT.png URL [WxH] [wait ms]: one screenshot with the installed Edge (a quick look while
// developing; PW_CHANNEL picks another installed browser). Prints the page's console errors.
import { chromium } from "@playwright/test";

const [out, url, size = "1440x900", wait = "1500"] = process.argv.slice(2);
const [w, h] = size.split("x").map(Number);
const b = await chromium.launch({ channel: process.env.PW_CHANNEL || "msedge", args: ["--enable-unsafe-swiftshader"] });
// locale en-US: the site follows the browser's language (docs/SITE.md section 45); ?lang= in the URL picks another
const p = await b.newPage({ viewport: { width: w, height: h }, locale: "en-US" });
const errs = [];
p.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
p.on("pageerror", (e) => errs.push(String(e)));
await p.goto(url, { waitUntil: "networkidle" });
await p.waitForTimeout(Number(wait));
await p.screenshot({ path: out });
if (errs.length) console.log("console errors:", errs.slice(0, 5));
await b.close();
