/**
 * Namespace `pairs`, magyar. Translated from ../../locales/en/pairs.ts (keep its comments' meaning; you may translate
 * them): the pair maps' own sentences on a pair's page, keyed by the pair's id. Keep as they are: board ids,
 * references and pins, net names, signal and bus names (SPI, SSP0, BOOT0), LDO, the numbers of lands and the "304" of
 * the camera bus. The articles before the ids follow their first sound: "a" Compact…, Mosaic…, Nano…, P3; "az" S206…,
 * S304…, U2, FPA_EN.
 */
import type { Translation } from "../../types";

export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = a Compact_PN_297_REV_2 panel kettéosztott változata: a Compact_PN_297_REV_2 18 kontaktfelületes lapkablokkja átkerül az érzékelőpanelre.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "A 18 kontaktfelületes lapka SPI-n kommunikál (a P3 páros sora); a P3 páratlan sora (a 304-es kamerabusz) nincs bekötve az S206_32FPS panelen.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "A P3.7 nincs bekötve az S206_32FPS panelen (egyetlen forrszemből álló P3_7 hálózata); a Mosaic_PCB604_REV_B J3.17 lába GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = a Compact_PN_297_REV_2 panel kettéosztott változata: a Compact_PN_297_REV_2 18 kontaktfelületes lapkablokkja átkerül az érzékelőpanelre.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "A 18 kontaktfelületes lapka SPI-n kommunikál (a P3 páros sora); a P3 páratlan sora (a 304-es kamerabusz) nincs bekötve az S206_8FPS panelen.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "A P3.7 nincs bekötve az S206_8FPS panelen (egyetlen forrszemből álló P3_7 hálózata); a Mosaic_PCB604_REV_B J3.17 lába GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = a Compact_Pro_PN_714_REV_D panel kettéosztott változata: a Compact_Pro_PN_714_REV_D 23 kontaktfelületes lapkablokkja átkerül az érzékelőpanelre.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "Az S304_18FPS földre köti a P3.4 / 6 / 10 / 14 lábakat: vele a Mosaic_PCB604_REV_B SSP0-vonalai (MOSI, SCLK, SCT_NSS, MISO) GND-re kerülnek.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "Az S304_18FPS GND hálózata a Mosaic_PCB604_REV_B MOSI hálózatával találkozik (U2 K1): összedugva alacsony szinten marad",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "Az S304_18FPS GND hálózata a Mosaic_PCB604_REV_B SCLK hálózatával találkozik (U2 A8 + J1): alacsony szinten marad",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "Az S304_18FPS GND hálózata a Mosaic_PCB604_REV_B SCT_NSS hálózatával találkozik (U2 A10 + J2): alacsony szinten marad",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "Az S304_18FPS GND hálózata a Mosaic_PCB604_REV_B MISO hálózatával találkozik (R2-n át az U2 K2 lábra, BOOT0): alacsony szinten marad",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = a Compact_Pro_PN_714_REV_D panel kettéosztott változata: a Compact_Pro_PN_714_REV_D 23 kontaktfelületes lapkablokkja átkerül az érzékelőpanelre.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = a Compact_Pro_PN_714_REV_D panel kettéosztott változata: a Compact_Pro_PN_714_REV_D 23 kontaktfelületes lapkablokkja átkerül az érzékelőpanelre.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "Az S304_Nano_27FPS panelen nincs LDO: a P3.22 a Nano_PCB5070_REV_8 +2V8 tápját (J3.4) közvetlenül a lapka tápsínjeire vezeti (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Mindkettő bekötetlen: az FPA_EN nincs használva az S304_Nano_27FPS panelen (nincs LDO), a Nano_PCB5070_REV_8 J3.14 lábán nincs hálózat",
} satisfies Translation<"pairs", "hu">;
