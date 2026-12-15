// Ported from seek-thermal-firmware-toolkit packages/web/src/i18n (MIT, the same owner).
/**
 * The site's translations. README.md in this folder has the conventions.
 *
 *     import { t, useT } from "../i18n";
 */

export {
  t,
  dataText,
  englishText,
  formatNumber,
  getLanguage,
  htmlLangOf,
  setLanguage,
  initI18n,
  subscribe,
  loadLanguage,
  followLanguageChoice,
  listComma,
} from "./store";
export { rich, renderMarkup, listNodes, type Slot, type Slots } from "./rich";
export { useLanguage, useLanguageSwitch, useT, type UseT } from "./react";
export {
  DEFAULT_LANGUAGE,
  LANGUAGE_TABLE,
  offeredLanguages,
  type LanguageCode,
  type LanguageEntry,
  type OfferedLanguage,
} from "./languages";
export { LANG_KEY, LANG_PARAM, detectLanguage, matchLanguage } from "./detect";
export { installExtraLanguages } from "./extra";
export type {
  Dictionary,
  MessageKey,
  NamespaceMessages,
  ParamValue,
  PluralForms,
  PluralLanguage,
  Translation,
} from "./types";
