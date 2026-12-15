/**
 * Namespace `schematic`, Russian (ru). Translated from ../../locales/en/schematic.ts (its comments' meaning kept): the
 * interactive schematic. The sheets are KiCad's drawings; sheet names, references, pin and net names arrive as params
 * and stay as they are. Kept: PDF, F and Enter.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers; on its strip and inside a sentence (quoted: keeps its capital). */
  "panel.label": "Листы и поиск",
  "panel.sheets": "Листы",
  "panel.sheetsInSentence": "Листы",
  /* The search field (Enter: the key), its name for screen readers, a search with no match. */
  "search.placeholder": "обозначение, текст; Enter",
  "search.label": "Поиск по схеме",
  "search.miss": "На листах нет текста, соответствующего «{query}».",
  /* The top sheet's name, where KiCad names it "/" (the sheet tree, the path over the drawing, the info line). */
  root: "корневой лист",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "выбранная цепь есть на этом листе",
  /* The link to the schematic as PDF. */
  pdf: "PDF-версия",
  keys:
    "Перетаскивание — сдвиг, колесо / щипок — масштаб. Щёлкните символ, чтобы увидеть его компонент; вывод, проводник или метку — чтобы увидеть их цепь; блок листа — чтобы открыть его лист. F — весь экран.",
  /* The sheet's name for screen readers; {sheet}: the sheet's name (or schematic:root). */
  "sheet.label": "Лист схемы: {sheet}",
  /* A sheet block on the drawing (Tab, then Enter opens it); {sheet}: the sheet it opens. */
  "block.open": "Открыть лист {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Путь по листам",
  /* The info line: a block under the pointer; a sheet pin ({pin}); else the sheet ({sheet}: its path, or root) and
   * how many there are ({count}: schematic:count.sheets). */
  "info.block": "{sheet}: щёлкните, чтобы открыть лист",
  "info.sheetPin": "вывод листа {pin}",
  "info.sheet": "лист: {sheet} · {count}",
  "count.sheets": {
    one: "{count} лист",
    few: "{count} листа",
    many: "{count} листов",
    other: "{count} листа",
  },
  /* The selection panel with nothing selected. */
  hint: "Щёлкните символ, чтобы увидеть его компонент; вывод, проводник или метку — чтобы увидеть их цепь; блок листа — чтобы открыть его лист. Поиск по обозначению или тексту.",
  /* A selected net: the schematic's own names for it ({names}: a list) ... */
  "net.schNames": "на схеме: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} и {pins} на этом листе;",
  "net.hereAndSheets": "{wires} и {pins} на этом листе; на листах: {sheets}",
  "count.wires": {
    one: "{count} проводник",
    few: "{count} проводника",
    many: "{count} проводников",
    other: "{count} проводника",
  },
  "count.pins": {
    one: "{count} вывод",
    few: "{count} вывода",
    many: "{count} выводов",
    other: "{count} вывода",
  },
  /* On a pair's page: a part of one board in that board's Layers tab («Слои») and in its own schematic. */
  "pair.inLayers": "{ref} во вкладке «Слои» ({board})",
  "pair.ownSchematic": "на схеме своей платы",
} satisfies Translation<"schematic", "ru">;
