/**
 * Namespace `boards`, Español (es). Translated from ../../locales/en/boards.ts (keep its comments' meaning; you may
 * translate them): each board's title and one-line text, keyed by the board's id. Kept as they are: board ids,
 * product names (Mosaic, Seek Compact, Seek CompactPRO, Nano, S206, S304), part names (NXP LPC4330, TFBGA-100,
 * USB-C), FPS.
 */
import type { Translation } from "../../types";

export default {
  "Mosaic_PCB604_REV_B.title": "Placa principal Mosaic",
  "Mosaic_PCB604_REV_B.text":
    "Placa de cámara (principal) con un NXP LPC4330 en TFBGA-100, usada con cuatro de las placas de sensor.",
  "Compact_PN_297_REV_2.title": "Placa principal de la Seek Compact",
  "Compact_PN_297_REV_2.text":
    "Placa de cámara de la Seek Compact; el chip del sensor de imagen va sobre la propia placa.",
  "Compact_Pro_PN_714_REV_D.title": "Placa principal de la Seek CompactPRO",
  "Compact_Pro_PN_714_REV_D.text":
    "Placa de cámara de la Seek CompactPRO; el chip del sensor de imagen va sobre la propia placa.",
  "Nano_PCB5070_REV_8.title": "Placa principal Nano",
  "Nano_PCB5070_REV_8.text":
    "Placa de cámara (principal) con un conector USB-C macho, usada con la placa de sensor S304_Nano_27FPS.",
  "S206_32FPS.title": "Placa de sensor S206, 32 FPS",
  "S206_32FPS.text":
    "Placa de sensor con el chip desnudo del sensor y un obturador de bobina en una cara, y el conector placa a placa en la otra.",
  "S206_8FPS.title": "Placa de sensor S206, 8 FPS",
  "S206_8FPS.text":
    "Placa de sensor con el chip desnudo del sensor y un obturador de bobina en una cara, y el conector placa a placa en la otra.",
  "S304_18FPS.title": "Placa de sensor S304, 18 FPS",
  "S304_18FPS.text":
    "Placa de sensor con el chip desnudo del sensor y un obturador de bobina en una cara, y el conector placa a placa en la otra.",
  "S304_9FPS.title": "Placa de sensor S304, 9 FPS",
  "S304_9FPS.text":
    "Placa de sensor con el chip desnudo del sensor y un obturador de bobina en una cara, y el conector placa a placa en la otra.",
  "S304_Nano_27FPS.title": "Placa de sensor S304 para la Nano, 27 FPS",
  "S304_Nano_27FPS.text":
    "Placa de sensor con el chip desnudo del sensor y un obturador de bobina en una cara, y el conector placa a placa en la otra.",
} satisfies Translation<"boards", "es">;
