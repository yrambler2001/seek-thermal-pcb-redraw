/**
 * Namespace `boardview`, Polski (pl). Translated from ../../locales/en/boardview.ts (its comments kept): the Boardview
 * tab. Kept as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND, MPN, `.brd` and `.d356`, the key
 * names (Space, Enter, Esc, F, r / R, h / v, 0, /), and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  noData: "W tej kompilacji brak danych boardview.",

  /* The left panel: its name for screen readers; on its collapsed strip and inside a sentence (common:panel.* quotes
   * it, so it keeps its capital). */
  "panel.label": "Sterowanie Boardview",
  "panel.view": "Widok",
  "panel.viewInSentence": "Widok",
  /* The search field (Enter: the key). */
  "search.placeholder": "element, sieć lub MPN; Enter",
  /* Show: three checkboxes. */
  "show.vias": "przelotki",
  "show.other": "druga strona, blado",
  "show.labels": "etykiety (elementy, numery pinów)",
  /* Orientation: the rotate buttons' tooltips (R, r: the keys), the flip buttons' names, the rotation slider's name,
   * the fit button's tooltip (0: the key). */
  "orient.ccwTitle": "obróć (R)",
  "orient.cwTitle": "obróć (r)",
  "orient.flipH": "Odbij w poziomie",
  "orient.flipV": "Odbij w pionie",
  "orient.rotationLabel": "Obrót, stopnie",
  "zoom.fitTitle": "dopasuj (0)",
  /* The colour key (a legend, then one line per colour of the drawing). */
  "key.label": "Kolory",
  "key.padTop": "pole (góra)",
  "key.padBottom": "pole (dół)",
  "key.noNet": "brak sieci",
  "key.selNet": "zaznaczona sieć",
  "key.selPart": "zaznaczony element / pole",
  /* The boardview's files (their names are links); `.brd`, `.d356`: file types, kept as they are. */
  "files.label": "Pliki",
  "files.text":
    "Plik `.brd` otwiera się w OpenBoardView, FlexBV i innych przeglądarkach boardview; plik `.d356` to lista sieci IPC-D-356 płytki z KiCad.",
  keys: "Przeciągnij, aby przesunąć; kółko lub szczypanie, aby powiększyć. Klawisze: Space strona, 0 dopasuj, r / R obrót, h / v odbicie, + / -, strzałki, / szukaj, Esc wyczyść, F pełny ekran.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "Boardview płytki {board}, strona górna",
  "view.bottom": "Boardview płytki {board}, strona dolna",
  /* The button on the view that shows the other side (Space: the key): its name and its tooltip. */
  "flip.toBottom": "Pokaż stronę dolną (Space)",
  "flip.toTop": "Pokaż stronę górną (Space)",
  "flip.toBottomTitle": "pokaż stronę dolną (Space)",
  "flip.toTopTitle": "pokaż stronę górną (Space)",
  /* The info line: the bottom side as seen (the top: viewer:info.top), then what this view is. */
  "info.bottom": "widok strony dolnej (od spodu, lustrzany)",
  "info.source": "boardview odrysowania w KiCad",
  /* The tooltip of a via under the pointer ({net}: its net, or viewer:noNet); two spaces, as the pads' tooltip. */
  "tip.via": "przelotka  {net}",

  /* The right panel: its name on its collapsed strip, inside a sentence, and for screen readers. */
  "panel.info": "Info",
  "panel.infoInSentence": "Info",
  "panel.infoLabel": "Informacje Boardview",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Sieci pasujące do „{query}”",
  "found.none": "Nie znaleziono",
  "found.noneText": "Na płytce {board} żaden element, sieć ani MPN nie pasuje do „{query}”.",
  /* A clicked pad's line over its net: {pad} (U2.A1), its pin's name {name}, <part/> the part's reference (a link). */
  "net.clicked": "kliknięto: pole {pad} elementu <part/>",
  "net.clickedName": "kliknięto: pole {pad} ({name}) elementu <part/>",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias (the real Polish forms). */
  "net.counts": "{pads}, {vias}",
  "net.pads": {
    one: "{count} pole lutownicze",
    few: "{count} pola lutownicze",
    many: "{count} pól lutowniczych",
    other: "{count} pola lutowniczego",
  },
  "net.vias": { one: "{count} przelotka", few: "{count} przelotki", many: "{count} przelotek", other: "{count} przelotki" },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "góra",
  "side.bottomShort": "dół",
  /* A part: after its reference when it is not fitted; its rows (value, order code); the side with "(przewlekany)"
   * ({side}: viewer:side.*); the pins table's heading. */
  "part.dnp": "(niemontowany)",
  "part.value": "wartość",
  "part.orderCode": "kod zamówienia",
  "part.sideTht": "{side} (przewlekany)",
  "part.pins": "piny",
  /* A net or part the link asked for that this board lacks ({net}, {part}: as asked). */
  "notHere.net": "Nie ma na tej płytce: sieć {net}.",
  "notHere.part": "Nie ma na tej płytce: element {part}.",
  /* Nothing selected: the help, then the board's size. */
  hint: "Kliknij pole lutownicze lub przelotkę, aby zobaczyć sieć (pola tej sieci na drugiej stronie mają postać przerywanych okręgów). Kliknij element, aby zobaczyć jego dane i piny. Widok z dołu jest widziany od spodu (odbity w poziomie). Najechanie: co jest pod wskaźnikiem.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": { one: "{count} sieć", few: "{count} sieci", many: "{count} sieci", other: "{count} sieci" },
  "count.vias": { one: "{count} przelotka", few: "{count} przelotki", many: "{count} przelotek", other: "{count} przelotki" },
} satisfies Translation<"boardview", "pl">;
