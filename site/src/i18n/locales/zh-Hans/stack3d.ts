/**
 * Namespace `stack3d`, Simplified Chinese (zh-Hans). Translated from ../../locales/en/stack3d.ts (its comments' meaning
 * kept): the 3D tab's layer stack. Kept as they are: the layer and net names that arrive as params.
 */
import type { Translation } from "../../types";

export default {
  /* The toolbar: the spread slider (said after the slider's own name) ... */
  pullApart: "分开",
  /* ... a checkbox: every layer with a photo shows it ... */
  photos: "在各层上显示照片",
  /* ... one button per layer with a photo (the group's name; a button's tooltip, {layer} its name). */
  "photos.group": "每层一张照片",
  "photos.title": "{layer} 上的照片",
  /* The picked net: "net" then its name (<net/>: the name, bold). */
  net: "网络 <net/>",
  /* The planes' order and the help; {layers}: the layer names, top to bottom. */
  order: "从上到下：{layers}。点击过孔或铜即可查看其网络。",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "{board} 的各层，分开展示",
} satisfies Translation<"stack3d", "zh-Hans">;
