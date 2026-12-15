/**
 * Namespace `common`, English source: words several areas of the site use.
 *
 * Owner: phase 1. Any agent may ADD a word here that several areas need; never rename, reword or remove a key (other
 * areas use it). tests/i18n_dict.spec.ts fails on a key no source file names.
 */

import type { NamespaceMessages } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Loading...",
  loadingSchematic: "Loading the schematic...",
  /* A board pin or a connector pin that has no net (a table cell). */
  noNet: "no net",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 copper layers, 16.38 x 18.41 mm, 49 parts"). */
  "count.copperLayers": { one: "{count} copper layer", other: "{count} copper layers" },
  "count.parts": { one: "{count} part", other: "{count} parts" },
  "count.footprints": { one: "{count} footprint", other: "{count} footprints" },
  "count.pads": { one: "{count} pad", other: "{count} pads" },

  /* Sizes. {size} is a number already written the language's way (1.2 / 1,2); kB and MB are units: write them the
   * way your language does (Russian and Ukrainian КБ / МБ, French ko / Mo). */
  "size.kB": "{size} kB",
  "size.MB": "{size} MB",
  /* A board's outline, width x height in millimetres ({w}, {h}: numbers already written the language's way). */
  "size.mm": "{w} x {h} mm",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name as its strip shows it
   * ("Layers", "Selection", "Sheets"); the titles (the tooltips) say it inside a sentence (lower case in English). */
  "panel.hide": "Hide the {name} panel",
  "panel.hideTitle": "hide the {name} panel",
  "panel.show": "Show the {name} panel",
  "panel.showTitle": "show the {name} panel",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys: keep them as they are. */
  "fullscreen.enter": "Full screen (F)",
  "fullscreen.leave": "Leave full screen (Esc)",
} as const satisfies NamespaceMessages;
