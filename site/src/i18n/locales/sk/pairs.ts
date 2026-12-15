/** Namespace `pairs`, Slovak (slovenčina). Translated from ../../locales/en/pairs.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The pair maps' own sentences, keyed by the pair's id (English: pair.json, word for word). Kept as they are: board ids,
 * references and pins (P3, J3.17, U2 K1, R2), net names (GND, MOSI, SCLK, SCT_NSS, MISO, FPA_EN, +2V8, P3_7), signal
 * and bus names (SPI, SSP0, BOOT0), LDO, the numbers of lands and the "304" of the camera bus. "land": plôška; a net:
 * spoj. */
export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = rozdelený variant dosky Compact_PN_297_REV_2: blok čipu s 18 plôškami z dosky Compact_PN_297_REV_2 sa presúva na senzorovú dosku.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "Čip s 18 plôškami komunikuje cez SPI (párny rad P3); nepárny rad P3 (zbernica kamery 304) je na doske S206_32FPS nezapojený.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 je na doske S206_32FPS nezapojený (jeho spoj P3_7 má jedinú plôšku); J3.17 dosky Mosaic_PCB604_REV_B je GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = rozdelený variant dosky Compact_PN_297_REV_2: blok čipu s 18 plôškami z dosky Compact_PN_297_REV_2 sa presúva na senzorovú dosku.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "Čip s 18 plôškami komunikuje cez SPI (párny rad P3); nepárny rad P3 (zbernica kamery 304) je na doske S206_8FPS nezapojený.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 je na doske S206_8FPS nezapojený (jeho spoj P3_7 má jedinú plôšku); J3.17 dosky Mosaic_PCB604_REV_B je GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = rozdelený variant dosky Compact_Pro_PN_714_REV_D: blok čipu s 23 plôškami z dosky Compact_Pro_PN_714_REV_D sa presúva na senzorovú dosku.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS uzemňuje P3.4 / 6 / 10 / 14: keď je pripojená, ležia linky SSP0 MOSI, SCLK, SCT_NSS, MISO dosky Mosaic_PCB604_REV_B na GND.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "GND dosky S304_18FPS sa spája s MOSI dosky Mosaic_PCB604_REV_B (U2 K1): počas spojenia držaný v nízkej úrovni",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "GND dosky S304_18FPS sa spája so SCLK dosky Mosaic_PCB604_REV_B (U2 A8 + J1): držaný v nízkej úrovni",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "GND dosky S304_18FPS sa spája so SCT_NSS dosky Mosaic_PCB604_REV_B (U2 A10 + J2): držaný v nízkej úrovni",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "GND dosky S304_18FPS sa spája s MISO dosky Mosaic_PCB604_REV_B (cez R2 na U2 K2, BOOT0): držaný v nízkej úrovni",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = rozdelený variant dosky Compact_Pro_PN_714_REV_D: blok čipu s 23 plôškami z dosky Compact_Pro_PN_714_REV_D sa presúva na senzorovú dosku.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = rozdelený variant dosky Compact_Pro_PN_714_REV_D: blok čipu s 23 plôškami z dosky Compact_Pro_PN_714_REV_D sa presúva na senzorovú dosku.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "Na doske S304_Nano_27FPS nie je LDO: P3.22 vedie +2V8 dosky Nano_PCB5070_REV_8 (J3.4) priamo na napájacie vetvy čipu (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Oba nezapojené: FPA_EN na doske S304_Nano_27FPS nepoužitý (bez LDO), na J3.14 dosky Nano_PCB5070_REV_8 žiadny spoj",
} satisfies Translation<"pairs", "sk">;
