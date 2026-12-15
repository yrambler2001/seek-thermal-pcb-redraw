/** Namespace `home`, Slovak (slovenčina). Translated from ../../locales/en/home.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  "intro.title": "Prekreslenia deviatich dosiek Seek Thermal v KiCade",
  "intro.text":
    "Štyri dosky kamier (hlavné) a päť senzorových dosiek, každá prekreslená v KiCade 10 podľa fotografií originálu, vrstvu po vrstve: meď, obrys, otvory, spájkovacia maska, potlač a netlist. Pozrite si každú vrstvu tak, ako ju kreslí KiCad aj ako bola odfotografovaná, 3D model, boardview a schému; súbory sú vo vydaní.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Ukážte na obrázok dlaždice: jeho horná polovica zobrazuje prekreslenie, dolná polovica fotografiu originálu; ľavá polovica hornú stranu, pravá polovica spodnú stranu (pri pohľade zdola).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Dosky kamier",
  "group.sensor": "Senzorové dosky",

  /* A tile's picture: our 3D render of the board, or KiCad's render where the data has no 3D render. {board} is the
   * board's id. */
  "tile.alt3d": "3D vykreslenie dosky {board}, horná strana",
  "tile.altKicad": "Vykreslenie dosky {board} z KiCadu, horná strana",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. "pripája sa k" rather than "používa sa s": the ids start
   * with S (so S206...) or M / N (s Mosaic...), and "k" fits both. */
  "tile.usedWith": "pripája sa k {boards}",

  "pairs.title": "Dvojice",
  "pairs.text": "Každá senzorová doska sa zasúva do hlavnej dosky; schémy dvojíc zobrazujú obe dosky ako jeden obvod.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "(rozdelený variant dosky {board})",
} satisfies Translation<"home", "sk">;
