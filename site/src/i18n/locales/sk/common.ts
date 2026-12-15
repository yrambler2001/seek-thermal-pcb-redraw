/** Namespace `common`, Slovak (slovenčina). Translated from ../../locales/en/common.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Načítava sa...",
  loadingSchematic: "Načítava sa schéma...",
  /* A board pin or a connector pin that has no net (a table cell). KiCad sk: "(žiadny spoj)". */
  noNet: "žiadny spoj",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 medených vrstiev, 16,38 x 18,41 mm, 49 súčiastok"). sk: one 1, few 2-4, many a
   * fraction (genitive singular), other 0 and 5 up. */
  "count.copperLayers": {
    one: "{count} medená vrstva",
    few: "{count} medené vrstvy",
    many: "{count} medenej vrstvy",
    other: "{count} medených vrstiev",
  },
  "count.parts": {
    one: "{count} súčiastka",
    few: "{count} súčiastky",
    many: "{count} súčiastky",
    other: "{count} súčiastok",
  },
  "count.footprints": {
    one: "{count} puzdro",
    few: "{count} puzdrá",
    many: "{count} puzdra",
    other: "{count} puzdier",
  },
  "count.pads": {
    one: "{count} plôška",
    few: "{count} plôšky",
    many: "{count} plôšky",
    other: "{count} plôšok",
  },

  /* Sizes. {size} is a number already written the language's way (1,2); kB and MB as Slovak writes them. */
  "size.kB": "{size} kB",
  "size.MB": "{size} MB",
  /* A board's outline, width x height in millimetres ({w}, {h}: numbers already written the language's way). */
  "size.mm": "{w} x {h} mm",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name as its strip shows it; the
   * titles (the tooltips) say it inside a sentence (lower case). */
  "panel.hide": "Skryť panel {name}",
  "panel.hideTitle": "skryť panel {name}",
  "panel.show": "Zobraziť panel {name}",
  "panel.showTitle": "zobraziť panel {name}",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys: kept as they are. */
  "fullscreen.enter": "Celá obrazovka (F)",
  "fullscreen.leave": "Ukončiť režim celej obrazovky (Esc)",
} satisfies Translation<"common", "sk">;
