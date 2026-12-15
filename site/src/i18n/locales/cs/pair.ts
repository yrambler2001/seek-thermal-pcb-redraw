/** Namespace `pair`, Czech (čeština). Translated from ../../locales/en/pair.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The pair's own notes (the lead sentence, the notes under it, the contacts' notes) are data of the pair maps and stay
 * English. */
export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "Dvojice `{pair}` neexistuje. <home>Domů</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "senzorová deska",
  "card.main": "hlavní deska",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "Vykreslení desky {board} z KiCadu",

  "join.title": "Kde se spojují",
  "join.text":
    "Klikněte na řádek mapy spojení nebo na plošku konektoru: uvidíte vývod na obou deskách, jeho síť na každé z nich a síť ve schématu dvojice níže.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Spojení konektorů: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "Vývod {ref}",
  "connector.net": "Síť na {board}",
  /* A badge on a pin that is open (not connected) on one board (agrees with "vývod"); its tooltip is the pair map's
   * note. */
  "connector.open": "nezapojený",
  "contacts.title": "Kontakty, které se nespojují",

  "schematic.title": "Schéma dvojice",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text": "Obě desky jako jeden obvod; reference součástek nesou předponu desky ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "PDF ({size}): <open>otevřít</open>.",
  "schematic.pdfOnly": "Obě desky jako jeden obvod ({size}). <open>Otevřít PDF</open>",
  "schematic.pdfFallback": "Otevřít PDF schématu dvojice",
  "schematic.none": "V tomto sestavení není schéma dvojice.",

  "download.title": "Ke stažení",
  /* The pair's zip, as the data names it (matched by its English words; another wording shows as it is). */
  "dl.pairZip": "Tato dvojice: projekt schématu dvojice s oběma deskami",
} satisfies Translation<"pair", "cs">;
