/** Namespace `common`, Français (fr). Translated from ../../locales/en/common.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "Chargement...",
  loadingSchematic: "Chargement du schéma...",
  /* A board pin or a connector pin that has no net (a table cell). KiCad: "<pas de net>". */
  noNet: "pas de net",

  /* Two names in a plain list ("S206_8FPS, S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}, {second}",

  /* Counts, in a list of facts ("6 couches de cuivre, 16,38 x 18,41 mm, 49 composants"). one: 0 and 1; many:
   * millions ("1000000 de …"). */
  "count.copperLayers": { one: "{count} couche de cuivre", many: "{count} de couches de cuivre", other: "{count} couches de cuivre" },
  "count.parts": { one: "{count} composant", many: "{count} de composants", other: "{count} composants" },
  "count.footprints": { one: "{count} empreinte", many: "{count} d’empreintes", other: "{count} empreintes" },
  "count.pads": { one: "{count} pad", many: "{count} de pads", other: "{count} pads" },

  /* Sizes. {size} is a number already written the language's way (1,2). French units: ko, Mo; U+00A0 before them. */
  "size.kB": "{size} ko",
  "size.MB": "{size} Mo",
  /* A board's outline, width x height in millimetres. */
  "size.mm": "{w} x {h} mm",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name; the titles (the tooltips)
   * say it inside a sentence (lower case). */
  "panel.hide": "Masquer le panneau {name}",
  "panel.hideTitle": "masquer le panneau {name}",
  "panel.show": "Afficher le panneau {name}",
  "panel.showTitle": "afficher le panneau {name}",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys: kept as they are. */
  "fullscreen.enter": "Plein écran (F)",
  "fullscreen.leave": "Quitter le plein écran (Esc)",
} satisfies Translation<"common", "fr">;
