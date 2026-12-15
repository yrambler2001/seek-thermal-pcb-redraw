/**
 * Namespace `pairs`, Latviešu (lv). Translated from ../../locales/en/pairs.ts (its comments kept): the pair maps' own
 * sentences, keyed by the pair's id. Kept as they are: board ids, references and pins (P3, J3.17, U2 K1, R2), net
 * names (GND, MOSI, SCLK, SCT_NSS, MISO, FPA_EN, +2V8, P3_7), signal and bus names (SPI, SSP0, BOOT0), LDO, the
 * numbers of lands and the "304" of the camera bus.
 */
import type { Translation } from "../../types";

export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = plates Compact_PN_297_REV_2 sadalītais variants: Compact_PN_297_REV_2 kristāla bloks ar 18 kontaktlaukumiem pārcelts uz sensora plati.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "Kristāls ar 18 kontaktlaukumiem sazinās pa SPI (P3 pāra rinda); P3 nepāra rinda (304 kameras kopne) platē S206_32FPS nav pievienota.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 platē S206_32FPS nav pievienots (tā viena kontaktlaukuma tīkls P3_7); Mosaic_PCB604_REV_B J3.17 ir GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = plates Compact_PN_297_REV_2 sadalītais variants: Compact_PN_297_REV_2 kristāla bloks ar 18 kontaktlaukumiem pārcelts uz sensora plati.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "Kristāls ar 18 kontaktlaukumiem sazinās pa SPI (P3 pāra rinda); P3 nepāra rinda (304 kameras kopne) platē S206_8FPS nav pievienota.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 platē S206_8FPS nav pievienots (tā viena kontaktlaukuma tīkls P3_7); Mosaic_PCB604_REV_B J3.17 ir GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = plates Compact_Pro_PN_714_REV_D sadalītais variants: Compact_Pro_PN_714_REV_D kristāla bloks ar 23 kontaktlaukumiem pārcelts uz sensora plati.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS savieno P3.4 / 6 / 10 / 14 ar zemi: ar to Mosaic_PCB604_REV_B SSP0 līnijas MOSI, SCLK, SCT_NSS, MISO ir savienotas ar GND.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "S304_18FPS GND savienojas ar Mosaic_PCB604_REV_B MOSI (U2 K1): turēts zemā līmenī, kamēr plates savienotas",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "S304_18FPS GND savienojas ar Mosaic_PCB604_REV_B SCLK (U2 A8 + J1): turēts zemā līmenī",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "S304_18FPS GND savienojas ar Mosaic_PCB604_REV_B SCT_NSS (U2 A10 + J2): turēts zemā līmenī",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "S304_18FPS GND savienojas ar Mosaic_PCB604_REV_B MISO (caur R2 uz U2 K2, BOOT0): turēts zemā līmenī",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = plates Compact_Pro_PN_714_REV_D sadalītais variants: Compact_Pro_PN_714_REV_D kristāla bloks ar 23 kontaktlaukumiem pārcelts uz sensora plati.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = plates Compact_Pro_PN_714_REV_D sadalītais variants: Compact_Pro_PN_714_REV_D kristāla bloks ar 23 kontaktlaukumiem pārcelts uz sensora plati.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "Platē S304_Nano_27FPS nav LDO: P3.22 tieši pievada Nano_PCB5070_REV_8 +2V8 (J3.4) kristāla barošanas līnijām (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Abi nav pievienoti: FPA_EN platē S304_Nano_27FPS netiek izmantots (nav LDO), Nano_PCB5070_REV_8 J3.14 nav tīkla",
} satisfies Translation<"pairs", "lv">;
