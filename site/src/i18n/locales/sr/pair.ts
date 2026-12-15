/** Namespace `pair`, Serbian, Latin script, ekavian (sr). Translated from ../../locales/en/pair.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "Nema para `{pair}`. <home>Početna</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "ploča senzora",
  "card.main": "glavna ploča",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "KiCad render ploče {board}",

  "join.title": "Gde se spajaju",
  "join.text":
    "Kliknite na red mape spojeva ili na pad konektora: pin na obe ploče, njegova mreža na svakoj od njih i mreža u šemi para ispod.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Spoj konektora: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "Pin {ref}",
  "connector.net": "Mreža {board}",
  /* A badge on a pin that is open (not connected) on one board; its tooltip is the pair map's note. */
  "connector.open": "nepovezan",
  "contacts.title": "Kontakti koji se ne spajaju",

  "schematic.title": "Šema para",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text": "Obe ploče kao jedno kolo; oznake nose prefiks ploče ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "PDF ({size}): <open>otvori</open>.",
  "schematic.pdfOnly": "Obe ploče kao jedno kolo ({size}). <open>Otvori PDF</open>",
  "schematic.pdfFallback": "Otvori PDF šeme para",
  "schematic.none": "U ovoj verziji sajta nema šeme para.",

  "download.title": "Preuzimanje",
  /* The pair's zip, as the data names it (matched by its English words; another wording shows as it is). */
  "dl.pairZip": "Ovaj par: projekat šeme para sa obe ploče",
} satisfies Translation<"pair", "sr">;
