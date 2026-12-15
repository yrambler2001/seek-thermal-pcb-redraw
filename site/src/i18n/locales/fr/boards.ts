/**
 * Namespace `boards`, Français (fr). Translated from ../../locales/en/boards.ts (keep its comments' meaning; you may
 * translate them): each board's title and one-line text, keyed by the board's id. Kept as they are: board ids,
 * product names (Mosaic, Seek Compact, Seek CompactPRO, Nano, S206, S304), part names (NXP LPC4330, TFBGA-100,
 * USB-C), FPS.
 */
import type { Translation } from "../../types";

export default {
  "Mosaic_PCB604_REV_B.title": "Carte principale Mosaic",
  "Mosaic_PCB604_REV_B.text":
    "Carte caméra (principale) avec un NXP LPC4330 en TFBGA-100, utilisée avec quatre des cartes capteur.",
  "Compact_PN_297_REV_2.title": "Carte principale de la Seek Compact",
  "Compact_PN_297_REV_2.text":
    "Carte caméra de la Seek Compact ; la puce du capteur d’image est posée directement sur la carte.",
  "Compact_Pro_PN_714_REV_D.title": "Carte principale de la Seek CompactPRO",
  "Compact_Pro_PN_714_REV_D.text":
    "Carte caméra de la Seek CompactPRO ; la puce du capteur d’image est posée directement sur la carte.",
  "Nano_PCB5070_REV_8.title": "Carte principale Nano",
  "Nano_PCB5070_REV_8.text":
    "Carte caméra (principale) avec une fiche USB-C, utilisée avec la carte capteur S304_Nano_27FPS.",
  "S206_32FPS.title": "Carte capteur S206, 32 FPS",
  "S206_32FPS.text":
    "Carte capteur avec la puce nue du capteur et un obturateur à bobine sur une face, le connecteur carte à carte sur l’autre.",
  "S206_8FPS.title": "Carte capteur S206, 8 FPS",
  "S206_8FPS.text":
    "Carte capteur avec la puce nue du capteur et un obturateur à bobine sur une face, le connecteur carte à carte sur l’autre.",
  "S304_18FPS.title": "Carte capteur S304, 18 FPS",
  "S304_18FPS.text":
    "Carte capteur avec la puce nue du capteur et un obturateur à bobine sur une face, le connecteur carte à carte sur l’autre.",
  "S304_9FPS.title": "Carte capteur S304, 9 FPS",
  "S304_9FPS.text":
    "Carte capteur avec la puce nue du capteur et un obturateur à bobine sur une face, le connecteur carte à carte sur l’autre.",
  "S304_Nano_27FPS.title": "Carte capteur S304 pour la Nano, 27 FPS",
  "S304_Nano_27FPS.text":
    "Carte capteur avec la puce nue du capteur et un obturateur à bobine sur une face, le connecteur carte à carte sur l’autre.",
} satisfies Translation<"boards", "fr">;
