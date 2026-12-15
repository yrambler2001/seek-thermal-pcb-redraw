// The language switch and how a language is chosen (docs/SITE.md section 45; the toolkit's languages.test.tsx and
// i18n.test.tsx, as browser tests): which languages the switch offers and in which order, ?lang= (before the #), the
// saved choice, navigator.languages (an exact tag, then the primary subtag), <html lang> (htmlLang: pt-PT, sr-Latn), no
// English flash before a slow language, a pick in one tab followed by another, a language that fails to load. The
// second languages are fakes handed to the page before it starts (tests/i18n_helpers.ts, src/i18n/extra.ts): no
// visitor ever has them.
import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  DE, LANG_KEY, addLanguages, fake, firstNav, htmlLang, inTableOrder, offeredCodes, setBrowserLanguages, storedLang, tableEntry,
} from "./i18n_helpers";

const BASE = "/seek-thermal-pcb-redraw/";

test("the switch is shown only when a second language is offered; the languages offered are English and the folders", async ({ page }) => {
  await page.goto("./");
  await expect(page.locator(".tile")).toHaveCount(9);
  const offered = offeredCodes();
  expect(await page.evaluate(() => (window as unknown as { __site: { languages: string[] } }).__site.languages)).toEqual(offered);
  await expect(page.locator("#language-switch")).toHaveCount(offered.length > 1 ? 1 : 0);
  expect(await htmlLang(page)).toBe("en");
  /* a ?lang= for a language not offered falls through to the next step (English here) */
  if (!offered.includes("bg")) {
    await page.goto("./?lang=bg#/about");
    await expect(page.locator("h1")).toHaveText("About");
    expect(await htmlLang(page)).toBe("en");
  }
});

test("the switch: the table's order, each option its own name and lang, a screen-reader label; the name from 720 px", async ({ page, isMobile }) => {
  /* given in a scrambled order: the switch shows the table's order (English, Latin, Cyrillic, Chinese names) */
  const extra = [fake("zh-Hans", "板"), fake("uk", "Плати"), fake("pt", "Placas"), fake("sr", "Ploče"), DE];
  await addLanguages(page, extra);
  await page.goto("./");
  const codes = inTableOrder([...offeredCodes(), ...extra.map((l) => l.code)]);
  const options = await page.locator("#language-switch option").evaluateAll((os) =>
    os.map((o) => [(o as HTMLOptionElement).value, o.textContent, o.getAttribute("lang")]));
  expect(options).toEqual(codes.map((c) => [c, tableEntry(c)!.name, tableEntry(c)!.htmlLang ?? c]));
  expect(codes.slice(0, 1)).toEqual(["en"]);
  /* the select is named by its label, in the language in use */
  await expect(page.getByLabel("Language", { exact: true })).toHaveValue("en");
  await expect(page.locator(".lang-sw .lang-name")).toHaveText("English");
  /* the language's own name from 720 px up, the icon alone on a phone */
  await expect(page.locator(".lang-sw .lang-name")).toBeVisible({ visible: !isMobile });
  await page.selectOption("#language-switch", "de");
  await expect(page.getByLabel("Sprache", { exact: true })).toHaveValue("de");
  await expect(page.locator(".lang-sw .lang-name")).toHaveText("Deutsch");
});

test("?lang= sets the visit's language; a pick keeps it, drops ?lang= and keeps the hash; the saved choice; ?lang= beats it", async ({ page }) => {
  await addLanguages(page, [DE]);
  await page.goto("./?lang=de#/about");
  await expect(page.locator(".top nav a").first()).toHaveText("Platinen");
  expect(await htmlLang(page)).toBe("de");
  await expect(page).toHaveTitle("Über - seek-thermal-pcb-redraw");
  expect(await storedLang(page)).toBeNull();               // ?lang= is for this visit: nothing kept
  /* a pick: loaded, kept, ?lang= gone, the hash (the route) unchanged */
  await page.selectOption("#language-switch", "en");
  await expect(page.locator(".top nav a").first()).toHaveText("Boards");
  expect(await htmlLang(page)).toBe("en");
  await expect(page).toHaveTitle("About - seek-thermal-pcb-redraw");
  expect(new URL(page.url()).search).toBe("");
  expect(new URL(page.url()).hash).toBe("#/about");
  expect(await storedLang(page)).toBe("en");
  await page.reload();
  expect(await firstNav(page)).toBe("Boards");
  /* the saved choice is the next visit's language ... */
  await page.selectOption("#language-switch", "de");
  await expect(page.locator(".top nav a").first()).toHaveText("Platinen");
  expect(await storedLang(page)).toBe("de");
  await page.goto("./#/");
  await page.reload();
  await expect(page.locator("h1")).toHaveText("KiCad-Nachzeichnungen von neun Seek-Thermal-Platinen");
  expect(await htmlLang(page)).toBe("de");
  /* ... unless a link says ?lang= (for that visit only: the saved choice stays) */
  await page.goto("./?lang=en#/");
  await expect(page.locator("h1")).toHaveText("KiCad redraws of nine Seek Thermal boards");
  expect(await storedLang(page)).toBe("de");
  /* a saved value that is no offered language is no choice */
  await page.evaluate((k) => localStorage.setItem(k, "xx"), LANG_KEY);
  await page.goto("./#/");
  await expect(page.locator(".tile")).toHaveCount(9);
  expect(await firstNav(page)).toBe("Boards");
});

test("plurals and numbers follow the language (a fake German: 6 Kupferlagen, 16,38 x 18,41 mm)", async ({ page }) => {
  await addLanguages(page, [DE]);
  await page.goto("./?lang=de#/");
  const tile = page.locator(".tile").filter({ has: page.locator("strong", { hasText: /^Mosaic_PCB604_REV_B$/ }) });
  await expect(tile).toContainText("6 Kupferlagen, 16,38 x 18,41 mm, 49 parts");
  await page.goto("./?lang=en#/");
  await expect(tile).toContainText("6 copper layers, 16.38 x 18.41 mm, 49 parts");
});

test.describe("navigator.languages", () => {
  /* [the browser's list, the language picked, its <html lang>, also offer a fake pt-BR (a code outside the table)] */
  const cases: [string[], string, string, boolean?][] = [
    [["ja-JP", "de-AT", "en"], "de", "de"],             // the first that matches, by its primary subtag
    [["pt-BR"], "pt", "pt-PT"],                          // <html lang> from the registry's htmlLang
    [["sr-Cyrl-RS"], "sr", "sr-Latn"],
    [["zh-TW"], "zh-Hans", "zh-Hans"],
    [["en-GB", "de"], "en", "en"],                       // English is a match too
    [["ja", "ko"], "en", "en"],                          // nothing matches: English
    [["pt-BR", "de"], "pt-BR", "pt-BR", true],           // an exact tag before a primary subtag ...
    [["pt-AO"], "pt", "pt-PT", true],                    // ... which finds the first offered pt
  ];
  for (const [tags, code, lang, br] of cases) {
    test(`${tags.join(", ")} -> ${code}${br ? " (pt-BR offered too)" : ""}`, async ({ page }) => {
      await addLanguages(page, [DE, fake("pt", "Placas"), fake("sr", "Ploče"), fake("zh-Hans", "板"),
        ...(br ? [fake("pt-BR", "Placas BR", { name: "Português (Brasil)" })] : [])]);
      await setBrowserLanguages(page, tags);
      await page.goto("./");
      await expect(page.locator(".tile")).toHaveCount(9);
      expect(await page.evaluate(() => (window as unknown as { __site: { lang: string } }).__site.lang)).toBe(code);
      expect(await htmlLang(page)).toBe(lang);
      await expect(page.locator("#language-switch")).toHaveValue(code);
    });
  }
});

test("no English first: the first render is already in the language (a slow chunk)", async ({ page }) => {
  await addLanguages(page, [{ ...DE, delayMs: 800 }]);
  await page.addInitScript(() => {
    const seen = { text: null as string | null, lang: null as string | null };
    (window as unknown as { __first: typeof seen }).__first = seen;
    new MutationObserver((_, obs) => {
      const root = document.getElementById("root");
      if (root && root.childElementCount > 0 && seen.text === null) {
        seen.text = root.textContent;
        seen.lang = document.documentElement.lang;
        obs.disconnect();
      }
    }).observe(document, { childList: true, subtree: true });
  });
  await page.goto("./?lang=de#/about");
  await page.waitForFunction(() => (window as unknown as { __first: { text: string | null } }).__first.text !== null);
  const first = await page.evaluate(() => (window as unknown as { __first: { text: string; lang: string } }).__first);
  expect(first.lang).toBe("de");
  expect(first.text).toContain("Platinen");
  expect(first.text).not.toContain("Boards");
});

test("a language that fails to load leaves the page as it was", async ({ page }) => {
  await addLanguages(page, [{ ...DE, fail: true }]);
  await page.goto("./#/about");
  await page.selectOption("#language-switch", "de");
  await page.waitForTimeout(400);
  expect(await firstNav(page)).toBe("Boards");
  expect(await htmlLang(page)).toBe("en");
  await expect(page.locator("#language-switch")).toHaveValue("en");
  expect(await storedLang(page)).toBeNull();
  /* a link to it opens in English */
  await page.goto("./?lang=de#/about");
  await expect(page.locator("h1")).toHaveText("About");
  expect(await htmlLang(page)).toBe("en");
});

test("while a pick loads, the switch shows the pick; a later pick wins over a slow one", async ({ page }) => {
  await addLanguages(page, [{ ...DE, delayMs: 1500 }]);
  await page.goto("./#/about");
  await page.selectOption("#language-switch", "de");
  await expect(page.locator("#language-switch")).toHaveValue("de");
  expect(await firstNav(page)).toBe("Boards");              // still loading: the page is still English
  await page.selectOption("#language-switch", "en");      // changed my mind
  await page.waitForTimeout(1800);                        // the German load ends: dropped
  expect(await firstNav(page)).toBe("Boards");
  await expect(page.locator("#language-switch")).toHaveValue("en");
  expect(await storedLang(page)).toBe("en");
});

test("a pick in one tab is followed by the site's other tabs, which drop their own ?lang=", async ({ context, isMobile }) => {
  test.skip(isMobile, "the same on both projects");
  await addLanguages(context, [DE]);
  const a = await context.newPage(), b = await context.newPage();
  await a.goto(BASE + "#/");
  await b.goto(BASE + "?lang=en#/about");
  await expect(a.locator(".tile")).toHaveCount(9);
  await expect(b.locator("h1")).toHaveText("About");
  await a.selectOption("#language-switch", "de");
  await expect(b.locator(".top nav a").first()).toHaveText("Platinen");
  expect(await htmlLang(b)).toBe("de");
  await expect(b).toHaveTitle("Über - seek-thermal-pcb-redraw");
  expect(new URL(b.url()).search).toBe("");
  expect(new URL(b.url()).hash).toBe("#/about");
  /* and back, from the other tab */
  await b.selectOption("#language-switch", "en");
  await expect(a.locator(".top nav a").first()).toHaveText("Boards");
  expect(await htmlLang(a)).toBe("en");
});

/* The real languages' chunks (site review 8, S4; no test fakes: src/i18n/languages.ts import.meta.glob): a first visit
 * in English fetches none; a pick fetches that language's chunk alone, once; a link with ?lang= fetches only its own. */
test("the language chunks: an English first load fetches none, a pick only its own, once", async ({ page, isMobile }) => {
  test.skip(isMobile, "the same on both projects");
  const codes = offeredCodes().filter((c) => c !== "en");
  test.skip(codes.length < 2, "needs translated folders");
  const built = fs.readdirSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "dist", "assets"));
  const chunk = new RegExp(`^(${codes.map((c) => c.replace(/[-]/g, "\\-")).join("|")})-[\\w-]{8}\\.js$`);
  /* the pattern names one built chunk per language, and nothing else */
  expect(codes.map((c) => built.filter((f) => chunk.exec(f)?.[1] === c).length)).toEqual(codes.map(() => 1));
  const fetched: string[] = [];
  page.on("request", (r) => { const m = chunk.exec(new URL(r.url()).pathname.split("/").pop() ?? ""); if (m) fetched.push(m[1]!); });
  await page.goto("./#/");
  await expect(page.locator(".tile")).toHaveCount(9);
  await page.waitForLoadState("networkidle");
  expect(fetched, "an English first load").toEqual([]);
  const [first, second] = [codes.includes("lt") ? "lt" : codes[0]!, codes.includes("uk") ? "uk" : codes[1]!];
  await page.selectOption("#language-switch", first);
  await expect.poll(() => htmlLang(page)).toBe(tableEntry(first)!.htmlLang ?? first);
  await page.waitForLoadState("networkidle");
  expect(fetched, `a pick of ${first}`).toEqual([first]);
  /* back to English and to it again: nothing more; another language: its own */
  await page.selectOption("#language-switch", "en");
  await expect.poll(() => htmlLang(page)).toBe("en");
  await page.selectOption("#language-switch", first);
  await expect.poll(() => htmlLang(page)).toBe(tableEntry(first)!.htmlLang ?? first);
  await page.selectOption("#language-switch", second);
  await expect.poll(() => htmlLang(page)).toBe(tableEntry(second)!.htmlLang ?? second);
  await page.waitForLoadState("networkidle");
  expect(fetched).toEqual([first, second]);
  /* a link in a language: its chunk only (a new visit: the saved pick cleared first) */
  await page.evaluate((k) => localStorage.removeItem(k), LANG_KEY);
  fetched.length = 0;
  await page.goto("./?lang=de#/about");
  await expect.poll(() => htmlLang(page)).toBe("de");
  await page.waitForLoadState("networkidle");
  expect(fetched, "?lang=de").toEqual(["de"]);
});
