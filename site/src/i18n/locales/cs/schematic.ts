/** Namespace `schematic`, Czech (čeština). Translated from ../../locales/en/schematic.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The interactive schematic. The sheets are KiCad's drawings; sheet names (Power, MCU, USB), references, pin and net
 * names arrive as params: kept as they are. Kept: PDF, F and Enter (keys). KiCad's cs terms: list, symbol, vývod,
 * vývod listu, kořenový list, označení (a label, KiCad 10 cs; also the board's marking elsewhere). */
export default {
  /* The left panel: its name for screen readers; its name on its collapsed strip (also the legend over the sheet
   * tree) and inside a sentence (the tooltip "zobrazit panel {name}", common:panel.*; a panel's name keeps its capital
   * there). */
  "panel.label": "Listy a hledání",
  "panel.sheets": "Listy",
  "panel.sheetsInSentence": "Listy",
  /* The search field (Enter: the key) and its name for screen readers; a search with no match ({query}: what was
   * typed). */
  "search.placeholder": "reference nebo text; Enter",
  "search.label": "Hledat ve schématu",
  "search.miss": "Žádný text na listech neodpovídá „{query}“.",
  /* The top sheet's name, where KiCad names it "/" (the sheet tree, the path over the drawing, the info line; KiCad cs:
   * "kořenový list"; a name here: "list kořen"). */
  root: "kořen",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "vybraná síť je na tomto listu",
  /* The link to the schematic as PDF. */
  pdf: "PDF",
  keys:
    "Tažení = posun, kolečko / sevření prstů = zoom. Klik na symbol ukáže jeho součástku, na vývod, vodič nebo označení jeho síť, na blok listu otevře jeho list. F: celá obrazovka.",
  /* The sheet's name for screen readers (the view, the drawing's alt text); {sheet}: the sheet's name. */
  "sheet.label": "List schématu {sheet}",
  /* A sheet block on the drawing (for screen readers: Tab, then Enter opens it); {sheet}: the sheet it opens. */
  "block.open": "Otevřít list {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Cesta listů",
  /* The info line under the drawing: a block under the pointer; a sheet pin under the pointer ({pin}: its name, then
   * its net); else the sheet ({sheet}: its path, or "kořen") and how many there are ({count}: schematic:count.sheets). */
  "info.block": "{sheet}: kliknutím otevřete list",
  "info.sheetPin": "vývod listu {pin}",
  "info.sheet": "list {sheet} · {count}",
  "count.sheets": {
    one: "{count} list",
    few: "{count} listy",
    many: "{count} listu",
    other: "{count} listů",
  },
  /* The selection panel with nothing selected. */
  hint: "Klik na symbol ukáže jeho součástku, na vývod, vodič nebo označení jeho síť, na blok listu otevře jeho list; hledejte podle reference nebo textu.",
  /* A selected net: the schematic's own names for it, when they differ from the board's ({names}: a list) ... */
  "net.schNames": "ve schématu: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} a {pins} na tomto listu;",
  "net.hereAndSheets": "{wires} a {pins} na tomto listu; na listech {sheets}",
  "count.wires": {
    one: "{count} vodič",
    few: "{count} vodiče",
    many: "{count} vodiče",
    other: "{count} vodičů",
  },
  "count.pins": {
    one: "{count} vývod",
    few: "{count} vývody",
    many: "{count} vývodu",
    other: "{count} vývodů",
  },
  /* On a pair's page: a part of one board ({ref}: its own reference, {board}: the board's id) in that board's Layers tab
   * and in that board's own schematic. "Vrstvy": the tab's name (board:tab.layers). */
  "pair.inLayers": "{ref} na kartě Vrstvy ({board})",
  "pair.ownSchematic": "ve vlastním schématu",
} satisfies Translation<"schematic", "cs">;
