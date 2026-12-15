/** Namespace `pairs`, Slovenian (slovenščina). Translated from ../../locales/en/pairs.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The pair maps' own sentences, keyed by the pair's id (English: pair.json, word for word). Kept as they are: board ids,
 * references and pins (P3, J3.17, U2 K1, R2), net names (GND, MOSI, SCLK, SCT_NSS, MISO, FPA_EN, +2V8, P3_7), signal
 * and bus names (SPI, SSP0, BOOT0), LDO, the numbers of lands and the "304" of the camera bus. "land": otoček; a net:
 * vozlišče. "z" / "s" before a number or a name follows its first sound (z 18, s 23, z MOSI, s SCLK). */
export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = razdeljena različica plošče Compact_PN_297_REV_2: blok čipa z 18 otočki s plošče Compact_PN_297_REV_2 se preseli na senzorsko ploščo.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "Čip z 18 otočki komunicira prek SPI (soda vrsta P3); liha vrsta P3 (vodilo kamere 304) je na plošči S206_32FPS nepovezana.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 je na plošči S206_32FPS nepovezan (njegovo vozlišče P3_7 ima en sam otoček); J3.17 plošče Mosaic_PCB604_REV_B je GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = razdeljena različica plošče Compact_PN_297_REV_2: blok čipa z 18 otočki s plošče Compact_PN_297_REV_2 se preseli na senzorsko ploščo.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "Čip z 18 otočki komunicira prek SPI (soda vrsta P3); liha vrsta P3 (vodilo kamere 304) je na plošči S206_8FPS nepovezana.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 je na plošči S206_8FPS nepovezan (njegovo vozlišče P3_7 ima en sam otoček); J3.17 plošče Mosaic_PCB604_REV_B je GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = razdeljena različica plošče Compact_Pro_PN_714_REV_D: blok čipa s 23 otočki s plošče Compact_Pro_PN_714_REV_D se preseli na senzorsko ploščo.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS ozemlji P3.4 / 6 / 10 / 14: ko je priključena, so linije SSP0 MOSI, SCLK, SCT_NSS, MISO plošče Mosaic_PCB604_REV_B na GND.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "GND plošče S304_18FPS se poveže z MOSI plošče Mosaic_PCB604_REV_B (U2 K1): dokler sta plošči spojeni, je držan v nizkem stanju",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "GND plošče S304_18FPS se poveže s SCLK plošče Mosaic_PCB604_REV_B (U2 A8 + J1): držan v nizkem stanju",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "GND plošče S304_18FPS se poveže s SCT_NSS plošče Mosaic_PCB604_REV_B (U2 A10 + J2): držan v nizkem stanju",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "GND plošče S304_18FPS se poveže z MISO plošče Mosaic_PCB604_REV_B (prek R2 na U2 K2, BOOT0): držan v nizkem stanju",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = razdeljena različica plošče Compact_Pro_PN_714_REV_D: blok čipa s 23 otočki s plošče Compact_Pro_PN_714_REV_D se preseli na senzorsko ploščo.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = razdeljena različica plošče Compact_Pro_PN_714_REV_D: blok čipa s 23 otočki s plošče Compact_Pro_PN_714_REV_D se preseli na senzorsko ploščo.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "Na plošči S304_Nano_27FPS ni LDO: P3.22 vodi +2V8 plošče Nano_PCB5070_REV_8 (J3.4) neposredno na napajalne veje čipa (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Oba nepovezana: FPA_EN na plošči S304_Nano_27FPS ni uporabljen (brez LDO), J3.14 plošče Nano_PCB5070_REV_8 nima vozlišča",
} satisfies Translation<"pairs", "sl">;
