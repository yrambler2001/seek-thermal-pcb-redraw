// Phone widths in every language (docs/SITE.md section 45; the toolkit's e2e:phone:i18n, MIT, the same owner): each
// language the site offers (English and every translated folder), plus the pseudo language (longer, foreign-looking
// text), at 360 x 740 and 390 x 844 on a phone (Pixel 7's touch and user agent), on the pages and the viewer tabs (3D,
// the layer stack, Layers, Boardview, Schematic; a pair's previews and schematic), a part selected where a viewer has a
// panel for it; and the 3D tab past its tap-to-load gate with the Customise drawer open (one load, every language by
// the language switch). The checks are i18n_layout.ts findLayoutProblems, inside the scrolling panels too (site review
// 8, S4): no sideways page overflow; no element past the viewport's edge; no panel that scrolls sideways (but the
// tables built to scroll, .scroll-x, and the tab row); no text cut or spilling out of its box (buttons, labels, the
// drawer's grid cells); no select option or placeholder wider than its room; the header's links and buttons (with the
// language switch) in one row. The rows themselves are not counted: on a phone the name, the release badge and the
// links take two rows in English, and three with the Linux runner's wider font (DejaVu Sans) on a build whose release
// does not exist yet, whose badge says "dev (not released)"; visitors see a bare tag (v1.3.0).
// Screenshots: PHONE_SHOTS=<folder> keeps one per language, width and page. LINUX_FONTS=<folder>: the Linux fonts here.
import { devices, expect, test, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { PSEUDO, addLanguages, offeredCodes } from "./i18n_helpers";
import { LINUX_FONTS, findLayoutProblems, pickLanguage, useLinuxFonts, viewerReady } from "./i18n_layout";

/* each page, with what shows that its panels are in (a cheap wait: the viewers' drawings are not waited for here; the
 * pages after the first are same-document hash changes, so a load state would not wait for them) */
const PAGES: [string, string][] = [
  ["#/", ".tile"],
  ["#/about", "main h1"],
  ["#/b/Mosaic_PCB604_REV_B", "table.parts"],
  ["#/b/S304_Nano_27FPS", "table.parts"],
  ["#/b/Mosaic_PCB604_REV_B/downloads", "main h1"],
  ["#/pair/S304_18FPS%2BMosaic_PCB604_REV_B", ".sch .lv-panel"],
  ["#/b/Mosaic_PCB604_REV_B/3d", ".m3d-gate button"],
  ["#/b/Mosaic_PCB604_REV_B/3d?stack=1&net=GND", ".m3d-bar"],
  ["#/b/Mosaic_PCB604_REV_B/layers?part=U2", ".lv-sel h3"],
  ["#/b/Mosaic_PCB604_REV_B/boardview?part=U2", ".lv-sel h3"],
  ["#/b/Mosaic_PCB604_REV_B/schematic?part=U2", ".lv-sel h3"],
];
const SIZES = [{ width: 360, height: 740 }, { width: 390, height: 844 }];
const SHOTS = process.env.PHONE_SHOTS;

async function settle(page: Page, ready: string) {
  await page.locator(ready).first().waitFor({ timeout: 60_000 });
  await page.evaluate(() => document.fonts.ready.then(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))));
}

const phone = (size: { width: number; height: number }) =>
  ({ ...devices["Pixel 7"], viewport: size, locale: "en-US", bypassCSP: !!LINUX_FONTS });

test.describe("phone widths in every language", () => {
  test.skip(({ isMobile }) => isMobile, "its own phone contexts; once is enough");
  const langs = [...offeredCodes(), PSEUDO.code];
  for (const lang of langs) {
    for (const size of SIZES) {
      test(`${lang} at ${size.width} x ${size.height}`, async ({ browser, baseURL }) => {
        test.slow();
        const ctx = await browser.newContext({ ...phone(size), baseURL });
        await addLanguages(ctx, [PSEUDO]);
        await useLinuxFonts(ctx);
        const page = await ctx.newPage();
        const problems: string[] = [];
        for (const [p, ready] of PAGES) {
          await page.goto(`./?lang=${lang}${p}`);
          await settle(page, ready);
          expect(await page.evaluate(() => (window as unknown as { __site: { lang: string } }).__site.lang)).toBe(lang);
          for (const pr of await page.evaluate(findLayoutProblems, { vw: size.width, desktop: false }))
            problems.push(`${p} | ${pr.kind} | ${pr.element} | ${pr.text} | ${pr.widths}`);
          if (SHOTS) {
            fs.mkdirSync(SHOTS, { recursive: true });
            await page.screenshot({ path: path.join(SHOTS, `${lang}_${size.width}_${p.replace(/[^\w]+/g, "_")}.png`), fullPage: true });
          }
        }
        await ctx.close();
        expect(problems).toEqual([]);
      });
    }
  }
});

/* The 3D tab on a phone loads its model on a tap (its gate): tapped once, the part card and the Customise drawer with
 * its colours open, then every language by the switch (the drawer stays open). Its selects, slider and colour labels,
 * hex fields and buttons in each (site review 8, S2: the labels ran over their sliders in ten languages). */
test("a phone's 3D tab past its Load button, the Customise drawer open, in every language", async ({ browser, baseURL, isMobile }) => {
  test.skip(isMobile, "its own phone context");
  test.slow();
  const size = SIZES[0]!;
  const ctx = await browser.newContext({ ...phone(size), baseURL });
  await addLanguages(ctx, [PSEUDO]);
  await useLinuxFonts(ctx);
  const page = await ctx.newPage();
  const route = "#/b/Mosaic_PCB604_REV_B/3d?part=U2&skin=photo";
  await page.goto(`./${route}`);
  await expect(page.locator(".m3d-gate button"), "a phone gets the tap-to-load gate").toBeVisible({ timeout: 60_000 });
  await viewerReady(page, route);
  await page.locator(".m3d-bar .lk-open").click();
  await page.locator(".lk-drawer summary").click();
  await expect(page.locator(".lk-col").first()).toBeVisible();
  const problems: string[] = [];
  for (const lang of [...offeredCodes(), PSEUDO.code]) {
    await pickLanguage(page, lang);
    await expect(page.locator(".lk-drawer .lk-slider").first()).toBeVisible();
    for (const pr of await page.evaluate(findLayoutProblems, { vw: size.width, desktop: false })) {
      /* the pseudo language is ~40 % longer than English: its "Orthographic camera (as KiCad's renders)" (304 px with
       * DejaVu) cannot fit the drawer's select on a 360 px phone (282 px); the real languages' options are the check */
      if (lang === PSEUDO.code && pr.kind === "select: an option is cut when picked") continue;
      problems.push(`${lang} | ${pr.kind} | ${pr.element} | ${pr.text} | ${pr.widths}`);
    }
  }
  await ctx.close();
  expect(problems).toEqual([]);
});

test("the layout check itself finds a wide element, a spilling button, a wide panel, cut selects and placeholders, split header controls", async ({ browser, baseURL, isMobile }) => {
  test.skip(isMobile, "its own phone context");
  const ctx = await browser.newContext({ ...devices["Pixel 7"], viewport: SIZES[0], baseURL, locale: "en-US" });
  const page = await ctx.newPage();
  await page.goto("./#/about");
  await settle(page, "main h1");
  expect(await page.evaluate(findLayoutProblems, { vw: 360, desktop: false })).toEqual([]);
  await page.evaluate(() => {
    const main = document.querySelector("main")!;
    const add = (html: string) => { const d = document.createElement("div"); d.innerHTML = html; main.append(d); };
    add(`<div style="width: 500px">wide</div>`);
    add(`<button style="width: 60px; white-space: nowrap; overflow: visible">a button label far longer than its box</button>`);
    /* a scrolling panel with a row wider than it (the Layers zoom row) */
    add(`<aside style="width: 200px; overflow-y: auto; height: 60px"><div style="display: flex"><button style="flex: none">wide button one</button><button style="flex: none">wide button two</button></div></aside>`);
    /* a grid cell's label running over its neighbour (the drawer's slider labels) */
    add(`<label style="display: grid; grid-template-columns: 40px 1fr"><span>Luminozitatea</span><input type="range"></label>`);
    /* a select and a search field too narrow for their text */
    add(`<select style="width: 90px"><option>a long option text here</option></select>`);
    add(`<input type="search" style="width: 120px" placeholder="a placeholder far wider than the field">`);
    /* text cut by a box that clips */
    add(`<div style="width: 80px; overflow: hidden; white-space: nowrap">cut by the box that holds it</div>`);
  });
  const kinds = new Set((await page.evaluate(findLayoutProblems, { vw: 360, desktop: false })).map((p) => p.kind));
  expect([...kinds].sort()).toEqual(expect.arrayContaining([
    "a panel scrolls sideways", "page overflows sideways", "past the viewport edge", "placeholder cut",
    "select: the shown option is cut", "text cut by its box", "text spills out of its box",
  ]));
  const spills = (await page.evaluate(findLayoutProblems, { vw: 360, desktop: false })).filter((p) => p.kind === "text spills out of its box").map((p) => p.text);
  expect(spills).toEqual(expect.arrayContaining(["Luminozitatea", "a button label far longer than its box"]));
  await page.evaluate(() => { Object.assign((document.querySelector(".top-ctl") as HTMLElement).style, { flexWrap: "wrap", maxWidth: "120px" }); });
  const kinds2 = new Set((await page.evaluate(findLayoutProblems, { vw: 360, desktop: false })).map((p) => p.kind));
  expect(kinds2.has("the header's links and buttons wrap")).toBe(true);
  /* desktop: a segmented button on two lines */
  await page.evaluate(() => {
    const d = document.createElement("div");
    d.className = "seg";
    d.innerHTML = `<button style="white-space: normal; flex: none; width: 70px">two words wrapped</button><button>b</button>`;
    document.querySelector("main")!.append(d);
  });
  const wraps = (await page.evaluate(findLayoutProblems, { vw: 360, desktop: true })).filter((p) => p.kind === "wraps to two lines");
  expect(wraps.map((p) => p.text)).toContain("two words wrapped");
  await ctx.close();
});
