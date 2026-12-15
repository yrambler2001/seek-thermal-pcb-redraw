/**
 * Namespace `boards`, Português europeu (pt). Translated from ../../locales/en/boards.ts (keep its comments' meaning;
 * you may translate them): each board's title and one-line text, keyed by the board's id. Kept as they are: board
 * ids, product names (Mosaic, Seek Compact, Seek CompactPRO, Nano, S206, S304), part names (NXP LPC4330, TFBGA-100,
 * USB-C), FPS.
 */
import type { Translation } from "../../types";

export default {
  "Mosaic_PCB604_REV_B.title": "Placa principal Mosaic",
  "Mosaic_PCB604_REV_B.text":
    "Placa de câmara (principal) com um NXP LPC4330 em TFBGA-100, usada com quatro das placas de sensor.",
  "Compact_PN_297_REV_2.title": "Placa principal da Seek Compact",
  "Compact_PN_297_REV_2.text": "Placa de câmara da Seek Compact; o chip do sensor de imagem fica na própria placa.",
  "Compact_Pro_PN_714_REV_D.title": "Placa principal da Seek CompactPRO",
  "Compact_Pro_PN_714_REV_D.text":
    "Placa de câmara da Seek CompactPRO; o chip do sensor de imagem fica na própria placa.",
  "Nano_PCB5070_REV_8.title": "Placa principal Nano",
  "Nano_PCB5070_REV_8.text":
    "Placa de câmara (principal) com uma ficha USB-C, usada com a placa de sensor S304_Nano_27FPS.",
  "S206_32FPS.title": "Placa de sensor S206, 32 FPS",
  "S206_32FPS.text":
    "Placa de sensor com o chip do sensor sem encapsulamento e um obturador de bobina numa face, e o conector placa a placa na outra.",
  "S206_8FPS.title": "Placa de sensor S206, 8 FPS",
  "S206_8FPS.text":
    "Placa de sensor com o chip do sensor sem encapsulamento e um obturador de bobina numa face, e o conector placa a placa na outra.",
  "S304_18FPS.title": "Placa de sensor S304, 18 FPS",
  "S304_18FPS.text":
    "Placa de sensor com o chip do sensor sem encapsulamento e um obturador de bobina numa face, e o conector placa a placa na outra.",
  "S304_9FPS.title": "Placa de sensor S304, 9 FPS",
  "S304_9FPS.text":
    "Placa de sensor com o chip do sensor sem encapsulamento e um obturador de bobina numa face, e o conector placa a placa na outra.",
  "S304_Nano_27FPS.title": "Placa de sensor S304 para a Nano, 27 FPS",
  "S304_Nano_27FPS.text":
    "Placa de sensor com o chip do sensor sem encapsulamento e um obturador de bobina numa face, e o conector placa a placa na outra.",
} satisfies Translation<"boards", "pt">;
