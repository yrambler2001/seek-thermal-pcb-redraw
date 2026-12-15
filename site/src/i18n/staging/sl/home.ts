/** Namespace `home`, Slovenian (slovenščina). Translated from ../../locales/en/home.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  "intro.title": "Prerisbe devetih plošč Seek Thermal v KiCadu",
  "intro.text":
    "Štiri plošče kamer (glavne) in pet senzorskih plošč, vsaka prerisana v KiCadu 10 po fotografijah izvirnika, sloj za slojem: baker, obris, luknje, spajkalna maska, sitotisk in seznam vozlišč. Oglejte si vsak sloj, kot ga nariše KiCad in kot je bil fotografiran, 3D-model, boardview in shemo; datoteke so v izdaji.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Pokažite na sliko na ploščici: njena zgornja polovica prikaže prerisbo, spodnja polovica fotografijo izvirnika; leva polovica zgornjo stran, desna polovica spodnjo stran (gledano od spodaj).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Plošče kamer",
  "group.sensor": "Senzorske plošče",

  /* A tile's picture: our 3D render of the board, or KiCad's render where the data has no 3D render. {board} is the
   * board's id. */
  "tile.alt3d": "3D-upodobitev plošče {board}, zgornja stran",
  "tile.altKicad": "Upodobitev plošče {board} iz KiCada, zgornja stran",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. "priključuje se na" rather than "uporablja se s / z": the ids
   * start with S (s S206...) or M / N (z Mosaic...), and "na" fits both. */
  "tile.usedWith": "priključuje se na {boards}",

  "pairs.title": "Pari",
  "pairs.text": "Vsaka senzorska plošča se vtakne v glavno ploščo; sheme parov prikazujejo obe plošči kot eno vezje.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "(razdeljena različica plošče {board})",
} satisfies Translation<"home", "sl">;
