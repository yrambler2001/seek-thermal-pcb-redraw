/** Namespace `home`, Simplified Chinese (zh-Hans). Translated from ../../locales/en/home.ts (its comments' meaning kept). */
import type { Translation } from "../../types";

export default {
  "intro.title": "九块 Seek Thermal 电路板的 KiCad 重绘",
  "intro.text":
    "四块相机主板和五块传感器板，均依据原板照片在 KiCad 10 中逐层重绘：铜层、板框、孔、阻焊、丝印和网表。可以查看 KiCad 绘制的每一层及其照片，以及 3D 模型、boardview 和原理图；文件见发行版。",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "将指针悬停在卡片图片上：上半部分显示重绘，下半部分显示原板照片；左半部分为顶面，右半部分为底面（从下方看）。",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover (no space in Chinese). */
  "intro.withHover": "{text}{hover}",

  "group.camera": "相机主板",
  "group.sensor": "传感器板",

  /* A tile's picture: our 3D render of the board, or KiCad's render. {board} is the board's id. */
  "tile.alt3d": "{board} 的 3D 渲染图，顶面",
  "tile.altKicad": "{board} 的 KiCad 渲染图，顶面",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}，{size}，{parts}",
  /* {boards}: board ids, joined with common:list.comma. */
  "tile.usedWith": "配合 {boards} 使用",

  "pairs.title": "配对",
  "pairs.text": "每块传感器板都插在一块主板上；配对原理图把两块板显示为一个电路。",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "（{board} 的拆分版本）",
} satisfies Translation<"home", "zh-Hans">;
