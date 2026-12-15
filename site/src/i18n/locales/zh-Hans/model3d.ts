/**
 * Namespace `model3d`, Simplified Chinese (zh-Hans). Translated from ../../locales/en/model3d.ts (its comments' meaning
 * kept): the 3D view, the Customise drawer, the looks' names, the axis legend. Kept as they are: KiCad, WebGL, F and
 * Esc, mil, "3D", the look codes, colour values. The buttons “3D 渲染图”, “照片”, “自定义” arrive as params where a
 * sentence names them.
 */
import type { Translation } from "../../types";

export default {
  noModel: "此构建中没有 3D 模型。",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "{board} 的 3D 模型",

  /* The toolbar: the camera's three views ... */
  "view.label": "视图",
  "view.top": "顶视",
  "view.bottom": "底视",
  "view.iso": "斜视",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "板面",
  "surface.render": "3D 渲染图",
  "surface.photo": "照片",
  /* ... a checkbox: the parts shown ... */
  parts: "元件",
  /* ... and the help. F: the key. */
  keys: "拖动 = 旋转，右键拖动 / 双指 = 平移，滚轮 / 双指捏合 = 缩放；点击元件；F = 全屏。",
  /* Phones load the model on a tap; {size}: common:size.*. */
  gate: "加载 3D 模型（{size}）",
  /* The status line over the view. {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "此浏览器不支持 WebGL：可通过“概览”中的渲染图查看电路板。",
  "status.model": "正在加载模型（{size}）……",
  "status.surface": "正在加载板面……",
  "status.photos": "正在加载照片……",
  "status.surfaceFailed": "无法加载板面。",
  "status.modelFailed": "无法加载模型：{error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "关闭",
  /* Under the view. {render}, {photos}: the surface buttons; {customise}: the Customise button. */
  note:
    "KiCad 自身的 3D 导出：电路板、铜层和元件模型（标准元件来自 KiCad 库；传感器芯片、快门和连接器是作者自己的模型）。“{render}”将 KiCad 图形绘制在电路板上（每块电路板使用其默认外观；“{customise}”可更改光照和颜色）；“{photos}”将对齐后的原板照片按原样贴在板上。",

  /* The Customise button: its text, its tooltip, and the mark after it when the look differs from the default. */
  "customise.button": "自定义",
  "customise.title": "自定义 3D 渲染图",
  "customise.titleChanged": "自定义 3D 渲染图（已不同于此电路板的默认设置）",
  "customise.changed": "（已更改）",
  /* The drawer: its close button (Esc: the key). */
  "drawer.close": "关闭自定义面板",
  "drawer.closeTitle": "关闭（Esc）",
  /* "Start from": a list of whole looks; "Your settings" while the look is none of them. */
  "drawer.start": "基于",
  "drawer.yours": "你的设置",
  "start.default": "此电路板的默认外观",
  "start.outline": "带细轮廓线",
  "start.orthographic": "正交相机（与 KiCad 渲染图相同）",
  /* Only on the dev server. */
  "start.old": "旧外观（仅开发站点）",
  /* Three lists: the lighting, the colours, the outline round the copper. */
  "field.lighting": "光照",
  "field.palette": "颜色",
  "field.edge": "轮廓",
  "rig.L2": "柔和哑光",
  "rig.L1": "无光照（精确颜色）",
  "rig.L3": "缎面",
  "rig.L0": "影棚（有光泽、反射）",
  "pal.PB": "蓝色（蓝色电路板的默认值）",
  "pal.PG": "绿色（绿色电路板的默认值）",
  "pal.P1": "此电路板的实测颜色",
  "pal.P2": "参考颜色",
  "pal.P3": "KiCad 颜色",
  "edge.none": "无",
  "edge.thin": "细深色轮廓",
  "edge.soft": "柔和阴影",
  /* The sliders. */
  "slider.light": "光照强度",
  "slider.contrast": "对比度",
  "slider.gloss": "光泽",
  "slider.partsLight": "元件亮度",
  "slider.partsGloss": "元件光泽",
  "slider.fov": "视场角",
  "slider.outlineWidth": "轮廓宽度",
  /* The contrast's value: off, or auto with the ratio in effect ({ratio}: 1.98). */
  "contrast.off": "关",
  "contrast.auto": "自动 {ratio}",
  /* The sliders' tooltips. “颜色”: the drawer's Colours section (colours.summary). */
  "contrast.offTitle": "关：铜的颜色已手动设置（见下方“颜色”）",
  "contrast.title": "阻焊下的铜比无铜处的阻焊亮多少（0 = 自动）",
  "gloss.title": "阻焊的光泽（柔和哑光和缎面光照下）",
  "partsLight.title": "元件相对于电路板的亮度",
  "partsGloss.title": "元件的光泽程度：塑料外壳、金属引脚和线圈一起调整（0 = 完全哑光，1 = 模型原样，更高 = 光泽更强）",
  "fov.title": "相机的透视：从正交（无透视，与 KiCad 渲染图相同）到广角；电路板在屏幕上的大小保持不变",
  /* The field of view's value at 0 (a narrow column). */
  "fov.ortho": "正交",
  /* {w}: the outline's width (4.0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "颜色",
  "colour.cu": "阻焊下的铜",
  "colour.ba": "无铜阻焊",
  "colour.ed": "轮廓",
  "colour.pa": "焊盘 / 表面处理",
  "colour.si": "丝印",
  "colour.sd": "板边",
  "colour.bg": "背景",
  "colour.cm": "线圈",
  /* ... the hex field's name for screen readers ... */
  "colour.hex": "{name}（十六进制）",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "重置",
  "colour.resetTitle": "恢复为 {colour}",
  /* ... else what the colour is. */
  "colour.default": "默认",
  "colour.defaultTitle": "此电路板的默认颜色",
  "colour.auto": "自动",
  "colour.autoTitle": "该外观自身的颜色",
  "colour.noCoil": "此板无线圈",
  /* With the photos shown. {render}: the “3D 渲染图” button. */
  "drawer.photosNote": "这些设置只改变“{render}”；照片按原样显示。",
  /* The drawer's foot. */
  "drawer.copy": "复制链接",
  "drawer.copied": "链接已复制",
  "drawer.copyBlocked": "复制被阻止",
  "drawer.reset": "恢复默认",
  "drawer.everyBoard": "应用到所有电路板",
  "drawer.everyBoardTitle": "在此设备上为所有电路板保留此外观，直到关闭或重置",
  /* The look's code (<code/>: the code itself); its tooltip with the board's default code ({look}). */
  "drawer.lookCode": "外观 <code/>",
  "drawer.defaultTitle": "此电路板的默认外观：{look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}：蓝色电路板",
  "drawer.green": "{board}：绿色电路板",

  /* The axis legend of both 3D views: its name for screen readers and its tooltip (the balls keep X, Y, Z). */
  "axes.label": "坐标轴：点击小球即可沿该轴观察（顶、底、前、后、左、右）",
  "axes.title": "点击小球：沿该轴观察",
} satisfies Translation<"model3d", "zh-Hans">;
