/** Namespace `home`, Czech (čeština). Translated from ../../locales/en/home.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  "intro.title": "Překreslení devíti desek Seek Thermal v KiCadu",
  "intro.text":
    "Čtyři desky kamer (hlavní) a pět senzorových desek, každá překreslená v KiCadu 10 podle fotografií originálu, vrstvu po vrstvě: měď, obrys, díry, nepájivá maska, potisk a netlist. Prohlédněte si každou vrstvu tak, jak ji kreslí KiCad i jak byla vyfotografována, 3D model, boardview a schéma; soubory jsou ve vydání.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Najeďte na obrázek dlaždice: jeho horní polovina ukazuje překreslení, dolní polovina fotografii originálu; levá polovina horní stranu, pravá polovina spodní stranu (při pohledu zespodu).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Desky kamer",
  "group.sensor": "Senzorové desky",

  /* A tile's picture: our 3D render of the board, or KiCad's render where the data has no 3D render. {board} is the
   * board's id. */
  "tile.alt3d": "3D vykreslení desky {board}, horní strana",
  "tile.altKicad": "Vykreslení desky {board} z KiCadu, horní strana",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. "připojuje se k" rather than "používá se s": the ids start
   * with S (se S206...) or M / N (s Mosaic...), and "k" fits both. */
  "tile.usedWith": "připojuje se k {boards}",

  "pairs.title": "Dvojice",
  "pairs.text": "Každá senzorová deska se zasouvá do hlavní desky; schémata dvojic ukazují obě desky jako jeden obvod.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "(rozdělená varianta desky {board})",
} satisfies Translation<"home", "cs">;
