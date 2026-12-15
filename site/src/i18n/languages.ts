// Ported from seek-thermal-firmware-toolkit packages/web/src/i18n (MIT, the same owner); here a language is offered
// when its folder exists (no shared file to edit), not by an entry added to a list.
/**
 * The language registry: every language the site may offer, in the switcher's order, and which of them it offers.
 *
 * `LANGUAGE_TABLE` is the full, ordered table of the twenty languages (the toolkit's): code, native name, `htmlLang`.
 * A language is OFFERED when its folder `locales/<code>/index.ts` exists: `import.meta.glob` finds the folders at
 * build time, each one a lazy import (its own chunk, fetched the first time the language is used). English is
 * bundled and always offered. So a translator adds a language by adding its folder, and nothing else: no shared file
 * to edit (README.md, "How to add a language"). A folder whose name is not a code of the table is never offered
 * (tests/i18n_dict.spec.ts fails on it).
 *
 * The order is the toolkit's rule: English first, then the native names in Latin script in alphabetical order, then
 * Cyrillic, then Chinese. tests/i18n_dict.spec.ts checks it from the names.
 */

import type { LooseDictionary } from "./types";
import { en } from "./locales/en";

/** Every language planned for the site. Only the offered ones (`offeredLanguages()`) can be picked. */
export type LanguageCode =
  | "en" | "bg" | "cs" | "de" | "es" | "et" | "fr" | "hu" | "it" | "lt"
  | "lv" | "pl" | "pt" | "ro" | "ru" | "sk" | "sl" | "sr" | "uk" | "zh-Hans";

export interface LanguageEntry {
  /** A BCP 47 tag, as URLs (`?lang=`), storage and the switcher use it. */
  readonly code: LanguageCode;
  /** The language's own name for itself, as the switcher shows it. */
  readonly name: string;
  /**
   * The tag for `<html lang>` and the switcher's options, when the text is more specific than `code`: hyphenation,
   * fonts and screen-reader voices key on it. Defaults to `code`.
   */
  readonly htmlLang?: string;
}

/** An offered language: an entry of the table and how its dictionary loads. */
export interface OfferedLanguage extends LanguageEntry {
  readonly load: () => Promise<LooseDictionary>;
}

export const DEFAULT_LANGUAGE: LanguageCode = "en";

/** All twenty, in the switcher's order. */
export const LANGUAGE_TABLE: readonly LanguageEntry[] = [
  { code: "en", name: "English" },
  { code: "cs", name: "Čeština" },
  { code: "de", name: "Deutsch" },
  { code: "et", name: "Eesti" },
  { code: "es", name: "Español" },
  { code: "fr", name: "Français" },
  { code: "it", name: "Italiano" },
  { code: "lv", name: "Latviešu" },
  { code: "lt", name: "Lietuvių" },
  { code: "hu", name: "Magyar" },
  { code: "pl", name: "Polski" },
  /* European Portuguese (pt-PT spelling and plural rules). */
  { code: "pt", name: "Português", htmlLang: "pt-PT" },
  /* Romanian: `ro-RO` and `ro-MD` browsers match it by the primary subtag. */
  { code: "ro", name: "Română" },
  { code: "sk", name: "Slovenčina" },
  { code: "sl", name: "Slovenščina" },
  /* Serbian in Latin script (gajica), the ekavian standard: `sr-Latn`; `sr-Cyrl` browsers match it by the primary subtag. */
  { code: "sr", name: "Srpski", htmlLang: "sr-Latn" },
  { code: "bg", name: "Български" },
  { code: "ru", name: "Русский" },
  { code: "uk", name: "Українська" },
  { code: "zh-Hans", name: "简体中文" },
];

/**
 * The translated folders, found at build time, each a lazy import; English is bundled (and left out here, so it is not
 * split off). A function, not a module-level constant, so that Node (the tests read LANGUAGE_TABLE) can load this
 * module: Vite turns the call into the list of folders, Node never calls it.
 */
const folders = () => import.meta.glob<{ default: LooseDictionary }>(["./locales/*/index.ts", "!./locales/en/index.ts"]);

/** The folder code of a glob path (`./locales/de/index.ts` → `de`). */
export function folderCode(path: string): string {
  return path.replace(/^\.\/locales\//, "").replace(/\/index\.ts$/, "");
}

/** Languages added at run time, before the first render: the tests' fake languages and the dev server's pseudo one. */
const extra = new Map<string, OfferedLanguage>();
let offered: readonly OfferedLanguage[] | null = null;

/**
 * Offers one more language for this page load only (main.tsx calls it before `initI18n()`, from the tests' hook
 * `window.__siteI18nTest` and the dev server's `?i18n=pseudo`). A code of the table keeps the table's name, place and
 * `htmlLang` unless the entry gives its own; another code goes after the table. Never called on a visitor's page.
 */
export function addLanguage(entry: OfferedLanguage): void {
  extra.set(entry.code, entry);
  offered = null;
}

function folderLoader(code: string): (() => Promise<LooseDictionary>) | undefined {
  const load = folders()[`./locales/${code}/index.ts`];
  return load === undefined ? undefined : () => load().then((m) => m.default);
}

/** The languages the switcher offers, in its order: English, each table language whose folder exists, the extras. */
export function offeredLanguages(): readonly OfferedLanguage[] {
  if (offered !== null) return offered;
  const out: OfferedLanguage[] = [];
  for (const entry of LANGUAGE_TABLE) {
    const added = extra.get(entry.code);
    if (added !== undefined) out.push({ ...entry, ...added });
    else if (entry.code === DEFAULT_LANGUAGE) out.push({ ...entry, load: () => Promise.resolve(en) });
    else {
      const load = folderLoader(entry.code);
      if (load !== undefined) out.push({ ...entry, load });
    }
  }
  for (const [code, added] of extra) if (!LANGUAGE_TABLE.some((entry) => entry.code === code)) out.push(added);
  offered = out;
  return out;
}

/** The registry entry of a code (offered or not), for its name and `htmlLang`. */
export function languageEntry(code: string): LanguageEntry | undefined {
  return offeredLanguages().find((entry) => entry.code === code) ?? LANGUAGE_TABLE.find((entry) => entry.code === code);
}
