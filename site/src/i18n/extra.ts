/**
 * Languages added for one page load, before the first render (main.tsx): never a visitor's.
 *
 * - The tests' hook: Playwright sets `window.__siteI18nTest = { languages: [...] }` with `page.addInitScript` before
 *   the app's scripts run (tests/i18n.spec.ts, i18n_pseudo.spec.ts, i18n_phone.spec.ts). Each entry is a fake second
 *   language with a dictionary the test built (the pseudo language, or a few keys), under a code of the table (it takes
 *   the table's name, place and `htmlLang`: `pt` is `pt-PT`) or another one (after the table). `delayMs` makes its load
 *   slow, `fail` makes it fail, as a chunk that cannot be fetched.
 * - The dev server's `?i18n=pseudo` (before the `#`): the pseudo language (./pseudo.ts) as "Pseudo (en-XA)", so the
 *   switcher shows and the page can be read in a long, foreign-looking text. `import.meta.env.DEV` is false in a
 *   build, so the build drops this branch and ./pseudo.ts with it.
 */

import { addLanguage, languageEntry, type LanguageCode } from "./languages";
import type { LooseDictionary } from "./types";

export interface TestLanguage {
  readonly code: string;
  readonly name?: string;
  readonly htmlLang?: string;
  readonly dict: LooseDictionary;
  readonly delayMs?: number;
  readonly fail?: boolean;
}

declare global {
  interface Window {
    __siteI18nTest?: { readonly languages?: readonly TestLanguage[] };
  }
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function installExtraLanguages(): Promise<void> {
  for (const l of (typeof window === "undefined" ? undefined : window.__siteI18nTest)?.languages ?? []) {
    const table = languageEntry(l.code);
    addLanguage({
      code: l.code as LanguageCode,
      name: l.name ?? table?.name ?? l.code,
      ...((l.htmlLang ?? table?.htmlLang) ? { htmlLang: l.htmlLang ?? table?.htmlLang } : {}),
      load: async () => {
        if (l.delayMs) await wait(l.delayMs);
        if (l.fail) throw new Error(`test language ${l.code}: load failed on purpose`);
        return l.dict;
      },
    });
  }
  if (import.meta.env.DEV && new URLSearchParams(location.search).get("i18n") === "pseudo") {
    const [{ pseudoDictionary }, { en }] = await Promise.all([import("./pseudo"), import("./locales/en")]);
    addLanguage({ code: "en-XA" as LanguageCode, name: "Pseudo (en-XA)", load: async () => pseudoDictionary(en) });
  }
}
