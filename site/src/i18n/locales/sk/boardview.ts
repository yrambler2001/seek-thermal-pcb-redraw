/** Namespace `boardview`, Slovak (slovenčina). Translated from ../../locales/en/boardview.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The Boardview tab. Kept as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND, MPN, `.brd` and
 * `.d356`, the key names (Space, Enter, Esc, F, r / R, h / v, 0, /), and what arrives as params. A net is "spoj"
 * (KiCad sk). */
export default {
  noData: "V tomto zostavení nie sú údaje boardview.",

  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence (the tooltip
   * "zobraziť panel {name}", common:panel.*; a panel's name keeps its capital there). */
  "panel.label": "Ovládanie Boardview",
  "panel.view": "Zobrazenie",
  "panel.viewInSentence": "Zobrazenie",
  /* The search field (Enter: the key). */
  "search.placeholder": "súčiastka, spoj alebo MPN; Enter",
  /* Show: three checkboxes. */
  "show.vias": "prekovy",
  "show.other": "druhá strana, slabo",
  "show.labels": "popisy (súčiastky, čísla vývodov)",
  /* Orientation: the rotate buttons' tooltips (R, r: the keys), the flip buttons' names for screen readers, the
   * rotation slider's name for screen readers, the fit button's tooltip (0: the key). */
  "orient.ccwTitle": "otočiť (R)",
  "orient.cwTitle": "otočiť (r)",
  "orient.flipH": "Prevrátiť zľava doprava",
  "orient.flipV": "Prevrátiť zhora nadol",
  "orient.rotationLabel": "Otočenie, stupne",
  "zoom.fitTitle": "celá doska (0)",
  /* The colour key (a legend, then one line per colour of the drawing). */
  "key.label": "Farby",
  "key.padTop": "plôška (horná)",
  "key.padBottom": "plôška (spodná)",
  "key.noNet": "žiadny spoj",
  "key.selNet": "vybraný spoj",
  "key.selPart": "vybraná súčiastka / plôška",
  /* The boardview's files (their names are links); `.brd`, `.d356`: file types, kept as they are. */
  "files.label": "Súbory",
  "files.text":
    "Súbor `.brd` sa otvorí v OpenBoardView, FlexBV a ďalších prehliadačoch boardview; `.d356` je netlist IPC-D-356 dosky z KiCadu.",
  keys: "Ťahaním posuniete, kolieskom alebo stiahnutím prstov zoomujete. Klávesy: Space strana, 0 celá doska, r / R otočenie, h / v prevrátenie, + / -, šípky, / hľadanie, Esc zrušiť, F celá obrazovka.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "Boardview dosky {board}, horná strana",
  "view.bottom": "Boardview dosky {board}, spodná strana",
  /* The button on the view that shows the other side (Space: the key): its name for screen readers and its tooltip;
   * its text is the side's word (viewer:side.*). */
  "flip.toBottom": "Zobraziť spodnú stranu (Space)",
  "flip.toTop": "Zobraziť hornú stranu (Space)",
  "flip.toBottomTitle": "zobraziť spodnú stranu (Space)",
  "flip.toTopTitle": "zobraziť hornú stranu (Space)",
  /* The info line: the bottom side as seen (the top: viewer:info.top), then what this view is. */
  "info.bottom": "spodná strana (pri pohľade zdola, zrkadlovo)",
  "info.source": "boardview prekreslenia v KiCade",
  /* The tooltip of a via under the pointer ({net}: its net, or viewer:noNet); two spaces, as the pads' tooltip. */
  "tip.via": "prekov  {net}",

  /* The right panel: its name on its collapsed strip, inside a sentence, and for screen readers. */
  "panel.info": "Info",
  "panel.infoInSentence": "Info",
  "panel.infoLabel": "Informácie Boardview",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Spoje zodpovedajúce „{query}“",
  "found.none": "Nenájdené",
  "found.noneText": "Na doske {board} „{query}“ nezodpovedá žiadna súčiastka, spoj ani MPN.",
  /* A clicked pad's line over its net: {pad} (U2.A1), its pin's name {name} (when known), <part/> the part's reference
   * (a link). */
  "net.clicked": "kliknuté: plôška {pad} súčiastky <part/>",
  "net.clickedName": "kliknuté: plôška {pad} ({name}) súčiastky <part/>",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias. English writes "(s)" for every count;
   * Slovak gives its real forms. */
  "net.counts": "{pads}, {vias}",
  "net.pads": {
    one: "{count} plôška",
    few: "{count} plôšky",
    many: "{count} plôšky",
    other: "{count} plôšok",
  },
  "net.vias": {
    one: "{count} prekov",
    few: "{count} prekovy",
    many: "{count} prekovu",
    other: "{count} prekovov",
  },
  /* The net's parts table: the part's side, short (KiCad sk "Navrchu" / "Naspodu"). */
  "side.topShort": "hore",
  "side.bottomShort": "dole",
  /* A part: after its reference when it is not fitted; its rows (value, order code: the maker and the part number);
   * the side with "(priechodná)" ({side}: viewer:side.*); the pins table's heading. */
  "part.dnp": "(neosadené)",
  "part.value": "hodnota",
  "part.orderCode": "objednávací kód",
  "part.sideTht": "{side} (priechodná)",
  "part.pins": "vývody",
  /* A net or part the link asked for that this board lacks ({net}, {part}: as asked). */
  "notHere.net": "Na tejto doske nie je: spoj {net}.",
  "notHere.part": "Na tejto doske nie je: súčiastka {part}.",
  /* Nothing selected: the help, then the board's size ({parts} common:count.parts, {pads} common:count.pads, {nets}
   * boardview:count.nets, {vias} boardview:count.vias). */
  hint:
    "Kliknutím na plôšku alebo prekov zobrazíte ich spoj (plôšky spoja na druhej strane sa ukážu ako čiarkované krúžky). Kliknutím na súčiastku zobrazíte jej údaje a vývody. Spodná strana je zobrazená zdola (zrkadlovo zľava doprava). Ukázanie myšou: čo je pod ukazovateľom.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": {
    one: "{count} spoj",
    few: "{count} spoje",
    many: "{count} spoja",
    other: "{count} spojov",
  },
  "count.vias": {
    one: "{count} prekov",
    few: "{count} prekovy",
    many: "{count} prekovu",
    other: "{count} prekovov",
  },
} satisfies Translation<"boardview", "sk">;
