/**
 * Namespace `boardview`, Deutsch. Translated from ../../locales/en/boardview.ts (keep its comments' meaning; you may
 * translate them): the Boardview tab. Keep as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND, MPN,
 * `.brd` and `.d356`, the key names (Space, Enter, Esc, F, r / R, h / v, 0, /), and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  noData: "In diesem Build gibt es keine Boardview-Daten.",

  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence. */
  "panel.label": "Boardview-Steuerung",
  "panel.view": "Ansicht",
  "panel.viewInSentence": "Ansicht",
  /* The search field (Enter: the key). */
  "search.placeholder": "Bauteil, Netz oder MPN; Enter",
  /* Show: three checkboxes. */
  "show.vias": "Vias",
  "show.other": "die andere Seite, blass",
  "show.labels": "Beschriftungen (Bauteile, Pinnummern)",
  /* Orientation: the rotate buttons' tooltips (R, r: the keys), the flip buttons' names for screen readers, the
   * rotation slider's name for screen readers, the fit button's tooltip (0: the key). */
  "orient.ccwTitle": "drehen (R)",
  "orient.cwTitle": "drehen (r)",
  "orient.flipH": "Links-rechts spiegeln",
  "orient.flipV": "Oben-unten spiegeln",
  "orient.rotationLabel": "Drehung, Grad",
  "zoom.fitTitle": "einpassen (0)",
  /* The colour key (a legend, then one line per colour of the drawing). */
  "key.label": "Farben",
  "key.padTop": "Pad (oben)",
  "key.padBottom": "Pad (unten)",
  "key.noNet": "kein Netz",
  "key.selNet": "ausgewähltes Netz",
  "key.selPart": "ausgewähltes Bauteil / Pad",
  /* The boardview's files (their names are links); `.brd`, `.d356`: file types, kept as they are. */
  "files.label": "Dateien",
  "files.text":
    "Die `.brd` öffnet sich in OpenBoardView, FlexBV und anderen Boardview-Programmen; die `.d356` ist KiCads IPC-D-356-Netzliste der Platine.",
  keys: "Ziehen zum Verschieben, Rad oder Pinch-Geste zum Zoomen. Tasten: Space Seite, 0 einpassen, r / R drehen, h / v spiegeln, + / -, Pfeile, / Suche, Esc aufheben, F Vollbild.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "Boardview von {board}, Oberseite",
  "view.bottom": "Boardview von {board}, Unterseite",
  /* The button on the view that shows the other side (Space: the key): its name for screen readers and its tooltip;
   * its text is the side's word (viewer:side.*). */
  "flip.toBottom": "Unterseite zeigen (Space)",
  "flip.toTop": "Oberseite zeigen (Space)",
  "flip.toBottomTitle": "Unterseite zeigen (Space)",
  "flip.toTopTitle": "Oberseite zeigen (Space)",
  /* The info line: the bottom side as seen (the top: viewer:info.top), then what this view is. */
  "info.bottom": "Ansicht von unten (von unten gesehen, gespiegelt)",
  "info.source": "Boardview der KiCad-Nachzeichnung",
  /* The tooltip of a via under the pointer ({net}: its net, or viewer:noNet); two spaces, as the pads' tooltip. */
  "tip.via": "Via  {net}",

  /* The right panel: its name on its collapsed strip, inside a sentence, and for screen readers. */
  "panel.info": "Info",
  "panel.infoInSentence": "Info",
  "panel.infoLabel": "Boardview-Info",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Netze, die zu „{query}“ passen",
  "found.none": "Nicht gefunden",
  "found.noneText": "Kein Bauteil, Netz oder MPN auf {board} passt zu „{query}“.",
  /* A clicked pad's line over its net: {pad} (U2.A1), its pin's name {name}, <part/> the part's reference (a link). */
  "net.clicked": "angeklickt: Pad {pad} von <part/>",
  "net.clickedName": "angeklickt: Pad {pad} ({name}) von <part/>",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias. */
  "net.counts": "{pads}, {vias}",
  "net.pads": { one: "{count} Pad", other: "{count} Pads" },
  "net.vias": { one: "{count} Via", other: "{count} Vias" },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "oben",
  "side.bottomShort": "unten",
  /* A part: after its reference when it is not fitted; its rows (value, order code); the side with "(bedrahtet)"
   * ({side}: viewer:side.*); the pins table's heading. */
  "part.dnp": "(nicht bestückt)",
  "part.value": "Wert",
  "part.orderCode": "Bestellcode",
  "part.sideTht": "{side} (bedrahtet)",
  "part.pins": "Pins",
  /* A net or part the link asked for that this board lacks ({net}, {part}: as asked). */
  "notHere.net": "Nicht auf dieser Platine: Netz {net}.",
  "notHere.part": "Nicht auf dieser Platine: Bauteil {part}.",
  /* Nothing selected: the help, then the board's size. */
  hint:
    "Klicken Sie auf ein Pad oder Via: sein Netz (seine Pads auf der anderen Seite erscheinen als gestrichelte Ringe). Klicken Sie auf ein Bauteil: seine Daten und Pins. Die Ansicht von unten ist von unten gesehen (links-rechts gespiegelt). Darüberfahren: was unter dem Zeiger liegt.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": { one: "{count} Netz", other: "{count} Netze" },
  "count.vias": { one: "{count} Via", other: "{count} Vias" },
} satisfies Translation<"boardview", "de">;
