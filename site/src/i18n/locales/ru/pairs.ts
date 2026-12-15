/**
 * Namespace `pairs`, Russian (ru). Translated from ../../locales/en/pairs.ts (its comments' meaning kept): the pair
 * maps' own sentences on a pair's page, keyed by pair id. When the English changes, update the translation. Kept as
 * they are: board ids, references and pins, net names, signal and bus names (SPI, SSP0, BOOT0), LDO, the "304" of the
 * camera bus.
 */
import type { Translation } from "../../types";

export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = разделённый вариант платы Compact_PN_297_REV_2: блок кристалла с 18 площадками платы Compact_PN_297_REV_2 переходит на плату сенсора.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "Кристалл с 18 площадками работает по SPI (чётный ряд P3); нечётный ряд P3 (шина камеры 304) на S206_32FPS не подключён.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 на S206_32FPS не подключён (его цепь P3_7 из одной площадки); J3.17 платы Mosaic_PCB604_REV_B — GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = разделённый вариант платы Compact_PN_297_REV_2: блок кристалла с 18 площадками платы Compact_PN_297_REV_2 переходит на плату сенсора.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "Кристалл с 18 площадками работает по SPI (чётный ряд P3); нечётный ряд P3 (шина камеры 304) на S206_8FPS не подключён.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 на S206_8FPS не подключён (его цепь P3_7 из одной площадки); J3.17 платы Mosaic_PCB604_REV_B — GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = разделённый вариант платы Compact_Pro_PN_714_REV_D: блок кристалла с 23 площадками платы Compact_Pro_PN_714_REV_D переходит на плату сенсора.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS заземляет P3.4 / 6 / 10 / 14: с ней линии SSP0 платы Mosaic_PCB604_REV_B — MOSI, SCLK, SCT_NSS, MISO — оказываются на GND.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "GND платы S304_18FPS соединяется с MOSI платы Mosaic_PCB604_REV_B (U2 K1): удерживается на низком уровне, пока платы соединены",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "GND платы S304_18FPS соединяется с SCLK платы Mosaic_PCB604_REV_B (U2 A8 + J1): удерживается на низком уровне",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "GND платы S304_18FPS соединяется с SCT_NSS платы Mosaic_PCB604_REV_B (U2 A10 + J2): удерживается на низком уровне",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "GND платы S304_18FPS соединяется с MISO платы Mosaic_PCB604_REV_B (через R2 к U2 K2, BOOT0): удерживается на низком уровне",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = разделённый вариант платы Compact_Pro_PN_714_REV_D: блок кристалла с 23 площадками платы Compact_Pro_PN_714_REV_D переходит на плату сенсора.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = разделённый вариант платы Compact_Pro_PN_714_REV_D: блок кристалла с 23 площадками платы Compact_Pro_PN_714_REV_D переходит на плату сенсора.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "На S304_Nano_27FPS нет LDO: P3.22 подаёт +2V8 платы Nano_PCB5070_REV_8 (J3.4) прямо на шины питания кристалла (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Оба не подключены: FPA_EN на S304_Nano_27FPS не используется (нет LDO), у J3.14 платы Nano_PCB5070_REV_8 нет цепи",
} satisfies Translation<"pairs", "ru">;
