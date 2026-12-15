// Ported from seek-thermal-firmware-toolkit packages/web/src/i18n (MIT, the same owner), without the name / case
// sayer and the English-for-the-log reader (this site writes no log).
/**
 * The language in use, as one module-level store.
 *
 * Plain `t()` reads it directly, so code that builds strings outside React needs nothing passed in. React reads it
 * through `useSyncExternalStore` (./react.ts), so a component that calls `useT()` re-renders when it changes; App
 * calls `useLanguage()`, so the whole page re-renders on a switch.
 *
 * A language is always loaded before it is applied: `setLanguage()` awaits the chunk, then swaps the dictionary,
 * updates `<html lang>` and notifies. The page never shows half of one language and half of another, and main.tsx
 * awaits `initI18n()` before the first render, so English never flashes first.
 */

import { LANG_KEY, dropLangParam, detectLanguage, matchLanguage, readLanguageEnvironment, writeLanguageChoice } from "./detect";
import type { LanguageEnvironment } from "./detect";
import { formatNumberIn, interpolate, isPluralForms, selectPluralForm } from "./format";
import { DEFAULT_LANGUAGE, languageEntry, offeredLanguages, type LanguageCode } from "./languages";
import { en } from "./locales/en";
import type { LooseDictionary, MessageKey, ParamValue, TArgs } from "./types";

interface State {
  readonly lang: LanguageCode;
  readonly dict: LooseDictionary;
}

const ENGLISH: LooseDictionary = en;

let state: State = { lang: DEFAULT_LANGUAGE, dict: ENGLISH };
/** Bumped by every switch: a slow load that a later switch overtook is dropped. */
let generation = 0;
const listeners = new Set<() => void>();
const loaded = new Map<LanguageCode, LooseDictionary>([[DEFAULT_LANGUAGE, ENGLISH]]);

/** The language in use. */
export function getLanguage(): LanguageCode {
  return state.lang;
}

/** The tag for `<html lang>` (and `lang` attributes): `htmlLang` where the registry gives one, else the code. */
export function htmlLangOf(lang: string): string {
  return languageEntry(lang)?.htmlLang ?? lang;
}

/** For `useSyncExternalStore`: calls `listener` after every switch. */
export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Sets `<html lang>`, which screen readers, hyphenation and fonts key on. */
export function syncHtmlLang(lang: LanguageCode, doc: Document = document): void {
  doc.documentElement.lang = htmlLangOf(lang);
}

function apply(lang: LanguageCode, dict: LooseDictionary): void {
  state = { lang, dict };
  if (typeof document !== "undefined") syncHtmlLang(lang);
  for (const listener of [...listeners]) listener();
}

/** Loads an offered language's dictionary (once; later calls reuse it). */
export async function loadLanguage(lang: LanguageCode): Promise<LooseDictionary> {
  const cached = loaded.get(lang);
  if (cached !== undefined) return cached;
  const entry = offeredLanguages().find((candidate) => candidate.code === lang);
  if (entry === undefined) throw new Error(`language ${lang} is not offered`);
  const dict = await entry.load();
  loaded.set(lang, dict);
  return dict;
}

export interface SetLanguageOptions {
  /** Keep the choice in localStorage and drop `?lang=` from the URL: a pick in the switcher. */
  readonly persist?: boolean;
}

/**
 * Loads `lang`, then switches to it. Rejects when the chunk cannot be fetched (offline, say); the page then stays in
 * the language it was in.
 */
export async function setLanguage(lang: LanguageCode, { persist = false }: SetLanguageOptions = {}): Promise<void> {
  generation += 1;
  const mine = generation;
  const dict = await loadLanguage(lang);
  if (mine !== generation) return;
  if (persist) {
    writeLanguageChoice(lang);
    dropLangParam();
  }
  apply(lang, dict);
}

/**
 * Picks the starting language (see ./detect.ts) and loads it. main.tsx awaits this before the first render. A
 * language that fails to load leaves English; it never rejects.
 */
export async function initI18n(env: LanguageEnvironment = readLanguageEnvironment()): Promise<LanguageCode> {
  const lang = detectLanguage(env);
  try {
    await setLanguage(lang);
  } catch {
    apply(DEFAULT_LANGUAGE, ENGLISH);
  }
  return state.lang;
}

/**
 * Follows a pick made in another tab of the site, as src/theme.ts does for the theme: the switcher there writes
 * `LANG_KEY`, and the browser fires `storage` in every other tab. The tab loads the language and switches; it does not
 * write the choice again (it is already kept), but it drops its own `?lang=`, so a reload of this tab shows the
 * language just picked, not the link's. A value that is not an offered language, and a cleared store, change nothing.
 * main.tsx calls this once after `initI18n()`; it returns the unsubscribe.
 */
export function followLanguageChoice(target: Window = window): () => void {
  const onStorage = (event: StorageEvent): void => {
    if (event.key !== LANG_KEY) return;
    const lang = matchLanguage(event.newValue);
    if (lang === null || lang === state.lang) return;
    setLanguage(lang).then(dropLangParam, () => {
      /* The chunk could not be fetched (offline): this tab stays as it was. */
    });
  };
  target.addEventListener("storage", onStorage);
  return () => {
    target.removeEventListener("storage", onStorage);
  };
}

/**
 * The template for a key in the language in use: the language's entry, else English's (a key a translation lacks),
 * else the key itself. Plural entries pick their form by `params.count` with the rules of the language the entry came
 * from.
 */
export function template(key: string, params?: Readonly<Record<string, ParamValue>>): string {
  const split = key.indexOf(":");
  const namespace = key.slice(0, split);
  const name = key.slice(split + 1);
  const own = state.dict[namespace]?.[name];
  const english = ENGLISH[namespace]?.[name];
  const [message, lang] = own !== undefined ? [own, state.lang] : english !== undefined ? [english, DEFAULT_LANGUAGE] : [];
  if (message === undefined || lang === undefined) return key;
  if (!isPluralForms(message)) return message;
  /* A form the translation left out falls back to its own `other`, which stays in the reader's language; the parity
   * test makes that a test failure. */
  return selectPluralForm(message, lang, Number(params?.count ?? 0));
}

/**
 * The text for a key, in the language in use, with `{name}` placeholders filled from `params`. Mini-markup
 * (`**bold**`, `*em*`, `` `code` ``, slots) is returned as written: render it with `rich()`.
 *
 *     t("app:nav.boards")                          // "Boards"
 *     t("app:title.board", { board, site })        // "Mosaic_PCB604_REV_B - seek-thermal-pcb-redraw"
 *     t("common:count.parts", { count: 3 })        // "3 parts"
 */
export function t<K extends MessageKey>(key: K, ...args: TArgs<K>): string;
export function t(key: string, params?: Readonly<Record<string, ParamValue>>): string {
  return interpolate(template(key, params), params);
}

/**
 * Text the DATA carries in English, shown through a dictionary key built from the data (`boards:<id>.title`): the
 * language's entry when English's entry for the key says exactly `english` (the data's text), else `english` itself.
 * So a board the dictionary lacks shows the data's English, and a key whose English no longer matches the data (the
 * data was edited, the dictionary not yet) shows the data's new English, never a stale translation.
 */
export function dataText(key: string, english: string): string {
  return englishText(key) === english ? template(key) : english;
}

/** The English entry of a key as written (a string entry; undefined for a plural entry or a key English lacks). */
export function englishText(key: string): string | undefined {
  const split = key.indexOf(":");
  const source = ENGLISH[key.slice(0, split)]?.[key.slice(split + 1)];
  return typeof source === "string" ? source : undefined;
}

/** A number as the language in use writes it (format.ts `formatNumberIn`): `formatNumber(16.38)` "16.38", German "16,38". */
export function formatNumber(n: number, digits?: number): string {
  return formatNumberIn(htmlLangOf(state.lang), n, digits);
}

/** Joins names into a plain list with `common:list.comma`, pairwise: "S206_8FPS, S206_32FPS, S304_9FPS". */
export function listComma(items: readonly string[]): string {
  if (items.length === 0) return "";
  return items.reduce((joined, item) => t("common:list.comma", { first: joined, second: item }));
}
