/**
 * Namespace `schematic`, Bulgarian (bg). Translated from ../../locales/en/schematic.ts (its comments kept): the
 * interactive schematic. The sheets are KiCad's drawings; sheet names, references, pin and net names arrive as params
 * and stay as they are. Kept: PDF, F and Enter.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers; its name on its collapsed strip (also the legend over the sheet
   * tree) and its form for the tooltip "покажи панела {name}" (common:panel.*Title). */
  "panel.label": "Листове и търсене",
  "panel.sheets": "Листове",
  "panel.sheetsInSentence": "на листовете",
  /* The search field (Enter: the key) and its name for screen readers; a search with no match. */
  "search.placeholder": "означение или текст; Enter",
  "search.label": "Търсене в схемата",
  "search.miss": "Нито един текст на листовете не отговаря на „{query}“.",
  /* The top sheet's name, where KiCad names it "/" (the sheet tree, the path over the drawing, the info line). */
  root: "корен",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "избраната верига е на този лист",
  /* The link to the schematic as PDF. */
  pdf: "PDF",
  keys:
    "Плъзгане = преместване, колелце / щипване = мащаб. Щракнете върху символ за компонента му, върху извод, проводник или етикет за веригата му, върху блок на лист, за да отворите листа му. F: цял екран.",
  /* The sheet's name for screen readers (the view, the drawing's alt text); {sheet}: the sheet's name. */
  "sheet.label": "Лист от схемата {sheet}",
  /* A sheet block on the drawing (for screen readers: Tab, then Enter opens it); {sheet}: the sheet it opens. */
  "block.open": "Отвори листа {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Път на листовете",
  /* The info line under the drawing: a block under the pointer; a sheet pin under the pointer; else the sheet and how
   * many there are ({count}: schematic:count.sheets). */
  "info.block": "{sheet}: щракнете, за да отворите листа",
  "info.sheetPin": "извод на лист {pin}",
  "info.sheet": "лист {sheet} · {count}",
  "count.sheets": { one: "{count} лист", other: "{count} листа" },
  /* The selection panel with nothing selected. */
  hint: "Щракнете върху символ за компонента му, върху извод, проводник или етикет за веригата му, върху блок на лист, за да отворите листа му; търсете по означение или текст.",
  /* A selected net: the schematic's own names for it, when they differ from the board's ({names}: a list) ... */
  "net.schNames": "в схемата: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} и {pins} на този лист;",
  "net.hereAndSheets": "{wires} и {pins} на този лист; на листовете {sheets}",
  "count.wires": { one: "{count} проводник", other: "{count} проводника" },
  "count.pins": { one: "{count} извод", other: "{count} извода" },
  /* On a pair's page: a part of one board in that board's Layers tab („Слоеве“: board:tab.layers) and in that board's
   * own schematic. */
  "pair.inLayers": "{ref} в „Слоеве“ ({board})",
  "pair.ownSchematic": "в собствената ѝ схема",
} satisfies Translation<"schematic", "bg">;
