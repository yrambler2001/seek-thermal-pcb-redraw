/**
 * Namespace `boards`, English source: each board's title and one-line text, keyed by the board's id. The English is
 * site/content/boards.yaml's (title, text), word for word; the home page, the board's head and its Overview show it.
 *
 * Owner: phase 1 (a new board: its two keys here, copied from boards.yaml). The page shows a key through dataText():
 * the translation where this English still says what the data says, else the data's English (a board this file
 * lacks, or a text edited in boards.yaml and not yet here). tests/i18n_dict.spec.ts fails on any difference.
 * Keep as they are: board ids, product names (Mosaic, Seek Compact, Seek CompactPRO, Nano, S206, S304), part names
 * (NXP LPC4330, TFBGA-100, USB-C), FPS.
 */

import type { NamespaceMessages } from "../../types";

export default {
  "Mosaic_PCB604_REV_B.title": "Mosaic main board",
  "Mosaic_PCB604_REV_B.text": "Camera (main) board with an NXP LPC4330 in TFBGA-100, used with four of the sensor boards.",
  "Compact_PN_297_REV_2.title": "Seek Compact main board",
  "Compact_PN_297_REV_2.text": "Camera board of the Seek Compact; the image sensor die sits on the board itself.",
  "Compact_Pro_PN_714_REV_D.title": "Seek CompactPRO main board",
  "Compact_Pro_PN_714_REV_D.text": "Camera board of the Seek CompactPRO; the image sensor die sits on the board itself.",
  "Nano_PCB5070_REV_8.title": "Nano main board",
  "Nano_PCB5070_REV_8.text": "Camera (main) board with a USB-C plug, used with the sensor board S304_Nano_27FPS.",
  "S206_32FPS.title": "S206 sensor board, 32 FPS",
  "S206_32FPS.text": "Sensor board with the bare sensor die and a coil shutter on one side, the board-to-board connector on the other.",
  "S206_8FPS.title": "S206 sensor board, 8 FPS",
  "S206_8FPS.text": "Sensor board with the bare sensor die and a coil shutter on one side, the board-to-board connector on the other.",
  "S304_18FPS.title": "S304 sensor board, 18 FPS",
  "S304_18FPS.text": "Sensor board with the bare sensor die and a coil shutter on one side, the board-to-board connector on the other.",
  "S304_9FPS.title": "S304 sensor board, 9 FPS",
  "S304_9FPS.text": "Sensor board with the bare sensor die and a coil shutter on one side, the board-to-board connector on the other.",
  "S304_Nano_27FPS.title": "S304 sensor board for the Nano, 27 FPS",
  "S304_Nano_27FPS.text": "Sensor board with the bare sensor die and a coil shutter on one side, the board-to-board connector on the other.",
} as const satisfies NamespaceMessages;
