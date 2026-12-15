/**
 * Namespace `pairs`, Español (es). Translated from ../../locales/en/pairs.ts (keep its comments' meaning; you may
 * translate them): the pair maps' own sentences, keyed by the pair's id. Kept exactly: board ids, references and pins
 * (P3.7, J3.17, U2 K1, R2), net names (GND, MOSI, SCLK, SCT_NSS, MISO, FPA_EN, +2V8, P3_7), SPI, SSP0, BOOT0, LDO, the
 * numbers of lands and the "304" of the camera bus.
 */
import type { Translation } from "../../types";

export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = una variante dividida de la placa Compact_PN_297_REV_2: el bloque del chip de 18 contactos de Compact_PN_297_REV_2 pasa a la placa de sensor.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "El chip de 18 contactos se comunica por SPI (la fila par de P3); la fila impar de P3 (el bus de cámara 304) queda abierta en S206_32FPS.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 está abierto en S206_32FPS (su red de un solo pad, P3_7); J3.17 de Mosaic_PCB604_REV_B es GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = una variante dividida de la placa Compact_PN_297_REV_2: el bloque del chip de 18 contactos de Compact_PN_297_REV_2 pasa a la placa de sensor.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "El chip de 18 contactos se comunica por SPI (la fila par de P3); la fila impar de P3 (el bus de cámara 304) queda abierta en S206_8FPS.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 está abierto en S206_8FPS (su red de un solo pad, P3_7); J3.17 de Mosaic_PCB604_REV_B es GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = una variante dividida de la placa Compact_Pro_PN_714_REV_D: el bloque del chip de 23 contactos de Compact_Pro_PN_714_REV_D pasa a la placa de sensor.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS conecta a GND P3.4 / 6 / 10 / 14: con ella, las líneas SSP0 de Mosaic_PCB604_REV_B MOSI, SCLK, SCT_NSS, MISO quedan en GND.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "GND de S304_18FPS se une a MOSI de Mosaic_PCB604_REV_B (U2 K1): a nivel bajo mientras están conectadas",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "GND de S304_18FPS se une a SCLK de Mosaic_PCB604_REV_B (U2 A8 + J1): a nivel bajo",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "GND de S304_18FPS se une a SCT_NSS de Mosaic_PCB604_REV_B (U2 A10 + J2): a nivel bajo",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "GND de S304_18FPS se une a MISO de Mosaic_PCB604_REV_B (a través de R2 a U2 K2, BOOT0): a nivel bajo",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = una variante dividida de la placa Compact_Pro_PN_714_REV_D: el bloque del chip de 23 contactos de Compact_Pro_PN_714_REV_D pasa a la placa de sensor.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = una variante dividida de la placa Compact_Pro_PN_714_REV_D: el bloque del chip de 23 contactos de Compact_Pro_PN_714_REV_D pasa a la placa de sensor.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "No hay LDO en S304_Nano_27FPS: P3.22 lleva el +2V8 de Nano_PCB5070_REV_8 (J3.4) directamente a las alimentaciones del chip (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Los dos abiertos: FPA_EN sin usar en S304_Nano_27FPS (sin LDO), sin red en J3.14 de Nano_PCB5070_REV_8",
} satisfies Translation<"pairs", "es">;
