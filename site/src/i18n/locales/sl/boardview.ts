/** Namespace `boardview`, Slovenian (slovenščina). Translated from ../../locales/en/boardview.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The Boardview tab. Kept as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND, MPN, `.brd` and
 * `.d356`, the key names (Space, Enter, Esc, F, r / R, h / v, 0, /), and what arrives as params. */
export default {
  noData: "V tej različici ni podatkov boardview.",

  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence (the tooltip
   * "prikaži podokno {name}", common:panel.*; a panel's name keeps its capital there). */
  "panel.label": "Kontrolniki Boardview",
  "panel.view": "Pogled",
  "panel.viewInSentence": "Pogled",
  /* The search field (Enter: the key). */
  "search.placeholder": "oznaka, vozlišče ali MPN; Enter",
  /* Show: three checkboxes. */
  "show.vias": "skoznje luknje",
  "show.other": "druga stran, bledo",
  "show.labels": "oznake (komponente, številke priključkov)",
  /* Orientation: the rotate buttons' tooltips (R, r: the keys), the flip buttons' names for screen readers, the
   * rotation slider's name for screen readers, the fit button's tooltip (0: the key). */
  "orient.ccwTitle": "zasukaj (R)",
  "orient.cwTitle": "zasukaj (r)",
  "orient.flipH": "Prezrcali levo-desno",
  "orient.flipV": "Prezrcali gor-dol",
  "orient.rotationLabel": "Zasuk, stopinje",
  "zoom.fitTitle": "cela plošča (0)",
  /* The colour key (a legend, then one line per colour of the drawing). */
  "key.label": "Barve",
  "key.padTop": "otoček (zgoraj)",
  "key.padBottom": "otoček (spodaj)",
  "key.noNet": "brez vozlišča",
  "key.selNet": "izbrano vozlišče",
  "key.selPart": "izbrana komponenta / otoček",
  /* The boardview's files (their names are links); `.brd`, `.d356`: file types, kept as they are. */
  "files.label": "Datoteke",
  "files.text":
    "Datoteka `.brd` se odpre v OpenBoardView, FlexBV in drugih pregledovalnikih boardview; `.d356` je seznam vozlišč IPC-D-356 plošče iz KiCada.",
  keys: "Vlečenje za premik, kolesce ali ščip za povečavo. Tipke: Space stran, 0 cela plošča, r / R zasuk, h / v zrcaljenje, + / -, puščice, / iskanje, Esc počisti, F celozaslonski način.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "Boardview plošče {board}, zgornja stran",
  "view.bottom": "Boardview plošče {board}, spodnja stran",
  /* The button on the view that shows the other side (Space: the key): its name for screen readers and its tooltip;
   * its text is the side's word (viewer:side.*). */
  "flip.toBottom": "Prikaži spodnjo stran (Space)",
  "flip.toTop": "Prikaži zgornjo stran (Space)",
  "flip.toBottomTitle": "prikaži spodnjo stran (Space)",
  "flip.toTopTitle": "prikaži zgornjo stran (Space)",
  /* The info line: the bottom side as seen (the top: viewer:info.top), then what this view is. */
  "info.bottom": "spodnja stran (gledano od spodaj, zrcaljeno)",
  "info.source": "boardview prerisbe v KiCadu",
  /* The tooltip of a via under the pointer ({net}: its net, or viewer:noNet); two spaces, as the pads' tooltip. */
  "tip.via": "skoznja luknja  {net}",

  /* The right panel: its name on its collapsed strip, inside a sentence, and for screen readers. */
  "panel.info": "Informacije",
  "panel.infoInSentence": "Informacije",
  "panel.infoLabel": "Informacije Boardview",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Vozlišča, ki se ujemajo z »{query}«",
  "found.none": "Ni najdeno",
  "found.noneText": "Na plošči {board} se z »{query}« ne ujema nobena komponenta, vozlišče ali MPN.",
  /* A clicked pad's line over its net: {pad} (U2.A1), its pin's name {name} (when known), <part/> the part's reference
   * (a link). */
  "net.clicked": "kliknjeno: otoček {pad} komponente <part/>",
  "net.clickedName": "kliknjeno: otoček {pad} ({name}) komponente <part/>",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias. English writes "(s)" for every count;
   * Slovenian gives its real forms (with the dual). */
  "net.counts": "{pads}, {vias}",
  "net.pads": {
    one: "{count} otoček",
    two: "{count} otočka",
    few: "{count} otočki",
    other: "{count} otočkov",
  },
  "net.vias": {
    one: "{count} skoznja luknja",
    two: "{count} skoznji luknji",
    few: "{count} skoznje luknje",
    other: "{count} skoznjih lukenj",
  },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "zgoraj",
  "side.bottomShort": "spodaj",
  /* A part: after its reference when it is not fitted; its rows (value, order code: the maker and the part number);
   * the side with "(skoznja montaža)" ({side}: viewer:side.*); the pins table's heading. */
  "part.dnp": "(ni nameščena)",
  "part.value": "vrednost",
  "part.orderCode": "naročilna koda",
  "part.sideTht": "{side} (skoznja montaža)",
  "part.pins": "priključki",
  /* A net or part the link asked for that this board lacks ({net}, {part}: as asked). */
  "notHere.net": "Ni na tej plošči: vozlišče {net}.",
  "notHere.part": "Ni na tej plošči: komponenta {part}.",
  /* Nothing selected: the help, then the board's size ({parts} common:count.parts, {pads} common:count.pads, {nets}
   * boardview:count.nets, {vias} boardview:count.vias). */
  hint:
    "Kliknite otoček ali skoznjo luknjo, da vidite vozlišče (otočki vozlišča na drugi strani so prikazani kot črtkani obročki). Kliknite komponento, da vidite njene podatke in priključke. Spodnja stran je prikazana od spodaj (zrcaljeno levo-desno). Lebdenje: kaj je pod kazalcem.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": {
    one: "{count} vozlišče",
    two: "{count} vozlišči",
    few: "{count} vozlišča",
    other: "{count} vozlišč",
  },
  "count.vias": {
    one: "{count} skoznja luknja",
    two: "{count} skoznji luknji",
    few: "{count} skoznje luknje",
    other: "{count} skoznjih lukenj",
  },
} satisfies Translation<"boardview", "sl">;
