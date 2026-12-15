/** Namespace `common`, Romanian (ro). Translated from ../../locales/en/common.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Se încarcă...",
  loadingSchematic: "Se încarcă schema...",
  /* A board pin or a connector pin that has no net (a table cell). */
  noNet: "fără rețea",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 straturi de cupru, 16,38 x 18,41 mm, 49 de componente").
   * one: 1; few: 0, 2-19 and numbers ending in 01-19; other: 20 and up ("de"). */
  "count.copperLayers": {
    one: "{count} strat de cupru",
    few: "{count} straturi de cupru",
    other: "{count} de straturi de cupru",
  },
  "count.parts": { one: "{count} componentă", few: "{count} componente", other: "{count} de componente" },
  "count.footprints": { one: "{count} amprentă", few: "{count} amprente", other: "{count} de amprente" },
  "count.pads": { one: "{count} pad", few: "{count} pad-uri", other: "{count} de pad-uri" },

  /* Sizes. {size} is a number already written the language's way (1,2); kB and MB as the site's English writes them. */
  "size.kB": "{size} kB",
  "size.MB": "{size} MB",
  /* A board's outline, width x height in millimetres ({w}, {h}: numbers already written the language's way). */
  "size.mm": "{w} x {h} mm",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name as its strip shows it
   * ("Straturi", "Selecție", "Foi"); the titles (the tooltips) get its form inside a sentence ("de straturi", "de selecție", "cu foile"). */
  "panel.hide": "Ascundeți panoul „{name}”",
  "panel.hideTitle": "ascundeți panoul {name}",
  "panel.show": "Afișați panoul „{name}”",
  "panel.showTitle": "afișați panoul {name}",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys: keep them as they are. */
  "fullscreen.enter": "Ecran complet (F)",
  "fullscreen.leave": "Ieșire din ecranul complet (Esc)",
} satisfies Translation<"common", "ro">;
