/**
 * Namespace `viewer`, eesti. Translated from ../../locales/en/viewer.ts (keep its comments' meaning; you may translate
 * them): the words the board's viewers share. Keep as they are: KiCad, MPN, the key names (Esc, h, v), and what
 * arrives as params (layer names, net names, board ids, the photographer's name, licence ids).
 */
import type { Translation } from "../../types";

export default {
  /* The side of the board the view shows: the group's name, then the two buttons (also a part's "side" values). */
  "side.label": "Pool",
  "side.top": "pealmine",
  "side.bottom": "alumine",
  /* The legend over what the view draws. */
  "show.label": "Näita",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Suund",
  "orient.group": "Pööra ja peegelda",
  "orient.ccw": "Pööra 90 kraadi vastupäeva",
  "orient.cw": "Pööra 90 kraadi päripäeva",
  /* The flip buttons' tooltips; h and v are the keys that do it. */
  "orient.flipH": "peegelda vasak-parem (h)",
  "orient.flipV": "peegelda üles-alla (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "pööre {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "lähtesta",
  "orient.resetTitle": "plaadi vaikimisi suund, peegeldusteta",
  "zoom.in": "Suurenda",
  "zoom.out": "Vähenda",
  /* A button: the whole board in the view. */
  "zoom.fit": "mahuta",

  /* The info line under the view: which side is seen ... */
  "info.top": "pealtvaade",
  "info.bottom": "altvaade (peegeldatud)",
  /* ... then, when the view is turned or flipped, how; the phrases follow each other with a space. */
  "info.rotated": "pööratud {deg}°",
  "info.asDrawn": "nagu KiCadis joonestatud",
  "info.flippedH": "peegeldatud vasak-parem",
  "info.flippedV": "peegeldatud üles-alla",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90, counter-clockwise). */
  "info.turned": "pööratud {deg}°, nagu sait seda plaati näitab",
  /* A photo's credit (the info line): {owner} the photographer, {licence} the photos' licence (CC BY-SA 4.0). */
  photoCredit: "Foto: {owner}, {licence}, plaadiga joondatud",

  /* Links from a selected part or net to the same part / net in the other tabs (the tab „Kihid“,
   * board:tab.layers; the 3D layer stack: the 3D tab's mode board:mode.stack). */
  "link.layers": "vahekaardil „Kihid“",
  "link.schematic": "skeemil",
  "link.3d": "3D-vaates",
  "link.stack": "3D-kihivirnas",
  /* The link to a part's datasheet. */
  "link.datasheet": "andmeleht",
  /* Buttons: zoom the view to the selected part / net; clear the selection (Esc: the key that does it too). */
  "sel.zoomTo": "suumi sellele",
  "sel.clear": "tühjenda",
  "sel.clearEsc": "tühjenda (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none. */
  noNet: "(võrk puudub)",
  /* A selected net's heading; {net}: its name (GND, VBUS). */
  "net.title": "Võrk {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Otsi komponente ja võrke",
  "loading.geometry": "Plaadi geomeetria laadimine...",
  /* The right panel (the selection): its name on its collapsed strip and for screen readers, then the same name said
   * inside a sentence. */
  "panel.selection": "Valik",
  "panel.selectionInSentence": "Valik",

  /* A selected part's rows (a small table; the rows' names, lower case). */
  "part.mpn": "MPN",
  "part.replacement": "asendus",
  "part.description": "kirjeldus",
  "part.footprint": "jalajälg",
  "part.side": "pool",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "paigaldamata",
  /* The pins table's columns: the pin's number, its name, its net. */
  "pins.pin": "viik",
  "pins.name": "nimi",
  "pins.net": "võrk",
} satisfies Translation<"viewer", "et">;
