/**
 * Namespace `viewer`, Deutsch. Translated from ../../locales/en/viewer.ts (keep its comments' meaning; you may
 * translate them): the words the board's viewers share. Keep as they are: KiCad, MPN, the key names (Esc, h, v), and
 * what arrives as params (layer names, net names, board ids, the photographer's name, licence ids).
 */
import type { Translation } from "../../types";

export default {
  /* The side of the board the view shows: the group's name, then the two buttons (also a part's "side" values). */
  "side.label": "Seite",
  "side.top": "oben",
  "side.bottom": "unten",
  /* The legend over what the view draws. */
  "show.label": "Anzeigen",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Ausrichtung",
  "orient.group": "Drehen und spiegeln",
  "orient.ccw": "Um 90 Grad gegen den Uhrzeigersinn drehen",
  "orient.cw": "Um 90 Grad im Uhrzeigersinn drehen",
  /* The flip buttons' tooltips; h and v are the keys that do it. */
  "orient.flipH": "links-rechts spiegeln (h)",
  "orient.flipV": "oben-unten spiegeln (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "Drehung {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "Standard",
  "orient.resetTitle": "die Standardausrichtung der Platine, ohne Spiegelung",
  "zoom.in": "Vergrößern",
  "zoom.out": "Verkleinern",
  /* A button: the whole board in the view. */
  "zoom.fit": "einpassen",

  /* The info line under the view: which side is seen ... */
  "info.top": "Ansicht von oben",
  "info.bottom": "Ansicht von unten (gespiegelt)",
  /* ... then, when the view is turned or flipped, how; the phrases follow each other with a space. */
  "info.rotated": "um {deg}° gedreht",
  "info.asDrawn": "wie in KiCad gezeichnet",
  "info.flippedH": "links-rechts gespiegelt",
  "info.flippedV": "oben-unten gespiegelt",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90, counter-clockwise). */
  "info.turned": "um {deg}° gedreht, wie die Website diese Platine zeigt",
  /* A photo's credit (the info line): {owner} the photographer, {licence} the photos' licence (CC BY-SA 4.0). */
  photoCredit: "Foto: {owner}, {licence}, an der Platine ausgerichtet",

  /* Links from a selected part or net to the same part / net in the other tabs ("Lagen": board:tab.layers; the 3D
   * layer stack: the 3D tab's mode board:mode.stack). */
  "link.layers": "in „Lagen“",
  "link.schematic": "im Schaltplan",
  "link.3d": "in 3D",
  "link.stack": "im 3D-Lagenstapel",
  /* The link to a part's datasheet. */
  "link.datasheet": "Datenblatt",
  /* Buttons: zoom the view to the selected part / net; clear the selection (Esc: the key that does it too). */
  "sel.zoomTo": "heranzoomen",
  "sel.clear": "aufheben",
  "sel.clearEsc": "aufheben (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none. */
  noNet: "(kein Netz)",
  /* A selected net's heading; {net}: its name (GND, VBUS). */
  "net.title": "Netz {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Bauteile und Netze suchen",
  "loading.geometry": "Geometrie der Platine wird geladen...",
  /* The right panel (the selection): its name on its collapsed strip and for screen readers, then the same name said
   * inside a sentence (German keeps the capital). */
  "panel.selection": "Auswahl",
  "panel.selectionInSentence": "Auswahl",

  /* A selected part's rows (a small table; the rows' names). */
  "part.mpn": "MPN",
  "part.replacement": "Ersatz",
  "part.description": "Beschreibung",
  "part.footprint": "Footprint",
  "part.side": "Seite",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "nicht bestückt",
  /* The pins table's columns: the pin's number, its name, its net. */
  "pins.pin": "Pin",
  "pins.name": "Name",
  "pins.net": "Netz",
} satisfies Translation<"viewer", "de">;
