/**
 * Namespace `schematic`, Français (fr). Translated from ../../locales/en/schematic.ts (keep its comments' meaning; you
 * may translate them): the interactive schematic. KiCad's terms (fr): feuille, symbole, fil (wire), label, pin de
 * feuille; the root sheet is "feuille maître". A part's pins are "broches", as on the rest of the site. Kept as they
 * are: the sheet names, references, pin and net names (params), PDF, F and Enter.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence. */
  "panel.label": "Feuilles et recherche",
  "panel.sheets": "Feuilles",
  "panel.sheetsInSentence": "feuilles",
  /* The search field (Enter: the key) and its name; a search with no match ({query}: what was typed). */
  "search.placeholder": "référence ou texte ; Enter",
  "search.label": "Rechercher dans le schéma",
  "search.miss": "Aucun texte des feuilles ne correspond à « {query} ».",
  /* The top sheet's name (KiCad fr: "feuille maître"; said after "feuille" / alone in the tree and the path). */
  root: "maître",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "le net sélectionné est sur cette feuille",
  /* The link to the schematic as PDF. */
  pdf: "le PDF",
  keys:
    "Glisser = déplacer, molette / pincement = zoom. Cliquez sur un symbole pour voir son composant, sur une broche, un fil ou un label pour voir son net, sur un bloc de feuille pour ouvrir sa feuille. F : plein écran.",
  /* The sheet's name for screen readers; {sheet}: the sheet's name. */
  "sheet.label": "Feuille de schéma {sheet}",
  /* A sheet block on the drawing (for screen readers); {sheet}: the sheet it opens. */
  "block.open": "Ouvrir la feuille {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Chemin des feuilles",
  /* The info line under the drawing. */
  "info.block": "{sheet} : cliquez pour ouvrir la feuille",
  "info.sheetPin": "pin de feuille {pin}",
  "info.sheet": "feuille {sheet} · {count}",
  "count.sheets": { one: "{count} feuille", many: "{count} de feuilles", other: "{count} feuilles" },
  /* The selection panel with nothing selected. */
  hint: "Cliquez sur un symbole pour voir son composant, sur une broche, un fil ou un label pour voir son net, sur un bloc de feuille pour ouvrir sa feuille ; recherchez par référence ou texte.",
  /* A selected net: the schematic's own names for it ({names}: a list) ... */
  "net.schNames": "dans le schéma : {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} et {pins} sur cette feuille ;",
  "net.hereAndSheets": "{wires} et {pins} sur cette feuille ; sur les feuilles {sheets}",
  "count.wires": { one: "{count} fil", many: "{count} de fils", other: "{count} fils" },
  "count.pins": { one: "{count} broche", many: "{count} de broches", other: "{count} broches" },
  /* On a pair's page: a part of one board in that board's Layers tab ("Couches") and in its own schematic. */
  "pair.inLayers": "{ref} dans Couches ({board})",
  "pair.ownSchematic": "dans son propre schéma",
} satisfies Translation<"schematic", "fr">;
