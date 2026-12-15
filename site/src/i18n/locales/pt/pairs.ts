/**
 * Namespace `pairs`, Português europeu (pt). Translated from ../../locales/en/pairs.ts (keep its comments' meaning;
 * you may translate them): the pair maps' own sentences, keyed by the pair's id. Kept exactly: board ids, references
 * and pins (P3.7, J3.17, U2 K1, R2), net names (GND, MOSI, SCLK, SCT_NSS, MISO, FPA_EN, +2V8, P3_7), SPI, SSP0, BOOT0,
 * LDO, the numbers of lands and the "304" of the camera bus.
 */
import type { Translation } from "../../types";

export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = uma variante dividida da placa Compact_PN_297_REV_2: o bloco do chip de 18 contactos de Compact_PN_297_REV_2 passa para a placa de sensor.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "O chip de 18 contactos comunica por SPI (a fila par de P3); a fila ímpar de P3 (o barramento de câmara 304) está aberta em S206_32FPS.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 está aberto em S206_32FPS (a sua rede de uma só ilha, P3_7); J3.17 de Mosaic_PCB604_REV_B é GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = uma variante dividida da placa Compact_PN_297_REV_2: o bloco do chip de 18 contactos de Compact_PN_297_REV_2 passa para a placa de sensor.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "O chip de 18 contactos comunica por SPI (a fila par de P3); a fila ímpar de P3 (o barramento de câmara 304) está aberta em S206_8FPS.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 está aberto em S206_8FPS (a sua rede de uma só ilha, P3_7); J3.17 de Mosaic_PCB604_REV_B é GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = uma variante dividida da placa Compact_Pro_PN_714_REV_D: o bloco do chip de 23 contactos de Compact_Pro_PN_714_REV_D passa para a placa de sensor.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS liga P3.4 / 6 / 10 / 14 a GND: com ela, as linhas SSP0 de Mosaic_PCB604_REV_B MOSI, SCLK, SCT_NSS, MISO ficam em GND.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "GND de S304_18FPS encontra MOSI de Mosaic_PCB604_REV_B (U2 K1): mantido no nível baixo enquanto as placas estão ligadas",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "GND de S304_18FPS encontra SCLK de Mosaic_PCB604_REV_B (U2 A8 + J1): mantido no nível baixo",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "GND de S304_18FPS encontra SCT_NSS de Mosaic_PCB604_REV_B (U2 A10 + J2): mantido no nível baixo",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "GND de S304_18FPS encontra MISO de Mosaic_PCB604_REV_B (através de R2 para U2 K2, BOOT0): mantido no nível baixo",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = uma variante dividida da placa Compact_Pro_PN_714_REV_D: o bloco do chip de 23 contactos de Compact_Pro_PN_714_REV_D passa para a placa de sensor.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = uma variante dividida da placa Compact_Pro_PN_714_REV_D: o bloco do chip de 23 contactos de Compact_Pro_PN_714_REV_D passa para a placa de sensor.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "Sem LDO em S304_Nano_27FPS: P3.22 leva o +2V8 de Nano_PCB5070_REV_8 (J3.4) diretamente às alimentações do chip (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Ambos abertos: FPA_EN sem uso em S304_Nano_27FPS (sem LDO), sem rede em J3.14 de Nano_PCB5070_REV_8",
} satisfies Translation<"pairs", "pt">;
