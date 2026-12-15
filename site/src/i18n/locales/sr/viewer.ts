/**
 * Namespace `viewer`, Serbian, Latin script, ekavian (sr). Translated from ../../locales/en/viewer.ts (its comments
 * kept): the words the board's viewers share. Kept as they are: KiCad, MPN, the key names (Esc, h, v), and what
 * arrives as params.
 */
import type { Translation } from "../../types";

export default {
  /* The side of the board the view shows: the group's (and its legend's) name, then the two buttons (lower case).
   * "gore" and "dole" are also the values of a part's "side" row (as board:parts.sideTop / sideBottom). */
  "side.label": "Strana",
  "side.top": "gore",
  "side.bottom": "dole",
  /* The legend over what the view draws. */
  "show.label": "Prikaz",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Orijentacija",
  "orient.group": "Rotiranje i preslikavanje",
  "orient.ccw": "Rotiraj za 90 stepeni suprotno od kazaljke na satu",
  "orient.cw": "Rotiraj za 90 stepeni u smeru kazaljke na satu",
  /* The flip buttons' tooltips; h and v are the keys that do it. */
  "orient.flipH": "preslikaj levo-desno (h)",
  "orient.flipV": "preslikaj gore-dole (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "rotacija {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "resetuj",
  "orient.resetTitle": "podrazumevana orijentacija ploče, bez preslikavanja",
  "zoom.in": "Uvećaj",
  "zoom.out": "Umanji",
  /* A button: the whole board in the view. */
  "zoom.fit": "uklopi",

  /* The info line under the view: which side is seen ... */
  "info.top": "pogled odozgo",
  "info.bottom": "pogled odozdo (preslikan)",
  /* ... then, when the view is turned or flipped, how; the phrases follow each other with a space. {deg}: degrees.
   * They agree with "pogled" (masculine). */
  "info.rotated": "rotiran za {deg}°",
  "info.asDrawn": "kao što je nacrtano u KiCadu",
  "info.flippedH": "preslikan levo-desno",
  "info.flippedV": "preslikan gore-dole",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90, counter-clockwise). */
  "info.turned": "okrenut za {deg}°, kako sajt prikazuje ovu ploču",
  /* A photo's credit (the info line): {owner} the photographer, {licence} the photos' licence (CC BY-SA 4.0). */
  photoCredit: "Fotografija: {owner}, {licence}, poravnata sa pločom",

  /* Links from a selected part or net to the same part / net in the other tabs ("Slojevi": board:tab.layers). */
  "link.layers": "u kartici „Slojevi“",
  "link.schematic": "u šemi",
  "link.3d": "u 3D prikazu",
  "link.stack": "u 3D prikazu razmaknutih slojeva",
  /* The link to a part's datasheet. */
  "link.datasheet": "tehnički list",
  /* Buttons: zoom the view to the selected part / net; clear the selection (Esc: the key that does it too). */
  "sel.zoomTo": "uvećaj na izbor",
  "sel.clear": "poništi",
  "sel.clearEsc": "poništi (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none. */
  noNet: "(bez mreže)",
  /* A selected net's heading; {net}: its name (GND, VBUS). */
  "net.title": "Mreža {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Pretraga komponenata i mreža",
  "loading.geometry": "Učitavanje geometrije ploče...",
  /* The right panel (the selection): its name on its collapsed strip and for screen readers, then its genitive for the
   * tooltip "prikaži panel {name}" (common:panel.*Title). */
  "panel.selection": "Izbor",
  "panel.selectionInSentence": "izbora",

  /* A selected part's rows (a small table; the rows' names, lower case). */
  "part.mpn": "MPN",
  "part.replacement": "zamena",
  "part.description": "opis",
  "part.footprint": "otisak",
  "part.side": "strana",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "nije ugrađena",
  /* The pins table's columns: the pin's number, its name, its net. */
  "pins.pin": "pin",
  "pins.name": "naziv",
  "pins.net": "mreža",
} satisfies Translation<"viewer", "sr">;
