/** Namespace `home`, Serbian, Latin script, ekavian (sr). Translated from ../../locales/en/home.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  "intro.title": "Devet ploča Seek Thermal, ponovo nacrtanih u KiCadu",
  "intro.text":
    "Četiri ploče kamere (glavne) i pet ploča senzora, svaka ponovo nacrtana u KiCadu 10 prema fotografijama originala, sloj po sloj: bakar, kontura, rupe, lemna maska, sitoštampa i lista mreža. Pogledajte svaki sloj onako kako ga KiCad crta i kako je fotografisan, 3D model, Boardview i šemu; datoteke su u izdanju.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Postavite pokazivač na sliku kartice: gornja polovina prikazuje ponovni crtež, donja fotografiju originala; leva polovina gornju stranu, desna donju stranu (gledano odozdo).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Ploče kamera",
  "group.sensor": "Ploče senzora",

  /* A tile's picture: our 3D render of the board, or KiCad's render where the data has no 3D render. {board} is the
   * board's id. */
  "tile.alt3d": "3D render ploče {board}, gornja strana",
  "tile.altKicad": "KiCad render ploče {board}, gornja strana",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. */
  "tile.usedWith": "koristi se uz {boards}",

  "pairs.title": "Parovi",
  "pairs.text": "Svaka ploča senzora priključuje se na glavnu ploču; šeme parova prikazuju obe kao jedno kolo.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "(podeljena varijanta ploče {board})",
} satisfies Translation<"home", "sr">;
