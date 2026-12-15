/** Namespace `common`, Slovenian (slovenščina). Translated from ../../locales/en/common.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Nalaganje...",
  loadingSchematic: "Nalaganje sheme...",
  /* A board pin or a connector pin that has no net (a table cell). Net: "vozlišče" (KiCad sl). */
  noNet: "brez vozlišča",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 bakrenih slojev, 16,38 x 18,41 mm, 49 komponent"). sl: one 1, 101 ...; two 2,
   * 102 ... (the dual); few 3, 4, 103 ... and fractions; other the rest. */
  "count.copperLayers": {
    one: "{count} bakreni sloj",
    two: "{count} bakrena sloja",
    few: "{count} bakreni sloji",
    other: "{count} bakrenih slojev",
  },
  "count.parts": {
    one: "{count} komponenta",
    two: "{count} komponenti",
    few: "{count} komponente",
    other: "{count} komponent",
  },
  "count.footprints": {
    one: "{count} podnožje",
    two: "{count} podnožji",
    few: "{count} podnožja",
    other: "{count} podnožij",
  },
  "count.pads": {
    one: "{count} otoček",
    two: "{count} otočka",
    few: "{count} otočki",
    other: "{count} otočkov",
  },

  /* Sizes. {size} is a number already written the language's way (1,2); kB and MB as Slovenian writes them. */
  "size.kB": "{size} kB",
  "size.MB": "{size} MB",
  /* A board's outline, width x height in millimetres ({w}, {h}: numbers already written the language's way). */
  "size.mm": "{w} x {h} mm",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name as its strip shows it; the
   * titles (the tooltips) say it inside a sentence (lower case). "podokno", not "plošča" (a board here). */
  "panel.hide": "Skrij podokno {name}",
  "panel.hideTitle": "skrij podokno {name}",
  "panel.show": "Prikaži podokno {name}",
  "panel.showTitle": "prikaži podokno {name}",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys: kept as they are. */
  "fullscreen.enter": "Celozaslonski način (F)",
  "fullscreen.leave": "Zapri celozaslonski način (Esc)",
} satisfies Translation<"common", "sl">;
