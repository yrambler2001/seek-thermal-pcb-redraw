// The pseudo language (docs/SITE.md section 45; the toolkit's pseudo-locale.test.tsx, MIT, the same owner): every
// English entry with its letters swapped for accented look-alikes (src/i18n/pseudo.ts), handed to the page as a test
// language. The pages and the viewer tabs are rendered in it (with the Customise drawer, a picked part, the panels'
// selections, a schematic sheet, the fallback viewer without WebGL 2), and any ASCII word left on them (text, alt,
// title, aria-label, placeholder, the document's title) that is not the DATA's (ids, refs, nets, part values: every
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
  [/\bX-ray 1 raw\b/g, "the raw X-ray's name in the Layers list, a photo's name like the X-ray renders' (X-ray 2 global: data)"],
  [/#[0-9A-Fa-f]{6}\b/g, "colour values (the Customise drawer's tooltips: back to #24B96B)"],
];

/* Parts of the page this check leaves out. */
const SKIP = [
  "noscript",                     // index.html's static no-JavaScript line: no script, no translation
  "#language-switch option",      // each language's own name, by design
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

/** Every string of the data the pages show: board ids, markings, refs, nets, part values, sheet names. The
 *  dictionaries' own texts (each board's title and text, the pair maps' sentences, the release files' labels, the
 *  photos' credit) are left out: those must be translated. A lone lower-case word (an enum such as "copper", "sensor")
 *  is left out too. */
async function dataStrings(request: import("@playwright/test").APIRequestContext): Promise<string[]> {
  const out = new Set<string>();
  const add = (v: unknown, key = ""): void => {
    if (typeof v === "string") {
      /* a photo's credit is translated (viewer:photoCredit); its name and licence go into it as they are */
      const credit = key === "credit" ? /^Photo: (.+), (CC BY-SA [\d.]+), aligned to the board$/.exec(v) : null;
      if (credit) { out.add(credit[1]!); out.add(credit[2]!); return; }
      if (["title", "text", "label", "split", "notes", "note", "credit"].includes(key) || /^[a-z]+$/.test(v)) return;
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
  for (const b of index.boards) {
    const meta = await get(`boards/${b.id}/board.json`);
    add(meta);
    add(await get(`boards/${b.id}/parts.json`));
    /* the viewers' data: the schematic (sheet names and paths, values, pin and net names, texts), the boardview (its
     * parts' values, makers, descriptions), the copper's net names */
    for (const f of ["schematic_json", "boardview_json"]) if (meta.files[f]) add(await get(meta.files[f].src));
    add((await get(`boards/${b.id}/geometry.json`)).nets);
  }
  for (const p of index.pairs) {
    const pair = await get(`pairs/${p.slug}/pair.json`);
    add(pair);
    if (pair.files.schematic_json) add(await get(pair.files.schematic_json.src));
  }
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

/** What is left of `text` without the data's strings (`data`: the longest first, so "USB" does not cut "USB_DM_CONN"
 *  short: words()) and the allowlist's words. */
function leftover(text: string, data: string[]): string {
  let s = text;
  for (const d of data) if (s.includes(d)) s = s.replace(new RegExp(`(?<![A-Za-z0-9])${esc(d)}(?![A-Za-z0-9])`, "g"), " ");
  for (const [re] of ALLOW) s = s.replace(re, " ");
  return s;
}
/** What a page may show as it is: what its URL or a search asked for, and the data; the longest first. */
const words = (asked: string[], data: string[]) => [...asked, ...data].sort((a, b) => b.length - a.length);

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
    const known = words(asked, data);
    for (const [where, text] of await page.evaluate(pageTexts, SKIP)) {
      checked++;
      const left = leftover(text, known);
      if (/[A-Za-z]/.test(left)) problems.push(`${path} | ${where} | ${text.slice(0, 140)} | left: ${left.replace(/\s+/g, " ").trim().slice(0, 80)}`);
    }
  }
  console.log(`pseudo language: ${PAGES.length} pages, ${checked} texts checked, ${problems.length} with English`);
  expect(problems).toEqual([]);
  expect(checked).toBeGreaterThan(300);
});

/* The viewer tabs, each with what opens more of its text: `act` clicks or types, then hands back for another look
 * (`look()`); `asked`: what the URL or a search typed, shown back as it is. A look with a colour set by hand (the
 * Customise drawer's reset buttons, the contrast "off"), an outline (its width slider) and a look none of "Start from"
 * has ("Your settings"). */
const LOOK = "L2-PG-E1-s1.00-c0.00-g0.30-w4.0-pl1.60-cuFF00FF";
type View = { path: string; asked?: string[]; act?: (page: Page, look: () => Promise<void>) => Promise<void> };
const search = (sel: string, text: string) => async (page: Page, look: () => Promise<void>) => {
  await page.locator(sel).fill(text);
  await page.locator(sel).press("Enter");
  await page.waitForTimeout(300);
  await look();
};
const VIEWS: View[] = [
  /* 3D: the photos on the board (the credit, the drawer's photos note), a picked part's card, the Customise drawer */
  { path: `#/b/Mosaic_PCB604_REV_B/3d?skin=photo&part=U2&look=${LOOK}`, asked: [LOOK], act: async (page, look) => {
    await page.locator(".m3d-bar .lk-open").click();
    await page.locator(".lk-drawer summary").click();
    await look();
  } },
  /* the layer stack with a net and the photos */
  { path: "#/b/Mosaic_PCB604_REV_B/3d?stack=1&net=GND&sp=1" },
  /* Layers: a part, then a search with no match; an X-ray layer with a net, turned, flipped, the outlines, the swipe
   * line; the turned board's default view */
  { path: "#/b/Mosaic_PCB604_REV_B/layers?part=U2", asked: ["zzzz-nothing"], act: search(".lv-search input", "zzzz-nothing") },
  { path: "#/b/S304_18FPS/layers?l=In1.Cu&net=GND&rot=90&fh=1&outl=1&x=0.5" },
  { path: "#/b/S304_Nano_27FPS/layers" },
  /* Boardview: a part; a clicked pad with its net, turned and flipped; a net the board lacks (with the summary); a
   * search with several nets, then one with none */
  { path: "#/b/Mosaic_PCB604_REV_B/boardview?part=U2" },
  { path: "#/b/Mosaic_PCB604_REV_B/boardview?net=GND&part=U2&pin=A1&rot=90&fv=1" },
  { path: "#/b/Mosaic_PCB604_REV_B/boardview?net=NOPE", asked: ["NOPE"] },
  { path: "#/b/Mosaic_PCB604_REV_B/boardview", asked: ["USB", "zzzz-nothing"], act: async (page, look) => {
    await search(".lv-search input", "USB")(page, look);
    await search(".lv-search input", "zzzz-nothing")(page, look);
  } },
  /* Schematic: a part; a net on a sheet below the root (the path over the drawing), then a search with no match */
  { path: "#/b/Mosaic_PCB604_REV_B/schematic?part=U2" },
  { path: "#/b/Mosaic_PCB604_REV_B/schematic?net=GND&sheet=1", asked: ["zzzz-nothing"], act: search(".lv-search input", "zzzz-nothing") },
  /* a pair: a row of the join map clicked (the previews' joined pin, the pair schematic's part and net) */
  { path: "#/pair/S304_18FPS%2BMosaic_PCB604_REV_B", act: async (page, look) => {
    await page.locator("table.join tbody tr").first().click();
    await expect(page.locator(".mini p").first()).toBeVisible();
    await page.waitForLoadState("networkidle");
    await look();
  } },
];

/** Waits until the viewer of `path` has its data in and is drawn (as the viewers' own tests wait). */
async function viewerReady(page: Page, path: string) {
  const board = decodeURIComponent(/#\/b\/([^/?]+)/.exec(path)?.[1] ?? "");
  type W = { __m3d?: { ready: () => boolean }; __stack?: { paints: number; extent?: unknown }; __layers?: { ready: boolean; board: string } };
  const long = { timeout: 90_000 };
  if (path.includes("/3d") && path.includes("stack=1"))
    await page.waitForFunction(() => { const h = (window as W).__stack; return !!h?.extent && h.paints > 0; }, undefined, long);
  else if (path.includes("/3d"))
    await page.waitForFunction((b) => {
      const h = (window as W).__m3d, v = document.querySelector(".m3d-view") as HTMLElement | null;
      return !!h && h.ready() && v?.dataset.board === b && v.dataset.ready === "1";
    }, board, long);
  else if (path.includes("/layers"))
    await page.waitForFunction((b) => { const h = (window as W).__layers; return !!h?.ready && h.board === b; }, board, long);
  else if (path.includes("/boardview")) await page.locator(".bv-view[data-ready='1']").waitFor(long);
  else if (path.includes("/schematic")) await page.locator(".sch-view img").waitFor(long);
  else if (path.startsWith("#/pair/")) { await page.locator(".mini canvas").first().waitFor(long); await page.locator(".sch-view img").waitFor(long); }
  await settle(page);
}

/** Checks the page's texts now; returns the problems and how many texts were looked at. */
async function check(page: Page, path: string, asked: string[], data: string[], problems: string[]): Promise<number> {
  let n = 0;
  const known = words(asked, data);
  for (const [where, text] of await page.evaluate(pageTexts, SKIP)) {
    n++;
    const left = leftover(text, known);
    if (/[A-Za-z]/.test(left)) problems.push(`${path} | ${where} | ${text.slice(0, 140)} | left: ${left.replace(/\s+/g, " ").trim().slice(0, 80)}`);
  }
  return n;
}

test("the pseudo language: no English in the viewer tabs (3D, the layer stack, Layers, Boardview, Schematic, a pair's previews)", async ({ page, request, isMobile }) => {
  test.skip(isMobile, "one pass is enough (the phone test covers the layout)");
  test.slow();
  const data = await dataStrings(request);
  await addLanguages(page, [PSEUDO]);
  const problems: string[] = [];
  let checked = 0;
  for (const v of VIEWS) {
    await page.goto("./?lang=en-XA" + v.path);
    await expect(page.locator(".top nav a").first()).toHaveText(/^⟦.*Б⟧$/);
    await viewerReady(page, v.path);
    const look = async () => { checked += await check(page, v.path, v.asked ?? [], data, problems); };
    await look();
    if (v.act) await v.act(page, look);
  }
  console.log(`pseudo language, viewers: ${VIEWS.length} views, ${checked} texts checked, ${problems.length} with English`);
  expect(problems).toEqual([]);
  expect(checked).toBeGreaterThan(1500);
});

test("the pseudo language: the Layers tab without WebGL 2 (its fallback viewer)", async ({ browser, baseURL, request, isMobile }) => {
  test.skip(isMobile, "one pass is enough");
  test.slow();
  const data = await dataStrings(request);
  const ctx = await browser.newContext({ baseURL, locale: "en-US", viewport: { width: 1440, height: 900 } });
  /* no WebGL 2: the board page shows LayerView (pages/Board.tsx hasWebGL2) */
  await ctx.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
      return type === "webgl2" ? null : (get as (...a: unknown[]) => unknown).call(this, type, ...rest);
    } as typeof get;
  });
  await addLanguages(ctx, [PSEUDO]);
  const page = await ctx.newPage();
  const problems: string[] = [];
  let checked = 0;
  /* the inner layers' help, the X-rays' help (with the swipe line), the bottom's help turned and flipped, a photo alone */
  for (const path of [
    "#/b/Mosaic_PCB604_REV_B/layers?l=In1.Cu",
    "#/b/S304_18FPS/layers?l=In1.Cu&x=0.5",
    "#/b/Mosaic_PCB604_REV_B/layers?l=B.Cu&side=bottom&rot=90&fh=1",
    "#/b/Mosaic_PCB604_REV_B/layers?l=photo:F.Cu",
  ]) {
    await page.goto("./?lang=en-XA" + path);
    await page.locator(".lv-stage").waitFor();
    await settle(page);
    expect(await page.locator(".lv-deck").count(), "the fallback viewer, not the WebGL 2 one").toBe(0);
    checked += await check(page, path, [], data, problems);
  }
  await ctx.close();
  console.log(`pseudo language, Layers without WebGL 2: ${checked} texts checked, ${problems.length} with English`);
  expect(problems).toEqual([]);
  expect(checked).toBeGreaterThan(200);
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
