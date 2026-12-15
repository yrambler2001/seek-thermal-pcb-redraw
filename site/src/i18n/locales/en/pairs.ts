/**
 * Namespace `pairs`, English source: the pair maps' own sentences on a pair's page (pages/Pair.tsx), keyed by the
 * pair's id: `<id>.split` the lead sentence, `<id>.note1` … the notes under it, `<id>.contact1` … the notes of the
 * contacts (the contacts' list, and the tooltip of a pin marked "open" in the join map). The English is the pair map's
 * (schematic_common/pairs/*.yaml, through tools/site_data.py into pair.json), word for word, in the data's order.
 *
 * Owner: phase 2 (a new pair or an edited note: its keys here, copied from pair.json; tests/i18n_dict.spec.ts fails on
 * any difference). The page shows a key through dataText(): the translation where this English still says what the
 * data says, else the data's English (a pair or a note this file lacks, or a note edited in the pair map and not yet
 * here). Keep as they are: board ids (S206_32FPS, Mosaic_PCB604_REV_B), references and pins (P3, J3.17, U2 K1, R2), net
 * names (GND, MOSI, SCLK, SCT_NSS, MISO, FPA_EN, +2V8, P3_7), signal and bus names (SPI, SSP0, BOOT0), LDO, the numbers
 * of lands and the "304" of the camera bus.
 */

import type { NamespaceMessages } from "../../types";

export default {
  "S206_32FPS+Mosaic_PCB604_REV_B.split":
    "S206_32FPS + Mosaic_PCB604_REV_B = a split variant of board Compact_PN_297_REV_2: Compact_PN_297_REV_2's 18-land die block moves onto the sensor board.",
  "S206_32FPS+Mosaic_PCB604_REV_B.note1":
    "The 18-land die talks SPI (P3's even row); P3's odd row (the 304 camera bus) is open on S206_32FPS.",
  "S206_32FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 is open on S206_32FPS (its one-pad net P3_7); Mosaic_PCB604_REV_B's J3.17 is GND",
  "S206_8FPS+Mosaic_PCB604_REV_B.split":
    "S206_8FPS + Mosaic_PCB604_REV_B = a split variant of board Compact_PN_297_REV_2: Compact_PN_297_REV_2's 18-land die block moves onto the sensor board.",
  "S206_8FPS+Mosaic_PCB604_REV_B.note1":
    "The 18-land die talks SPI (P3's even row); P3's odd row (the 304 camera bus) is open on S206_8FPS.",
  "S206_8FPS+Mosaic_PCB604_REV_B.contact1":
    "P3.7 is open on S206_8FPS (its one-pad net P3_7); Mosaic_PCB604_REV_B's J3.17 is GND",
  "S304_18FPS+Mosaic_PCB604_REV_B.split":
    "S304_18FPS + Mosaic_PCB604_REV_B = a split variant of board Compact_Pro_PN_714_REV_D: Compact_Pro_PN_714_REV_D's 23-land die block moves onto the sensor board.",
  "S304_18FPS+Mosaic_PCB604_REV_B.note1":
    "S304_18FPS grounds P3.4 / 6 / 10 / 14: with it, Mosaic_PCB604_REV_B's SSP0 lines MOSI, SCLK, SCT_NSS, MISO sit on GND.",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact1":
    "S304_18FPS's GND meets Mosaic_PCB604_REV_B's MOSI (U2 K1): held low while mated",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact2":
    "S304_18FPS's GND meets Mosaic_PCB604_REV_B's SCLK (U2 A8 + J1): held low",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact3":
    "S304_18FPS's GND meets Mosaic_PCB604_REV_B's SCT_NSS (U2 A10 + J2): held low",
  "S304_18FPS+Mosaic_PCB604_REV_B.contact4":
    "S304_18FPS's GND meets Mosaic_PCB604_REV_B's MISO (via R2 to U2 K2, BOOT0): held low",
  "S304_9FPS+Mosaic_PCB604_REV_B.split":
    "S304_9FPS + Mosaic_PCB604_REV_B = a split variant of board Compact_Pro_PN_714_REV_D: Compact_Pro_PN_714_REV_D's 23-land die block moves onto the sensor board.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.split":
    "S304_Nano_27FPS + Nano_PCB5070_REV_8 = a split variant of board Compact_Pro_PN_714_REV_D: Compact_Pro_PN_714_REV_D's 23-land die block moves onto the sensor board.",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.note1":
    "No LDO on S304_Nano_27FPS: P3.22 carries Nano_PCB5070_REV_8's +2V8 (J3.4) straight to the die rails (R2).",
  "S304_Nano_27FPS+Nano_PCB5070_REV_8.contact1":
    "Both open: FPA_EN unused on S304_Nano_27FPS (no LDO), no net on Nano_PCB5070_REV_8's J3.14",
} as const satisfies NamespaceMessages;
