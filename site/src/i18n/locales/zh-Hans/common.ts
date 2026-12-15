/** Namespace `common`, Simplified Chinese (zh-Hans). Translated from ../../locales/en/common.ts (its comments' meaning kept). */
import type { Translation } from "../../types";

export default {
  /* A page or a viewer still loading. */
  loading: "正在加载……",
  loadingSchematic: "正在加载原理图……",
  /* A board pin or a connector pin that has no net (a table cell). */
  noNet: "无网络",

  /* Two names in a plain list ("S206_8FPS、S206_32FPS"); listComma() and listNodes() use it. */
  "list.comma": "{first}、{second}",

  /* Counts, in a list of facts ("6 个铜层，16.38 × 18.41 mm，49 个元件"). Chinese has one plural form. */
  "count.copperLayers": { other: "{count} 个铜层" },
  "count.parts": { other: "{count} 个元件" },
  "count.footprints": { other: "{count} 个封装" },
  "count.pads": { other: "{count} 个焊盘" },

  /* Sizes. {size} is a number already written the language's way. KB / MB as the toolkit's Chinese writes them. */
  "size.kB": "{size} KB",
  "size.MB": "{size} MB",
  /* A board's outline, width x height in millimetres. */
  "size.mm": "{w} × {h} mm",

  /* The collapsible side panels of the viewers (Panels.tsx). {name} is the panel's name as its strip shows it; the
   * titles (the tooltips) say it inside a sentence (Chinese has no capitals: the same words). */
  "panel.hide": "隐藏“{name}”面板",
  "panel.hideTitle": "隐藏“{name}”面板",
  "panel.show": "显示“{name}”面板",
  "panel.showTitle": "显示“{name}”面板",

  /* The full-screen button of the viewers (Fullscreen.tsx). F and Esc are the keys. */
  "fullscreen.enter": "全屏（F）",
  "fullscreen.leave": "退出全屏（Esc）",
} satisfies Translation<"common", "zh-Hans">;
