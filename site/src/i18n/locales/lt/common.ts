/** Namespace `common`, Lietuvių (lt). Translated from ../../locales/en/common.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Įkeliama...",
  loadingSchematic: "Įkeliama schema...",
  /* A board pin or a connector pin that has no net (a table cell). */
  noNet: "be grandinės",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 vario sluoksniai, 16,38 x 18,41 mm, 49 komponentai"). */
  "count.copperLayers": {
    one: "{count} vario sluoksnis",
    few: "{count} vario sluoksniai",
    many: "{count} vario sluoksnio",
    other: "{count} vario sluoksnių",
  },
  "count.parts": {
    one: "{count} komponentas",
    few: "{count} komponentai",
    many: "{count} komponento",
    other: "{count} komponentų",
  },
  "count.footprints": { one: "{count} korpusas", few: "{count} korpusai", many: "{count} korpuso", other: "{count} korpusų" },
  "count.pads": { one: "{count} aikštelė", few: "{count} aikštelės", many: "{count} aikštelės", other: "{count} aikštelių" },

  /* Sizes. {size} is a number already written the language's way (1,2); kB and MB as this site's English writes them. */
  "size.kB": "{size} kB",
  "size.MB": "{size} MB",
  /* A board's outline, width x height in millimetres ({w}, {h}: numbers already written the language's way). */
  "size.mm": "{w} x {h} mm",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name as its strip shows it; the
   * titles (the tooltips) say it inside a sentence. The name is quoted, so its in-sentence form keeps the capital. */
  "panel.hide": "Slėpti skydelį „{name}“",
  "panel.hideTitle": "slėpti skydelį „{name}“",
  "panel.show": "Rodyti skydelį „{name}“",
  "panel.showTitle": "rodyti skydelį „{name}“",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys: kept as they are. */
  "fullscreen.enter": "Visas ekranas (F)",
  "fullscreen.leave": "Išeiti iš viso ekrano (Esc)",
} satisfies Translation<"common", "lt">;
