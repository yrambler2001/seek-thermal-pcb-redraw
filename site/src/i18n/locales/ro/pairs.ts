/**
 * Namespace `pairs`, Romanian (ro). Translated from ../../locales/en/pairs.ts (its comments kept): the pair maps' own
 * sentences on a pair's page, keyed by the pair's id. Kept as they are: board ids, references and pins (P3, J3.17,
 * U2 K1, R2), net names (GND, MOSI, SCLK, SCT_NSS, MISO, FPA_EN, +2V8, P3_7), signal and bus names (SPI, SSP0,
 * BOOT0), LDO, the numbers of lands and the "304" of the camera bus.
 */
import type { Translation } from "../../types";

export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = o variantă împărțită în două a plăcii Compact_PN_297_REV_2: blocul cipului cu 18 contacte de pe Compact_PN_297_REV_2 se mută pe placa de senzor.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "Cipul cu 18 contacte comunică prin SPI (rândul par al lui P3); rândul impar al lui P3 (magistrala camerei 304) este neconectat pe S206_32FPS.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 este neconectat pe S206_32FPS (rețeaua lui cu un singur pad, P3_7); J3.17 de pe Mosaic_PCB604_REV_B este GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = o variantă împărțită în două a plăcii Compact_PN_297_REV_2: blocul cipului cu 18 contacte de pe Compact_PN_297_REV_2 se mută pe placa de senzor.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "Cipul cu 18 contacte comunică prin SPI (rândul par al lui P3); rândul impar al lui P3 (magistrala camerei 304) este neconectat pe S206_8FPS.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 este neconectat pe S206_8FPS (rețeaua lui cu un singur pad, P3_7); J3.17 de pe Mosaic_PCB604_REV_B este GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = o variantă împărțită în două a plăcii Compact_Pro_PN_714_REV_D: blocul cipului cu 23 de contacte de pe Compact_Pro_PN_714_REV_D se mută pe placa de senzor.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS leagă la masă P3.4 / 6 / 10 / 14: cu ea conectată, liniile SSP0 ale Mosaic_PCB604_REV_B, MOSI, SCLK, SCT_NSS și MISO, stau pe GND.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "GND de pe S304_18FPS întâlnește MOSI de pe Mosaic_PCB604_REV_B (U2 K1): ținut la nivel jos cât timp plăcile sunt cuplate",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "GND de pe S304_18FPS întâlnește SCLK de pe Mosaic_PCB604_REV_B (U2 A8 + J1): ținut la nivel jos",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "GND de pe S304_18FPS întâlnește SCT_NSS de pe Mosaic_PCB604_REV_B (U2 A10 + J2): ținut la nivel jos",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "GND de pe S304_18FPS întâlnește MISO de pe Mosaic_PCB604_REV_B (prin R2 la U2 K2, BOOT0): ținut la nivel jos",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = o variantă împărțită în două a plăcii Compact_Pro_PN_714_REV_D: blocul cipului cu 23 de contacte de pe Compact_Pro_PN_714_REV_D se mută pe placa de senzor.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = o variantă împărțită în două a plăcii Compact_Pro_PN_714_REV_D: blocul cipului cu 23 de contacte de pe Compact_Pro_PN_714_REV_D se mută pe placa de senzor.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "Fără LDO pe S304_Nano_27FPS: P3.22 duce +2V8 de pe Nano_PCB5070_REV_8 (J3.4) direct la liniile de alimentare ale cipului (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Ambele neconectate: FPA_EN nefolosit pe S304_Nano_27FPS (fără LDO), nicio rețea pe J3.14 de pe Nano_PCB5070_REV_8",
} satisfies Translation<"pairs", "ro">;
