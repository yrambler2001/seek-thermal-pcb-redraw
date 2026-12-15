/** Namespace `common`, Latviešu (lv). Translated from ../../locales/en/common.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Ielādē...",
  loadingSchematic: "Ielādē shēmu...",
  /* A board pin or a connector pin that has no net (a table cell). */
  noNet: "bez tīkla",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 vara slāņi, 16,38 x 18,41 mm, 49 komponenti"). zero: 0, 10–20, 30 … (genitive
   * plural); one: 1, 21 … (not 11); other: the rest. */
  "count.copperLayers": { zero: "{count} vara slāņu", one: "{count} vara slānis", other: "{count} vara slāņi" },
  "count.parts": { zero: "{count} komponentu", one: "{count} komponents", other: "{count} komponenti" },
  "count.footprints": { zero: "{count} korpusu", one: "{count} korpuss", other: "{count} korpusi" },
  "count.pads": { zero: "{count} kontaktlaukumu", one: "{count} kontaktlaukums", other: "{count} kontaktlaukumi" },

  /* Sizes. {size} is a number already written the language's way (1,2); kB and MB as this site's English writes them. */
  "size.kB": "{size} kB",
  "size.MB": "{size} MB",
  /* A board's outline, width x height in millimetres ({w}, {h}: numbers already written the language's way). */
  "size.mm": "{w} x {h} mm",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name as its strip shows it; the
   * titles (the tooltips) say it inside a sentence. The name is quoted, so its in-sentence form keeps the capital. */
  "panel.hide": "Paslēpt paneli „{name}“",
  "panel.hideTitle": "paslēpt paneli „{name}“",
  "panel.show": "Rādīt paneli „{name}“",
  "panel.showTitle": "rādīt paneli „{name}“",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys: kept as they are. */
  "fullscreen.enter": "Pilnekrāna režīms (F)",
  "fullscreen.leave": "Iziet no pilnekrāna režīma (Esc)",
} satisfies Translation<"common", "lv">;
