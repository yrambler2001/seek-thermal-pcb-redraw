/** Namespace `common`, Español (es). Translated from ../../locales/en/common.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Cargando...",
  loadingSchematic: "Cargando el esquema...",
  /* A board pin or a connector pin that has no net (a table cell). KiCad: "<sin red>". */
  noNet: "sin red",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 capas de cobre, 16.38 x 18.41 mm, 49 componentes"). many: millions. */
  "count.copperLayers": { one: "{count} capa de cobre", many: "{count} de capas de cobre", other: "{count} capas de cobre" },
  "count.parts": { one: "{count} componente", many: "{count} de componentes", other: "{count} componentes" },
  "count.footprints": { one: "{count} huella", many: "{count} de huellas", other: "{count} huellas" },
  "count.pads": { one: "{count} pad", many: "{count} de pads", other: "{count} pads" },

  /* Sizes. {size} is a number already written the language's way. */
  "size.kB": "{size} kB",
  "size.MB": "{size} MB",
  /* A board's outline, width x height in millimetres. */
  "size.mm": "{w} x {h} mm",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name; the titles (the tooltips)
   * say it inside a sentence (lower case). */
  "panel.hide": "Ocultar el panel {name}",
  "panel.hideTitle": "ocultar el panel {name}",
  "panel.show": "Mostrar el panel {name}",
  "panel.showTitle": "mostrar el panel {name}",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys. */
  "fullscreen.enter": "Pantalla completa (F)",
  "fullscreen.leave": "Salir de la pantalla completa (Esc)",
} satisfies Translation<"common", "es">;
