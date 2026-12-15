/**
 * Namespace `schematic`, Simplified Chinese (zh-Hans). Translated from ../../locales/en/schematic.ts (its comments'
 * meaning kept): the interactive schematic. The sheets are KiCad's drawings; sheet names, references, pin and net names
 * arrive as params and stay as they are. Kept: PDF, F and Enter.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers; on its strip and inside a sentence. */
  "panel.label": "图纸和搜索",
  "panel.sheets": "图纸",
  "panel.sheetsInSentence": "图纸",
  /* The search field (Enter: the key), its name for screen readers, a search with no match. */
  "search.placeholder": "位号或文本；Enter",
  "search.label": "搜索原理图",
  "search.miss": "图纸上没有与“{query}”匹配的文本。",
  /* The top sheet's name, where KiCad names it "/" (the sheet tree, the path over the drawing, the info line). */
  root: "根",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "所选网络位于此图纸上",
  /* The link to the schematic as PDF. */
  pdf: "PDF 版本",
  keys: "拖动 = 平移，滚轮 / 双指捏合 = 缩放。点击符号查看其元件，点击引脚、导线或标签查看其网络，点击图纸框打开其图纸。F：全屏。",
  /* The sheet's name for screen readers; {sheet}: the sheet's name (or schematic:root). */
  "sheet.label": "原理图图纸：{sheet}",
  /* A sheet block on the drawing (Tab, then Enter opens it); {sheet}: the sheet it opens. */
  "block.open": "打开图纸 {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "图纸路径",
  /* The info line: a block under the pointer; a sheet pin ({pin}); else the sheet ({sheet}: its path, or root) and
   * how many there are ({count}: schematic:count.sheets). */
  "info.block": "{sheet}：点击打开该图纸",
  "info.sheetPin": "图纸引脚 {pin}",
  "info.sheet": "图纸：{sheet} · {count}",
  "count.sheets": { other: "共 {count} 张图纸" },
  /* The selection panel with nothing selected. */
  hint: "点击符号查看其元件，点击引脚、导线或标签查看其网络，点击图纸框打开其图纸；可按位号或文本搜索。",
  /* A selected net: the schematic's own names for it ({names}: a list) ... */
  "net.schNames": "原理图中：{names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "此图纸上有 {wires}、{pins}；",
  "net.hereAndSheets": "此图纸上有 {wires}、{pins}；位于图纸：{sheets}",
  "count.wires": { other: "{count} 条导线" },
  "count.pins": { other: "{count} 个引脚" },
  /* On a pair's page: a part of one board in that board's Layers tab (“图层”) and in its own schematic. */
  "pair.inLayers": "{ref} 在“图层”中（{board}）",
  "pair.ownSchematic": "在其所属电路板的原理图中",
} satisfies Translation<"schematic", "zh-Hans">;
