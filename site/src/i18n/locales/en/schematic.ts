/**
 * Namespace `schematic`, English source: the interactive schematic (components/Schematic.tsx) on a board's Schematic
 * tab and on a pair's page: the sheets panel (search, the sheet tree, zoom, the PDF link), the sheet's names for screen
 * readers, the path of sheets over the drawing, the info line, the selection panel. The words it shares with the other
 * viewers (zoom, the links to the other tabs, a part's rows, the pins table, "Net …") are in `viewer`.
 *
 * Owner: phase 2. The sheets themselves are KiCad's drawings (images: their text stays as KiCad wrote it), and the sheet
 * names (Power, MCU, USB), references, pin and net names arrive as params: keep them as they are. Keep: PDF, F and Enter
 * (keys).
 */

import type { NamespaceMessages } from "../../types";

export default {
  /* The left panel: its name for screen readers; its name on its collapsed strip (also the legend over the sheet
   * tree) and inside a sentence (the tooltip "show the {name} panel", common:panel.*). */
  "panel.label": "Sheets and search",
  "panel.sheets": "Sheets",
  "panel.sheetsInSentence": "sheets",
  /* The search field (Enter: the key) and its name for screen readers; a search with no match ({query}: what was
   * typed). */
  "search.placeholder": "reference or text; Enter",
  "search.label": "Search the schematic",
  "search.miss": "No text on the sheets matches \"{query}\".",
  /* The top sheet's name, where KiCad names it "/" (the sheet tree, the path over the drawing, the info line). */
  root: "root",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "the selected net is on this sheet",
  /* The link to the schematic as PDF. */
  pdf: "the PDF",
  keys:
    "Drag = pan, wheel / pinch = zoom. Click a symbol for its part, a pin, wire or label for its net, a sheet block to open its sheet. F: full screen.",
  /* The sheet's name for screen readers (the view, the drawing's alt text); {sheet}: the sheet's name. */
  "sheet.label": "Schematic sheet {sheet}",
  /* A sheet block on the drawing (for screen readers: Tab, then Enter opens it); {sheet}: the sheet it opens. */
  "block.open": "Open sheet {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Sheet path",
  /* The info line under the drawing: a block under the pointer; a sheet pin under the pointer ({pin}: its name, then
   * its net); else the sheet ({sheet}: its path, or "root") and how many there are ({count}: schematic:count.sheets). */
  "info.block": "{sheet}: click to open the sheet",
  "info.sheetPin": "sheet pin {pin}",
  "info.sheet": "sheet {sheet} · {count}",
  "count.sheets": { one: "{count} sheet", other: "{count} sheets" },
  /* The selection panel with nothing selected. */
  hint: "Click a symbol for its part, a pin, wire or label for its net, a sheet block to open its sheet; search by reference or text.",
  /* A selected net: the schematic's own names for it, when they differ from the board's ({names}: a list) ... */
  "net.schNames": "in the schematic: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} and {pins} on this sheet;",
  "net.hereAndSheets": "{wires} and {pins} on this sheet; on sheets {sheets}",
  "count.wires": { one: "{count} wire", other: "{count} wires" },
  "count.pins": { one: "{count} pin", other: "{count} pins" },
  /* On a pair's page: a part of one board ({ref}: its own reference, {board}: the board's id) in that board's Layers tab
   * and in that board's own schematic. "Layers": the tab's name (board:tab.layers). */
  "pair.inLayers": "{ref} in Layers ({board})",
  "pair.ownSchematic": "in its own schematic",
} as const satisfies NamespaceMessages;
