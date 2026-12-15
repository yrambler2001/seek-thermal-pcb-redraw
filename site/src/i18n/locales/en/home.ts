/**
 * Namespace `home`, English source: the home page (pages/Home.tsx).
 *
 * Owner: phase 1.
 */

import type { NamespaceMessages } from "../../types";

export default {
  "intro.title": "KiCad redraws of nine Seek Thermal boards",
  "intro.text":
    "Four camera (main) boards and five sensor boards, each redrawn in KiCad 10 from photographs of the original, layer by layer: copper, outline, holes, solder mask, silkscreen and netlist. Look at every layer as KiCad draws it and as photographed, the 3D model, the boardview and the schematic; the files are on the release.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Point at a tile's picture: its upper half shows the redraw, its lower half the photo of the original; the left half the top side, the right half the bottom side (seen from below).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Camera boards",
  "group.sensor": "Sensor boards",

  /* A tile's picture: our 3D render of the board, or KiCad's render where the data has no 3D render. {board} is the
   * board's id. */
  "tile.alt3d": "3D render of {board}, top side",
  "tile.altKicad": "KiCad render of {board}, top side",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. */
  "tile.usedWith": "used with {boards}",

  "pairs.title": "Pairs",
  "pairs.text": "Each sensor board plugs into a main board; the pair schematics show the two as one circuit.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "(split variant of {board})",
} as const satisfies NamespaceMessages;
