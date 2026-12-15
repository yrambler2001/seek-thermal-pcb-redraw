/**
 * Namespace `pairs`, Ukrainian (uk). Translated from ../../locales/en/pairs.ts (its comments' meaning kept): the pair
 * maps' own sentences on a pair's page, keyed by pair id. When the English changes, update the translation. Kept as
 * they are: board ids, references and pins, net names, signal and bus names (SPI, SSP0, BOOT0), LDO, the "304" of the
 * camera bus.
 */
import type { Translation } from "../../types";

export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = розділений варіант плати Compact_PN_297_REV_2: блок кристала з 18 площадками плати Compact_PN_297_REV_2 переходить на плату сенсора.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "Кристал з 18 площадками працює через SPI (парний ряд P3); непарний ряд P3 (шина камери 304) на S206_32FPS не під’єднано.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 на S206_32FPS не під’єднано (його зв’язок P3_7 з однієї площадки); J3.17 плати Mosaic_PCB604_REV_B — GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = розділений варіант плати Compact_PN_297_REV_2: блок кристала з 18 площадками плати Compact_PN_297_REV_2 переходить на плату сенсора.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "Кристал з 18 площадками працює через SPI (парний ряд P3); непарний ряд P3 (шина камери 304) на S206_8FPS не під’єднано.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 на S206_8FPS не під’єднано (його зв’язок P3_7 з однієї площадки); J3.17 плати Mosaic_PCB604_REV_B — GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = розділений варіант плати Compact_Pro_PN_714_REV_D: блок кристала з 23 площадками плати Compact_Pro_PN_714_REV_D переходить на плату сенсора.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS заземлює P3.4 / 6 / 10 / 14: з нею лінії SSP0 плати Mosaic_PCB604_REV_B — MOSI, SCLK, SCT_NSS, MISO — опиняються на GND.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "GND плати S304_18FPS з’єднується з MOSI плати Mosaic_PCB604_REV_B (U2 K1): утримується на низькому рівні, поки плати з’єднані",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "GND плати S304_18FPS з’єднується з SCLK плати Mosaic_PCB604_REV_B (U2 A8 + J1): утримується на низькому рівні",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "GND плати S304_18FPS з’єднується з SCT_NSS плати Mosaic_PCB604_REV_B (U2 A10 + J2): утримується на низькому рівні",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "GND плати S304_18FPS з’єднується з MISO плати Mosaic_PCB604_REV_B (через R2 до U2 K2, BOOT0): утримується на низькому рівні",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = розділений варіант плати Compact_Pro_PN_714_REV_D: блок кристала з 23 площадками плати Compact_Pro_PN_714_REV_D переходить на плату сенсора.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = розділений варіант плати Compact_Pro_PN_714_REV_D: блок кристала з 23 площадками плати Compact_Pro_PN_714_REV_D переходить на плату сенсора.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "На S304_Nano_27FPS немає LDO: P3.22 подає +2V8 плати Nano_PCB5070_REV_8 (J3.4) безпосередньо на шини живлення кристала (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Обидва не під’єднано: FPA_EN на S304_Nano_27FPS не використовується (немає LDO), J3.14 плати Nano_PCB5070_REV_8 не має зв’язку",
} satisfies Translation<"pairs", "uk">;
