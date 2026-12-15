// Ported from seek-thermal-firmware-toolkit packages/web/src/i18n/test-pseudo.ts (MIT, the same owner), without the
// case forms.
/**
 * A pseudo language: every English entry with its letters swapped for accented look-alikes and wrapped in `⟦…⟧`, so
 * it reads like English but holds no ASCII letter. Params (`{name}`), slot tags (`<name>…</name>`, `<name/>`) and the
 * mini-markup characters (`**`, `*`, `` ` ``) are kept as they are, so every key renders exactly as a real translation
 * would. Text on the page that still has ASCII words came from somewhere other than a dictionary: a hard-coded string,
 * or data (tests/i18n_pseudo.spec.ts tells the two apart).
 *
 * Never offered to a visitor: tests/i18n_pseudo.spec.ts builds it in Node and hands it to the page through
 * `window.__siteI18nTest` (src/i18n/extra.ts), and the dev server offers it with `?i18n=pseudo` (as "Pseudo (en-XA)",
 * the usual pseudo-locale tag) so the owner can look at the switcher and the page in a long, foreign-looking text.
 * The production bundle does not contain this file.
 */

import type { LooseDictionary, Message, NamespaceMessages } from "./types";

const UPPER = "ÁƁÇÐÉƑĜĤÎĴĶĽṀÑÖÞǪŘŠŢÜṼŴẊÝŽ";
const LOWER = "áƀçðéƒĝĥîĵķľɱñöþǫřšţüṽŵẋýž";

/** `{param}` and slot tags: kept as written. */
const KEEP = /(\{[A-Za-z_]\w*\}|<\/?[A-Za-z][\w-]*\s*\/?>)/;

function swapLetters(text: string): string {
  return text.replace(/[A-Za-z]/g, (letter) => {
    const code = letter.charCodeAt(0);
    return code <= 90 ? (UPPER[code - 65] ?? letter) : (LOWER[code - 97] ?? letter);
  });
}

/** One English string in the pseudo language: `Boards` → `⟦Ɓöářðš Б⟧`. */
export function pseudoText(english: string): string {
  const body = english
    .split(KEEP)
    .map((part, index) => (index % 2 === 1 ? part : swapLetters(part)))
    .join("");
  return `⟦${body} Б⟧`;
}

/** Plural entries get `one`, `few`, `many` and `other`, as Polish needs, so any language's rules find a form. */
function pseudoMessage(message: Message): Message {
  if (typeof message === "string") return pseudoText(message);
  const other = pseudoText(message.other);
  return { one: pseudoText(message.one ?? message.other), few: other, many: other, other };
}

/** The whole English dictionary in the pseudo language. */
export function pseudoDictionary(english: LooseDictionary): LooseDictionary {
  return Object.fromEntries(
    Object.entries(english).map(([namespace, messages]) => [
      namespace,
      Object.fromEntries(Object.entries((messages ?? {}) as NamespaceMessages).map(([key, m]) => [key, pseudoMessage(m)])),
    ]),
  );
}

/** True when `text` has no ASCII letter: nothing in it was left in English. */
export function isPseudo(text: string): boolean {
  return !/[A-Za-z]/.test(text);
}
