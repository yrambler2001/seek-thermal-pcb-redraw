/** Namespace `home`, Español (es). Translated from ../../locales/en/home.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  "intro.title": "Redibujos en KiCad de nueve placas de Seek Thermal",
  "intro.text":
    "Cuatro placas de cámara (principales) y cinco placas de sensor, cada una redibujada en KiCad 10 a partir de fotografías del original, capa por capa: cobre, contorno, orificios, máscara de soldadura, serigrafía y lista de redes. Mira cada capa tal como la dibuja KiCad y tal como se fotografió, el modelo 3D, el boardview y el esquema; los archivos están en la versión publicada.",
  /* Said only where a mouse or a pen can hover (not on touch screens): each tile's picture has four invisible zones. */
  "intro.hover":
    "Apunta a la imagen de una tarjeta: su mitad superior muestra el redibujo y la inferior, la foto del original; la mitad izquierda, la cara superior, y la derecha, la cara inferior (vista desde abajo).",
  /* The intro with the hover sentence after it: {text} is intro.text, {hover} intro.hover. */
  "intro.withHover": "{text} {hover}",

  "group.camera": "Placas de cámara",
  "group.sensor": "Placas de sensor",

  /* A tile's picture: our 3D render of the board, or KiCad's render. {board} is the board's id. */
  "tile.alt3d": "Renderizado 3D de {board}, cara superior",
  "tile.altKicad": "Renderizado de KiCad de {board}, cara superior",
  /* A tile's facts: {layers} is common:count.copperLayers, {size} common:size.mm, {parts} common:count.parts. */
  "tile.facts": "{layers}, {size}, {parts}",
  /* {boards}: board ids, joined with common:list.comma. Said of a board (la placa: feminine). */
  "tile.usedWith": "usada con {boards}",

  "pairs.title": "Pares",
  "pairs.text":
    "Cada placa de sensor se conecta a una placa principal; los esquemas de los pares muestran las dos como un solo circuito.",
  /* After a pair's link: {board} is the complete board (one board in the original camera) the pair splits in two. */
  "pairs.splitOf": "(variante dividida de {board})",
} satisfies Translation<"home", "es">;
