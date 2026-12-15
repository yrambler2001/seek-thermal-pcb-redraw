/** Namespace `common`, Bulgarian (bg). Translated from ../../locales/en/common.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Зарежда се...",
  loadingSchematic: "Схемата се зарежда...",
  /* A board pin or a connector pin that has no net (a table cell). */
  noNet: "без верига",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 медни слоя, 16,38 x 18,41 мм, 49 компонента"). one: 1; other: the rest
   * (the counted form of masculine nouns). */
  "count.copperLayers": { one: "{count} меден слой", other: "{count} медни слоя" },
  "count.parts": { one: "{count} компонент", other: "{count} компонента" },
  "count.footprints": { one: "{count} отпечатък", other: "{count} отпечатъка" },
  "count.pads": { one: "{count} контактна площадка", other: "{count} контактни площадки" },

  /* Sizes. {size} is a number already written the language's way (1,2); КБ and МБ in Cyrillic, as the toolkit's
   * Bulgarian writes them. */
  "size.kB": "{size} КБ",
  "size.MB": "{size} МБ",
  /* A board's outline, width x height in millimetres ({w}, {h}: numbers already written the language's way). */
  "size.mm": "{w} x {h} мм",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name as its strip shows it
   * ("Слоеве", "Избор", "Листове"); the titles (the tooltips) get its form inside a sentence ("на слоевете", "на избраното", "на листовете"). */
  "panel.hide": "Скрий панела „{name}“",
  "panel.hideTitle": "скрий панела {name}",
  "panel.show": "Покажи панела „{name}“",
  "panel.showTitle": "покажи панела {name}",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys: keep them as they are. */
  "fullscreen.enter": "Цял екран (F)",
  "fullscreen.leave": "Изход от цял екран (Esc)",
} satisfies Translation<"common", "bg">;
