/** Namespace `common`, Russian (ru). Translated from ../../locales/en/common.ts (its comments' meaning kept). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Загрузка…",
  loadingSchematic: "Загрузка схемы…",
  /* A board pin or a connector pin that has no net (a table cell). */
  noNet: "нет цепи",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 медных слоёв, 16,38 × 18,41 мм, 49 компонентов"). other: fractions. */
  "count.copperLayers": {
    one: "{count} медный слой",
    few: "{count} медных слоя",
    many: "{count} медных слоёв",
    other: "{count} медного слоя",
  },
  "count.parts": {
    one: "{count} компонент",
    few: "{count} компонента",
    many: "{count} компонентов",
    other: "{count} компонента",
  },
  "count.footprints": {
    one: "{count} посадочное место",
    few: "{count} посадочных места",
    many: "{count} посадочных мест",
    other: "{count} посадочного места",
  },
  "count.pads": {
    one: "{count} контактная площадка",
    few: "{count} контактные площадки",
    many: "{count} контактных площадок",
    other: "{count} контактной площадки",
  },

  /* Sizes. {size} is a number already written the language's way (1,2). */
  "size.kB": "{size} КБ",
  "size.MB": "{size} МБ",
  /* A board's outline, width x height in millimetres. */
  "size.mm": "{w} × {h} мм",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name as its strip shows it; the
   * titles (the tooltips) say it inside a sentence (lower case, as in English). */
  "panel.hide": "Скрыть панель «{name}»",
  "panel.hideTitle": "скрыть панель «{name}»",
  "panel.show": "Показать панель «{name}»",
  "panel.showTitle": "показать панель «{name}»",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys. */
  "fullscreen.enter": "Во весь экран (F)",
  "fullscreen.leave": "Выйти из полноэкранного режима (Esc)",
} satisfies Translation<"common", "ru">;
