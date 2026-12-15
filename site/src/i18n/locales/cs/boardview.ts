/** Namespace `boardview`, Czech (čeština). Translated from ../../locales/en/boardview.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The Boardview tab. Kept as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND, MPN, `.brd` and
 * `.d356`, the key names (Space, Enter, Esc, F, r / R, h / v, 0, /), and what arrives as params. */
export default {
  noData: "V tomto sestavení nejsou data boardview.",

  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence (the tooltip
   * "zobrazit panel {name}", common:panel.*; a panel's name keeps its capital there). */
  "panel.label": "Ovládání Boardview",
  "panel.view": "Zobrazení",
  "panel.viewInSentence": "Zobrazení",
  /* The search field (Enter: the key). */
  "search.placeholder": "součástka, síť nebo MPN; Enter",
  /* Show: three checkboxes. */
  "show.vias": "prokovy",
  "show.other": "druhá strana, slabě",
  "show.labels": "popisky (součástky, čísla vývodů)",
  /* Orientation: the rotate buttons' tooltips (R, r: the keys), the flip buttons' names for screen readers, the
   * rotation slider's name for screen readers, the fit button's tooltip (0: the key). */
  "orient.ccwTitle": "otočit (R)",
  "orient.cwTitle": "otočit (r)",
  "orient.flipH": "Převrátit zleva doprava",
  "orient.flipV": "Převrátit shora dolů",
  "orient.rotationLabel": "Otočení, stupně",
  "zoom.fitTitle": "celá deska (0)",
  /* The colour key (a legend, then one line per colour of the drawing). */
  "key.label": "Barvy",
  "key.padTop": "ploška (horní)",
  "key.padBottom": "ploška (spodní)",
  "key.noNet": "žádná síť",
  "key.selNet": "vybraná síť",
  "key.selPart": "vybraná součástka / ploška",
  /* The boardview's files (their names are links); `.brd`, `.d356`: file types, kept as they are. */
  "files.label": "Soubory",
  "files.text":
    "Soubor `.brd` se otevře v OpenBoardView, FlexBV a dalších prohlížečích boardview; `.d356` je netlist IPC-D-356 desky z KiCadu.",
  keys: "Tažením posunete, kolečkem nebo sevřením prstů zoomujete. Klávesy: Space strana, 0 celá deska, r / R otočení, h / v převrácení, + / -, šipky, / hledání, Esc zrušit, F celá obrazovka.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "Boardview desky {board}, horní strana",
  "view.bottom": "Boardview desky {board}, spodní strana",
  /* The button on the view that shows the other side (Space: the key): its name for screen readers and its tooltip;
   * its text is the side's word (viewer:side.*). */
  "flip.toBottom": "Zobrazit spodní stranu (Space)",
  "flip.toTop": "Zobrazit horní stranu (Space)",
  "flip.toBottomTitle": "zobrazit spodní stranu (Space)",
  "flip.toTopTitle": "zobrazit horní stranu (Space)",
  /* The info line: the bottom side as seen (the top: viewer:info.top), then what this view is. */
  "info.bottom": "spodní strana (při pohledu zespodu, zrcadlově)",
  "info.source": "boardview překreslení v KiCadu",
  /* The tooltip of a via under the pointer ({net}: its net, or viewer:noNet); two spaces, as the pads' tooltip. */
  "tip.via": "prokov  {net}",

  /* The right panel: its name on its collapsed strip, inside a sentence, and for screen readers. */
  "panel.info": "Info",
  "panel.infoInSentence": "Info",
  "panel.infoLabel": "Informace Boardview",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Sítě odpovídající „{query}“",
  "found.none": "Nenalezeno",
  "found.noneText": "Na desce {board} „{query}“ neodpovídá žádná součástka, síť ani MPN.",
  /* A clicked pad's line over its net: {pad} (U2.A1), its pin's name {name} (when known), <part/> the part's reference
   * (a link). */
  "net.clicked": "kliknuto: ploška {pad} součástky <part/>",
  "net.clickedName": "kliknuto: ploška {pad} ({name}) součástky <part/>",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias. English writes "(s)" for every count;
   * Czech gives its real forms. */
  "net.counts": "{pads}, {vias}",
  "net.pads": {
    one: "{count} ploška",
    few: "{count} plošky",
    many: "{count} plošky",
    other: "{count} plošek",
  },
  "net.vias": {
    one: "{count} prokov",
    few: "{count} prokovy",
    many: "{count} prokovu",
    other: "{count} prokovů",
  },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "nahoře",
  "side.bottomShort": "dole",
  /* A part: after its reference when it is not fitted; its rows (value, order code: the maker and the part number);
   * the side with "(průchozí)" ({side}: viewer:side.*); the pins table's heading. */
  "part.dnp": "(neosazeno)",
  "part.value": "hodnota",
  "part.orderCode": "objednací kód",
  "part.sideTht": "{side} (průchozí)",
  "part.pins": "vývody",
  /* A net or part the link asked for that this board lacks ({net}, {part}: as asked). */
  "notHere.net": "Na této desce není: síť {net}.",
  "notHere.part": "Na této desce není: součástka {part}.",
  /* Nothing selected: the help, then the board's size ({parts} common:count.parts, {pads} common:count.pads, {nets}
   * boardview:count.nets, {vias} boardview:count.vias). */
  hint:
    "Kliknutím na plošku nebo prokov zobrazíte jejich síť (plošky sítě na druhé straně se ukážou jako čárkované kroužky). Kliknutím na součástku zobrazíte její údaje a vývody. Spodní strana je zobrazena zespodu (zrcadlově zleva doprava). Najetí: co je pod ukazatelem.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": {
    one: "{count} síť",
    few: "{count} sítě",
    many: "{count} sítě",
    other: "{count} sítí",
  },
  "count.vias": {
    one: "{count} prokov",
    few: "{count} prokovy",
    many: "{count} prokovu",
    other: "{count} prokovů",
  },
} satisfies Translation<"boardview", "cs">;
