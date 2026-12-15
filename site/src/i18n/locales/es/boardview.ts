/**
 * Namespace `boardview`, Español (es). Translated from ../../locales/en/boardview.ts (keep its comments' meaning; you
 * may translate them): the Boardview tab. Kept as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND,
 * MPN, `.brd` and `.d356`, the key names (Space, Enter, Esc, F, r / R, h / v, 0, /), what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  noData: "No hay datos de boardview en esta compilación.",

  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence. */
  "panel.label": "Controles de Boardview",
  "panel.view": "Vista",
  "panel.viewInSentence": "vista",
  /* The search field (Enter: the key). */
  "search.placeholder": "componente, red o MPN; Enter",
  /* Show: three checkboxes. */
  "show.vias": "vías",
  "show.other": "la otra cara, tenue",
  "show.labels": "etiquetas (componentes, números de pin)",
  /* Orientation: the rotate buttons' tooltips, the flip buttons' names, the rotation slider's name, the fit tooltip. */
  "orient.ccwTitle": "girar (R)",
  "orient.cwTitle": "girar (r)",
  "orient.flipH": "Voltear izquierda-derecha",
  "orient.flipV": "Voltear arriba-abajo",
  "orient.rotationLabel": "Rotación, grados",
  "zoom.fitTitle": "ajustar (0)",
  /* The colour key (a legend, then one line per colour of the drawing). */
  "key.label": "Colores",
  "key.padTop": "pad (superior)",
  "key.padBottom": "pad (inferior)",
  "key.noNet": "sin red",
  "key.selNet": "red seleccionada",
  "key.selPart": "componente / pad seleccionado",
  /* The boardview's files (their names are links). */
  "files.label": "Archivos",
  "files.text":
    "El `.brd` se abre en OpenBoardView, FlexBV y otros visores de boardview; el `.d356` es la lista de redes IPC-D-356 de la placa exportada por KiCad.",
  keys: "Arrastra para desplazar; rueda o pellizco para el zoom. Teclas: Space cara, 0 ajustar, r / R girar, h / v voltear, + / -, flechas, / buscar, Esc deseleccionar, F pantalla completa.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "Boardview de {board}, cara superior",
  "view.bottom": "Boardview de {board}, cara inferior",
  /* The button on the view that shows the other side (Space: the key): its name and its tooltip. */
  "flip.toBottom": "Mostrar la cara inferior (Space)",
  "flip.toTop": "Mostrar la cara superior (Space)",
  "flip.toBottomTitle": "mostrar la cara inferior (Space)",
  "flip.toTopTitle": "mostrar la cara superior (Space)",
  /* The info line: the bottom side as seen, then what this view is. */
  "info.bottom": "vista inferior (desde abajo, reflejada)",
  "info.source": "boardview del redibujo de KiCad",
  /* The tooltip of a via under the pointer ({net}: its net); two spaces, as the pads' tooltip. */
  "tip.via": "vía  {net}",

  /* The right panel: its name on its collapsed strip, inside a sentence, and for screen readers. */
  "panel.info": "Información",
  "panel.infoInSentence": "información",
  "panel.infoLabel": "Información de Boardview",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Redes que coinciden con «{query}»",
  "found.none": "No encontrado",
  "found.noneText": "Ningún componente, red o MPN de {board} coincide con «{query}».",
  /* A clicked pad's line over its net: {pad} (U2.A1), {name} its pin's name, <part/> the part's reference (a link). */
  "net.clicked": "pulsado: pad {pad} de <part/>",
  "net.clickedName": "pulsado: pad {pad} ({name}) de <part/>",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias (the real forms here). */
  "net.counts": "{pads}, {vias}",
  "net.pads": { one: "{count} pad", many: "{count} de pads", other: "{count} pads" },
  "net.vias": { one: "{count} vía", many: "{count} de vías", other: "{count} vías" },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "sup.",
  "side.bottomShort": "inf.",
  /* A part: after its reference when not fitted; its rows; the side with "(through-hole)"; the pins table's heading. */
  "part.dnp": "(no montado)",
  "part.value": "valor",
  "part.orderCode": "código de pedido",
  "part.sideTht": "{side} (pasante)",
  "part.pins": "pines",
  /* A net or part the link asked for that this board lacks. */
  "notHere.net": "No está en esta placa: red {net}.",
  "notHere.part": "No está en esta placa: componente {part}.",
  /* Nothing selected: the help, then the board's size. */
  hint:
    "Haz clic en un pad o una vía: su red (sus pads de la otra cara se ven como anillos discontinuos). Haz clic en un componente: sus datos y pines. La vista inferior se ve desde abajo (reflejada de izquierda a derecha). Pasa el puntero: lo que hay debajo.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": { one: "{count} red", many: "{count} de redes", other: "{count} redes" },
  "count.vias": { one: "{count} vía", many: "{count} de vías", other: "{count} vías" },
} satisfies Translation<"boardview", "es">;
