/**
 * Namespace `schematic`, Serbian, Latin script, ekavian (sr). Translated from ../../locales/en/schematic.ts (its
 * comments kept): the interactive schematic. The sheets are KiCad's drawings; sheet names, references, pin and net
 * names arrive as params and stay as they are. Kept: PDF, F and Enter.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers; its name on its collapsed strip (also the legend over the sheet
   * tree) and its genitive for the tooltip "prikaži panel {name}" (common:panel.*Title). */
  "panel.label": "Listovi i pretraga",
  "panel.sheets": "Listovi",
  "panel.sheetsInSentence": "listova",
  /* The search field (Enter: the key) and its name for screen readers; a search with no match. */
  "search.placeholder": "oznaka ili tekst; Enter",
  "search.label": "Pretraga šeme",
  "search.miss": "Nijedan tekst na listovima ne odgovara upitu „{query}“.",
  /* The top sheet's name, where KiCad names it "/" (the sheet tree, the path over the drawing, the info line). */
  root: "koren",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "izabrana mreža je na ovom listu",
  /* The link to the schematic as PDF. */
  pdf: "PDF",
  keys:
    "Prevlačenje = pomeranje, točkić / štipanje = zum. Kliknite na simbol za njegovu komponentu, na pin, žicu ili labelu za njihovu mrežu, na blok lista da biste otvorili njegov list. F: ceo ekran.",
  /* The sheet's name for screen readers (the view, the drawing's alt text); {sheet}: the sheet's name. */
  "sheet.label": "List šeme {sheet}",
  /* A sheet block on the drawing (for screen readers: Tab, then Enter opens it); {sheet}: the sheet it opens. */
  "block.open": "Otvori list {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Putanja listova",
  /* The info line under the drawing: a block under the pointer; a sheet pin under the pointer; else the sheet and how
   * many there are ({count}: schematic:count.sheets). */
  "info.block": "{sheet}: kliknite da biste otvorili list",
  "info.sheetPin": "pin lista {pin}",
  "info.sheet": "list {sheet} · {count}",
  "count.sheets": { one: "{count} list", few: "{count} lista", other: "{count} listova" },
  /* The selection panel with nothing selected. */
  hint: "Kliknite na simbol za njegovu komponentu, na pin, žicu ili labelu za njihovu mrežu, na blok lista da biste otvorili njegov list; tražite po oznaci ili tekstu.",
  /* A selected net: the schematic's own names for it, when they differ from the board's ({names}: a list) ... */
  "net.schNames": "u šemi: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} i {pins} na ovom listu;",
  "net.hereAndSheets": "{wires} i {pins} na ovom listu; na listovima {sheets}",
  "count.wires": { one: "{count} žica", few: "{count} žice", other: "{count} žica" },
  "count.pins": { one: "{count} pin", few: "{count} pina", other: "{count} pinova" },
  /* On a pair's page: a part of one board in that board's Layers tab ("Slojevi": board:tab.layers) and in that board's
   * own schematic. */
  "pair.inLayers": "{ref} u kartici „Slojevi“ ({board})",
  "pair.ownSchematic": "u sopstvenoj šemi",
} satisfies Translation<"schematic", "sr">;
