// Ported from seek-thermal-firmware-toolkit packages/web/src/i18n (MIT, the same owner).
/**
 * The React side: a component that calls `useT()` (or `useLanguage()`) re-renders when the language changes.
 *
 * There is no provider to wrap the tree in. The language lives in one store (./store.ts) that plain `t()` also reads,
 * and `useSyncExternalStore` is the subscription — a context would only be a second copy of it. App calls
 * `useLanguage()`, so the whole page re-renders on a switch, including the parts that call plain `t()`.
 */

import { useMemo, useSyncExternalStore } from "react";
import { offeredLanguages, type LanguageCode, type OfferedLanguage } from "./languages";
import { rich } from "./rich";
import { formatNumber, getLanguage, setLanguage, subscribe, t } from "./store";

/** The language in use; re-renders the caller when it changes. */
export function useLanguage(): LanguageCode {
  return useSyncExternalStore(subscribe, getLanguage, getLanguage);
}

export interface UseT {
  /** Plain text (mini-markup left as written). */
  readonly t: typeof t;
  /** React nodes, with mini-markup and slots rendered. */
  readonly rich: typeof rich;
  /** A number as the language writes it (16.38 / 16,38). */
  readonly num: typeof formatNumber;
  /** The language in use. */
  readonly lang: LanguageCode;
}

/** `const { t, rich } = useT();` in any component that shows text. */
export function useT(): UseT {
  const lang = useLanguage();
  return useMemo(() => ({ t, rich, num: formatNumber, lang }), [lang]);
}

export interface UseLanguageSwitch {
  readonly lang: LanguageCode;
  /** The offered languages, in the switcher's order. */
  readonly languages: readonly OfferedLanguage[];
  /** Loads `code`, switches to it and keeps the choice (the switcher's pick). */
  readonly choose: (code: LanguageCode) => Promise<void>;
}

export function useLanguageSwitch(): UseLanguageSwitch {
  const lang = useLanguage();
  return useMemo(
    () => ({
      lang,
      languages: offeredLanguages(),
      choose: (code: LanguageCode) => setLanguage(code, { persist: true }),
    }),
    [lang],
  );
}
