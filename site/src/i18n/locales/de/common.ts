/** Namespace `common`, Deutsch. Translated from ../../locales/en/common.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Wird geladen...",
  loadingSchematic: "Schaltplan wird geladen...",
  /* A board pin or a connector pin that has no net (a table cell). */
  noNet: "kein Netz",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 Kupferlagen, 16,38 x 18,41 mm, 49 Bauteile"). */
  "count.copperLayers": { one: "{count} Kupferlage", other: "{count} Kupferlagen" },
  "count.parts": { one: "{count} Bauteil", other: "{count} Bauteile" },
  "count.footprints": { one: "{count} Footprint", other: "{count} Footprints" },
  "count.pads": { one: "{count} Pad", other: "{count} Pads" },

  /* Sizes. {size} is a number already written the language's way (1,2). kB and MB as this site's English writes them. */
  "size.kB": "{size} kB",
  "size.MB": "{size} MB",
  /* A board's outline, width x height in millimetres ({w}, {h}: numbers already written the language's way). */
  "size.mm": "{w} x {h} mm",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name ("Lagen", "Auswahl"); German
   * keeps its nouns' capitals inside a sentence, so the titles read the same as the labels. */
  "panel.hide": "Bereich „{name}“ ausblenden",
  "panel.hideTitle": "Bereich „{name}“ ausblenden",
  "panel.show": "Bereich „{name}“ einblenden",
  "panel.showTitle": "Bereich „{name}“ einblenden",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys: keep them as they are. */
  "fullscreen.enter": "Vollbild (F)",
  "fullscreen.leave": "Vollbild beenden (Esc)",
} satisfies Translation<"common", "de">;
