/** Namespace `pair`, Bulgarian (bg). Translated from ../../locales/en/pair.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "Няма двойка `{pair}`. <home>Начало</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "сензорна платка",
  "card.main": "основна платка",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "KiCad рендер на {board}",

  "join.title": "Къде се свързват",
  "join.text":
    "Щракнете върху ред от картата на връзките или върху контактна площадка на конектора: изводът на двете платки, веригата му на всяка от тях и веригата в схемата на двойката по-долу.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Връзка през конектор: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "Извод на {ref}",
  "connector.net": "Верига на {board}",
  /* A badge on a pin that is open (not connected) on one board; its tooltip is the pair map's note. */
  "connector.open": "несвързан",
  "contacts.title": "Контакти, които не се свързват",

  "schematic.title": "Схема на двойката",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text": "Двете платки като една обща схема; означенията носят префикса на платката ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "PDF ({size}): <open>отвори</open>.",
  "schematic.pdfOnly": "Двете платки като една обща схема ({size}). <open>Отвори PDF</open>",
  "schematic.pdfFallback": "Отвори PDF на схемата на двойката",
  "schematic.none": "В тази версия на сайта няма схема на двойката.",

  "download.title": "Изтегляне",
  /* The pair's zip, as the data names it (matched by its English words; another wording shows as it is). */
  "dl.pairZip": "Тази двойка: проектът на схемата на двойката с двете платки",
} satisfies Translation<"pair", "bg">;
