/**
 * Namespace `pair`, eesti. Translated from ../../locales/en/pair.ts (keep its comments' meaning; you may translate
 * them). The pair's own notes (data of the pair maps) stay English and are not here.
 */
import type { Translation } from "../../types";

export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "Paari `{pair}` pole. <home>Avaleht</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "anduriplaat",
  "card.main": "põhiplaat",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "Plaadi {board} KiCadi renderdus",

  "join.title": "Kus plaadid ühenduvad",
  "join.text":
    "Klõpsake ühendustabeli real või pistiku kontaktpadjal: viik mõlemal plaadil, selle võrk kummalgi plaadil ja võrk allpool olevas paari skeemis.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Pistikuühendus: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "{ref} viik",
  "connector.net": "{board} võrk",
  /* A badge on a pin that is open (not connected) on one board; its tooltip is the pair map's note. */
  "connector.open": "ühendamata",
  "contacts.title": "Kontaktid, mis ei ühendu",

  "schematic.title": "Paari skeem",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text": "Mõlemad plaadid ühe vooluringina; tähistel on oma plaadi eesliide ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "PDF ({size}): <open>ava</open>.",
  "schematic.pdfOnly": "Mõlemad plaadid ühe vooluringina ({size}). <open>Ava PDF</open>",
  "schematic.pdfFallback": "Ava paari skeemi PDF",
  "schematic.none": "Selles järgus pole paari skeemi.",

  "download.title": "Allalaadimine",
  /* The pair's zip, as the data names it (matched by the English words; another wording shows as it is). */
  "dl.pairZip": "See paar: paari skeemiprojekt mõlema plaadiga",
} satisfies Translation<"pair", "et">;
