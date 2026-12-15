/** Namespace `home`, Russian (ru). Translated from ../../locales/en/home.ts (its comments' meaning kept). */
import type { Translation } from "../../types";

export default {
  "intro.title": "Девять плат Seek Thermal, перерисованных в KiCad",
  "intro.text":
    "Четыре основные платы камер и пять плат сенсоров, каждая перерисована в KiCad 10 по фотографиям оригинала, слой за слоем: медь, контур, отверстия, паяльная маска, шелкография и список цепей. Смотрите каждый слой так, как его рисует KiCad, и так, как он сфотографирован, а также 3D-модель, boardview и схему; файлы — в релизе.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Наведите указатель на изображение карточки: верхняя половина показывает перерисовку, нижняя — фото оригинала; левая половина — верхнюю сторону, правая — нижнюю (вид снизу).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Платы камер",
  "group.sensor": "Платы сенсоров",

  /* A tile's picture: our 3D render of the board, or KiCad's render. {board} is the board's id. */
  "tile.alt3d": "3D-рендер {board}, верхняя сторона",
  "tile.altKicad": "Рендер {board} в KiCad, верхняя сторона",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. */
  "tile.usedWith": "используется с {boards}",

  "pairs.title": "Пары",
  "pairs.text": "Каждая плата сенсора вставляется в основную плату; схемы пар показывают обе платы как одну схему.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "(разделённый вариант {board})",
} satisfies Translation<"home", "ru">;
