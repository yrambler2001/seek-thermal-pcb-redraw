/**
 * Namespace `layers`, Simplified Chinese (zh-Hans). Translated from ../../locales/en/layers.ts (its comments' meaning
 * kept): the Layers tab and its fallback without WebGL 2. Kept as they are: KiCad, Fab, MPN, mil, the key names, the
 * layer and photo names (F.Cu, X-ray 1 …), what arrives as params; "Boardview" (the tab's name).
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers, on its strip and inside a sentence. */
  "panel.label": "图层和显示",
  "panel.layers": "图层",
  "panel.layersInSentence": "图层",
  /* The panel's groups of layers. “X 射线” and “照片” are named in board:photos.text: keep them alike. */
  "group.copper": "铜层",
  "group.mask": "阻焊",
  "group.silk": "丝印",
  "group.xray": "X 射线",
  "group.photos": "照片",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "仅图形",
  /* After a layer's name: one character each, 照 a photo, 图 KiCad's drawing; screen readers skip them. */
  "avail.photo": "照",
  "avail.render": "图",
  /* The fallback viewer: an entry's tooltip, and the view's name for screen readers. */
  "what.photo": "照片",
  "what.drawing": "KiCad 图形",
  "what.photoPlusDrawing": "照片 + KiCad 图形",
  "what.photoAndDrawing": "照片和 KiCad 图形",
  "fallback.view": "{board} {layer}：{what}",
  /* The eye button beside a layer: draw it too, under the active one. */
  "extra.label": "同时绘制 {layer}",
  "extra.title": "同时绘制此层",

  /* What the view shows (three buttons); the swipe line's two sides use the same keys. */
  "mode.photo": "照片",
  "mode.both": "两者",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "KiCad 不透明度 {pct}%",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "滑动对比（照片 | KiCad）",
  "swipe.handle": "对比分割线：拖动",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "元件轮廓",
  "outlines.title": "每个元件的本体（取其 Fab 图形，没有则取其元件外框，再没有则取其焊盘的包围框：与 Boardview 相同）",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. */
  "search.placeholder": "元件、MPN 或网络；Enter",
  "search.miss": "{board} 上没有与“{query}”匹配的内容。",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm), a copper zone. */
  "tip.via": "过孔 · {net}",
  "tip.track": "走线 {width} mm · {net} · {layer}",
  "tip.zone": "填充区 · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 是整块电路板的原始 X 射线图像（所有层叠在一起；铜和过孔为深色），即内层的照片；2–4 是它的处理图（2：全局对比度，铜为深色；3：加上局部细节；4：仅局部细节，铜较浅）。",
  "help.inner": "内层照片：铜图形对齐；钻孔与绘制的过孔偏离约 2–3 mil（原板制造商的内层偏移）。",
  keys:
    "悬停：显示指针下的内容；点击焊盘 / 走线 / 过孔 / 填充区：显示其在所有铜层上的网络；点击元件：显示其引脚。按键：方向键、+ / -、0、Space 切换面、r / R、h / v、[ ]、/ 搜索、Esc、F 全屏。",

  /* The selection panel (right) with nothing selected. */
  "sel.hint": "点击焊盘、走线、过孔或填充区查看其网络，点击元件查看其引脚。可按元件、MPN 或网络搜索。",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "原理图中的名称：{names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}，{vias}；铜位于 {layers}。",
  /* English writes these in the plural for every count; Chinese has one form. */
  "count.pads": { other: "{count} 个焊盘" },
  "count.vias": { other: "{count} 个过孔" },

  /* The fallback viewer (no WebGL 2). {bottom}: the "bottom" button's word (viewer:side.bottom), quoted. */
  "fallback.rotateLeft": "向左旋转（R）",
  "fallback.rotateRight": "向右旋转（r）",
  "fallback.help.xray":
    "传感器板的内层无法拍照：它们的照片是整块电路板的 X 射线图像（所有层叠在一起）。X-ray 1 是原始图像（即内层的照片；铜和过孔为深色），2–4 是它的处理图（2：一条全局对比度曲线，铜为深色；3：加上局部细节；4：仅局部细节，铜比周围浅）。内层铜就是根据这些图像识读的。",
  "fallback.help.photos":
    "单独一张原板照片，已与电路板对齐（无 KiCad 图形）。照片均以顶视图保存：底面的照片呈镜像；点击“{bottom}”即可从下方查看。",
  "fallback.help.inner":
    "内层是在把电路板逐层研磨后拍摄的。铜图形对齐；在这些照片上，钻孔与绘制的过孔偏离约 2–3 mil（原板制造商的内层偏移）。",
  "fallback.help.bottom": "所有照片均以顶视图保存：底层呈镜像。点击“{bottom}”即可从下方查看。",
  "fallback.keys":
    "拖动 = 平移，滚轮 / 双指捏合 = 缩放，按键：方向键、+ / -、0 适合窗口、Space 切换面、r / R 旋转、h / v 翻转、[ ] 切换层、F 全屏。",
} satisfies Translation<"layers", "zh-Hans">;
