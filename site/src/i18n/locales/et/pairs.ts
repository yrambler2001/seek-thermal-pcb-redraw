/**
 * Namespace `pairs`, eesti. Translated from ../../locales/en/pairs.ts (keep its comments' meaning; you may translate
 * them): the pair maps' own sentences on a pair's page, keyed by the pair's id. Keep as they are: board ids,
 * references and pins, net names, signal and bus names (SPI, SSP0, BOOT0), LDO, the numbers of lands and the "304" of
 * the camera bus. A name takes no case ending where a noun before it can take it ("plaadil S206_32FPS", "võrguga MOSI").
 */
import type { Translation } from "../../types";

export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = plaadi Compact_PN_297_REV_2 jagatud variant: plaadi Compact_PN_297_REV_2 18 kontaktpinnaga kristalliplokk liigub anduriplaadile.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "18 kontaktpinnaga kristall suhtleb SPI kaudu (P3 paarisrida); P3 paaritu rida (304 kaamerasiin) on plaadil S206_32FPS ühendamata.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 on plaadil S206_32FPS ühendamata (selle ühe kontaktpadjaga võrk P3_7); plaadi Mosaic_PCB604_REV_B viik J3.17 on GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = plaadi Compact_PN_297_REV_2 jagatud variant: plaadi Compact_PN_297_REV_2 18 kontaktpinnaga kristalliplokk liigub anduriplaadile.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "18 kontaktpinnaga kristall suhtleb SPI kaudu (P3 paarisrida); P3 paaritu rida (304 kaamerasiin) on plaadil S206_8FPS ühendamata.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 on plaadil S206_8FPS ühendamata (selle ühe kontaktpadjaga võrk P3_7); plaadi Mosaic_PCB604_REV_B viik J3.17 on GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = plaadi Compact_Pro_PN_714_REV_D jagatud variant: plaadi Compact_Pro_PN_714_REV_D 23 kontaktpinnaga kristalliplokk liigub anduriplaadile.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS maandab P3.4 / 6 / 10 / 14: koos sellega on plaadi Mosaic_PCB604_REV_B SSP0 liinid MOSI, SCLK, SCT_NSS, MISO ühendatud GND-ga.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "Plaadi S304_18FPS GND kohtub plaadi Mosaic_PCB604_REV_B võrguga MOSI (U2 K1): ühendatud olekus hoitakse madalal",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "Plaadi S304_18FPS GND kohtub plaadi Mosaic_PCB604_REV_B võrguga SCLK (U2 A8 + J1): hoitakse madalal",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "Plaadi S304_18FPS GND kohtub plaadi Mosaic_PCB604_REV_B võrguga SCT_NSS (U2 A10 + J2): hoitakse madalal",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "Plaadi S304_18FPS GND kohtub plaadi Mosaic_PCB604_REV_B võrguga MISO (R2 kaudu viigule U2 K2, BOOT0): hoitakse madalal",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = plaadi Compact_Pro_PN_714_REV_D jagatud variant: plaadi Compact_Pro_PN_714_REV_D 23 kontaktpinnaga kristalliplokk liigub anduriplaadile.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = plaadi Compact_Pro_PN_714_REV_D jagatud variant: plaadi Compact_Pro_PN_714_REV_D 23 kontaktpinnaga kristalliplokk liigub anduriplaadile.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "Plaadil S304_Nano_27FPS pole LDO-d: P3.22 viib plaadi Nano_PCB5070_REV_8 pinge +2V8 (J3.4) otse kristalli toiteliinidele (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Mõlemad ühendamata: FPA_EN on plaadil S304_Nano_27FPS kasutamata (LDO-d pole), plaadi Nano_PCB5070_REV_8 viigul J3.14 võrku pole",
} satisfies Translation<"pairs", "et">;
