/** Namespace `schematic`, Slovak (slovenčina). Translated from ../../locales/en/schematic.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The interactive schematic. The sheets are KiCad's drawings; sheet names (Power, MCU, USB), references, pin and net
 * names arrive as params: kept as they are. Kept: PDF, F and Enter (keys). KiCad's sk terms: list, symbol, vývod,
 * vývod listu, vodič, označenie (a label), spoj (a net). */
export default {
  /* The left panel: its name for screen readers; its name on its collapsed strip (also the legend over the sheet
   * tree) and inside a sentence (the tooltip "zobraziť panel {name}", common:panel.*; a panel's name keeps its capital
   * there). */
  "panel.label": "Listy a hľadanie",
  "panel.sheets": "Listy",
  "panel.sheetsInSentence": "Listy",
  /* The search field (Enter: the key) and its name for screen readers; a search with no match ({query}: what was
   * typed). */
  "search.placeholder": "referencia alebo text; Enter",
  "search.label": "Hľadať v schéme",
  "search.miss": "Žiadny text na listoch nezodpovedá „{query}“.",
  /* The top sheet's name, where KiCad names it "/" (the sheet tree, the path over the drawing, the info line; KiCad sk:
   * "východzí list"; a name here: "list koreň"). */
  root: "koreň",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "vybraný spoj je na tomto liste",
  /* The link to the schematic as PDF. */
  pdf: "PDF",
  keys:
    "Ťahanie = posun, koliesko / stiahnutie prstov = zoom. Kliknutie na symbol ukáže jeho súčiastku, na vývod, vodič alebo označenie jeho spoj, na blok listu otvorí jeho list. F: celá obrazovka.",
  /* The sheet's name for screen readers (the view, the drawing's alt text); {sheet}: the sheet's name. */
  "sheet.label": "List schémy {sheet}",
  /* A sheet block on the drawing (for screen readers: Tab, then Enter opens it); {sheet}: the sheet it opens. */
  "block.open": "Otvoriť list {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Cesta listov",
  /* The info line under the drawing: a block under the pointer; a sheet pin under the pointer ({pin}: its name, then
   * its net); else the sheet ({sheet}: its path, or "koreň") and how many there are ({count}: schematic:count.sheets). */
  "info.block": "{sheet}: kliknutím otvoríte list",
  "info.sheetPin": "vývod listu {pin}",
  "info.sheet": "list {sheet} · {count}",
  "count.sheets": {
    one: "{count} list",
    few: "{count} listy",
    many: "{count} listu",
    other: "{count} listov",
  },
  /* The selection panel with nothing selected. */
  hint: "Kliknutie na symbol ukáže jeho súčiastku, na vývod, vodič alebo označenie jeho spoj, na blok listu otvorí jeho list; hľadajte podľa referencie alebo textu.",
  /* A selected net: the schematic's own names for it, when they differ from the board's ({names}: a list) ... */
  "net.schNames": "v schéme: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} a {pins} na tomto liste;",
  "net.hereAndSheets": "{wires} a {pins} na tomto liste; na listoch {sheets}",
  "count.wires": {
    one: "{count} vodič",
    few: "{count} vodiče",
    many: "{count} vodiča",
    other: "{count} vodičov",
  },
  "count.pins": {
    one: "{count} vývod",
    few: "{count} vývody",
    many: "{count} vývodu",
    other: "{count} vývodov",
  },
  /* On a pair's page: a part of one board ({ref}: its own reference, {board}: the board's id) in that board's Layers tab
   * and in that board's own schematic. "Vrstvy": the tab's name (board:tab.layers). */
  "pair.inLayers": "{ref} na karte Vrstvy ({board})",
  "pair.ownSchematic": "vo vlastnej schéme",
} satisfies Translation<"schematic", "sk">;
