/**
 * Namespace `pairs`, Polski (pl). Translated from ../../locales/en/pairs.ts (its comments kept): the pair maps' own
 * sentences, keyed by the pair's id. Kept as they are: board ids, references and pins (P3, J3.17, U2 K1, R2), net
 * names (GND, MOSI, SCLK, SCT_NSS, MISO, FPA_EN, +2V8, P3_7), signal and bus names (SPI, SSP0, BOOT0), LDO, the
 * numbers of lands and the "304" of the camera bus.
 */
import type { Translation } from "../../types";

export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = dzielony wariant płytki Compact_PN_297_REV_2: blok struktury z 18 polami z płytki Compact_PN_297_REV_2 przechodzi na płytkę czujnika.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "Struktura z 18 polami komunikuje się przez SPI (parzysty rząd P3); nieparzysty rząd P3 (magistrala kamery 304) jest niepodłączony na S206_32FPS.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 jest niepodłączony na S206_32FPS (jego sieć P3_7 z jednym polem lutowniczym); J3.17 płytki Mosaic_PCB604_REV_B to GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = dzielony wariant płytki Compact_PN_297_REV_2: blok struktury z 18 polami z płytki Compact_PN_297_REV_2 przechodzi na płytkę czujnika.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "Struktura z 18 polami komunikuje się przez SPI (parzysty rząd P3); nieparzysty rząd P3 (magistrala kamery 304) jest niepodłączony na S206_8FPS.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 jest niepodłączony na S206_8FPS (jego sieć P3_7 z jednym polem lutowniczym); J3.17 płytki Mosaic_PCB604_REV_B to GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = dzielony wariant płytki Compact_Pro_PN_714_REV_D: blok struktury z 23 polami z płytki Compact_Pro_PN_714_REV_D przechodzi na płytkę czujnika.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS zwiera P3.4 / 6 / 10 / 14 do masy: z nią linie SSP0 płytki Mosaic_PCB604_REV_B, czyli MOSI, SCLK, SCT_NSS, MISO, leżą na GND.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "GND płytki S304_18FPS styka się z MOSI płytki Mosaic_PCB604_REV_B (U2 K1): stan niski, dopóki płytki są połączone",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "GND płytki S304_18FPS styka się z SCLK płytki Mosaic_PCB604_REV_B (U2 A8 + J1): stan niski",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "GND płytki S304_18FPS styka się z SCT_NSS płytki Mosaic_PCB604_REV_B (U2 A10 + J2): stan niski",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "GND płytki S304_18FPS styka się z MISO płytki Mosaic_PCB604_REV_B (przez R2 do U2 K2, BOOT0): stan niski",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = dzielony wariant płytki Compact_Pro_PN_714_REV_D: blok struktury z 23 polami z płytki Compact_Pro_PN_714_REV_D przechodzi na płytkę czujnika.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = dzielony wariant płytki Compact_Pro_PN_714_REV_D: blok struktury z 23 polami z płytki Compact_Pro_PN_714_REV_D przechodzi na płytkę czujnika.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "Na S304_Nano_27FPS nie ma LDO: P3.22 doprowadza +2V8 płytki Nano_PCB5070_REV_8 (J3.4) wprost do szyn zasilania struktury (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Oba niepodłączone: FPA_EN nieużywany na S304_Nano_27FPS (brak LDO), brak sieci na J3.14 płytki Nano_PCB5070_REV_8",
} satisfies Translation<"pairs", "pl">;
