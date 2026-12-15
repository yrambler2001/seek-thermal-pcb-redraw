/**
 * Namespace `pair`, Deutsch. Translated from ../../locales/en/pair.ts (keep its comments' meaning; you may translate
 * them). The pair's own notes (data of the pair maps) stay English and are not here.
 */
import type { Translation } from "../../types";

export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "Kein Paar `{pair}`. <home>Startseite</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "Sensorplatine",
  "card.main": "Hauptplatine",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "KiCad-Rendering von {board}",

  "join.title": "Wo sie verbunden sind",
  "join.text":
    "Klicken Sie auf eine Zeile der Verbindungstabelle oder auf ein Pad des Steckverbinders: der Pin auf beiden Platinen, sein Netz auf jeder und das Netz im Schaltplan des Paars weiter unten.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Steckverbindung: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "Pin {ref}",
  "connector.net": "Netz {board}",
  /* A badge on a pin that is open (not connected) on one board; its tooltip is the pair map's note. */
  "connector.open": "offen",
  "contacts.title": "Kontakte ohne Verbindung",

  "schematic.title": "Schaltplan des Paars",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text": "Beide Platinen als eine Schaltung; die Referenzen tragen das Präfix ihrer Platine ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "Das PDF ({size}): <open>öffnen</open>.",
  "schematic.pdfOnly": "Beide Platinen als eine Schaltung ({size}). <open>PDF öffnen</open>",
  "schematic.pdfFallback": "Schaltplan-PDF des Paars öffnen",
  "schematic.none": "In diesem Build gibt es keinen Schaltplan des Paars.",

  "download.title": "Download",
  /* The pair's zip, as the data names it (matched by the English words; another wording shows as it is). */
  "dl.pairZip": "Dieses Paar: das Schaltplanprojekt des Paars mit beiden Platinen",
} satisfies Translation<"pair", "de">;
