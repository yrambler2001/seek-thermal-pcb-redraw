/** Namespace `common`, magyar. Translated from ../../locales/en/common.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Betöltés...",
  loadingSchematic: "A kapcsolási rajz betöltése...",
  /* A board pin or a connector pin that has no net (a table cell). */
  noNet: "nincs hálózat",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 rézréteg, 16,38 x 18,41 mm, 49 alkatrész"): Hungarian says the noun after a number
   * in the singular, so both forms read the same. */
  "count.copperLayers": { one: "{count} rézréteg", other: "{count} rézréteg" },
  "count.parts": { one: "{count} alkatrész", other: "{count} alkatrész" },
  "count.footprints": { one: "{count} footprint", other: "{count} footprint" },
  "count.pads": { one: "{count} forrszem", other: "{count} forrszem" },

  /* Sizes. {size} is a number already written the language's way (1,2). kB and MB as this site's English writes them. */
  "size.kB": "{size} kB",
  "size.MB": "{size} MB",
  /* A board's outline, width x height in millimetres ({w}, {h}: numbers already written the language's way). */
  "size.mm": "{w} x {h} mm",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name as its strip shows it; the
   * titles (the tooltips) say it inside a sentence (lower case). No article before {name} (a / az would depend on it). */
  "panel.hide": "{name} panel elrejtése",
  "panel.hideTitle": "{name} panel elrejtése",
  "panel.show": "{name} panel megjelenítése",
  "panel.showTitle": "{name} panel megjelenítése",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys: keep them as they are. */
  "fullscreen.enter": "Teljes képernyő (F)",
  "fullscreen.leave": "Kilépés a teljes képernyőből (Esc)",
} satisfies Translation<"common", "hu">;
