/**
 * Namespace `pairs`, Serbian, Latin script, ekavian (sr). Translated from ../../locales/en/pairs.ts (its comments
 * kept): the pair maps' own sentences on a pair's page, keyed by the pair's id. Kept as they are: board ids,
 * references and pins (P3, J3.17, U2 K1, R2), net names (GND, MOSI, SCLK, SCT_NSS, MISO, FPA_EN, +2V8, P3_7), signal
 * and bus names (SPI, SSP0, BOOT0), LDO, the numbers of lands and the "304" of the camera bus.
 */
import type { Translation } from "../../types";

export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = podeljena varijanta ploče Compact_PN_297_REV_2: blok čipa sa 18 kontakata sa ploče Compact_PN_297_REV_2 prelazi na ploču senzora.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "Čip sa 18 kontakata komunicira preko SPI (parni red konektora P3); neparni red konektora P3 (magistrala kamere 304) nije povezan na S206_32FPS.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 nije povezan na S206_32FPS (njegova mreža sa jednim padom, P3_7); J3.17 na Mosaic_PCB604_REV_B je GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = podeljena varijanta ploče Compact_PN_297_REV_2: blok čipa sa 18 kontakata sa ploče Compact_PN_297_REV_2 prelazi na ploču senzora.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "Čip sa 18 kontakata komunicira preko SPI (parni red konektora P3); neparni red konektora P3 (magistrala kamere 304) nije povezan na S206_8FPS.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 nije povezan na S206_8FPS (njegova mreža sa jednim padom, P3_7); J3.17 na Mosaic_PCB604_REV_B je GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = podeljena varijanta ploče Compact_Pro_PN_714_REV_D: blok čipa sa 23 kontakta sa ploče Compact_Pro_PN_714_REV_D prelazi na ploču senzora.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS uzemljuje P3.4 / 6 / 10 / 14: kad je ona priključena, SSP0 linije ploče Mosaic_PCB604_REV_B, MOSI, SCLK, SCT_NSS i MISO, leže na GND.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "GND ploče S304_18FPS spaja se sa MOSI ploče Mosaic_PCB604_REV_B (U2 K1): drži se na niskom nivou dok su ploče spojene",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "GND ploče S304_18FPS spaja se sa SCLK ploče Mosaic_PCB604_REV_B (U2 A8 + J1): drži se na niskom nivou",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "GND ploče S304_18FPS spaja se sa SCT_NSS ploče Mosaic_PCB604_REV_B (U2 A10 + J2): drži se na niskom nivou",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "GND ploče S304_18FPS spaja se sa MISO ploče Mosaic_PCB604_REV_B (preko R2 do U2 K2, BOOT0): drži se na niskom nivou",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = podeljena varijanta ploče Compact_Pro_PN_714_REV_D: blok čipa sa 23 kontakta sa ploče Compact_Pro_PN_714_REV_D prelazi na ploču senzora.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = podeljena varijanta ploče Compact_Pro_PN_714_REV_D: blok čipa sa 23 kontakta sa ploče Compact_Pro_PN_714_REV_D prelazi na ploču senzora.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "Nema LDO na S304_Nano_27FPS: P3.22 vodi +2V8 ploče Nano_PCB5070_REV_8 (J3.4) direktno na napajanje čipa (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Oba nepovezana: FPA_EN se ne koristi na S304_Nano_27FPS (nema LDO), nema mreže na J3.14 ploče Nano_PCB5070_REV_8",
} satisfies Translation<"pairs", "sr">;
