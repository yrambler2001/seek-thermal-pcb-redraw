/** Namespace `common`, Italiano (it). Translated from ../../locales/en/common.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Caricamento...",
  loadingSchematic: "Caricamento dello schema...",
  /* A board pin or a connector pin that has no net (a table cell). KiCad: net = collegamento. */
  noNet: "nessun collegamento",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 strati di rame, 16,38 x 18,41 mm, 49 componenti"). many: millions. */
  "count.copperLayers": { one: "{count} strato di rame", many: "{count} di strati di rame", other: "{count} strati di rame" },
  "count.parts": { one: "{count} componente", many: "{count} di componenti", other: "{count} componenti" },
  "count.footprints": { one: "{count} impronta", many: "{count} di impronte", other: "{count} impronte" },
  "count.pads": { one: "{count} piazzola", many: "{count} di piazzole", other: "{count} piazzole" },

  /* Sizes. {size} is a number already written the language's way (1,2). */
  "size.kB": "{size} kB",
  "size.MB": "{size} MB",
  /* A board's outline, width x height in millimetres. */
  "size.mm": "{w} x {h} mm",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name; the titles (the tooltips)
   * say it inside a sentence (lower case). */
  "panel.hide": "Nascondi il pannello {name}",
  "panel.hideTitle": "nascondi il pannello {name}",
  "panel.show": "Mostra il pannello {name}",
  "panel.showTitle": "mostra il pannello {name}",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys. */
  "fullscreen.enter": "Schermo intero (F)",
  "fullscreen.leave": "Esci dallo schermo intero (Esc)",
} satisfies Translation<"common", "it">;
