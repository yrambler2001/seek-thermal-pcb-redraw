/** Namespace `common`, Serbian, Latin script, ekavian (sr). Translated from ../../locales/en/common.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Učitavanje...",
  loadingSchematic: "Učitavanje šeme...",
  /* A board pin or a connector pin that has no net (a table cell). */
  noNet: "bez mreže",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 bakarnih slojeva, 16,38 x 18,41 mm, 49 komponenata").
   * one: 1, 21 … (not 11); few: 2-4, 22-24 … (not 12-14); other: the rest. */
  "count.copperLayers": {
    one: "{count} bakarni sloj",
    few: "{count} bakarna sloja",
    other: "{count} bakarnih slojeva",
  },
  "count.parts": { one: "{count} komponenta", few: "{count} komponente", other: "{count} komponenata" },
  "count.footprints": { one: "{count} otisak", few: "{count} otiska", other: "{count} otisaka" },
  "count.pads": { one: "{count} pad", few: "{count} pada", other: "{count} padova" },

  /* Sizes. {size} is a number already written the language's way (1,2); kB and MB as the site's English writes them. */
  "size.kB": "{size} kB",
  "size.MB": "{size} MB",
  /* A board's outline, width x height in millimetres ({w}, {h}: numbers already written the language's way). */
  "size.mm": "{w} x {h} mm",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name as its strip shows it
   * ("Slojevi", "Izbor", "Listovi"); the titles (the tooltips) get its genitive ("slojeva", "izbora", "listova"). */
  "panel.hide": "Sakrij panel „{name}“",
  "panel.hideTitle": "sakrij panel {name}",
  "panel.show": "Prikaži panel „{name}“",
  "panel.showTitle": "prikaži panel {name}",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys: keep them as they are. */
  "fullscreen.enter": "Ceo ekran (F)",
  "fullscreen.leave": "Izađi iz celog ekrana (Esc)",
} satisfies Translation<"common", "sr">;
