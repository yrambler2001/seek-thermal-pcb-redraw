/**
 * Namespace `pair`, Lietuvių (lt). Translated from ../../locales/en/pair.ts (its comments kept). The pair's own notes
 * (the lead sentence, the notes under it, the contacts' notes) are data and stay English.
 */
import type { Translation } from "../../types";

export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "Poros `{pair}` nėra. <home>Pradžia</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "jutiklio plokštė",
  "card.main": "pagrindinė plokštė",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "{board} KiCad atvaizdas",

  "join.title": "Kur jos sujungiamos",
  "join.text":
    "Spustelėkite sujungimų žemėlapio eilutę arba jungties aikštelę: bus parodytas išvadas abiejose plokštėse, jo grandinė kiekvienoje iš jų ir grandinė poros schemoje žemiau.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Jungčių sujungimas: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "{ref} išvadas",
  "connector.net": "{board} grandinė",
  /* A badge on a pin that is open (not connected) on one board; its tooltip is the pair map's note. */
  "connector.open": "neprijungtas",
  "contacts.title": "Kontaktai, kurie nesujungiami",

  "schematic.title": "Poros schema",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text": "Abi plokštės kaip viena grandinė; nuorodos turi plokštės priešdėlį ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "PDF ({size}): <open>atverti</open>.",
  "schematic.pdfOnly": "Abi plokštės kaip viena grandinė ({size}). <open>Atverti PDF</open>",
  "schematic.pdfFallback": "Atverti poros schemos PDF",
  "schematic.none": "Šioje versijoje poros schemos nėra.",

  "download.title": "Atsisiuntimas",
  /* The pair's zip, as the data names it (matched by the English words; another wording shows as it is). */
  "dl.pairZip": "Ši pora: poros schemos projektas su abiem plokštėmis",
} satisfies Translation<"pair", "lt">;
