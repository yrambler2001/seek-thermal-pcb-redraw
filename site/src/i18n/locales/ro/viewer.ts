/**
 * Namespace `viewer`, Romanian (ro). Translated from ../../locales/en/viewer.ts (its comments kept): the words the
 * board's viewers share. Kept as they are: KiCad, MPN, the key names (Esc, h, v), and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  /* The side of the board the view shows: the group's (and its legend's) name, then the two buttons (lower case).
   * "top" and "bottom" are also the values of a part's "side" row (as board:parts.sideTop / sideBottom). */
  "side.label": "Fața",
  "side.top": "sus",
  "side.bottom": "jos",
  /* The legend over what the view draws. */
  "show.label": "Afișare",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Orientare",
  "orient.group": "Rotire și oglindire",
  "orient.ccw": "Rotire cu 90 de grade în sens antiorar",
  "orient.cw": "Rotire cu 90 de grade în sens orar",
  /* The flip buttons' tooltips; h and v are the keys that do it. */
  "orient.flipH": "oglindire stânga-dreapta (h)",
  "orient.flipV": "oglindire sus-jos (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "rotație {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "resetare",
  "orient.resetTitle": "orientarea implicită a plăcii, fără oglindiri",
  "zoom.in": "Mărire",
  "zoom.out": "Micșorare",
  /* A button: the whole board in the view. */
  "zoom.fit": "încadrare",

  /* The info line under the view: which side is seen ... */
  "info.top": "vedere de sus",
  "info.bottom": "vedere de jos (în oglindă)",
  /* ... then, when the view is turned or flipped, how; the phrases follow each other with a space. {deg}: degrees.
   * They agree with "vedere" (feminine). */
  "info.rotated": "rotită cu {deg}°",
  "info.asDrawn": "așa cum e desenată în KiCad",
  "info.flippedH": "oglindită stânga-dreapta",
  "info.flippedV": "oglindită sus-jos",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90, counter-clockwise). */
  "info.turned": "rotită cu {deg}°, așa cum arată site-ul această placă",
  /* A photo's credit (the info line): {owner} the photographer, {licence} the photos' licence (CC BY-SA 4.0). */
  photoCredit: "Fotografie: {owner}, {licence}, aliniată la placă",

  /* Links from a selected part or net to the same part / net in the other tabs ("Straturi": board:tab.layers). */
  "link.layers": "în Straturi",
  "link.schematic": "în schemă",
  "link.3d": "în 3D",
  "link.stack": "în stiva de straturi 3D",
  /* The link to a part's datasheet. */
  "link.datasheet": "fișă tehnică",
  /* Buttons: zoom the view to the selected part / net; clear the selection (Esc: the key that does it too). */
  "sel.zoomTo": "mărire pe selecție",
  "sel.clear": "deselectare",
  "sel.clearEsc": "deselectare (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none. */
  noNet: "(fără rețea)",
  /* A selected net's heading; {net}: its name (GND, VBUS). */
  "net.title": "Rețeaua {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Căutare componente și rețele",
  "loading.geometry": "Se încarcă geometria plăcii...",
  /* The right panel (the selection): its name on its collapsed strip and for screen readers, then its form inside the
   * tooltip "afișați panoul {name}" (common:panel.*Title). */
  "panel.selection": "Selecție",
  "panel.selectionInSentence": "de selecție",

  /* A selected part's rows (a small table; the rows' names, lower case). */
  "part.mpn": "MPN",
  "part.replacement": "înlocuitor",
  "part.description": "descriere",
  "part.footprint": "amprentă",
  "part.side": "față",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "nemontată",
  /* The pins table's columns: the pin's number, its name, its net. */
  "pins.pin": "pin",
  "pins.name": "nume",
  "pins.net": "rețea",
} satisfies Translation<"viewer", "ro">;
