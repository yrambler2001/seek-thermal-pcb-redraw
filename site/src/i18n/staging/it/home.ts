/** Namespace `home`, Italiano (it). Translated from ../../locales/en/home.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  "intro.title": "Ridisegni in KiCad di nove schede Seek Thermal",
  "intro.text":
    "Quattro schede della termocamera (principali) e cinque schede sensore, ciascuna ridisegnata in KiCad 10 a partire da fotografie dell’originale, strato per strato: rame, contorno, fori, maschera di saldatura, serigrafia e netlist. Guarda ogni strato come lo disegna KiCad e come è stato fotografato, il modello 3D, il boardview e lo schema; i file sono nella versione pubblicata.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Posiziona il puntatore sull’immagine di un riquadro: la metà superiore mostra il ridisegno, quella inferiore la foto dell’originale; la metà sinistra il lato superiore, quella destra il lato inferiore (visto da sotto).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Schede della termocamera",
  "group.sensor": "Schede sensore",

  /* A tile's picture: our 3D render of the board, or KiCad's render. {board} is the board's id. */
  "tile.alt3d": "Rendering 3D di {board}, lato superiore",
  "tile.altKicad": "Rendering di KiCad di {board}, lato superiore",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. Said of a board (la scheda: feminine). */
  "tile.usedWith": "usata con {boards}",

  "pairs.title": "Coppie",
  "pairs.text":
    "Ogni scheda sensore si collega a una scheda principale; gli schemi delle coppie mostrano le due come un unico circuito.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "(variante divisa di {board})",
} satisfies Translation<"home", "it">;
