/** Namespace `common`, Polski (pl). Translated from ../../locales/en/common.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Wczytywanie...",
  loadingSchematic: "Wczytywanie schematu...",
  /* A board pin or a connector pin that has no net (a table cell). */
  noNet: "brak sieci",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 warstw miedzi, 16,38 x 18,41 mm, 49 elementów"). */
  "count.copperLayers": {
    one: "{count} warstwa miedzi",
    few: "{count} warstwy miedzi",
    many: "{count} warstw miedzi",
    other: "{count} warstwy miedzi",
  },
  "count.parts": { one: "{count} element", few: "{count} elementy", many: "{count} elementów", other: "{count} elementu" },
  "count.footprints": {
    one: "{count} footprint",
    few: "{count} footprinty",
    many: "{count} footprintów",
    other: "{count} footprintu",
  },
  "count.pads": {
    one: "{count} pole lutownicze",
    few: "{count} pola lutownicze",
    many: "{count} pól lutowniczych",
    other: "{count} pola lutowniczego",
  },

  /* Sizes. {size} is a number already written the language's way (1,2); kB and MB as this site's English writes them. */
  "size.kB": "{size} kB",
  "size.MB": "{size} MB",
  /* A board's outline, width x height in millimetres ({w}, {h}: numbers already written the language's way). */
  "size.mm": "{w} x {h} mm",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name as its strip shows it; the
   * titles (the tooltips) say it inside a sentence. The name is quoted, so its in-sentence form keeps the capital. */
  "panel.hide": "Ukryj panel „{name}”",
  "panel.hideTitle": "ukryj panel „{name}”",
  "panel.show": "Pokaż panel „{name}”",
  "panel.showTitle": "pokaż panel „{name}”",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys: kept as they are. */
  "fullscreen.enter": "Pełny ekran (F)",
  "fullscreen.leave": "Wyjdź z pełnego ekranu (Esc)",
} satisfies Translation<"common", "pl">;
