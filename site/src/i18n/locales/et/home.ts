/** Namespace `home`, eesti. Translated from ../../locales/en/home.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  "intro.title": "Üheksa Seek Thermali plaadi ümberjoonestused KiCadis",
  "intro.text":
    "Neli kaameraplaati (põhiplaati) ja viis anduriplaati, igaüks programmis KiCad 10 originaali fotode järgi kiht-kihilt ümber joonestatud: vask, kontuur, augud, jootemask, siiditrükk ja võrguloend. Vaadake iga kihti nii, nagu KiCad selle joonistab ja nagu see on pildistatud, samuti 3D-mudelit, Boardview-vaadet ja skeemi; failid on väljalaskes.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Osutage paani pildile: selle ülemine pool näitab ümberjoonestust, alumine pool originaali fotot; vasak pool pealmist külge, parem pool alumist külge (altpoolt vaadatuna).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Kaameraplaadid",
  "group.sensor": "Anduriplaadid",

  /* A tile's picture: our 3D render of the board, or KiCad's render where the data has no 3D render. {board} is the
   * board's id (the noun before it takes the case ending). */
  "tile.alt3d": "Plaadi {board} 3D-renderdus, pealmine külg",
  "tile.altKicad": "Plaadi {board} KiCadi renderdus, pealmine külg",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. */
  "tile.usedWith": "kasutatakse koos: {boards}",

  "pairs.title": "Paarid",
  "pairs.text": "Iga anduriplaat pistetakse põhiplaadi külge; paaride skeemid näitavad neid kahte ühe vooluringina.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "(plaadi {board} jagatud variant)",
} satisfies Translation<"home", "et">;
