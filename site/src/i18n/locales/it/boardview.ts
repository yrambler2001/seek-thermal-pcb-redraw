/**
 * Namespace `boardview`, Italiano (it). Translated from ../../locales/en/boardview.ts (keep its comments' meaning; you
 * may translate them): the Boardview tab. Kept as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND,
 * MPN, `.brd` and `.d356`, the key names (Space, Enter, Esc, F, r / R, h / v, 0, /), what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  noData: "Nessun dato boardview in questa build.",

  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence. */
  "panel.label": "Comandi del Boardview",
  "panel.view": "Vista",
  "panel.viewInSentence": "vista",
  /* The search field (Enter: the key). */
  "search.placeholder": "parte, collegamento, MPN; Enter",
  /* Show: three checkboxes. */
  "show.vias": "via",
  "show.other": "l’altro lato, attenuato",
  "show.labels": "etichette (componenti, numeri di pin)",
  /* Orientation: the rotate buttons' tooltips, the flip buttons' names, the rotation slider's name, the fit tooltip. */
  "orient.ccwTitle": "ruota (R)",
  "orient.cwTitle": "ruota (r)",
  "orient.flipH": "Capovolgi sinistra-destra",
  "orient.flipV": "Capovolgi sopra-sotto",
  "orient.rotationLabel": "Rotazione, gradi",
  "zoom.fitTitle": "adatta (0)",
  /* The colour key (a legend, then one line per colour of the drawing). */
  "key.label": "Colori",
  "key.padTop": "piazzola (superiore)",
  "key.padBottom": "piazzola (inferiore)",
  "key.noNet": "nessun collegamento",
  "key.selNet": "collegamento selezionato",
  "key.selPart": "componente / piazzola selezionati",
  /* The boardview's files (their names are links). */
  "files.label": "File",
  "files.text":
    "Il `.brd` si apre in OpenBoardView, FlexBV e altri visualizzatori boardview; il `.d356` è la netlist IPC-D-356 della scheda esportata da KiCad.",
  keys: "Trascina per spostare, rotellina o pizzico per lo zoom. Tasti: Space lato, 0 adatta, r / R ruota, h / v capovolgi, + / -, frecce, / cerca, Esc deseleziona, F schermo intero.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "Boardview di {board}, lato superiore",
  "view.bottom": "Boardview di {board}, lato inferiore",
  /* The button on the view that shows the other side (Space: the key): its name and its tooltip. */
  "flip.toBottom": "Mostra il lato inferiore (Space)",
  "flip.toTop": "Mostra il lato superiore (Space)",
  "flip.toBottomTitle": "mostra il lato inferiore (Space)",
  "flip.toTopTitle": "mostra il lato superiore (Space)",
  /* The info line: the bottom side as seen, then what this view is. */
  "info.bottom": "vista dal basso (da sotto, speculare)",
  "info.source": "boardview del ridisegno KiCad",
  /* The tooltip of a via under the pointer ({net}: its net); two spaces, as the pads' tooltip. */
  "tip.via": "via  {net}",

  /* The right panel: its name on its collapsed strip, inside a sentence, and for screen readers. */
  "panel.info": "Info",
  "panel.infoInSentence": "info",
  "panel.infoLabel": "Info del Boardview",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Collegamenti corrispondenti a «{query}»",
  "found.none": "Non trovato",
  "found.noneText": "Nessun componente, collegamento o MPN di {board} corrisponde a «{query}».",
  /* A clicked pad's line over its net: {pad} (U2.A1), {name} its pin's name, <part/> the part's reference (a link). */
  "net.clicked": "cliccata: piazzola {pad} di <part/>",
  "net.clickedName": "cliccata: piazzola {pad} ({name}) di <part/>",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias (the real forms here). */
  "net.counts": "{pads}, {vias}",
  "net.pads": { one: "{count} piazzola", many: "{count} di piazzole", other: "{count} piazzole" },
  "net.vias": { one: "{count} via", many: "{count} di via", other: "{count} via" },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "sup.",
  "side.bottomShort": "inf.",
  /* A part: after its reference when not fitted; its rows; the side with "(through-hole)"; the pins table's heading. */
  "part.dnp": "(non montato)",
  "part.value": "valore",
  "part.orderCode": "codice d’ordine",
  "part.sideTht": "{side} (foro passante)",
  "part.pins": "pin",
  /* A net or part the link asked for that this board lacks. */
  "notHere.net": "Non presente su questa scheda: collegamento {net}.",
  "notHere.part": "Non presente su questa scheda: componente {part}.",
  /* Nothing selected: the help, then the board's size. */
  hint:
    "Fai clic su una piazzola o una via: il suo collegamento (le sue piazzole sull’altro lato appaiono come anelli tratteggiati). Fai clic su un componente: i suoi dati e i pin. La vista dal basso è vista da sotto (speculare sinistra-destra). Passa il puntatore: ciò che c’è sotto.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": { one: "{count} collegamento", many: "{count} di collegamenti", other: "{count} collegamenti" },
  "count.vias": { one: "{count} via", many: "{count} di via", other: "{count} via" },
} satisfies Translation<"boardview", "it">;
