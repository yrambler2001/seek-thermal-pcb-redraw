/** Namespace `common`, Czech (čeština). Translated from ../../locales/en/common.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Načítání...",
  loadingSchematic: "Načítání schématu...",
  /* A board pin or a connector pin that has no net (a table cell). KiCad cs: "(žádná síť)". */
  noNet: "žádná síť",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 vrstev mědi, 16,38 x 18,41 mm, 49 součástek"). cs: one 1, few 2-4, many a
   * fraction (genitive singular), other 0 and 5 up. */
  "count.copperLayers": {
    one: "{count} vrstva mědi",
    few: "{count} vrstvy mědi",
    many: "{count} vrstvy mědi",
    other: "{count} vrstev mědi",
  },
  "count.parts": {
    one: "{count} součástka",
    few: "{count} součástky",
    many: "{count} součástky",
    other: "{count} součástek",
  },
  "count.footprints": {
    one: "{count} pouzdro",
    few: "{count} pouzdra",
    many: "{count} pouzdra",
    other: "{count} pouzder",
  },
  "count.pads": {
    one: "{count} ploška",
    few: "{count} plošky",
    many: "{count} plošky",
    other: "{count} plošek",
  },

  /* Sizes. {size} is a number already written the language's way (1,2); kB and MB as Czech writes them. */
  "size.kB": "{size} kB",
  "size.MB": "{size} MB",
  /* A board's outline, width x height in millimetres ({w}, {h}: numbers already written the language's way). */
  "size.mm": "{w} x {h} mm",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name as its strip shows it; the
   * titles (the tooltips) say it inside a sentence (lower case). */
  "panel.hide": "Skrýt panel {name}",
  "panel.hideTitle": "skrýt panel {name}",
  "panel.show": "Zobrazit panel {name}",
  "panel.showTitle": "zobrazit panel {name}",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys: kept as they are. */
  "fullscreen.enter": "Celá obrazovka (F)",
  "fullscreen.leave": "Ukončit režim celé obrazovky (Esc)",
} satisfies Translation<"common", "cs">;
