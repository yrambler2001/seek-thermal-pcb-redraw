/**
 * Namespace `pair`, Français (fr). Translated from ../../locales/en/pair.ts (keep its comments' meaning; you may
 * translate them). The pair's own notes are data of the pair maps and stay English.
 */
import type { Translation } from "../../types";

export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "Aucune paire `{pair}`. <home>Accueil</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "carte capteur",
  "card.main": "carte principale",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "Rendu KiCad de {board}",

  "join.title": "Où elles se connectent",
  "join.text":
    "Cliquez sur une ligne du plan de connexion ou sur un pad d’un connecteur pour voir la broche sur les deux cartes, son net sur chacune et le net dans le schéma de la paire, plus bas.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Raccordement des connecteurs : {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "Broche {ref}",
  "connector.net": "Net sur {board}",
  /* A badge on a pin (la broche: feminine) that is open (not connected) on one board. */
  "connector.open": "ouverte",
  "contacts.title": "Contacts non raccordés",

  "schematic.title": "Schéma de la paire",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text":
    "Les deux cartes comme un seul circuit ; les références portent le préfixe de leur carte ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "Le PDF ({size}) : <open>ouvrir</open>.",
  "schematic.pdfOnly": "Les deux cartes comme un seul circuit ({size}). <open>Ouvrir le PDF</open>",
  "schematic.pdfFallback": "Ouvrir le PDF du schéma de la paire",
  "schematic.none": "Aucun schéma de la paire dans ce build.",

  "download.title": "Téléchargement",
  /* The pair's zip, as the data names it (matched by the English words). */
  "dl.pairZip": "Cette paire : le projet du schéma de la paire avec les deux cartes",
} satisfies Translation<"pair", "fr">;
