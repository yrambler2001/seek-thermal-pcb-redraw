/** Namespace `common`, Ukrainian (uk). Translated from ../../locales/en/common.ts (its comments' meaning kept). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Завантаження…",
  loadingSchematic: "Завантаження схеми…",
  /* A board pin or a connector pin that has no net (a table cell). */
  noNet: "немає зв’язку",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 мідних шарів, 16,38 × 18,41 мм, 49 компонентів"). other: fractions. */
  "count.copperLayers": {
    one: "{count} мідний шар",
    few: "{count} мідні шари",
    many: "{count} мідних шарів",
    other: "{count} мідного шару",
  },
  "count.parts": {
    one: "{count} компонент",
    few: "{count} компоненти",
    many: "{count} компонентів",
    other: "{count} компонента",
  },
  "count.footprints": {
    one: "{count} посадкове місце",
    few: "{count} посадкові місця",
    many: "{count} посадкових місць",
    other: "{count} посадкового місця",
  },
  "count.pads": {
    one: "{count} контактна площадка",
    few: "{count} контактні площадки",
    many: "{count} контактних площадок",
    other: "{count} контактної площадки",
  },

  /* Sizes. {size} is a number already written the language's way (1,2). */
  "size.kB": "{size} КБ",
  "size.MB": "{size} МБ",
  /* A board's outline, width x height in millimetres. */
  "size.mm": "{w} × {h} мм",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name as its strip shows it; the
   * titles (the tooltips) say it inside a sentence (lower case, as in English). */
  "panel.hide": "Сховати панель «{name}»",
  "panel.hideTitle": "сховати панель «{name}»",
  "panel.show": "Показати панель «{name}»",
  "panel.showTitle": "показати панель «{name}»",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys. */
  "fullscreen.enter": "На весь екран (F)",
  "fullscreen.leave": "Вийти з повноекранного режиму (Esc)",
} satisfies Translation<"common", "uk">;
