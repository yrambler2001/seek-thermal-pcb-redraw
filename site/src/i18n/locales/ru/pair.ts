/**
 * Namespace `pair`, Russian (ru). Translated from ../../locales/en/pair.ts (its comments' meaning kept).
 * The pair's own notes are data of the pair maps and stay English.
 */
import type { Translation } from "../../types";

export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "Пары `{pair}` нет. <home>На главную</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "плата сенсора",
  "card.main": "основная плата",
  "card.roleMarking": "{role}, {marking}",
  "card.alt": "Рендер {board} в KiCad",

  "join.title": "Где они соединяются",
  "join.text":
    "Щёлкните строку карты соединений или контактную площадку разъёма: появятся вывод на обеих платах, его цепь на каждой из них и цепь на схеме пары ниже.",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "Соединение разъёмов: {aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "Вывод {ref}",
  "connector.net": "Цепь {board}",
  /* A badge on a pin that is open (not connected) on one board; its tooltip is the pair map's note. */
  "connector.open": "не подключён",
  "contacts.title": "Контакты без соединения",

  "schematic.title": "Схема пары",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text": "Обе платы как одна схема; к позиционным обозначениям добавлен префикс платы ({prefixes}).",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "PDF ({size}): <open>открыть</open>.",
  "schematic.pdfOnly": "Обе платы как одна схема ({size}). <open>Открыть PDF</open>",
  "schematic.pdfFallback": "Открыть PDF схемы пары",
  "schematic.none": "В этой сборке нет схемы пары.",

  "download.title": "Скачать",
  /* The pair's zip, as the data names it (matched by the English words). */
  "dl.pairZip": "Эта пара: проект схемы пары с обеими платами",
} satisfies Translation<"pair", "ru">;
