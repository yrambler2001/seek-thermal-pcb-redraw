/** Namespace `common`, eesti. Translated from ../../locales/en/common.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Laadimine...",
  loadingSchematic: "Skeemi laadimine...",
  /* A board pin or a connector pin that has no net (a table cell). */
  noNet: "võrk puudub",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 vasekihti, 16,38 x 18,41 mm, 49 komponenti"): after a number other than 1 the noun
   * is in the partitive singular. */
  "count.copperLayers": { one: "{count} vasekiht", other: "{count} vasekihti" },
  "count.parts": { one: "{count} komponent", other: "{count} komponenti" },
  "count.footprints": { one: "{count} jalajälg", other: "{count} jalajälge" },
  "count.pads": { one: "{count} kontaktpadi", other: "{count} kontaktpatja" },

  /* Sizes. {size} is a number already written the language's way (1,2). kB and MB as this site's English writes them. */
  "size.kB": "{size} kB",
  "size.MB": "{size} MB",
  /* A board's outline, width x height in millimetres ({w}, {h}: numbers already written the language's way). */
  "size.mm": "{w} x {h} mm",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name as its strip shows it; the
   * titles (the tooltips) say it inside a sentence (lower case). */
  "panel.hide": "Peida paneel „{name}“",
  "panel.hideTitle": "peida paneel „{name}“",
  "panel.show": "Kuva paneel „{name}“",
  "panel.showTitle": "kuva paneel „{name}“",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys: keep them as they are. */
  "fullscreen.enter": "Täisekraan (F)",
  "fullscreen.leave": "Välju täisekraanist (Esc)",
} satisfies Translation<"common", "et">;
