/** Namespace `pair`, Slovenian (slovenščina). Translated from ../../locales/en/pair.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The pair's own notes (the lead sentence, the notes under it, the contacts' notes) are data of the pair maps and stay
 * English. */
export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "Para `{pair}` ni. <home>Domov</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "senzorska plošča",
  "card.main": "glavna plošča",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "Upodobitev plošče {board} iz KiCada",

  /* Two boards: the dual ("se povežeta"). */
  "join.title": "Kje se povežeta",
  "join.text":
    "Kliknite vrstico preglednice povezav ali otoček konektorja: prikaže se priključek na obeh ploščah, njegovo vozlišče na vsaki od njiju in vozlišče v shemi para spodaj.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Spoj konektorjev: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "Priključek {ref}",
  "connector.net": "Vozlišče na {board}",
  /* A badge on a pin that is open (not connected) on one board (agrees with "priključek"); its tooltip is the pair
   * map's note. */
  "connector.open": "nepovezan",
  "contacts.title": "Kontakti, ki se ne povežejo",

  "schematic.title": "Shema para",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text": "Obe plošči kot eno vezje; oznake komponent imajo predpono plošče ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "PDF ({size}): <open>odpri</open>.",
  "schematic.pdfOnly": "Obe plošči kot eno vezje ({size}). <open>Odpri PDF</open>",
  "schematic.pdfFallback": "Odpri PDF sheme para",
  "schematic.none": "V tej različici ni sheme para.",

  "download.title": "Prenos",
  /* The pair's zip, as the data names it (matched by its English words; another wording shows as it is). */
  "dl.pairZip": "Ta par: projekt sheme para z obema ploščama",
} satisfies Translation<"pair", "sl">;
