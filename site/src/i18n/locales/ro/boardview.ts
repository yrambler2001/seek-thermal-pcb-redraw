/**
 * Namespace `boardview`, Romanian (ro). Translated from ../../locales/en/boardview.ts (its comments kept): the
 * Boardview tab. Kept as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND, MPN, `.brd` and `.d356`,
 * the key names, and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  noData: "Acest build nu conține date Boardview.",

  /* The left panel: its name for screen readers; its name on its collapsed strip and its form inside the tooltip
   * "afișați panoul {name}" (common:panel.*Title). */
  "panel.label": "Comenzi Boardview",
  "panel.view": "Vizualizare",
  "panel.viewInSentence": "de vizualizare",
  /* The search field (Enter: the key). */
  "search.placeholder": "componentă, rețea, MPN; Enter",
  /* Show: three checkboxes. */
  "show.vias": "via-uri",
  "show.other": "cealaltă față, estompată",
  "show.labels": "etichete (componente, numere de pini)",
  /* Orientation: the rotate buttons' tooltips (R, r: the keys), the flip buttons' names for screen readers, the
   * rotation slider's name for screen readers, the fit button's tooltip (0: the key). */
  "orient.ccwTitle": "rotire (R)",
  "orient.cwTitle": "rotire (r)",
  "orient.flipH": "Oglindire stânga-dreapta",
  "orient.flipV": "Oglindire sus-jos",
  "orient.rotationLabel": "Rotație, grade",
  "zoom.fitTitle": "încadrare (0)",
  /* The colour key (a legend, then one line per colour of the drawing). */
  "key.label": "Culori",
  "key.padTop": "pad (sus)",
  "key.padBottom": "pad (jos)",
  "key.noNet": "fără rețea",
  "key.selNet": "rețeaua selectată",
  "key.selPart": "componenta / pad-ul selectat",
  /* The boardview's files (their names are links); `.brd`, `.d356`: file types, kept as they are. */
  "files.label": "Fișiere",
  "files.text":
    "Fișierul `.brd` se deschide în OpenBoardView, FlexBV și alte programe Boardview; `.d356` este lista de rețele IPC-D-356 a plăcii, exportată de KiCad.",
  keys: "Trageți pentru deplasare, rotiță sau ciupire pentru zoom. Taste: Space fața, 0 încadrare, r / R rotire, h / v oglindire, + / -, săgeți, / căutare, Esc deselectare, F ecran complet.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "Boardview pentru {board}, fața superioară",
  "view.bottom": "Boardview pentru {board}, fața inferioară",
  /* The button on the view that shows the other side (Space: the key): its name for screen readers and its tooltip;
   * its text is the side's word (viewer:side.*). */
  "flip.toBottom": "Afișați fața inferioară (Space)",
  "flip.toTop": "Afișați fața superioară (Space)",
  "flip.toBottomTitle": "afișați fața inferioară (Space)",
  "flip.toTopTitle": "afișați fața superioară (Space)",
  /* The info line: the bottom side as seen (the top: viewer:info.top), then what this view is. */
  "info.bottom": "vedere de jos (văzută de dedesubt, în oglindă)",
  "info.source": "Boardview al redesenării KiCad",
  /* The tooltip of a via under the pointer ({net}: its net, or viewer:noNet); two spaces, as the pads' tooltip. */
  "tip.via": "via  {net}",

  /* The right panel: its name on its collapsed strip, its form inside the tooltip, its name for screen readers. */
  "panel.info": "Info",
  "panel.infoInSentence": "de informații",
  "panel.infoLabel": "Informații Boardview",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Rețele care corespund cu „{query}”",
  "found.none": "Niciun rezultat",
  "found.noneText": "Nicio componentă, rețea sau MPN de pe {board} nu corespunde cu „{query}”.",
  /* A clicked pad's line over its net: {pad} (U2.A1), its pin's name {name}, <part/> the part's reference (a link). */
  "net.clicked": "clic: pad-ul {pad} de pe <part/>",
  "net.clickedName": "clic: pad-ul {pad} ({name}) de pe <part/>",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias (real Romanian forms). */
  "net.counts": "{pads}, {vias}",
  "net.pads": { one: "{count} pad", few: "{count} pad-uri", other: "{count} de pad-uri" },
  "net.vias": { one: "{count} via", few: "{count} via-uri", other: "{count} de via-uri" },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "sus",
  "side.bottomShort": "jos",
  /* A part: after its reference when it is not fitted; its rows (value, order code: the maker and the part number);
   * the side with "(through-hole)" ({side}: viewer:side.*); the pins table's heading. */
  "part.dnp": "(nemontată)",
  "part.value": "valoare",
  "part.orderCode": "cod de comandă",
  "part.sideTht": "{side} (montaj prin găuri)",
  "part.pins": "pini",
  /* A net or part the link asked for that this board lacks ({net}, {part}: as asked). */
  "notHere.net": "Nu există pe această placă: rețeaua {net}.",
  "notHere.part": "Nu există pe această placă: componenta {part}.",
  /* Nothing selected: the help, then the board's size ({parts} common:count.parts, {pads} common:count.pads, {nets}
   * boardview:count.nets, {vias} boardview:count.vias). */
  hint:
    "Faceți clic pe un pad sau pe un via: rețeaua lui (pad-urile ei de pe cealaltă față apar ca inele punctate). Faceți clic pe o componentă: datele și pinii ei. Vederea de jos este văzută de dedesubt (în oglindă stânga-dreapta). Cursor deasupra: ce se află sub indicator.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": { one: "{count} rețea", few: "{count} rețele", other: "{count} de rețele" },
  "count.vias": { one: "{count} via", few: "{count} via-uri", other: "{count} de via-uri" },
} satisfies Translation<"boardview", "ro">;
