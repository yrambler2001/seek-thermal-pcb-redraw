/**
 * Namespace `pairs`, Deutsch. Translated from ../../locales/en/pairs.ts (keep its comments' meaning; you may translate
 * them): the pair maps' own sentences on a pair's page, keyed by the pair's id. Keep as they are: board ids,
 * references and pins, net names, signal and bus names (SPI, SSP0, BOOT0), LDO, the numbers of lands and the "304" of
 * the camera bus.
 */
import type { Translation } from "../../types";

export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = eine geteilte Variante der Platine Compact_PN_297_REV_2: Der Die-Block mit 18 Anschlussflächen von Compact_PN_297_REV_2 wandert auf die Sensorplatine.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "Der Die mit 18 Anschlussflächen spricht SPI (die gerade Reihe von P3); die ungerade Reihe von P3 (der 304-Kamerabus) ist auf S206_32FPS offen.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 ist auf S206_32FPS offen (sein Netz P3_7 mit nur einem Pad); J3.17 von Mosaic_PCB604_REV_B ist GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = eine geteilte Variante der Platine Compact_PN_297_REV_2: Der Die-Block mit 18 Anschlussflächen von Compact_PN_297_REV_2 wandert auf die Sensorplatine.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "Der Die mit 18 Anschlussflächen spricht SPI (die gerade Reihe von P3); die ungerade Reihe von P3 (der 304-Kamerabus) ist auf S206_8FPS offen.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 ist auf S206_8FPS offen (sein Netz P3_7 mit nur einem Pad); J3.17 von Mosaic_PCB604_REV_B ist GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = eine geteilte Variante der Platine Compact_Pro_PN_714_REV_D: Der Die-Block mit 23 Anschlussflächen von Compact_Pro_PN_714_REV_D wandert auf die Sensorplatine.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS legt P3.4 / 6 / 10 / 14 auf Masse: Damit liegen die SSP0-Leitungen MOSI, SCLK, SCT_NSS, MISO von Mosaic_PCB604_REV_B auf GND.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "GND von S304_18FPS trifft auf MOSI von Mosaic_PCB604_REV_B (U2 K1): im gesteckten Zustand auf Low gehalten",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "GND von S304_18FPS trifft auf SCLK von Mosaic_PCB604_REV_B (U2 A8 + J1): auf Low gehalten",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "GND von S304_18FPS trifft auf SCT_NSS von Mosaic_PCB604_REV_B (U2 A10 + J2): auf Low gehalten",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "GND von S304_18FPS trifft auf MISO von Mosaic_PCB604_REV_B (über R2 an U2 K2, BOOT0): auf Low gehalten",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = eine geteilte Variante der Platine Compact_Pro_PN_714_REV_D: Der Die-Block mit 23 Anschlussflächen von Compact_Pro_PN_714_REV_D wandert auf die Sensorplatine.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = eine geteilte Variante der Platine Compact_Pro_PN_714_REV_D: Der Die-Block mit 23 Anschlussflächen von Compact_Pro_PN_714_REV_D wandert auf die Sensorplatine.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "Kein LDO auf S304_Nano_27FPS: P3.22 führt +2V8 von Nano_PCB5070_REV_8 (J3.4) direkt zu den Versorgungsschienen des Dies (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Beide offen: FPA_EN auf S304_Nano_27FPS ungenutzt (kein LDO), kein Netz an J3.14 von Nano_PCB5070_REV_8",
} satisfies Translation<"pairs", "de">;
