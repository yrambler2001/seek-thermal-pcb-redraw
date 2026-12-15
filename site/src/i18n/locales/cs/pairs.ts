/** Namespace `pairs`, Czech (čeština). Translated from ../../locales/en/pairs.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The pair maps' own sentences, keyed by the pair's id (English: pair.json, word for word). Kept as they are: board ids,
 * references and pins (P3, J3.17, U2 K1, R2), net names (GND, MOSI, SCLK, SCT_NSS, MISO, FPA_EN, +2V8, P3_7), signal
 * and bus names (SPI, SSP0, BOOT0), LDO, the numbers of lands and the "304" of the camera bus. "land": ploška. */
export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = rozdělená varianta desky Compact_PN_297_REV_2: blok čipu s 18 ploškami z desky Compact_PN_297_REV_2 se přesouvá na senzorovou desku.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "Čip s 18 ploškami komunikuje přes SPI (sudá řada P3); lichá řada P3 (sběrnice kamery 304) je na desce S206_32FPS nezapojená.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 je na desce S206_32FPS nezapojený (jeho síť P3_7 má jedinou plošku); J3.17 desky Mosaic_PCB604_REV_B je GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = rozdělená varianta desky Compact_PN_297_REV_2: blok čipu s 18 ploškami z desky Compact_PN_297_REV_2 se přesouvá na senzorovou desku.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "Čip s 18 ploškami komunikuje přes SPI (sudá řada P3); lichá řada P3 (sběrnice kamery 304) je na desce S206_8FPS nezapojená.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 je na desce S206_8FPS nezapojený (jeho síť P3_7 má jedinou plošku); J3.17 desky Mosaic_PCB604_REV_B je GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = rozdělená varianta desky Compact_Pro_PN_714_REV_D: blok čipu s 23 ploškami z desky Compact_Pro_PN_714_REV_D se přesouvá na senzorovou desku.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS uzemňuje P3.4 / 6 / 10 / 14: když je připojena, leží linky SSP0 MOSI, SCLK, SCT_NSS, MISO desky Mosaic_PCB604_REV_B na GND.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "GND desky S304_18FPS se spojuje s MOSI desky Mosaic_PCB604_REV_B (U2 K1): po dobu spojení držen v nízké úrovni",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "GND desky S304_18FPS se spojuje se SCLK desky Mosaic_PCB604_REV_B (U2 A8 + J1): držen v nízké úrovni",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "GND desky S304_18FPS se spojuje se SCT_NSS desky Mosaic_PCB604_REV_B (U2 A10 + J2): držen v nízké úrovni",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "GND desky S304_18FPS se spojuje s MISO desky Mosaic_PCB604_REV_B (přes R2 na U2 K2, BOOT0): držen v nízké úrovni",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = rozdělená varianta desky Compact_Pro_PN_714_REV_D: blok čipu s 23 ploškami z desky Compact_Pro_PN_714_REV_D se přesouvá na senzorovou desku.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = rozdělená varianta desky Compact_Pro_PN_714_REV_D: blok čipu s 23 ploškami z desky Compact_Pro_PN_714_REV_D se přesouvá na senzorovou desku.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "Na desce S304_Nano_27FPS není LDO: P3.22 vede +2V8 desky Nano_PCB5070_REV_8 (J3.4) přímo na napájecí větve čipu (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Oba nezapojené: FPA_EN na desce S304_Nano_27FPS nepoužitý (bez LDO), na J3.14 desky Nano_PCB5070_REV_8 žádná síť",
} satisfies Translation<"pairs", "cs">;
