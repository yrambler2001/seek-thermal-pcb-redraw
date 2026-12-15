/** Namespace `common`, Português europeu (pt). Translated from ../../locales/en/common.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading (pt-PT: "a + infinitive"). */
  loading: "A carregar...",
  loadingSchematic: "A carregar o esquema...",
  /* A board pin or a connector pin that has no net (a table cell). KiCad: net = rede. */
  noNet: "sem rede",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 camadas de cobre, 16,38 x 18,41 mm, 49 componentes"). many: millions. KiCad pt
   * keeps "footprint" and says "ilha" for a pad. */
  "count.copperLayers": { one: "{count} camada de cobre", many: "{count} de camadas de cobre", other: "{count} camadas de cobre" },
  "count.parts": { one: "{count} componente", many: "{count} de componentes", other: "{count} componentes" },
  "count.footprints": { one: "{count} footprint", many: "{count} de footprints", other: "{count} footprints" },
  "count.pads": { one: "{count} ilha", many: "{count} de ilhas", other: "{count} ilhas" },

  /* Sizes. {size} is a number already written the language's way (1,2). */
  "size.kB": "{size} kB",
  "size.MB": "{size} MB",
  /* A board's outline, width x height in millimetres. */
  "size.mm": "{w} x {h} mm",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name; the titles (the tooltips)
   * say it inside a sentence (lower case). */
  "panel.hide": "Ocultar o painel {name}",
  "panel.hideTitle": "ocultar o painel {name}",
  "panel.show": "Mostrar o painel {name}",
  "panel.showTitle": "mostrar o painel {name}",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys. */
  "fullscreen.enter": "Ecrã inteiro (F)",
  "fullscreen.leave": "Sair do ecrã inteiro (Esc)",
} satisfies Translation<"common", "pt">;
