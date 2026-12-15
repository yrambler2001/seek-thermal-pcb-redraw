// Ported from seek-thermal-firmware-toolkit packages/web/src/i18n (MIT, the same owner), without the case selectors.
/**
 * The pure steps between a dictionary entry and the text shown: choosing a plural form, filling in `{name}`
 * placeholders, and writing a number the way the language writes it.
 */

import type { Message, ParamValue, PluralCategory, PluralForms } from "./types";

/** `{name}`. */
export const PLACEHOLDER = /\{([A-Za-z_]\w*)\}/g;

/**
 * Replaces each `{name}` with `params.name`. A number is written as it is (`String(n)`, no grouping): a caller that
 * wants a decimal comma uses `formatNumber` first and passes the string. A placeholder with no param stays as written,
 * so a missing param shows up on the page instead of vanishing.
 */
export function interpolate(template: string, params: Readonly<Record<string, ParamValue>> | undefined): string {
  if (params === undefined) return template;
  return template.replace(PLACEHOLDER, (whole, name: string) => {
    const value = params[name];
    return value === undefined ? whole : String(value);
  });
}

const rules = new Map<string, Intl.PluralRules>();

/**
 * The locale whose plural rules a language code uses, where the bare code means another variety: plain `pt` resolves
 * to Brazilian Portuguese in CLDR (0 and 1.5 are `one`), and the page's Portuguese is European (`pt-PT`: only 1 is
 * `one`).
 */
const PLURAL_LOCALE: Readonly<Record<string, string>> = { pt: "pt-PT" };

/** Every CLDR plural category, in CLDR's order. */
export const PLURAL_CATEGORIES: readonly PluralCategory[] = ["zero", "one", "two", "few", "many", "other"];

function pluralRules(lang: string): Intl.PluralRules {
  let rule = rules.get(lang);
  if (rule === undefined) {
    rule = new Intl.PluralRules(PLURAL_LOCALE[lang] ?? lang);
    rules.set(lang, rule);
  }
  return rule;
}

/** The CLDR plural category of `count` in `lang` (cached per language). */
export function pluralCategory(lang: string, count: number): PluralCategory {
  return pluralRules(lang).select(count);
}

/**
 * The plural categories `lang` uses, in CLDR's order: Latvian `zero, one, other`, Slovenian `one, two, few, other`.
 * A translation's plural entries give exactly these (the parity test).
 */
export function pluralCategories(lang: string): readonly PluralCategory[] {
  const used = new Set<string>(pluralRules(lang).resolvedOptions().pluralCategories);
  return PLURAL_CATEGORIES.filter((category) => used.has(category));
}

export function isPluralForms(message: Message): message is PluralForms {
  return typeof message === "object";
}

/** The form of `forms` for `count` in `lang`; `other` when the language's rule picks a category the entry lacks. */
export function selectPluralForm(forms: PluralForms, lang: string, count: number): string {
  return forms[pluralCategory(lang, count)] ?? forms.other;
}

const numbers = new Map<string, Intl.NumberFormat>();

/**
 * A number as the language writes it, for the measurements the site shows (16.38 mm, 1.2 MB): its own decimal sign
 * (German 16,38), no grouping, every digit `String(n)` would give (`digits` fixes the decimals, as `toFixed` does).
 * English gives exactly `String(n)` / `n.toFixed(digits)`, so the English page is unchanged.
 */
export function formatNumberIn(locale: string, n: number, digits?: number): string {
  const key = `${locale}|${digits ?? ""}`;
  let f = numbers.get(key);
  if (f === undefined) {
    f = new Intl.NumberFormat(locale, digits === undefined
      ? { maximumFractionDigits: 20, useGrouping: false }
      : { minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: false });
    numbers.set(key, f);
  }
  return f.format(n);
}
