/**
 * Namespace `viewer`, Simplified Chinese (zh-Hans). Translated from ../../locales/en/viewer.ts (its comments' meaning
 * kept): the words the board's viewers share. Kept as they are: KiCad, MPN, the key names (Esc, h, v) and what arrives
 * as params.
 */
import type { Translation } from "../../types";

export default {
  /* The side of the board the view shows: the legend, then the two buttons; also a part's "side" row's values. */
  "side.label": "面",
  "side.top": "顶面",
  "side.bottom": "底面",
  /* The legend over what the view draws. */
  "show.label": "显示",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "方向",
  "orient.group": "旋转和翻转",
  "orient.ccw": "逆时针旋转 90 度",
  "orient.cw": "顺时针旋转 90 度",
  /* The flip buttons' tooltips; h and v are the keys. */
  "orient.flipH": "左右翻转（h）",
  "orient.flipV": "上下翻转（v）",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "旋转 {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "重置",
  "orient.resetTitle": "电路板的默认方向，不翻转",
  "zoom.in": "放大",
  "zoom.out": "缩小",
  /* A button: the whole board in the view. */
  "zoom.fit": "适合窗口",

  /* The info line under the view: which side is seen ... */
  "info.top": "顶视图",
  "info.bottom": "底视图（镜像）",
  /* ... then, when the view is turned or flipped, how (the phrases follow each other with a space). */
  "info.rotated": "旋转 {deg}°",
  "info.asDrawn": "与 KiCad 中绘制的方向一致",
  "info.flippedH": "左右翻转",
  "info.flippedV": "上下翻转",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90). */
  "info.turned": "按本网站显示此电路板的方式旋转 {deg}°",
  /* A photo's credit: {owner} the photographer, {licence} the photos' licence. */
  photoCredit: "照片：{owner}，{licence}，已与电路板对齐",

  /* Links from a selected part or net to the other tabs. “图层”: board:tab.layers; the layer stack: board:mode.stack. */
  "link.layers": "在“图层”中",
  "link.schematic": "在原理图中",
  "link.3d": "在 3D 中",
  "link.stack": "在 3D 分层视图中",
  /* The link to a part's datasheet. */
  "link.datasheet": "数据手册",
  /* Buttons: zoom the view to the selection; clear the selection (Esc: the key). */
  "sel.zoomTo": "缩放至此",
  "sel.clear": "清除",
  "sel.clearEsc": "清除（Esc）",
  /* Where a pad's, via's or pin's net name would be, when it has none. */
  noNet: "（无网络）",
  /* A selected net's heading; {net}: its name. */
  "net.title": "网络 {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "搜索元件和网络",
  "loading.geometry": "正在加载电路板几何数据……",
  /* The right panel: its name on its strip, then the same name inside a sentence. */
  "panel.selection": "选中项",
  "panel.selectionInSentence": "选中项",

  /* A selected part's rows. */
  "part.mpn": "MPN",
  "part.replacement": "替代件",
  "part.description": "描述",
  "part.footprint": "封装",
  "part.side": "面",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "未贴装",
  /* The pins table's columns. */
  "pins.pin": "引脚",
  "pins.name": "名称",
  "pins.net": "网络",
} satisfies Translation<"viewer", "zh-Hans">;
