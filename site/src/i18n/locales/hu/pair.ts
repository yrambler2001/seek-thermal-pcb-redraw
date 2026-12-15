/**
 * Namespace `pair`, magyar. Translated from ../../locales/en/pair.ts (keep its comments' meaning; you may translate
 * them). The pair's own notes (data of the pair maps) stay English and are not here.
 */
import type { Translation } from "../../types";

export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "Nincs `{pair}` nevű pár. <home>Kezdőlap</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "érzékelőpanel",
  "card.main": "főpanel",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "KiCad-renderkép: {board}",

  "join.title": "Hol csatlakoznak?",
  "join.text":
    "Kattintson a csatlakozási táblázat egy sorára vagy egy csatlakozó forrszemére: a láb mindkét panelen, a hálózata mindkét panelen, és a hálózat a pár lenti kapcsolási rajzán.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Csatlakozókapcsolat: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "{ref} láb",
  "connector.net": "{board} hálózat",
  /* A badge on a pin that is open (not connected) on one board; its tooltip is the pair map's note. */
  "connector.open": "bekötetlen",
  "contacts.title": "Nem csatlakozó érintkezők",

  "schematic.title": "A pár kapcsolási rajza",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text": "Mindkét panel egyetlen áramkörként; a jelölések a saját panelük előtagját viselik ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "A PDF ({size}): <open>megnyitás</open>.",
  "schematic.pdfOnly": "Mindkét panel egyetlen áramkörként ({size}). <open>PDF megnyitása</open>",
  "schematic.pdfFallback": "A pár kapcsolási rajzának megnyitása PDF-ben",
  "schematic.none": "Ebben a változatban nincs kapcsolási rajz a párhoz.",

  "download.title": "Letöltés",
  /* The pair's zip, as the data names it (matched by the English words; another wording shows as it is). */
  "dl.pairZip": "Ez a pár: a pár kapcsolásirajz-projektje mindkét panellel",
} satisfies Translation<"pair", "hu">;
