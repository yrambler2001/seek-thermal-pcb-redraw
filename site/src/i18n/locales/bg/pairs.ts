/**
 * Namespace `pairs`, Bulgarian (bg). Translated from ../../locales/en/pairs.ts (its comments kept): the pair maps' own
 * sentences on a pair's page, keyed by the pair's id. Kept as they are: board ids, references and pins (P3, J3.17,
 * U2 K1, R2), net names (GND, MOSI, SCLK, SCT_NSS, MISO, FPA_EN, +2V8, P3_7), signal and bus names (SPI, SSP0,
 * BOOT0), LDO, the numbers of lands and the "304" of the camera bus.
 */
import type { Translation } from "../../types";

export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = разделен на две вариант на платката Compact_PN_297_REV_2: блокът на кристала с 18 контакта от Compact_PN_297_REV_2 се премества на сензорната платка.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "Кристалът с 18 контакта комуникира по SPI (четният ред на P3); нечетният ред на P3 (шината на камерата 304) е несвързан на S206_32FPS.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 е несвързан на S206_32FPS (веригата му P3_7 е с една площадка); J3.17 на Mosaic_PCB604_REV_B е GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = разделен на две вариант на платката Compact_PN_297_REV_2: блокът на кристала с 18 контакта от Compact_PN_297_REV_2 се премества на сензорната платка.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "Кристалът с 18 контакта комуникира по SPI (четният ред на P3); нечетният ред на P3 (шината на камерата 304) е несвързан на S206_8FPS.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 е несвързан на S206_8FPS (веригата му P3_7 е с една площадка); J3.17 на Mosaic_PCB604_REV_B е GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = разделен на две вариант на платката Compact_Pro_PN_714_REV_D: блокът на кристала с 23 контакта от Compact_Pro_PN_714_REV_D се премества на сензорната платка.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS заземява P3.4 / 6 / 10 / 14: когато е свързана, SSP0 линиите на Mosaic_PCB604_REV_B MOSI, SCLK, SCT_NSS и MISO са на GND.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "GND на S304_18FPS се среща с MOSI на Mosaic_PCB604_REV_B (U2 K1): държи се в ниско ниво, докато платките са съединени",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "GND на S304_18FPS се среща със SCLK на Mosaic_PCB604_REV_B (U2 A8 + J1): държи се в ниско ниво",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "GND на S304_18FPS се среща със SCT_NSS на Mosaic_PCB604_REV_B (U2 A10 + J2): държи се в ниско ниво",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "GND на S304_18FPS се среща с MISO на Mosaic_PCB604_REV_B (през R2 към U2 K2, BOOT0): държи се в ниско ниво",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = разделен на две вариант на платката Compact_Pro_PN_714_REV_D: блокът на кристала с 23 контакта от Compact_Pro_PN_714_REV_D се премества на сензорната платка.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = разделен на две вариант на платката Compact_Pro_PN_714_REV_D: блокът на кристала с 23 контакта от Compact_Pro_PN_714_REV_D се премества на сензорната платка.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "Няма LDO на S304_Nano_27FPS: P3.22 подава +2V8 на Nano_PCB5070_REV_8 (J3.4) направо към захранването на кристала (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "И двата несвързани: FPA_EN не се използва на S304_Nano_27FPS (няма LDO), няма верига на J3.14 на Nano_PCB5070_REV_8",
} satisfies Translation<"pairs", "bg">;
