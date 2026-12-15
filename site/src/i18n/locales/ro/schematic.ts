/**
 * Namespace `schematic`, Romanian (ro). Translated from ../../locales/en/schematic.ts (its comments kept): the
 * interactive schematic. The sheets are KiCad's drawings; sheet names, references, pin and net names arrive as params
 * and stay as they are. Kept: PDF, F and Enter.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers; its name on its collapsed strip (also the legend over the sheet
   * tree) and its form inside the tooltip "afișați panoul {name}" (common:panel.*Title). */
  "panel.label": "Foi și căutare",
  "panel.sheets": "Foi",
  "panel.sheetsInSentence": "cu foile",
  /* The search field (Enter: the key) and its name for screen readers; a search with no match. */
  "search.placeholder": "referință sau text; Enter",
  "search.label": "Căutare în schemă",
  "search.miss": "Niciun text de pe foi nu corespunde cu „{query}”.",
  /* The top sheet's name, where KiCad names it "/" (the sheet tree, the path over the drawing, the info line). */
  root: "rădăcină",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "rețeaua selectată se află pe această foaie",
  /* The link to the schematic as PDF. */
  pdf: "PDF-ul",
  keys:
    "Tragere = deplasare, rotiță / ciupire = zoom. Clic pe un simbol pentru componenta lui, pe un pin, fir sau etichetă pentru rețeaua lui, pe un bloc de foaie pentru a-i deschide foaia. F: ecran complet.",
  /* The sheet's name for screen readers (the view, the drawing's alt text); {sheet}: the sheet's name. */
  "sheet.label": "Foaia de schemă {sheet}",
  /* A sheet block on the drawing (for screen readers: Tab, then Enter opens it); {sheet}: the sheet it opens. */
  "block.open": "Deschideți foaia {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Calea foilor",
  /* The info line under the drawing: a block under the pointer; a sheet pin under the pointer; else the sheet and how
   * many there are ({count}: schematic:count.sheets). */
  "info.block": "{sheet}: clic pentru a deschide foaia",
  "info.sheetPin": "pin de foaie {pin}",
  "info.sheet": "foaia {sheet} · {count}",
  "count.sheets": { one: "{count} foaie", few: "{count} foi", other: "{count} de foi" },
  /* The selection panel with nothing selected. */
  hint: "Faceți clic pe un simbol pentru componenta lui, pe un pin, fir sau etichetă pentru rețeaua lui, pe un bloc de foaie pentru a-i deschide foaia; căutați după referință sau text.",
  /* A selected net: the schematic's own names for it, when they differ from the board's ({names}: a list) ... */
  "net.schNames": "în schemă: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} și {pins} pe această foaie;",
  "net.hereAndSheets": "{wires} și {pins} pe această foaie; pe foile {sheets}",
  "count.wires": { one: "{count} fir", few: "{count} fire", other: "{count} de fire" },
  "count.pins": { one: "{count} pin", few: "{count} pini", other: "{count} de pini" },
  /* On a pair's page: a part of one board in that board's Layers tab ("Straturi": board:tab.layers) and in that
   * board's own schematic. */
  "pair.inLayers": "{ref} în Straturi ({board})",
  "pair.ownSchematic": "în schema proprie",
} satisfies Translation<"schematic", "ro">;
