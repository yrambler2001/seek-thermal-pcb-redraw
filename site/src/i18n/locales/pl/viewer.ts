/**
 * Namespace `viewer`, Polski (pl). Translated from ../../locales/en/viewer.ts (its comments kept): the words the
 * board's viewers share. Kept as they are: KiCad, MPN, the key names (Esc, h, v) and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  /* The side of the board the view shows: the legend, then the two buttons (lower case). "góra" and "dół" are also
   * the values of a part's "strona" row (as board:parts.sideTop / sideBottom). */
  "side.label": "Strona",
  "side.top": "góra",
  "side.bottom": "dół",
  /* The legend over what the view draws. */
  "show.label": "Pokaż",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Orientacja",
  "orient.group": "Obrót i odbicie",
  "orient.ccw": "Obróć o 90 stopni w lewo",
  "orient.cw": "Obróć o 90 stopni w prawo",
  /* The flip buttons' tooltips; h and v are the keys that do it. */
  "orient.flipH": "odbij w poziomie (h)",
  "orient.flipV": "odbij w pionie (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "obrót {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "resetuj",
  "orient.resetTitle": "domyślna orientacja płytki, bez odbić",
  "zoom.in": "Powiększ",
  "zoom.out": "Pomniejsz",
  /* A button: the whole board in the view. */
  "zoom.fit": "dopasuj",

  /* The info line under the view: which side is seen (widok, masculine) ... */
  "info.top": "widok z góry",
  "info.bottom": "widok z dołu (lustrzany)",
  /* ... then, when the view is turned or flipped, how; the phrases follow each other with a space. {deg}: degrees. */
  "info.rotated": "obrócony o {deg}°",
  "info.asDrawn": "jak narysowano w KiCad",
  "info.flippedH": "odbity w poziomie",
  "info.flippedV": "odbity w pionie",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90, counter-clockwise). */
  "info.turned": "obrócony o {deg}°, tak jak strona pokazuje tę płytkę",
  /* A photo's credit (the info line): {owner} the photographer, {licence} the photos' licence (CC BY-SA 4.0). */
  photoCredit: "Zdjęcie: {owner}, {licence}, dopasowane do płytki",

  /* Links from a selected part or net to the other tabs. "Warstwy" is board:tab.layers; the layer stack is the 3D
   * tab's mode board:mode.stack ("jej warstwy, rozsunięte"). */
  "link.layers": "w zakładce Warstwy",
  "link.schematic": "na schemacie",
  "link.3d": "w widoku 3D",
  "link.stack": "w rozsuniętych warstwach 3D",
  /* The link to a part's datasheet. */
  "link.datasheet": "nota katalogowa",
  /* Buttons: zoom the view to the selected part / net; clear the selection (Esc: the key that does it too). */
  "sel.zoomTo": "przybliż",
  "sel.clear": "wyczyść",
  "sel.clearEsc": "wyczyść (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none. */
  noNet: "(brak sieci)",
  /* A selected net's heading; {net}: its name (GND, VBUS). */
  "net.title": "Sieć {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Szukaj elementów i sieci",
  "loading.geometry": "Wczytywanie geometrii płytki...",
  /* The right panel: its name on its collapsed strip, then inside a sentence (common:panel.* quotes it, so it keeps
   * its capital). */
  "panel.selection": "Zaznaczenie",
  "panel.selectionInSentence": "Zaznaczenie",

  /* A selected part's rows (lower case). */
  "part.mpn": "MPN",
  "part.replacement": "zamiennik",
  "part.description": "opis",
  "part.footprint": "footprint",
  "part.side": "strona",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "niemontowany",
  /* The pins table's columns: the pin's number, its name, its net. */
  "pins.pin": "pin",
  "pins.name": "nazwa",
  "pins.net": "sieć",
} satisfies Translation<"viewer", "pl">;
