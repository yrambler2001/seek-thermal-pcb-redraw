/** Namespace `home`, Latviešu (lv). Translated from ../../locales/en/home.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  "intro.title": "Deviņas Seek Thermal plates, pārzīmētas KiCad vidē",
  "intro.text":
    "Četras kameras (galvenās) plates un piecas sensora plates, katra pārzīmēta KiCad 10 vidē pēc oriģināla fotogrāfijām, slāni pa slānim: varš, kontūra, caurumi, lodēšanas maska, zīdspiedums un tīklu saraksts. Aplūkojiet katru slāni tā, kā to zīmē KiCad un kā tas redzams fotogrāfijā, kā arī 3D modeli, boardview un shēmu; faili ir laidienā.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Norādiet uz kartītes attēlu: tā augšējā puse rāda pārzīmējumu, apakšējā – oriģināla fotogrāfiju; kreisā puse – plates augšpusi, labā – apakšpusi (skatā no apakšas).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Kameru plates",
  "group.sensor": "Sensoru plates",

  /* A tile's picture: our 3D render of the board, or KiCad's render where the data has no 3D render. {board} is the
   * board's id. */
  "tile.alt3d": "{board} 3D renderējums, augšpuse",
  "tile.altKicad": "{board} KiCad renderējums, augšpuse",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. */
  "tile.usedWith": "izmantota kopā ar {boards}",

  "pairs.title": "Pāri",
  "pairs.text": "Katra sensora plate tiek pievienota galvenajai platei; pāru shēmas rāda abas kā vienu ķēdi.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "({board} sadalītais variants)",
} satisfies Translation<"home", "lv">;
