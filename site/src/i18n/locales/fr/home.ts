/** Namespace `home`, Français (fr). Translated from ../../locales/en/home.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  "intro.title": "Redessins KiCad de neuf cartes Seek Thermal",
  "intro.text":
    "Quatre cartes caméra (principales) et cinq cartes capteur, chacune redessinée dans KiCad 10 d’après des photographies de l’original, couche par couche : cuivre, contour, trous, masque de soudure, sérigraphie et netliste. Examinez chaque couche telle que KiCad la dessine et telle qu’elle a été photographiée, le modèle 3D, le boardview et le schéma ; les fichiers sont dans la version publiée.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Pointez l’image d’une vignette : sa moitié haute montre le redessin, sa moitié basse la photo de l’original ; sa moitié gauche la face supérieure, sa moitié droite la face inférieure (vue d’en bas).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Cartes caméra",
  "group.sensor": "Cartes capteur",

  /* A tile's picture: our 3D render of the board, or KiCad's render. {board} is the board's id. */
  "tile.alt3d": "Rendu 3D de {board}, face supérieure",
  "tile.altKicad": "Rendu KiCad de {board}, face supérieure",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. Said of a board (la carte: feminine). */
  "tile.usedWith": "utilisée avec {boards}",

  "pairs.title": "Paires",
  "pairs.text":
    "Chaque carte capteur se branche sur une carte principale ; les schémas des paires montrent les deux comme un seul circuit.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "(variante scindée de {board})",
} satisfies Translation<"home", "fr">;
