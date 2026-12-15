// Ported from seek-thermal-firmware-toolkit packages/web/src/i18n (MIT, the same owner), without the grammatical-case
// machinery (this site has no declined names).
/**
 * The types the dictionaries are checked against.
 *
 * English is the source: `Messages` is the exact type of `locales/en`, string literals and all. From it come the key
 * union `t()` accepts, the `{param}` names each key needs, and `Translation<N, L>`, the shape a translated namespace
 * must have: every English key, no other key, a string where English has a string and plural forms where English has
 * plural forms (with exactly the language's plural categories when the file names its language). A translation that
 * misses a key does not compile.
 */

import type { en } from "./locales/en";

/** The CLDR plural categories `Intl.PluralRules` answers with. */
export type PluralCategory = "zero" | "one" | "two" | "few" | "many" | "other";

/** One entry per plural category the language uses; `other` is always required. */
export type PluralForms = { readonly other: string } & Partial<Readonly<Record<Exclude<PluralCategory, "other">, string>>>;

/**
 * The plural categories `Intl.PluralRules` gives each language of the registry (CLDR, as Node and the browsers ship
 * it; `pt` is European Portuguese, format.ts `PLURAL_LOCALE`). tests/i18n_dict.spec.ts checks this table against the
 * runtime's rules (`PLURAL_TABLE` there must list the same categories).
 */
export interface PluralCategoriesOf {
  readonly en: "one" | "other";
  readonly bg: "one" | "other";
  readonly cs: "one" | "few" | "many" | "other";
  readonly de: "one" | "other";
  readonly es: "one" | "many" | "other";
  readonly et: "one" | "other";
  readonly fr: "one" | "many" | "other";
  readonly hu: "one" | "other";
  readonly it: "one" | "many" | "other";
  readonly lt: "one" | "few" | "many" | "other";
  readonly lv: "zero" | "one" | "other";
  readonly pl: "one" | "few" | "many" | "other";
  readonly pt: "one" | "many" | "other";
  readonly ro: "one" | "few" | "other";
  readonly ru: "one" | "few" | "many" | "other";
  readonly sk: "one" | "few" | "many" | "other";
  readonly sl: "one" | "two" | "few" | "other";
  readonly sr: "one" | "few" | "other";
  readonly uk: "one" | "few" | "many" | "other";
  readonly "zh-Hans": "other";
}

/** A language whose plural categories the types know (`Translation<N, L>`): every code of the registry. */
export type PluralLanguage = keyof PluralCategoriesOf;

/**
 * Plural forms with exactly the categories `C`: each one required, any other refused. Latvian's
 * `PluralFormsOf<'zero' | 'one' | 'other'>` must give `zero` and may not give `few`.
 */
export type PluralFormsOf<C extends PluralCategory> = Readonly<Record<C | "other", string>> &
  Partial<Readonly<Record<Exclude<PluralCategory, C | "other">, never>>>;

/** One dictionary entry: a string, or plural forms chosen by `{count}`. */
export type Message = string | PluralForms;

/** What every namespace file is: a flat map of dotted keys to messages. */
export type NamespaceMessages = Readonly<Record<string, Message>>;

/** The English dictionary, the source of every key. */
export type Messages = typeof en;

export type Namespace = keyof Messages;

/** Every key `t()` accepts, written `namespace:key`. */
export type MessageKey = {
  [N in Namespace]: `${N}:${Extract<keyof Messages[N], string>}`;
}[Namespace];

/** The English entry behind a key. */
export type EntryOf<K extends MessageKey> = K extends `${infer N}:${infer R}`
  ? N extends Namespace
    ? R extends keyof Messages[N]
      ? Messages[N][R]
      : never
    : never
  : never;

/** The `{name}` placeholders in one English string. */
type PlaceholdersIn<S> = S extends `${string}{${infer P}}${infer Rest}` ? P | PlaceholdersIn<Rest> : never;

/** The param names an entry needs: its placeholders, plus `count` for plurals. */
export type ParamNamesOf<E> = E extends string
  ? PlaceholdersIn<E>
  : E extends PluralForms
    ? "count" | PlaceholdersIn<E[keyof E]>
    : never;

export type ParamValue = string | number;

/** The params object a key needs: every placeholder, nothing else. */
export type ParamsOf<K extends MessageKey> = Readonly<Record<ParamNamesOf<EntryOf<K>>, ParamValue>>;

/** `t(key)` for a key with no placeholder, `t(key, params)` for one with any. */
export type TArgs<K extends MessageKey> = [ParamNamesOf<EntryOf<K>>] extends [never] ? [] : [params: ParamsOf<K>];

/**
 * The shape a translated namespace file must have: every English key, no other, a string where English has one and
 * plural forms where English has them.
 *
 * With the language, `Translation<'common', 'lv'>`, every plural entry must give exactly the categories that
 * language's `Intl.PluralRules` uses (`PluralCategoriesOf`): a missing `zero` in Latvian, or a `few` it never picks,
 * is a compile error. Without it, any categories with `other` pass the types and the parity test reports a missing one.
 */
export type Translation<N extends Namespace, L extends PluralLanguage | undefined = undefined> = {
  readonly [K in keyof Messages[N]]: Messages[N][K] extends string
    ? string
    : L extends PluralLanguage
      ? PluralFormsOf<PluralCategoriesOf[L]>
      : PluralForms;
};

/** A whole translated language: every namespace (`Dictionary<'de'>` checks each plural entry's categories too). */
export type Dictionary<L extends PluralLanguage | undefined = undefined> = { readonly [N in Namespace]: Translation<N, L> };

/** What the runtime is prepared for: any namespace or key may be missing. */
export type LooseDictionary = Readonly<Partial<Record<string, Readonly<Record<string, Message>>>>>;
