/**
 * Namespace `pairs`, Italiano (it). Translated from ../../locales/en/pairs.ts (keep its comments' meaning; you may
 * translate them): the pair maps' own sentences, keyed by the pair's id. Kept exactly: board ids, references and pins
 * (P3.7, J3.17, U2 K1, R2), net names (GND, MOSI, SCLK, SCT_NSS, MISO, FPA_EN, +2V8, P3_7), SPI, SSP0, BOOT0, LDO, the
 * numbers of lands and the "304" of the camera bus.
 */
import type { Translation } from "../../types";

export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = una variante divisa della scheda Compact_PN_297_REV_2: il blocco del die a 18 piazzole di Compact_PN_297_REV_2 passa sulla scheda sensore.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "Il die a 18 piazzole comunica via SPI (la fila pari di P3); la fila dispari di P3 (il bus della termocamera 304) è aperta su S206_32FPS.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 è aperto su S206_32FPS (il suo collegamento a una sola piazzola, P3_7); J3.17 di Mosaic_PCB604_REV_B è GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = una variante divisa della scheda Compact_PN_297_REV_2: il blocco del die a 18 piazzole di Compact_PN_297_REV_2 passa sulla scheda sensore.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "Il die a 18 piazzole comunica via SPI (la fila pari di P3); la fila dispari di P3 (il bus della termocamera 304) è aperta su S206_8FPS.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 è aperto su S206_8FPS (il suo collegamento a una sola piazzola, P3_7); J3.17 di Mosaic_PCB604_REV_B è GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = una variante divisa della scheda Compact_Pro_PN_714_REV_D: il blocco del die a 23 piazzole di Compact_Pro_PN_714_REV_D passa sulla scheda sensore.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS collega a GND P3.4 / 6 / 10 / 14: con essa, le linee SSP0 di Mosaic_PCB604_REV_B MOSI, SCLK, SCT_NSS, MISO stanno su GND.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "GND di S304_18FPS incontra MOSI di Mosaic_PCB604_REV_B (U2 K1): tenuto basso finché le schede sono collegate",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "GND di S304_18FPS incontra SCLK di Mosaic_PCB604_REV_B (U2 A8 + J1): tenuto basso",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "GND di S304_18FPS incontra SCT_NSS di Mosaic_PCB604_REV_B (U2 A10 + J2): tenuto basso",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "GND di S304_18FPS incontra MISO di Mosaic_PCB604_REV_B (tramite R2 verso U2 K2, BOOT0): tenuto basso",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = una variante divisa della scheda Compact_Pro_PN_714_REV_D: il blocco del die a 23 piazzole di Compact_Pro_PN_714_REV_D passa sulla scheda sensore.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = una variante divisa della scheda Compact_Pro_PN_714_REV_D: il blocco del die a 23 piazzole di Compact_Pro_PN_714_REV_D passa sulla scheda sensore.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "Nessun LDO su S304_Nano_27FPS: P3.22 porta il +2V8 di Nano_PCB5070_REV_8 (J3.4) direttamente alle alimentazioni del die (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Entrambi aperti: FPA_EN inutilizzato su S304_Nano_27FPS (nessun LDO), nessun collegamento su J3.14 di Nano_PCB5070_REV_8",
} satisfies Translation<"pairs", "it">;
