/**
 * Namespace `pair`, Ukrainian (uk). Translated from ../../locales/en/pair.ts (its comments' meaning kept).
 * The pair's own notes are data of the pair maps and stay English.
 */
import type { Translation } from "../../types";

export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "Пари `{pair}` немає. <home>На головну</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "плата сенсора",
  "card.main": "основна плата",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "Рендер {board} у KiCad",

  "join.title": "Де вони з’єднуються",
  "join.text":
    "Клацніть рядок карти з’єднань або контактну площадку роз’єму: з’являться вивід на обох платах, його зв’язок на кожній із них і зв’язок на схемі пари нижче.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "З’єднання роз’ємів: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "Вивід {ref}",
  "connector.net": "Зв’язок {board}",
  /* A badge on a pin that is open (not connected) on one board; its tooltip is the pair map's note. */
  "connector.open": "не під’єднано",
  "contacts.title": "Контакти без з’єднання",

  "schematic.title": "Схема пари",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text": "Обидві плати як одна схема; до позначень додано префікс плати ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "PDF ({size}): <open>відкрити</open>.",
  "schematic.pdfOnly": "Обидві плати як одна схема ({size}). <open>Відкрити PDF</open>",
  "schematic.pdfFallback": "Відкрити PDF схеми пари",
  "schematic.none": "У цій збірці немає схеми пари.",

  "download.title": "Завантажити",
  /* The pair's zip, as the data names it (matched by the English words). */
  "dl.pairZip": "Ця пара: проєкт схеми пари з обома платами",
} satisfies Translation<"pair", "uk">;
