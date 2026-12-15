/**
 * Namespace `boards`, Simplified Chinese (zh-Hans). Translated from ../../locales/en/boards.ts (its comments' meaning
 * kept): each board's title and one-line text, keyed by the board's id. When the English changes, update the
 * translation. Kept as they are: board ids, product names (Mosaic, Seek Compact, Seek CompactPRO, Nano, S206, S304),
 * part names (NXP LPC4330, TFBGA-100, USB-C), FPS.
 */
import type { Translation } from "../../types";

export default {
  "Mosaic_PCB604_REV_B.title": "Mosaic 主板",
  "Mosaic_PCB604_REV_B.text": "相机主板，采用 TFBGA-100 封装的 NXP LPC4330，配合其中四块传感器板使用。",
  "Compact_PN_297_REV_2.title": "Seek Compact 主板",
  "Compact_PN_297_REV_2.text": "Seek Compact 的相机主板；图像传感器芯片直接位于板上。",
  "Compact_Pro_PN_714_REV_D.title": "Seek CompactPRO 主板",
  "Compact_Pro_PN_714_REV_D.text": "Seek CompactPRO 的相机主板；图像传感器芯片直接位于板上。",
  "Nano_PCB5070_REV_8.title": "Nano 主板",
  "Nano_PCB5070_REV_8.text": "相机主板，带 USB-C 插头，配合传感器板 S304_Nano_27FPS 使用。",
  "S206_32FPS.title": "S206 传感器板，32 FPS",
  "S206_32FPS.text": "传感器板：一面是传感器裸片和线圈快门，另一面是板对板连接器。",
  "S206_8FPS.title": "S206 传感器板，8 FPS",
  "S206_8FPS.text": "传感器板：一面是传感器裸片和线圈快门，另一面是板对板连接器。",
  "S304_18FPS.title": "S304 传感器板，18 FPS",
  "S304_18FPS.text": "传感器板：一面是传感器裸片和线圈快门，另一面是板对板连接器。",
  "S304_9FPS.title": "S304 传感器板，9 FPS",
  "S304_9FPS.text": "传感器板：一面是传感器裸片和线圈快门，另一面是板对板连接器。",
  "S304_Nano_27FPS.title": "用于 Nano 的 S304 传感器板，27 FPS",
  "S304_Nano_27FPS.text": "传感器板：一面是传感器裸片和线圈快门，另一面是板对板连接器。",
} satisfies Translation<"boards", "zh-Hans">;
