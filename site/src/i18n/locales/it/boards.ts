/**
 * Namespace `boards`, Italiano (it). Translated from ../../locales/en/boards.ts (keep its comments' meaning; you may
 * translate them): each board's title and one-line text, keyed by the board's id. Kept as they are: board ids,
 * product names (Mosaic, Seek Compact, Seek CompactPRO, Nano, S206, S304), part names (NXP LPC4330, TFBGA-100,
 * USB-C), FPS.
 */
import type { Translation } from "../../types";

export default {
  "Mosaic_PCB604_REV_B.title": "Scheda principale Mosaic",
  "Mosaic_PCB604_REV_B.text":
    "Scheda della termocamera (principale) con un NXP LPC4330 in TFBGA-100, usata con quattro delle schede sensore.",
  "Compact_PN_297_REV_2.title": "Scheda principale della Seek Compact",
  "Compact_PN_297_REV_2.text":
    "Scheda della termocamera Seek Compact; il die del sensore d’immagine si trova sulla scheda stessa.",
  "Compact_Pro_PN_714_REV_D.title": "Scheda principale della Seek CompactPRO",
  "Compact_Pro_PN_714_REV_D.text":
    "Scheda della termocamera Seek CompactPRO; il die del sensore d’immagine si trova sulla scheda stessa.",
  "Nano_PCB5070_REV_8.title": "Scheda principale Nano",
  "Nano_PCB5070_REV_8.text":
    "Scheda della termocamera (principale) con un connettore USB-C maschio, usata con la scheda sensore S304_Nano_27FPS.",
  "S206_32FPS.title": "Scheda sensore S206, 32 FPS",
  "S206_32FPS.text":
    "Scheda sensore con il die nudo del sensore e un otturatore a bobina su un lato, il connettore scheda-scheda sull’altro.",
  "S206_8FPS.title": "Scheda sensore S206, 8 FPS",
  "S206_8FPS.text":
    "Scheda sensore con il die nudo del sensore e un otturatore a bobina su un lato, il connettore scheda-scheda sull’altro.",
  "S304_18FPS.title": "Scheda sensore S304, 18 FPS",
  "S304_18FPS.text":
    "Scheda sensore con il die nudo del sensore e un otturatore a bobina su un lato, il connettore scheda-scheda sull’altro.",
  "S304_9FPS.title": "Scheda sensore S304, 9 FPS",
  "S304_9FPS.text":
    "Scheda sensore con il die nudo del sensore e un otturatore a bobina su un lato, il connettore scheda-scheda sull’altro.",
  "S304_Nano_27FPS.title": "Scheda sensore S304 per la Nano, 27 FPS",
  "S304_Nano_27FPS.text":
    "Scheda sensore con il die nudo del sensore e un otturatore a bobina su un lato, il connettore scheda-scheda sull’altro.",
} satisfies Translation<"boards", "it">;
