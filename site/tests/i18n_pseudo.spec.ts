// The pseudo language (docs/SITE.md section 45; the toolkit's pseudo-locale.test.tsx, MIT, the same owner): every
// English entry with its letters swapped for accented look-alikes (src/i18n/pseudo.ts), handed to the page as a test
// language. The pages phase 1 translated are rendered in it, and any ASCII word left on them (text, alt, title,
// aria-label, the document's title) that is not the DATA's (ids, refs, nets, part values, the pair maps' notes: every
// string of the JSON the page shows) nor in the short allowlist below is English a dictionary does not have yet.
import { expect, test, type Page } from "@playwright/test";
import { pinName } from "../src/pinname";
import { PSEUDO, addLanguages } from "./i18n_helpers";

/* ASCII the page shows on purpose, in every language. Keep it short; say why for each line. */
const ALLOW: [RegExp, string][] = [
  [/\bseek-thermal-pcb-redraw\b/g, "the project's name (src/site.ts SITE_NAME), passed as a param"],
  [/\bGitHub\b/g, "the header's GitHub link: a name, not in the dictionary"],
  [/\b(?:CERN-OHL-S-2\.0|CC-BY-SA-4\.0|MIT)\b/g, "this project's licence ids (src/site.ts LICENCE), params"],
  [/\bhttps?:\/\/\S+/g, "URLs (About's citation)"],
  [/\bgithub\.com\/[\w./-]*/g, "the repository link's own text (About: github.com/<owner>/<repo>)"],
  [/\bdocs\/[A-Z]+\.md\b|\bLICENSES?\/?|\b(?:pcb|photo)\/(?:<board>\/)?/g, "repository paths (params, link texts: pcb/<id>/, photo/<id>/)"],
];

/* Parts of the page this check leaves out. */
const SKIP = [
  "noscript",                     // index.html's static no-JavaScript line: no script, no translation
  "#language-switch option",      // each language's own name, by design
  ".mini",                        // phase 2: the pair page's board previews (BoardMini)
  ".sch",                         // phase 2: the interactive schematic (Schematic), on the pair page
].join(", ");

/* The pages, with what a not-found page repeats of its URL (no data, no dictionary: what was asked for). */
const PAGES: [string, string[]?][] = [
  ["#/"],
  ["#/about"],
  ["#/b/Mosaic_PCB604_REV_B"],
  ["#/b/S304_Nano_27FPS?render=kicad"],
  ["#/b/Mosaic_PCB604_REV_B/downloads"],
  ["#/b/Nano_PCB5070_REV_8/schematic?pdf=1"],
  ["#/pair/S304_18FPS%2BMosaic_PCB604_REV_B"],
  ["#/pair/S304_Nano_27FPS%2BNano_PCB5070_REV_8"],
  ["#/nowhere", ["/nowhere"]],
  ["#/b/NoSuchBoard", ["NoSuchBoard"]],
  ["#/pair/x%2By", ["x+y"]],
];

/** Every string of the data the pages show: board ids, markings, refs, nets, part values, the pair maps' notes. The
 *  dictionary's own texts (each board's title and text, the release files' labels) are left out: those must be
 *  translated. A lone lower-case word (an enum such as "copper", "sensor") is left out too. */
async function dataStrings(request: import("@playwright/test").APIRequestContext): Promise<string[]> {
  const out = new Set<string>();
  const add = (v: unknown, key = ""): void => {
    if (typeof v === "string") {
      if (["title", "text", "label"].includes(key) || /^[a-z]+$/.test(v)) return;
      out.add(v);
      if (key === "name") out.add(pinName(v));
      for (const part of v.split("/")) if (part.includes(".")) out.add(part);     // a file's name out of its path
    } else if (typeof v === "number") out.add(String(v));
    else if (Array.isArray(v)) v.forEach((x) => add(x, key));
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) add(x, k);
  };
  const get = async (rel: string) => (await request.get("data/" + rel)).json();
  const index = await get("index.json");
  add(index);
  /* the release: its tag ("dev" too), the commit as the header's badge and About show it (10 characters) */
  for (const v of [index.release.tag, index.release.commit.slice(0, 10)]) out.add(v);
  for (const b of index.boards) { add(await get(`boards/${b.id}/board.json`)); add(await get(`boards/${b.id}/parts.json`)); }
  for (const p of index.pairs) add(await get(`pairs/${p.slug}/pair.json`));
  return [...out].filter((s) => /[A-Za-z]/.test(s)).sort((a, b) => b.length - a.length);
}

/** Runs in the page: each text node and each alt / title / aria-label / placeholder outside SKIP, with where it is. */
function pageTexts(skip: string): [string, string][] {
  const out: [string, string][] = [["document.title", document.title]];
  const where = (el: Element) => {
    const parts: string[] = [];
    for (let e: Element | null = el; e && e !== document.body && parts.length < 4; e = e.parentElement)
      parts.unshift(e.tagName.toLowerCase() + (e.className && typeof e.className === "string" ? "." + e.className.split(" ")[0] : ""));
    return parts.join(" > ");
  };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const el = n.parentElement;
    if (!el || el.closest(skip) || el.closest("script, style")) continue;
    const text = (n.textContent ?? "").trim();
    if (text) out.push([where(el), text]);
  }
  for (const el of document.body.querySelectorAll("[alt], [title], [aria-label], [placeholder]")) {
    if (el.closest(skip)) continue;
    for (const a of ["alt", "title", "aria-label", "placeholder"]) {
      const v = el.getAttribute(a);
      if (v) out.push([`${where(el)} @${a}`, v]);
    }
  }
  return out;
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function leftover(text: string, data: string[]): string {
  let s = text;
  for (const d of data) if (s.includes(d)) s = s.replace(new RegExp(`(?<![A-Za-z0-9])${esc(d)}(?![A-Za-z0-9])`, "g"), " ");
  for (const [re] of ALLOW) s = s.replace(re, " ");
  return s;
}

async function settle(page: Page) {
  await page.waitForLoadState("networkidle");
  await expect(page.locator("main .muted", { hasText: /^⟦/ }).filter({ hasText: "..." })).toHaveCount(0);   // no "Loading..."
}

test("the pseudo language: no English outside the data and the allowlist (home, Overview, Downloads, About, Pair)", async ({ page, request, isMobile }) => {
  test.skip(isMobile, "one pass is enough (the phone test covers the layout)");
  test.slow();
  const data = await dataStrings(request);
  await addLanguages(page, [PSEUDO]);
  const problems: string[] = [];
  let checked = 0;
  for (const [path, asked = []] of PAGES) {
    await page.goto("./?lang=en-XA" + path);
    await settle(page);
    /* the language really is the pseudo one */
    await expect(page.locator(".top nav a").first()).toHaveText(/^⟦.*Б⟧$/);
    if (path.startsWith("#/b/Mosaic_PCB604_REV_B") && !path.includes("downloads")) {
      /* a part's pins, and the mechanical footprints too */
      await page.locator("table.parts button.linklike").first().click();
      await page.locator("label.small input[type=checkbox]").check();
    }
    for (const [where, text] of await page.evaluate(pageTexts, SKIP)) {
      checked++;
      const left = leftover(text, [...asked, ...data]);
      if (/[A-Za-z]/.test(left)) problems.push(`${path} | ${where} | ${text.slice(0, 140)} | left: ${left.replace(/\s+/g, " ").trim().slice(0, 80)}`);
    }
  }
  console.log(`pseudo language: ${PAGES.length} pages, ${checked} texts checked, ${problems.length} with English`);
  expect(problems).toEqual([]);
  expect(checked).toBeGreaterThan(300);
});

test("the pseudo language check itself finds English outside a dictionary", async ({ page, isMobile }) => {
  test.skip(isMobile, "one pass is enough");
  await addLanguages(page, [PSEUDO]);
  await page.goto("./?lang=en-XA#/about");
  await expect(page.locator("h1")).toHaveText(/^⟦.*Б⟧$/);
  /* a hard-coded English sentence, as a component would leave it */
  await page.evaluate(() => { const p = document.createElement("p"); p.textContent = "Hard-coded words"; p.title = "a tooltip"; document.querySelector("main")!.append(p); });
  const found = (await page.evaluate(pageTexts, SKIP)).filter(([, text]) => /[A-Za-z]/.test(leftover(text, ["Mosaic_PCB604_REV_B"])));
  expect(found.map(([, text]) => text)).toEqual(expect.arrayContaining(["Hard-coded words", "a tooltip"]));
  expect(leftover("⟦ŭšéð ŵîţĥ Б⟧ Mosaic_PCB604_REV_B, GitHub", ["Mosaic_PCB604_REV_B"]).match(/[A-Za-z]/)).toBeNull();
});
