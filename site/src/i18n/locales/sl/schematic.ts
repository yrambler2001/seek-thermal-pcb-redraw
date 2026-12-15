/** Namespace `schematic`, Slovenian (slovenščina). Translated from ../../locales/en/schematic.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The interactive schematic. The sheets are KiCad's drawings; sheet names (Power, MCU, USB), references, pin and net
 * names arrive as params: kept as they are. Kept: PDF, F and Enter (keys). Terms: list (KiCad sl "Ime lista"), simbol,
 * priključek, žica (KiCad sl "žica vodila"), oznaka (a label and a reference), vozlišče (a net), priključek lista,
 * blok lista. */
export default {
  /* The left panel: its name for screen readers; its name on its collapsed strip (also the legend over the sheet
   * tree) and inside a sentence (the tooltip "prikaži podokno {name}", common:panel.*; a panel's name keeps its
   * capital there). */
  "panel.label": "Listi in iskanje",
  "panel.sheets": "Listi",
  "panel.sheetsInSentence": "Listi",
  /* The search field (Enter: the key) and its name for screen readers; a search with no match ({query}: what was
   * typed). */
  "search.placeholder": "oznaka ali besedilo; Enter",
  "search.label": "Iskanje po shemi",
  "search.miss": "Nobeno besedilo na listih se ne ujema z »{query}«.",
  /* The top sheet's name, where KiCad names it "/" (the sheet tree, the path over the drawing, the info line; a name
   * here: "list koren"). */
  root: "koren",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "izbrano vozlišče je na tem listu",
  /* The link to the schematic as PDF. */
  pdf: "PDF",
  keys:
    "Vlečenje = premik, kolesce / ščip = povečava. Klik na simbol pokaže njegovo komponento, na priključek, žico ali oznako njegovo vozlišče, na blok lista odpre njegov list. F: celozaslonski način.",
  /* The sheet's name for screen readers (the view, the drawing's alt text); {sheet}: the sheet's name. */
  "sheet.label": "List sheme {sheet}",
  /* A sheet block on the drawing (for screen readers: Tab, then Enter opens it); {sheet}: the sheet it opens. */
  "block.open": "Odpri list {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Pot listov",
  /* The info line under the drawing: a block under the pointer; a sheet pin under the pointer ({pin}: its name, then
   * its net); else the sheet ({sheet}: its path, or "koren") and how many there are ({count}: schematic:count.sheets). */
  "info.block": "{sheet}: kliknite, da odprete list",
  "info.sheetPin": "priključek lista {pin}",
  "info.sheet": "list {sheet} · {count}",
  "count.sheets": {
    one: "{count} list",
    two: "{count} lista",
    few: "{count} listi",
    other: "{count} listov",
  },
  /* The selection panel with nothing selected. */
  hint: "Klik na simbol pokaže njegovo komponento, na priključek, žico ali oznako njegovo vozlišče, na blok lista odpre njegov list; iščite po oznaki ali besedilu.",
  /* A selected net: the schematic's own names for it, when they differ from the board's ({names}: a list) ... */
  "net.schNames": "v shemi: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} in {pins} na tem listu;",
  "net.hereAndSheets": "{wires} in {pins} na tem listu; na listih {sheets}",
  "count.wires": {
    one: "{count} žica",
    two: "{count} žici",
    few: "{count} žice",
    other: "{count} žic",
  },
  "count.pins": {
    one: "{count} priključek",
    two: "{count} priključka",
    few: "{count} priključki",
    other: "{count} priključkov",
  },
  /* On a pair's page: a part of one board ({ref}: its own reference, {board}: the board's id) in that board's Layers tab
   * and in that board's own schematic. "Sloji": the tab's name (board:tab.layers). */
  "pair.inLayers": "{ref} v zavihku Sloji ({board})",
  "pair.ownSchematic": "v lastni shemi",
} satisfies Translation<"schematic", "sl">;
