/** Namespace `home`, Ukrainian (uk). Translated from ../../locales/en/home.ts (its comments' meaning kept). */
import type { Translation } from "../../types";

export default {
  "intro.title": "Дев’ять плат Seek Thermal, перемальованих у KiCad",
  "intro.text":
    "Чотири основні плати камер і п’ять плат сенсорів, кожну перемальовано в KiCad 10 за фотографіями оригіналу, шар за шаром: мідь, контур, отвори, паяльна маска, шовкографія і список зв’язків. Переглядайте кожен шар так, як його малює KiCad, і так, як його сфотографовано, а також 3D-модель, boardview і схему; файли — у релізі.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Наведіть вказівник на зображення картки: верхня половина показує перемальовану плату, нижня — фото оригіналу; ліва половина — верхній бік, права — нижній (вигляд знизу).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Плати камер",
  "group.sensor": "Плати сенсорів",

  /* A tile's picture: our 3D render of the board, or KiCad's render. {board} is the board's id. */
  "tile.alt3d": "3D-рендер {board}, верхній бік",
  "tile.altKicad": "Рендер {board} у KiCad, верхній бік",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. */
  "tile.usedWith": "використовується з {boards}",

  "pairs.title": "Пари",
  "pairs.text": "Кожна плата сенсора вставляється в основну плату; схеми пар показують обидві плати як одну схему.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "(розділений варіант {board})",
} satisfies Translation<"home", "uk">;
