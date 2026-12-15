/** Namespace `home`, Romanian (ro). Translated from ../../locales/en/home.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  "intro.title": "Nouă plăci Seek Thermal, redesenate în KiCad",
  "intro.text":
    "Patru plăci de cameră (principale) și cinci plăci de senzor, fiecare redesenată în KiCad 10 după fotografii ale originalului, strat cu strat: cupru, contur, găuri, mască de lipire, serigrafie și lista de rețele. Priviți fiecare strat așa cum îl desenează KiCad și așa cum a fost fotografiat, modelul 3D, Boardview și schema; fișierele se află în versiunea publicată.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Duceți cursorul pe imaginea unei plăci: jumătatea de sus arată redesenarea, cea de jos fotografia originalului; jumătatea stângă arată fața superioară, cea dreaptă fața inferioară (văzută de dedesubt).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Plăci de cameră",
  "group.sensor": "Plăci de senzor",

  /* A tile's picture: our 3D render of the board, or KiCad's render where the data has no 3D render. {board} is the
   * board's id. */
  "tile.alt3d": "Randare 3D a plăcii {board}, fața superioară",
  "tile.altKicad": "Randare KiCad a plăcii {board}, fața superioară",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. */
  "tile.usedWith": "folosită cu {boards}",

  "pairs.title": "Perechi",
  "pairs.text":
    "Fiecare placă de senzor se conectează la o placă principală; schemele perechilor le arată pe cele două ca un singur circuit.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "(variantă împărțită în două a plăcii {board})",
} satisfies Translation<"home", "ro">;
