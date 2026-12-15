/** Namespace `viewer`, Slovenian (slovenščina). Translated from ../../locales/en/viewer.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The words the board's viewers share. Kept as they are: KiCad, MPN, the key names (Esc, h, v), and what arrives as
 * params (layer names, net names, board ids, the photographer's name, licence ids). A net is "vozlišče", a pin
 * "priključek", a part "komponenta". */
export default {
  /* The side of the board the view shows: the group's (and its legend's) name, then the two buttons (lower case).
   * "zgornja" / "spodnja" are also the values of a part's "stran" row (feminine, as board:parts.side*). */
  "side.label": "Stran",
  "side.top": "zgornja",
  "side.bottom": "spodnja",
  /* The legend over what the view draws (Layers: photo / both / KiCad, the opacity, the swipe line; Boardview: vias,
   * the other side, labels). */
  "show.label": "Prikaži",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Usmerjenost",
  "orient.group": "Zasukaj in prezrcali",
  "orient.ccw": "Zasukaj za 90 stopinj v nasprotni smeri urinega kazalca",
  "orient.cw": "Zasukaj za 90 stopinj v smeri urinega kazalca",
  /* The flip buttons' tooltips; h and v are the keys that do it. */
  "orient.flipH": "prezrcali levo-desno (h)",
  "orient.flipV": "prezrcali gor-dol (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "zasuk {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "privzeto",
  "orient.resetTitle": "privzeta usmerjenost plošče, brez zrcaljenja",
  "zoom.in": "Povečaj",
  "zoom.out": "Pomanjšaj",
  /* A button: the whole board in the view. */
  "zoom.fit": "cela plošča",

  /* The info line under the view: which side is seen ... */
  "info.top": "pogled od zgoraj",
  "info.bottom": "pogled od spodaj (zrcaljeno)",
  /* ... then, when the view is turned or flipped, how; the phrases follow each other with a space. {deg}: degrees.
   * "kot je narisana v KiCadu": the rotation 0 of a board the site shows turned. */
  "info.rotated": "zasukano za {deg}°",
  "info.asDrawn": "kot je narisana v KiCadu",
  "info.flippedH": "prezrcaljeno levo-desno",
  "info.flippedV": "prezrcaljeno gor-dol",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90, counter-clockwise). */
  "info.turned": "zasukano za {deg}°, kot to ploščo prikazuje to spletno mesto",
  /* A photo's credit (the info line): {owner} the photographer, {licence} the photos' licence (CC BY-SA 4.0). */
  photoCredit: "Fotografija: {owner}, {licence}, poravnana s ploščo",

  /* Links from a selected part or net to the same part / net in the other tabs. "Sloji" is the tab's name
   * (board:tab.layers); the layer stack is the 3D tab's mode board:mode.stack. */
  "link.layers": "v zavihku Sloji",
  "link.schematic": "v shemi",
  "link.3d": "v 3D",
  "link.stack": "v 3D-pogledu razmaknjenih slojev",
  /* The link to a part's datasheet. */
  "link.datasheet": "podatkovni list",
  /* Buttons: zoom the view to the selected part / net; clear the selection (Esc: the key that does it too). */
  "sel.zoomTo": "približaj",
  "sel.clear": "počisti",
  "sel.clearEsc": "počisti (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none. */
  noNet: "(brez vozlišča)",
  /* A selected net's heading; {net}: its name (GND, VBUS). */
  "net.title": "Vozlišče {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Iskanje komponent in vozlišč",
  "loading.geometry": "Nalaganje geometrije plošče...",
  /* The right panel (the selection): its name on its collapsed strip and for screen readers, then the same name said
   * inside a sentence (its button's tooltip "prikaži podokno {name}", common:panel.*; a panel's name keeps its
   * capital there). */
  "panel.selection": "Izbor",
  "panel.selectionInSentence": "Izbor",

  /* A selected part's rows (a small table; the rows' names, lower case). */
  "part.mpn": "MPN",
  "part.replacement": "nadomestek",
  "part.description": "opis",
  "part.footprint": "podnožje",
  "part.side": "stran",
  /* After the side, for a part marked "do not populate" (komponenta: feminine). */
  "part.notFitted": "ni nameščena",
  /* The pins table's columns: the pin's number, its name, its net. */
  "pins.pin": "priključek",
  "pins.name": "ime",
  "pins.net": "vozlišče",
} satisfies Translation<"viewer", "sl">;
