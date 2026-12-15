/**
 * Namespace `pairs`, Français (fr). Translated from ../../locales/en/pairs.ts (keep its comments' meaning; you may
 * translate them): the pair maps' own sentences, keyed by the pair's id. Kept exactly: board ids, references and pins
 * (P3.7, J3.17, U2 K1, R2), net names (GND, MOSI, SCLK, SCT_NSS, MISO, FPA_EN, +2V8, P3_7), SPI, SSP0, BOOT0, LDO, the
 * numbers of lands and the "304" of the camera bus.
 */
import type { Translation } from "../../types";

export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = une variante scindée de la carte Compact_PN_297_REV_2 : le bloc de la puce à 18 plages de Compact_PN_297_REV_2 passe sur la carte capteur.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "La puce à 18 plages communique en SPI (la rangée paire de P3) ; la rangée impaire de P3 (le bus caméra 304) est ouverte sur S206_32FPS.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 est ouvert sur S206_32FPS (son net à un seul pad, P3_7) ; J3.17 de Mosaic_PCB604_REV_B est GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = une variante scindée de la carte Compact_PN_297_REV_2 : le bloc de la puce à 18 plages de Compact_PN_297_REV_2 passe sur la carte capteur.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "La puce à 18 plages communique en SPI (la rangée paire de P3) ; la rangée impaire de P3 (le bus caméra 304) est ouverte sur S206_8FPS.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 est ouvert sur S206_8FPS (son net à un seul pad, P3_7) ; J3.17 de Mosaic_PCB604_REV_B est GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = une variante scindée de la carte Compact_Pro_PN_714_REV_D : le bloc de la puce à 23 plages de Compact_Pro_PN_714_REV_D passe sur la carte capteur.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS met P3.4 / 6 / 10 / 14 à GND : avec elle, les lignes SSP0 de Mosaic_PCB604_REV_B MOSI, SCLK, SCT_NSS, MISO sont sur GND.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "GND de S304_18FPS rejoint MOSI de Mosaic_PCB604_REV_B (U2 K1) : maintenu à l’état bas tant que les cartes sont connectées",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "GND de S304_18FPS rejoint SCLK de Mosaic_PCB604_REV_B (U2 A8 + J1) : maintenu à l’état bas",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "GND de S304_18FPS rejoint SCT_NSS de Mosaic_PCB604_REV_B (U2 A10 + J2) : maintenu à l’état bas",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "GND de S304_18FPS rejoint MISO de Mosaic_PCB604_REV_B (par R2 vers U2 K2, BOOT0) : maintenu à l’état bas",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = une variante scindée de la carte Compact_Pro_PN_714_REV_D : le bloc de la puce à 23 plages de Compact_Pro_PN_714_REV_D passe sur la carte capteur.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = une variante scindée de la carte Compact_Pro_PN_714_REV_D : le bloc de la puce à 23 plages de Compact_Pro_PN_714_REV_D passe sur la carte capteur.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "Pas de LDO sur S304_Nano_27FPS : P3.22 amène le +2V8 de Nano_PCB5070_REV_8 (J3.4) directement aux rails d’alimentation de la puce (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Les deux ouverts : FPA_EN inutilisé sur S304_Nano_27FPS (pas de LDO), pas de net sur J3.14 de Nano_PCB5070_REV_8",
} satisfies Translation<"pairs", "fr">;
