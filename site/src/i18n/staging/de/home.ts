/** Namespace `home`, Deutsch. Translated from ../../locales/en/home.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  "intro.title": "KiCad-Nachzeichnungen von neun Seek-Thermal-Platinen",
  "intro.text":
    "Vier Kameraplatinen (Hauptplatinen) und fünf Sensorplatinen, jede in KiCad 10 nach Fotos des Originals nachgezeichnet, Lage für Lage: Kupfer, Umriss, Bohrungen, Lötstopplack, Bestückungsdruck und Netzliste. Sehen Sie sich jede Lage an, wie KiCad sie zeichnet und wie sie fotografiert wurde, dazu das 3D-Modell, das Boardview und den Schaltplan; die Dateien liegen im Release.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Zeigen Sie auf das Bild einer Kachel: Die obere Hälfte zeigt die Nachzeichnung, die untere das Foto des Originals; die linke Hälfte die Oberseite, die rechte die Unterseite (von unten gesehen).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Kameraplatinen",
  "group.sensor": "Sensorplatinen",

  /* A tile's picture: our 3D render of the board, or KiCad's render where the data has no 3D render. {board} is the
   * board's id. */
  "tile.alt3d": "3D-Rendering von {board}, Oberseite",
  "tile.altKicad": "KiCad-Rendering von {board}, Oberseite",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. */
  "tile.usedWith": "verwendet mit {boards}",

  "pairs.title": "Paare",
  "pairs.text": "Jede Sensorplatine wird in eine Hauptplatine gesteckt; die Schaltpläne der Paare zeigen beide als eine Schaltung.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "(geteilte Variante von {board})",
} satisfies Translation<"home", "de">;
