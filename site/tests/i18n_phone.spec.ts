// Phone widths in every language (docs/SITE.md section 45; the toolkit's e2e:phone:i18n, MIT, the same owner): each
// language the site offers (English and every translated folder), plus the pseudo language (longer, foreign-looking
// text: a stand-in until the translations exist), at 360 x 740 and 390 x 844 on a phone (Pixel 7's touch and user
// agent), on the pages and the viewer tabs (3D, the layer stack, Layers, Boardview, Schematic; a pair's previews and
// schematic), a part selected where a viewer has a panel for it. Each must have:
//  - no sideways page overflow, and no element past the viewport's edge outside the tables built to scroll sideways
//    (.scroll-x: the parts and join tables);
//  - no button, tab, heading, label or badge whose text spills out of its box;
//  - the header's links and buttons (with the language switch) together in one row, every header item inside the
//    viewport. The rows themselves are not counted: on a phone the name, the release badge and the links take two rows
//    in English, and three with the Linux runner's wider font (DejaVu Sans) on a build whose release does not exist
//    yet, whose badge says "dev (not released)"; visitors see a bare tag (v1.3.0).
// Screenshots: PHONE_SHOTS=<folder> keeps one per language, width and page.
import { devices, expect, test, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { PSEUDO, addLanguages, offeredCodes } from "./i18n_helpers";

const PAGES = [
  "#/",
  "#/about",
  "#/b/Mosaic_PCB604_REV_B",
  "#/b/S304_Nano_27FPS",
  "#/b/Mosaic_PCB604_REV_B/downloads",
  "#/pair/S304_18FPS%2BMosaic_PCB604_REV_B",
  "#/b/Mosaic_PCB604_REV_B/3d",
  "#/b/Mosaic_PCB604_REV_B/3d?stack=1&net=GND",
  "#/b/Mosaic_PCB604_REV_B/layers?part=U2",
  "#/b/Mosaic_PCB604_REV_B/boardview?part=U2",
  "#/b/Mosaic_PCB604_REV_B/schematic?part=U2",
];
const SIZES = [{ width: 360, height: 740 }, { width: 390, height: 844 }];
const SHOTS = process.env.PHONE_SHOTS;

interface Problem { kind: string; element: string; text: string; widths: string }

/** Runs in the page: the layout problems of the screen as it is now (self-contained: it is serialised). */
function findProblems(vw: number): Problem[] {
  const problems: Problem[] = [];
  const px = (n: number) => `${Math.round(n)}px`;
  const name = (el: Element) => el.tagName.toLowerCase() + (el.id ? `#${el.id}` : "") +
    (typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/).join(".") : "");
  const textOf = (el: Element) => (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 80);
  const visible = (el: Element) => {
    if (el.getClientRects().length === 0) return false;
    const st = getComputedStyle(el);
    return st.visibility !== "hidden" && st.opacity !== "0";
  };
  /* built to sit off screen or clip: the skip link (until focused), screen-reader text, the switch's invisible select */
  const exempt = (el: Element) => !!el.closest(".skip, .sr-only, .lang-sw select");
  const inScroller = (el: Element) => {
    for (let up = el.parentElement; up && up !== document.body; up = up.parentElement) {
      const st = getComputedStyle(up);
      if (["auto", "scroll", "hidden", "clip"].includes(st.overflowX)) return true;
    }
    return false;
  };
  const doc = document.scrollingElement ?? document.documentElement;
  if (doc.scrollWidth > doc.clientWidth + 1)
    problems.push({ kind: "page overflows sideways", element: "document", text: "", widths: `${px(doc.scrollWidth)} > ${px(doc.clientWidth)}` });
  const all = [...document.body.querySelectorAll("*")].filter((el) => visible(el) && !exempt(el) && !el.closest("svg"));
  for (const el of all) {
    if (inScroller(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.right > vw + 1 || r.left < -1)
      problems.push({ kind: "past the viewport edge", element: name(el), text: textOf(el), widths: `${px(r.left)}..${px(r.right)} (viewport ${px(vw)})` });
  }
  for (const el of all) {
    if (!el.matches("button, h1, h2, h3, th, label, .tag, .badge, .tabs a, .top a") || inScroller(el)) continue;
    if (getComputedStyle(el).display === "inline") continue;
    if (el.scrollWidth > el.clientWidth + 1 && textOf(el))
      problems.push({ kind: "text spills out of its box", element: name(el), text: textOf(el), widths: `${px(el.scrollWidth)} in ${px(el.clientWidth)}` });
  }
  /* the header: the links, the theme button and the language switch in one row */
  const top = document.querySelector(".top")!;
  const ctl = [...top.querySelectorAll(".top-ctl > *")].filter(visible).map((c) => c.getBoundingClientRect());
  const mid = ctl.map((r) => r.top + r.height / 2);
  if (Math.max(...mid) - Math.min(...mid) > 4)
    problems.push({ kind: "the header's links and buttons wrap", element: ".top-ctl", text: textOf(top), widths: mid.map(px).join(", ") });
  return problems;
}

async function settle(page: Page) {
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(300);
}

test.describe("phone widths in every language", () => {
  test.skip(({ isMobile }) => isMobile, "its own phone contexts; once is enough");
  const langs = [...offeredCodes(), PSEUDO.code];
  for (const lang of langs) {
    for (const size of SIZES) {
      test(`${lang} at ${size.width} x ${size.height}`, async ({ browser, baseURL }) => {
        test.slow();
        const ctx = await browser.newContext({ ...devices["Pixel 7"], viewport: size, baseURL, locale: "en-US" });
        await addLanguages(ctx, [PSEUDO]);
        const page = await ctx.newPage();
        const problems: string[] = [];
        for (const p of PAGES) {
          await page.goto(`./?lang=${lang}${p}`);
          await settle(page);
          expect(await page.evaluate(() => (window as unknown as { __site: { lang: string } }).__site.lang)).toBe(lang);
          for (const pr of await page.evaluate(findProblems, size.width))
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

test("the phone check itself finds a wide element, a spilling button and split header controls", async ({ browser, baseURL, isMobile }) => {
  test.skip(isMobile, "its own phone context");
  const ctx = await browser.newContext({ ...devices["Pixel 7"], viewport: SIZES[0], baseURL, locale: "en-US" });
  const page = await ctx.newPage();
  await page.goto("./#/about");
  await settle(page);
  expect(await page.evaluate(findProblems, 360)).toEqual([]);
  await page.evaluate(() => {
    const wide = document.createElement("div");
    wide.style.width = "500px";
    wide.textContent = "wide";
    document.querySelector("main")!.append(wide);
    const b = document.createElement("button");
    b.style.cssText = "width: 60px; white-space: nowrap; overflow: visible";
    b.textContent = "a button label far longer than its box";
    document.querySelector("main")!.append(b);
  });
  const kinds = new Set((await page.evaluate(findProblems, 360)).map((p) => p.kind));
  expect([...kinds].sort()).toEqual(expect.arrayContaining([
    "page overflows sideways", "past the viewport edge", "text spills out of its box",
  ]));
  await page.evaluate(() => { Object.assign((document.querySelector(".top-ctl") as HTMLElement).style, { flexWrap: "wrap", maxWidth: "120px" }); });
  const kinds2 = new Set((await page.evaluate(findProblems, 360)).map((p) => p.kind));
  expect(kinds2.has("the header's links and buttons wrap")).toBe(true);
  await ctx.close();
});
