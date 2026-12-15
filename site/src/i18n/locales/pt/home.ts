/** Namespace `home`, Português europeu (pt). Translated from ../../locales/en/home.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  "intro.title": "Redesenhos em KiCad de nove placas da Seek Thermal",
  "intro.text":
    "Quatro placas de câmara (principais) e cinco placas de sensor, cada uma redesenhada no KiCad 10 a partir de fotografias do original, camada a camada: cobre, contorno, furos, máscara de solda, serigrafia e netlist. Veja cada camada tal como o KiCad a desenha e tal como foi fotografada, o modelo 3D, o boardview e o esquema; os ficheiros estão na versão publicada.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Aponte para a imagem de um mosaico: a metade de cima mostra o redesenho, a de baixo a fotografia do original; a metade esquerda a face superior, a direita a face inferior (vista de baixo).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Placas de câmara",
  "group.sensor": "Placas de sensor",

  /* A tile's picture: our 3D render of the board, or KiCad's render. {board} is the board's id. */
  "tile.alt3d": "Renderização 3D de {board}, face superior",
  "tile.altKicad": "Renderização do KiCad de {board}, face superior",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. Said of a board (a placa: feminine). */
  "tile.usedWith": "usada com {boards}",

  "pairs.title": "Pares",
  "pairs.text":
    "Cada placa de sensor liga-se a uma placa principal; os esquemas dos pares mostram as duas como um só circuito.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "(variante dividida de {board})",
} satisfies Translation<"home", "pt">;
