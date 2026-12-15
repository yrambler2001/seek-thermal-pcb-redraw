/**
 * Namespace `pairs`, Lietuvių (lt). Translated from ../../locales/en/pairs.ts (its comments kept): the pair maps' own
 * sentences, keyed by the pair's id. Kept as they are: board ids, references and pins (P3, J3.17, U2 K1, R2), net
 * names (GND, MOSI, SCLK, SCT_NSS, MISO, FPA_EN, +2V8, P3_7), signal and bus names (SPI, SSP0, BOOT0), LDO, the
 * numbers of lands and the "304" of the camera bus.
 */
import type { Translation } from "../../types";

export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = padalytas plokštės Compact_PN_297_REV_2 variantas: Compact_PN_297_REV_2 kristalo blokas su 18 aikštelių perkeltas į jutiklio plokštę.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "Kristalas su 18 aikštelių bendrauja per SPI (lyginė P3 eilė); nelyginė P3 eilė (304 kameros magistralė) S206_32FPS plokštėje neprijungta.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 S206_32FPS plokštėje neprijungtas (jo vienos aikštelės grandinė P3_7); Mosaic_PCB604_REV_B J3.17 yra GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = padalytas plokštės Compact_PN_297_REV_2 variantas: Compact_PN_297_REV_2 kristalo blokas su 18 aikštelių perkeltas į jutiklio plokštę.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "Kristalas su 18 aikštelių bendrauja per SPI (lyginė P3 eilė); nelyginė P3 eilė (304 kameros magistralė) S206_8FPS plokštėje neprijungta.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 S206_8FPS plokštėje neprijungtas (jo vienos aikštelės grandinė P3_7); Mosaic_PCB604_REV_B J3.17 yra GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = padalytas plokštės Compact_Pro_PN_714_REV_D variantas: Compact_Pro_PN_714_REV_D kristalo blokas su 23 aikštelėmis perkeltas į jutiklio plokštę.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS įžemina P3.4 / 6 / 10 / 14: su ja Mosaic_PCB604_REV_B SSP0 linijos MOSI, SCLK, SCT_NSS, MISO sujungtos su GND.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "S304_18FPS GND susijungia su Mosaic_PCB604_REV_B MOSI (U2 K1): laikomas žemas lygis, kol plokštės sujungtos",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "S304_18FPS GND susijungia su Mosaic_PCB604_REV_B SCLK (U2 A8 + J1): laikomas žemas lygis",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "S304_18FPS GND susijungia su Mosaic_PCB604_REV_B SCT_NSS (U2 A10 + J2): laikomas žemas lygis",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "S304_18FPS GND susijungia su Mosaic_PCB604_REV_B MISO (per R2 į U2 K2, BOOT0): laikomas žemas lygis",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = padalytas plokštės Compact_Pro_PN_714_REV_D variantas: Compact_Pro_PN_714_REV_D kristalo blokas su 23 aikštelėmis perkeltas į jutiklio plokštę.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = padalytas plokštės Compact_Pro_PN_714_REV_D variantas: Compact_Pro_PN_714_REV_D kristalo blokas su 23 aikštelėmis perkeltas į jutiklio plokštę.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "S304_Nano_27FPS plokštėje nėra LDO: P3.22 tiesiogiai perduoda Nano_PCB5070_REV_8 +2V8 (J3.4) į kristalo maitinimo linijas (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Abu neprijungti: FPA_EN S304_Nano_27FPS plokštėje nenaudojamas (nėra LDO), Nano_PCB5070_REV_8 J3.14 neturi grandinės",
} satisfies Translation<"pairs", "lt">;
