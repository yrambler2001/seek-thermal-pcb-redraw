/**
 * Namespace `pair`, Polski (pl). Translated from ../../locales/en/pair.ts (its comments kept). The pair's own notes
 * (the lead sentence, the notes under it, the contacts' notes) are data and stay English.
 */
import type { Translation } from "../../types";

export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "Nie ma pary `{pair}`. <home>Strona główna</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "płytka czujnika",
  "card.main": "płytka główna",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "Render KiCad płytki {board}",

  "join.title": "Gdzie się łączą",
  "join.text":
    "Kliknij wiersz mapy połączeń lub pole lutownicze złącza: zobaczysz pin na obu płytkach, jego sieć na każdej z nich i sieć na schemacie pary poniżej.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Połączenie złączy: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "Pin {ref}",
  "connector.net": "Sieć na {board}",
  /* A badge on a pin that is open (not connected) on one board; its tooltip is the pair map's note. */
  "connector.open": "niepodłączony",
  "contacts.title": "Styki, które się nie łączą",

  "schematic.title": "Schemat pary",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text": "Obie płytki jako jeden obwód; oznaczenia mają prefiks płytki ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "PDF ({size}): <open>otwórz</open>.",
  "schematic.pdfOnly": "Obie płytki jako jeden obwód ({size}). <open>Otwórz PDF</open>",
  "schematic.pdfFallback": "Otwórz schemat pary w PDF",
  "schematic.none": "W tej kompilacji brak schematu pary.",

  "download.title": "Pobieranie",
  /* The pair's zip, as the data names it (matched by the English words; another wording shows as it is). */
  "dl.pairZip": "Ta para: projekt schematu pary z obiema płytkami",
} satisfies Translation<"pair", "pl">;
