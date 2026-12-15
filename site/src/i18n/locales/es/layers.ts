/**
 * Namespace `layers`, Español (es). Translated from ../../locales/en/layers.ts (keep its comments' meaning; you may
 * translate them): the Layers tab and its fallback without WebGL 2. Kept as they are: KiCad, Fab, MPN, mil, the key
 * names (Enter, Space, Esc, F, r / R, h / v, [ ], /), the layer and photo names (F.Cu, In1.Cu, X-ray 1 … 4), what
 * arrives as params. Boardview: the tab's name.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers, then its name on its collapsed strip and inside a sentence. */
  "panel.label": "Capas y visualización",
  "panel.layers": "Capas",
  "panel.layersInSentence": "capas",
  /* The panel's groups of layers (legends). "Rayos X" and "Fotos" are named in board:photos.text too. */
  "group.copper": "Cobre",
  "group.mask": "Máscara de soldadura",
  "group.silk": "Serigrafía",
  "group.xray": "Rayos X",
  "group.photos": "Fotos",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Solo dibujo",
  /* After a layer's name: one letter each for what the entry has, F a photo (foto), D KiCad's drawing (dibujo). */
  "avail.photo": "F",
  "avail.render": "D",
  /* The fallback viewer: an entry's tooltip, and the view's name for screen readers. */
  "what.photo": "foto",
  "what.drawing": "dibujo de KiCad",
  "what.photoPlusDrawing": "foto + dibujo de KiCad",
  "what.photoAndDrawing": "foto y dibujo de KiCad",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. {layer}: its name. */
  "extra.label": "dibujar también {layer}",
  "extra.title": "dibujar también esta capa",

  /* What the view shows (three buttons); the swipe line's two sides use photo and KiCad too. */
  "mode.photo": "foto",
  "mode.both": "ambos",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "opacidad de KiCad {pct} %",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "línea divisoria (foto | KiCad)",
  "swipe.handle": "Línea divisoria: arrastrar",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "contornos de los componentes",
  "outlines.title":
    "el cuerpo de cada componente (su dibujo Fab; si no, su área de exclusión; si no, el rectángulo de sus pads: como en Boardview)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. */
  "search.placeholder": "componente, MPN o red; Enter",
  "search.miss": "Nada en {board} coincide con «{query}».",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm), a copper zone. */
  "tip.via": "vía · {net}",
  "tip.track": "pista {width} mm · {net} · {layer}",
  "tip.zone": "zona · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 es la radiografía sin procesar de toda la placa (todas las capas a la vez; el cobre y las vías, oscuros), la foto de las capas internas; 2-4 son sus renderizados (2 contraste global, cobre oscuro; 3 + detalle local; 4 solo el detalle local, cobre más claro).",
  "help.inner":
    "Fotos de las capas internas: el dibujo del cobre coincide; los taladros quedan a ~2-3 mil (milésimas de pulgada) de las vías dibujadas (el desfase de las capas internas del fabricante del original).",
  keys:
    "Pasar el puntero: lo que hay debajo; clic en un pad / una pista / una vía / una zona: su red en todas las capas de cobre; clic en un componente: sus pines. Teclas: flechas, + / -, 0, Space cara, r / R, h / v, [ ], / buscar, Esc, F pantalla completa.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint":
    "Haz clic en un pad, una pista, una vía o una zona para ver su red, o en un componente para ver sus pines. Busca por componente, MPN o red.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "nombrada en el esquema: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; cobre en {layers}.",
  /* English writes these two in the plural also for one: the real forms here. */
  "count.pads": { one: "{count} pad", many: "{count} de pads", other: "{count} pads" },
  "count.vias": { one: "{count} vía", many: "{count} de vías", other: "{count} vías" },

  /* The fallback viewer (no WebGL 2). {bottom}: the "inferior" button's word (viewer:side.bottom). */
  "fallback.rotateLeft": "girar a la izquierda (R)",
  "fallback.rotateRight": "girar a la derecha (r)",
  "fallback.help.xray":
    "Las capas internas de las placas de sensor no se pudieron fotografiar: su foto es una radiografía de toda la placa (todas las capas a la vez). X-ray 1 es la imagen sin procesar (la foto de las capas internas; el cobre y las vías, oscuros), 2-4 son sus renderizados (2: una curva de contraste global, cobre oscuro; 3: con el detalle local añadido; 4: solo el detalle local, cobre más claro que su entorno). El cobre interno se leyó a partir de ellas.",
  "fallback.help.photos":
    "Una foto del original sola, alineada con la placa (sin dibujo de KiCad). Las fotos se guardan en vista superior: las fotos de la cara inferior aparecen reflejadas; usa «{bottom}» para verlas como desde abajo.",
  "fallback.help.inner":
    "Las capas internas se fotografiaron tras desbastar la placa. El dibujo del cobre coincide; en estas fotos los taladros quedan a ~2-3 mil (milésimas de pulgada) de las vías dibujadas (el desfase de las capas internas del fabricante de la placa original).",
  "fallback.help.bottom":
    "Todas las fotos se guardan en vista superior: una capa inferior aparece reflejada. Usa «{bottom}» para verla como desde abajo.",
  "fallback.keys":
    "Arrastrar = desplazar, rueda / pellizco = zoom, teclas: flechas, + / -, 0 ajustar, Space cara, r / R girar, h / v voltear, [ ] capa, F pantalla completa.",
} satisfies Translation<"layers", "es">;
