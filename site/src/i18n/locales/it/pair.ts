/**
 * Namespace `pair`, Italiano (it). Translated from ../../locales/en/pair.ts (keep its comments' meaning; you may
 * translate them). The pair's own notes are data of the pair maps and stay English.
 */
import type { Translation } from "../../types";

export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "Nessuna coppia `{pair}`. <home>Home</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "scheda sensore",
  "card.main": "scheda principale",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "Rendering di KiCad di {board}",

  "join.title": "Dove si collegano",
  "join.text":
    "Fai clic su una riga della mappa delle connessioni o su una piazzola di un connettore per vedere il pin su entrambe le schede, il suo collegamento su ciascuna e il collegamento nello schema della coppia, più sotto.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Connessione dei connettori: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "Pin {ref}",
  "connector.net": "Collegamento su {board}",
  /* A badge on a pin (il pin: masculine) that is open (not connected) on one board. */
  "connector.open": "aperto",
  "contacts.title": "Contatti che non si collegano",

  "schematic.title": "Schema della coppia",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text":
    "Le due schede come un unico circuito; i riferimenti portano il prefisso della loro scheda ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "Il PDF ({size}): <open>apri</open>.",
  "schematic.pdfOnly": "Le due schede come un unico circuito ({size}). <open>Apri il PDF</open>",
  "schematic.pdfFallback": "Apri il PDF dello schema della coppia",
  "schematic.none": "Nessuno schema della coppia in questa build.",

  "download.title": "Download",
  /* The pair's zip, as the data names it (matched by the English words). */
  "dl.pairZip": "Questa coppia: il progetto dello schema della coppia con entrambe le schede",
} satisfies Translation<"pair", "it">;
