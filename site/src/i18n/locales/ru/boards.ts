/**
 * Namespace `boards`, Russian (ru). Translated from ../../locales/en/boards.ts (its comments' meaning kept): each
 * board's title and one-line text, keyed by the board's id. When the English changes, update the translation.
 * Kept as they are: board ids, product names (Mosaic, Seek Compact, Seek CompactPRO, Nano, S206, S304), part names
 * (NXP LPC4330, TFBGA-100, USB-C), FPS.
 */
import type { Translation } from "../../types";

export default {
  "Mosaic_PCB604_REV_B.title": "Основная плата Mosaic",
  "Mosaic_PCB604_REV_B.text": "Основная плата камеры с NXP LPC4330 в корпусе TFBGA-100, используется с четырьмя платами сенсоров.",
  "Compact_PN_297_REV_2.title": "Основная плата Seek Compact",
  "Compact_PN_297_REV_2.text": "Плата камеры Seek Compact; кристалл сенсора изображения установлен прямо на плате.",
  "Compact_Pro_PN_714_REV_D.title": "Основная плата Seek CompactPRO",
  "Compact_Pro_PN_714_REV_D.text": "Плата камеры Seek CompactPRO; кристалл сенсора изображения установлен прямо на плате.",
  "Nano_PCB5070_REV_8.title": "Основная плата Nano",
  "Nano_PCB5070_REV_8.text": "Основная плата камеры с вилкой USB-C, используется с платой сенсора S304_Nano_27FPS.",
  "S206_32FPS.title": "Плата сенсора S206, 32 FPS",
  "S206_32FPS.text": "Плата сенсора: с одной стороны бескорпусный кристалл сенсора и затвор с катушкой, с другой — межплатный разъём.",
  "S206_8FPS.title": "Плата сенсора S206, 8 FPS",
  "S206_8FPS.text": "Плата сенсора: с одной стороны бескорпусный кристалл сенсора и затвор с катушкой, с другой — межплатный разъём.",
  "S304_18FPS.title": "Плата сенсора S304, 18 FPS",
  "S304_18FPS.text": "Плата сенсора: с одной стороны бескорпусный кристалл сенсора и затвор с катушкой, с другой — межплатный разъём.",
  "S304_9FPS.title": "Плата сенсора S304, 9 FPS",
  "S304_9FPS.text": "Плата сенсора: с одной стороны бескорпусный кристалл сенсора и затвор с катушкой, с другой — межплатный разъём.",
  "S304_Nano_27FPS.title": "Плата сенсора S304 для Nano, 27 FPS",
  "S304_Nano_27FPS.text": "Плата сенсора: с одной стороны бескорпусный кристалл сенсора и затвор с катушкой, с другой — межплатный разъём.",
} satisfies Translation<"boards", "ru">;
