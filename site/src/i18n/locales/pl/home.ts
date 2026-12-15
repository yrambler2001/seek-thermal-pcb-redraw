/** Namespace `home`, Polski (pl). Translated from ../../locales/en/home.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  "intro.title": "Odrysowania dziewięciu płytek Seek Thermal w KiCad",
  "intro.text":
    "Cztery płytki kamery (główne) i pięć płytek czujnika, każda odrysowana w KiCad 10 ze zdjęć oryginału, warstwa po warstwie: miedź, obrys, otwory, maska lutownicza, warstwa opisowa i lista sieci. Obejrzyj każdą warstwę tak, jak rysuje ją KiCad i jak wygląda na zdjęciu, a także model 3D, boardview i schemat; pliki są w wydaniu.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Wskaż obraz kafelka: jego górna połowa pokazuje odrysowanie, dolna zdjęcie oryginału; lewa połowa stronę górną, prawa stronę dolną (widzianą od spodu).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Płytki kamer",
  "group.sensor": "Płytki czujników",

  /* A tile's picture: our 3D render of the board, or KiCad's render where the data has no 3D render. {board} is the
   * board's id. */
  "tile.alt3d": "Render 3D płytki {board}, strona górna",
  "tile.altKicad": "Render KiCad płytki {board}, strona górna",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. */
  "tile.usedWith": "używana z {boards}",

  "pairs.title": "Pary",
  "pairs.text": "Każda płytka czujnika wpina się w płytkę główną; schematy par pokazują obie jako jeden obwód.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "(wariant dzielony płytki {board})",
} satisfies Translation<"home", "pl">;
