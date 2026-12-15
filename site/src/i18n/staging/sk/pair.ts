/** Namespace `pair`, Slovak (slovenčina). Translated from ../../locales/en/pair.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The pair's own notes (the lead sentence, the notes under it, the contacts' notes) are data of the pair maps and stay
 * English. */
export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "Dvojica `{pair}` neexistuje. <home>Domov</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "senzorová doska",
  "card.main": "hlavná doska",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "Vykreslenie dosky {board} z KiCadu",

  "join.title": "Kde sa spájajú",
  "join.text":
    "Kliknite na riadok mapy spojenia alebo na plôšku konektora: uvidíte vývod na oboch doskách, jeho spoj na každej z nich a spoj v schéme dvojice nižšie.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Spojenie konektorov: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "Vývod {ref}",
  "connector.net": "Spoj na {board}",
  /* A badge on a pin that is open (not connected) on one board (agrees with "vývod"); its tooltip is the pair map's
   * note. */
  "connector.open": "nezapojený",
  "contacts.title": "Kontakty, ktoré sa nespájajú",

  "schematic.title": "Schéma dvojice",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text": "Obe dosky ako jeden obvod; referencie súčiastok nesú predponu dosky ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "PDF ({size}): <open>otvoriť</open>.",
  "schematic.pdfOnly": "Obe dosky ako jeden obvod ({size}). <open>Otvoriť PDF</open>",
  "schematic.pdfFallback": "Otvoriť PDF schémy dvojice",
  "schematic.none": "V tomto zostavení nie je schéma dvojice.",

  "download.title": "Na stiahnutie",
  /* The pair's zip, as the data names it (matched by its English words; another wording shows as it is). */
  "dl.pairZip": "Táto dvojica: projekt schémy dvojice s oboma doskami",
} satisfies Translation<"pair", "sk">;
