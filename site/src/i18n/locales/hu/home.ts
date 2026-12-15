/** Namespace `home`, magyar. Translated from ../../locales/en/home.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  "intro.title": "Kilenc Seek Thermal panel KiCad-újrarajzolása",
  "intro.text":
    "Négy kamerapanel (főpanel) és öt érzékelőpanel, mindegyik KiCad 10-ben újrarajzolva az eredeti fényképei alapján, rétegről rétegre: réz, körvonal, furatok, forrasztásgátló maszk, szitanyomat és hálózatlista. Nézze meg az egyes rétegeket úgy, ahogy a KiCad rajzolja őket, és úgy, ahogy lefényképezték őket, továbbá a 3D-modellt, a Boardview nézetet és a kapcsolási rajzot; a fájlok a kiadásban vannak.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Mutasson egy csempe képére: a felső fele az újrarajzolást, az alsó fele az eredeti fényképét mutatja; a bal fele a felső oldalt, a jobb fele az alsó oldalt (alulról nézve).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Kamerapanelek",
  "group.sensor": "Érzékelőpanelek",

  /* A tile's picture: our 3D render of the board, or KiCad's render where the data has no 3D render. {board} is the
   * board's id (no article or suffix on it: it comes after a colon). */
  "tile.alt3d": "3D-renderkép: {board}, felső oldal",
  "tile.altKicad": "KiCad-renderkép: {board}, felső oldal",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. */
  "tile.usedWith": "ezekkel használatos: {boards}",

  "pairs.title": "Párok",
  "pairs.text": "Minden érzékelőpanel egy főpanelbe csatlakozik; a párok kapcsolási rajzai a kettőt egyetlen áramkörként mutatják.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "({board} kettéosztott változata)",
} satisfies Translation<"home", "hu">;
