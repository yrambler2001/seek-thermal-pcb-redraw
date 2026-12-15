/**
 * Namespace `boardview`, Português europeu (pt). Translated from ../../locales/en/boardview.ts (keep its comments'
 * meaning; you may translate them): the Boardview tab. Kept as they are: Boardview, KiCad, OpenBoardView, FlexBV,
 * IPC-D-356, GND, MPN, `.brd` and `.d356`, the key names (Space, Enter, Esc, F, r / R, h / v, 0, /), what arrives as
 * params.
 */
import type { Translation } from "../../types";

export default {
  noData: "Não há dados de boardview nesta compilação.",

  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence. */
  "panel.label": "Controlos do Boardview",
  "panel.view": "Vista",
  "panel.viewInSentence": "vista",
  /* The search field (Enter: the key). */
  "search.placeholder": "componente, rede, MPN; Enter",
  /* Show: three checkboxes. */
  "show.vias": "vias",
  "show.other": "a outra face, esbatida",
  "show.labels": "etiquetas (componentes, números de pino)",
  /* Orientation: the rotate buttons' tooltips, the flip buttons' names, the rotation slider's name, the fit tooltip. */
  "orient.ccwTitle": "rodar (R)",
  "orient.cwTitle": "rodar (r)",
  "orient.flipH": "Inverter esquerda-direita",
  "orient.flipV": "Inverter cima-baixo",
  "orient.rotationLabel": "Rotação, graus",
  "zoom.fitTitle": "ajustar (0)",
  /* The colour key (a legend, then one line per colour of the drawing). */
  "key.label": "Cores",
  "key.padTop": "ilha (superior)",
  "key.padBottom": "ilha (inferior)",
  "key.noNet": "sem rede",
  "key.selNet": "rede selecionada",
  "key.selPart": "componente / ilha selecionados",
  /* The boardview's files (their names are links). */
  "files.label": "Ficheiros",
  "files.text":
    "O `.brd` abre no OpenBoardView, no FlexBV e noutros visualizadores de boardview; o `.d356` é a netlist IPC-D-356 da placa exportada pelo KiCad.",
  keys: "Arraste para deslocar, roda ou pinça para o zoom. Teclas: Space face, 0 ajustar, r / R rodar, h / v inverter, + / -, setas, / procurar, Esc desmarcar, F ecrã inteiro.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "Boardview de {board}, face superior",
  "view.bottom": "Boardview de {board}, face inferior",
  /* The button on the view that shows the other side (Space: the key): its name and its tooltip. */
  "flip.toBottom": "Mostrar a face inferior (Space)",
  "flip.toTop": "Mostrar a face superior (Space)",
  "flip.toBottomTitle": "mostrar a face inferior (Space)",
  "flip.toTopTitle": "mostrar a face superior (Space)",
  /* The info line: the bottom side as seen, then what this view is. */
  "info.bottom": "vista inferior (de baixo, espelhada)",
  "info.source": "boardview do redesenho do KiCad",
  /* The tooltip of a via under the pointer ({net}: its net); two spaces, as the pads' tooltip. */
  "tip.via": "via  {net}",

  /* The right panel: its name on its collapsed strip, inside a sentence, and for screen readers. */
  "panel.info": "Informação",
  "panel.infoInSentence": "informação",
  "panel.infoLabel": "Informação do Boardview",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Redes que correspondem a «{query}»",
  "found.none": "Não encontrado",
  "found.noneText": "Nenhum componente, rede ou MPN de {board} corresponde a «{query}».",
  /* A clicked pad's line over its net: {pad} (U2.A1), {name} its pin's name, <part/> the part's reference (a link). */
  "net.clicked": "clicada: ilha {pad} de <part/>",
  "net.clickedName": "clicada: ilha {pad} ({name}) de <part/>",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias (the real forms here). */
  "net.counts": "{pads}, {vias}",
  "net.pads": { one: "{count} ilha", many: "{count} de ilhas", other: "{count} ilhas" },
  "net.vias": { one: "{count} via", many: "{count} de vias", other: "{count} vias" },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "sup.",
  "side.bottomShort": "inf.",
  /* A part: after its reference when not fitted; its rows; the side with "(through-hole)"; the pins table's heading. */
  "part.dnp": "(não montado)",
  "part.value": "valor",
  "part.orderCode": "código de encomenda",
  "part.sideTht": "{side} (furo passante)",
  "part.pins": "pinos",
  /* A net or part the link asked for that this board lacks. */
  "notHere.net": "Não está nesta placa: rede {net}.",
  "notHere.part": "Não está nesta placa: componente {part}.",
  /* Nothing selected: the help, then the board's size. */
  hint:
    "Clique numa ilha ou via: a sua rede (as suas ilhas na outra face aparecem como anéis tracejados). Clique num componente: os seus dados e pinos. A vista inferior é vista de baixo (espelhada da esquerda para a direita). Passe o ponteiro: o que está por baixo.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": { one: "{count} rede", many: "{count} de redes", other: "{count} redes" },
  "count.vias": { one: "{count} via", many: "{count} de vias", other: "{count} vias" },
} satisfies Translation<"boardview", "pt">;
