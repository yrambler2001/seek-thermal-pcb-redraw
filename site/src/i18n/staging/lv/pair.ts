/**
 * Namespace `pair`, Latviešu (lv). Translated from ../../locales/en/pair.ts (its comments kept). The pair's own notes
 * (the lead sentence, the notes under it, the contacts' notes) are data and stay English.
 */
import type { Translation } from "../../types";

export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "Pāra `{pair}` nav. <home>Sākums</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "sensora plate",
  "card.main": "galvenā plate",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "{board} KiCad renderējums",

  "join.title": "Kur tās savienojas",
  "join.text":
    "Noklikšķiniet uz savienojumu kartes rindas vai savienotāja kontaktlaukuma: tiks parādīts izvads abās platēs, tā tīkls katrā no tām un tīkls pāra shēmā zemāk.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Savienotāju savienojums: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "{ref} izvads",
  "connector.net": "{board} tīkls",
  /* A badge on a pin that is open (not connected) on one board; its tooltip is the pair map's note. */
  "connector.open": "nepievienots",
  "contacts.title": "Kontakti, kas nesavienojas",

  "schematic.title": "Pāra shēma",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text": "Abas plates kā viena ķēde; atsaucēm ir plates prefikss ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "PDF ({size}): <open>atvērt</open>.",
  "schematic.pdfOnly": "Abas plates kā viena ķēde ({size}). <open>Atvērt PDF</open>",
  "schematic.pdfFallback": "Atvērt pāra shēmas PDF",
  "schematic.none": "Šajā būvējumā nav pāra shēmas.",

  "download.title": "Lejupielāde",
  /* The pair's zip, as the data names it (matched by the English words; another wording shows as it is). */
  "dl.pairZip": "Šis pāris: pāra shēmas projekts ar abām platēm",
} satisfies Translation<"pair", "lv">;
