/**
 * Namespace `schematic`, Ukrainian (uk). Translated from ../../locales/en/schematic.ts (its comments' meaning kept): the
 * interactive schematic. The sheets are KiCad's drawings; sheet names, references, pin and net names arrive as params
 * and stay as they are. Kept: PDF, F and Enter.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers; on its strip and inside a sentence (quoted: keeps its capital). */
  "panel.label": "Аркуші та пошук",
  "panel.sheets": "Аркуші",
  "panel.sheetsInSentence": "Аркуші",
  /* The search field (Enter: the key), its name for screen readers, a search with no match. */
  "search.placeholder": "позначення, текст; Enter",
  "search.label": "Пошук у схемі",
  "search.miss": "На аркушах немає тексту, що відповідає «{query}».",
  /* The top sheet's name, where KiCad names it "/" (the sheet tree, the path over the drawing, the info line). */
  root: "кореневий аркуш",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "вибраний зв’язок є на цьому аркуші",
  /* The link to the schematic as PDF. */
  pdf: "PDF-версія",
  keys:
    "Перетягування — зсув, коліщатко / щипок — масштаб. Клацніть символ, щоб побачити його компонент; вивід, провідник або мітку — щоб побачити їхній зв’язок; блок аркуша — щоб відкрити його аркуш. F — на весь екран.",
  /* The sheet's name for screen readers; {sheet}: the sheet's name (or schematic:root). */
  "sheet.label": "Аркуш схеми: {sheet}",
  /* A sheet block on the drawing (Tab, then Enter opens it); {sheet}: the sheet it opens. */
  "block.open": "Відкрити аркуш {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Шлях аркушами",
  /* The info line: a block under the pointer; a sheet pin ({pin}); else the sheet ({sheet}: its path, or root) and
   * how many there are ({count}: schematic:count.sheets). */
  "info.block": "{sheet}: клацніть, щоб відкрити аркуш",
  "info.sheetPin": "вивід аркуша {pin}",
  "info.sheet": "аркуш: {sheet} · {count}",
  "count.sheets": {
    one: "{count} аркуш",
    few: "{count} аркуші",
    many: "{count} аркушів",
    other: "{count} аркуша",
  },
  /* The selection panel with nothing selected. */
  hint: "Клацніть символ, щоб побачити його компонент; вивід, провідник або мітку — щоб побачити їхній зв’язок; блок аркуша — щоб відкрити його аркуш. Пошук за позначенням або текстом.",
  /* A selected net: the schematic's own names for it ({names}: a list) ... */
  "net.schNames": "на схемі: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} і {pins} на цьому аркуші;",
  "net.hereAndSheets": "{wires} і {pins} на цьому аркуші; на аркушах: {sheets}",
  "count.wires": {
    one: "{count} провідник",
    few: "{count} провідники",
    many: "{count} провідників",
    other: "{count} провідника",
  },
  "count.pins": {
    one: "{count} вивід",
    few: "{count} виводи",
    many: "{count} виводів",
    other: "{count} виводу",
  },
  /* On a pair's page: a part of one board in that board's Layers tab («Шари») and in its own schematic. */
  "pair.inLayers": "{ref} на вкладці «Шари» ({board})",
  "pair.ownSchematic": "на схемі своєї плати",
} satisfies Translation<"schematic", "uk">;
