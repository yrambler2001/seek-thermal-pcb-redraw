/**
 * Namespace `pair`, English source: a pair's page (pages/Pair.tsx).
 *
 * Owner: phase 1. The pair's own notes (the lead sentence, the notes under it, the contacts' notes) are data of the
 * pair maps (schematic_common/pairs/*.yaml, shared with the KiCad pair projects): they stay English (README.md, "What
 * stays English").
 */

import type { NamespaceMessages } from "../../types";

export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "No pair `{pair}`. <home>Home</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "sensor board",
  "card.main": "main board",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "KiCad render of {board}",

  "join.title": "Where they join",
  "join.text":
    "Click a row of the join map or a connector pad: the pin on both boards, its net on each, and the net in the pair schematic below.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Connector join: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "{ref} pin",
  "connector.net": "{board} net",
  /* A badge on a pin that is open (not connected) on one board; its tooltip is the pair map's note. */
  "connector.open": "open",
  "contacts.title": "Contacts that do not join",

  "schematic.title": "Pair schematic",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text": "Both boards as one circuit; the references carry the board's prefix ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "The PDF ({size}): <open>open</open>.",
  "schematic.pdfOnly": "Both boards as one circuit ({size}). <open>Open the PDF</open>",
  "schematic.pdfFallback": "Open the pair schematic PDF",
  "schematic.none": "No pair schematic in this build.",

  "download.title": "Download",
  /* The pair's zip, as the data names it (matched by these English words; another wording shows as it is). */
  "dl.pairZip": "This pair: the pair schematic project with both boards",
} as const satisfies NamespaceMessages;
