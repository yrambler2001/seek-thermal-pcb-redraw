/**
 * Namespace `schematic`, magyar. Translated from ../../locales/en/schematic.ts (keep its comments' meaning; you may
 * translate them): the interactive schematic. The sheets are KiCad's drawings, and the sheet names (Power, MCU, USB),
 * references, pin and net names arrive as params: keep them as they are. Keep: PDF, F and Enter (keys).
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence. */
  "panel.label": "Lapok és keresés",
  "panel.sheets": "Lapok",
  "panel.sheetsInSentence": "lapok",
  /* The search field (Enter: the key) and its name for screen readers; a search with no match. */
  "search.placeholder": "jelölés vagy szöveg; Enter",
  "search.label": "Keresés a kapcsolási rajzban",
  "search.miss": "A lapokon egyetlen szöveg sem felel meg ennek: „{query}”.",
  /* The top sheet's name, where KiCad names it "/". */
  root: "gyökérlap",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "a kijelölt hálózat ezen a lapon van",
  /* The link to the schematic as PDF. */
  pdf: "a PDF",
  keys:
    "Húzás = mozgatás, görgő / csippentés = nagyítás. Kattintson egy szimbólumra az alkatrészéért, egy lábra, vezetékre vagy címkére a hálózatáért, egy lapblokkra a lapja megnyitásához. F: teljes képernyő.",
  /* The sheet's name for screen readers (the view, the drawing's alt text); {sheet}: the sheet's name. */
  "sheet.label": "Kapcsolási rajz lapja: {sheet}",
  /* A sheet block on the drawing (Tab, then Enter opens it); {sheet}: the sheet it opens. */
  "block.open": "Lap megnyitása: {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Lapok útvonala",
  /* The info line under the drawing: a block under the pointer; a sheet pin under the pointer; else the sheet and how
   * many there are ({count}: schematic:count.sheets). */
  "info.block": "{sheet}: kattintson a lap megnyitásához",
  "info.sheetPin": "lapcsatlakozó: {pin}",
  "info.sheet": "lap: {sheet} · {count}",
  "count.sheets": { one: "{count} lap", other: "{count} lap" },
  /* The selection panel with nothing selected. */
  hint: "Kattintson egy szimbólumra az alkatrészéért, egy lábra, vezetékre vagy címkére a hálózatáért, egy lapblokkra a lapja megnyitásához; keresés jelölés vagy szöveg szerint.",
  /* A selected net: the schematic's own names for it, when they differ from the board's ({names}: a list) ... */
  "net.schNames": "a kapcsolási rajzon: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} és {pins} ezen a lapon;",
  "net.hereAndSheets": "{wires} és {pins} ezen a lapon; ezeken a lapokon: {sheets}",
  "count.wires": { one: "{count} vezeték", other: "{count} vezeték" },
  "count.pins": { one: "{count} láb", other: "{count} láb" },
  /* On a pair's page: a part of one board in that board's Layers tab ("Rétegek") and in that board's own schematic. */
  "pair.inLayers": "{ref} a „Rétegek” fülön ({board})",
  "pair.ownSchematic": "a saját kapcsolási rajzán",
} satisfies Translation<"schematic", "hu">;
