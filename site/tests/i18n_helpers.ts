// Helpers of the i18n tests (docs/SITE.md section 45): fake languages handed to the page before it starts
// (src/i18n/extra.ts reads window.__siteI18nTest), the browser's language list, the pseudo language.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { BrowserContext, Page } from "@playwright/test";
import { en } from "../src/i18n/locales/en";
import { LANGUAGE_TABLE } from "../src/i18n/languages";
import { pseudoDictionary } from "../src/i18n/pseudo";

export const LANG_KEY = "seek-thermal-pcb-redraw:lang";

export interface TestLanguage {
  code: string;
  name?: string;
  dict: object;
  delayMs?: number;
  fail?: boolean;
}

/** A few German words (the rest falls back to English key by key): enough to see which language the page is in. */
export const DE: TestLanguage = {
  code: "de",
  dict: {
    app: { "nav.boards": "Platinen", "nav.about": "Über", "language.label": "Sprache", "title.about": "Über - {site}" },
    home: { "intro.title": "KiCad-Nachzeichnungen von neun Seek-Thermal-Platinen" },
    common: { "count.copperLayers": { one: "{count} Kupferlage", other: "{count} Kupferlagen" } },
  },
};

/** One word in another language, for the languages the order / matching tests only need to tell apart. */
export const fake = (code: string, word: string, extra: Partial<TestLanguage> = {}): TestLanguage =>
  ({ code, dict: { app: { "nav.boards": word } }, ...extra });

/** The pseudo language (src/i18n/pseudo.ts) under the usual pseudo-locale tag; its name has no ASCII letter either. */
export const PSEUDO: TestLanguage = { code: "en-XA", name: "Ƥšéüðö", dict: pseudoDictionary(en) };

/** Offers `languages` on every page of `target` (before the app's scripts run). */
export async function addLanguages(target: Page | BrowserContext, languages: TestLanguage[]) {
  await target.addInitScript((langs) => {
    (window as unknown as { __siteI18nTest: unknown }).__siteI18nTest = { languages: langs };
  }, languages);
}

/** The browser's preferred languages (navigator.languages / navigator.language) on every page of `target`. */
export async function setBrowserLanguages(target: Page | BrowserContext, tags: string[]) {
  await target.addInitScript((list) => {
    Object.defineProperty(Navigator.prototype, "languages", { get: () => list, configurable: true });
    Object.defineProperty(Navigator.prototype, "language", { get: () => list[0], configurable: true });
  }, tags);
}

/** The languages the site offers without the tests' help: English and every translated folder, in the table's order. */
export function offeredCodes(): string[] {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const dir = path.resolve(here, "..", "src", "i18n", "locales");
  const folders = new Set(fs.readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name));
  return LANGUAGE_TABLE.filter((e) => e.code === "en" || folders.has(e.code)).map((e) => e.code);
}

/** The table's order of `codes` (codes outside the table last, as the registry puts them). */
export function inTableOrder(codes: string[]): string[] {
  const at = (c: string) => { const i = LANGUAGE_TABLE.findIndex((e) => e.code === c); return i < 0 ? 999 : i; };
  return [...new Set(codes)].sort((a, b) => at(a) - at(b));
}

export const tableEntry = (code: string) => LANGUAGE_TABLE.find((e) => e.code === code);

export const htmlLang = (page: Page) => page.evaluate(() => document.documentElement.lang);
export const storedLang = (page: Page) => page.evaluate((k) => localStorage.getItem(k), LANG_KEY);
export const firstNav = (page: Page) => page.locator(".top nav a").first().textContent();
