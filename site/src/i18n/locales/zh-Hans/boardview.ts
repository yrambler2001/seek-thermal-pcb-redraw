/**
 * Namespace `boardview`, Simplified Chinese (zh-Hans). Translated from ../../locales/en/boardview.ts (its comments'
 * meaning kept): the Boardview tab. Kept as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND, MPN,
 * `.brd`, `.d356`, the key names, and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  noData: "此构建中没有 Boardview 数据。",

  /* The left panel: its name for screen readers; on its strip and inside a sentence. */
  "panel.label": "Boardview 控件",
  "panel.view": "视图",
  "panel.viewInSentence": "视图",
  /* The search field (Enter: the key). */
  "search.placeholder": "元件、网络或 MPN；Enter",
  /* Show: three checkboxes. */
  "show.vias": "过孔",
  "show.other": "另一面（淡显）",
  "show.labels": "标签（元件、引脚编号）",
  /* Orientation: tooltips (R, r, 0: the keys) and names for screen readers. */
  "orient.ccwTitle": "旋转（R）",
  "orient.cwTitle": "旋转（r）",
  "orient.flipH": "左右翻转",
  "orient.flipV": "上下翻转",
  "orient.rotationLabel": "旋转角度（度）",
  "zoom.fitTitle": "适合窗口（0）",
  /* The colour key. */
  "key.label": "颜色",
  "key.padTop": "焊盘（顶面）",
  "key.padBottom": "焊盘（底面）",
  "key.noNet": "无网络",
  "key.selNet": "选中网络",
  "key.selPart": "选中元件 / 焊盘",
  /* The boardview's files; `.brd`, `.d356`: file types, kept as they are. */
  "files.label": "文件",
  "files.text": "`.brd` 可在 OpenBoardView、FlexBV 及其他 boardview 查看器中打开；`.d356` 是 KiCad 导出的该电路板的 IPC-D-356 网表。",
  keys: "拖动平移，滚轮或双指捏合缩放。按键：Space 切换面、0 适合窗口、r / R 旋转、h / v 翻转、+ / -、方向键、/ 搜索、Esc 清除、F 全屏。",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "{board} 的 Boardview，顶面",
  "view.bottom": "{board} 的 Boardview，底面",
  /* The button that shows the other side (Space: the key): its name and its tooltip; its text is viewer:side.*. */
  "flip.toBottom": "显示底面（Space）",
  "flip.toTop": "显示顶面（Space）",
  "flip.toBottomTitle": "显示底面（Space）",
  "flip.toTopTitle": "显示顶面（Space）",
  /* The info line: the bottom side as seen, then what this view is. */
  "info.bottom": "底视图（从下方看，镜像）",
  "info.source": "KiCad 重绘的 boardview",
  /* The tooltip of a via under the pointer; two spaces, as the pads' tooltip. */
  "tip.via": "过孔  {net}",

  /* The right panel: on its strip, inside a sentence, and for screen readers. */
  "panel.info": "信息",
  "panel.infoInSentence": "信息",
  "panel.infoLabel": "Boardview 信息",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "与“{query}”匹配的网络",
  "found.none": "未找到",
  "found.noneText": "{board} 上没有与“{query}”匹配的元件、网络或 MPN。",
  /* A clicked pad: {pad} (U2.A1), its pin's name {name}, <part/> the part's reference (a link). */
  "net.clicked": "已点击：<part/> 的焊盘 {pad}",
  "net.clickedName": "已点击：<part/> 的焊盘 {pad}（{name}）",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias (one form in Chinese). */
  "net.counts": "{pads}，{vias}",
  "net.pads": { other: "{count} 个焊盘" },
  "net.vias": { other: "{count} 个过孔" },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "顶",
  "side.bottomShort": "底",
  /* A part: not fitted; its rows; the side with "through-hole" ({side}: viewer:side.*); the pins table's heading. */
  "part.dnp": "（未贴装）",
  "part.value": "值",
  "part.orderCode": "订货代码",
  "part.sideTht": "{side}（通孔）",
  "part.pins": "引脚",
  /* A net or part the link asked for that this board lacks. */
  "notHere.net": "此电路板上没有：网络 {net}。",
  "notHere.part": "此电路板上没有：元件 {part}。",
  /* Nothing selected: the help, then the board's size. */
  hint:
    "点击焊盘或过孔：显示其网络（另一面上的焊盘显示为虚线圆环）。点击元件：显示其数据和引脚。底视图为从下方看（左右镜像）。悬停：显示指针下的内容。",
  summary: "{parts}，{pads}，{nets}，{vias}。",
  "count.nets": { other: "{count} 个网络" },
  "count.vias": { other: "{count} 个过孔" },
} satisfies Translation<"boardview", "zh-Hans">;
