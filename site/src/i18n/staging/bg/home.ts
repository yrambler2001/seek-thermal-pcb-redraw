/** Namespace `home`, Bulgarian (bg). Translated from ../../locales/en/home.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  "intro.title": "Девет платки на Seek Thermal, прерисувани в KiCad",
  "intro.text":
    "Четири платки на камери (основни) и пет сензорни платки, всяка прерисувана в KiCad 10 по снимки на оригинала, слой по слой: мед, контур, отвори, защитна маска, ситопечат и списък на веригите. Разгледайте всеки слой така, както го чертае KiCad и както е заснет, 3D модела, Boardview и схемата; файловете са в изданието.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Посочете изображението на някоя от картите: горната му половина показва прерисуваната платка, долната – снимката на оригинала; лявата половина – горната страна, дясната – долната страна (гледана отдолу).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Платки на камери",
  "group.sensor": "Сензорни платки",

  /* A tile's picture: our 3D render of the board, or KiCad's render where the data has no 3D render. {board} is the
   * board's id. */
  "tile.alt3d": "3D рендер на {board}, горна страна",
  "tile.altKicad": "KiCad рендер на {board}, горна страна",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. */
  "tile.usedWith": "използва се с {boards}",

  "pairs.title": "Двойки",
  "pairs.text":
    "Всяка сензорна платка се включва в основна платка; схемите на двойките показват двете платки като една обща схема.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "(разделен на две вариант на {board})",
} satisfies Translation<"home", "bg">;
