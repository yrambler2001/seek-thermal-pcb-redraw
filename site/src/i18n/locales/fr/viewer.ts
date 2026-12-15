/**
 * Namespace `viewer`, Français (fr). Translated from ../../locales/en/viewer.ts (keep its comments' meaning; you may
 * translate them): the words the board's viewers share. Kept as they are: KiCad, MPN, the key names (Esc, h, v), and
 * what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  /* The side of the board the view shows: the group's name, then the two buttons (lower case; KiCad: Dessus /
   * Dessous). Also the values of a part's "face" row (board:parts.sideTop / sideBottom say the same). */
  "side.label": "Face",
  "side.top": "dessus",
  "side.bottom": "dessous",
  /* The legend over what the view draws. */
  "show.label": "Afficher",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Orientation",
  "orient.group": "Tourner et retourner",
  "orient.ccw": "Tourner de 90 degrés dans le sens antihoraire",
  "orient.cw": "Tourner de 90 degrés dans le sens horaire",
  /* The flip buttons' tooltips; h and v are the keys that do it. */
  "orient.flipH": "retourner gauche-droite (h)",
  "orient.flipV": "retourner haut-bas (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "rotation {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "réinitialiser",
  "orient.resetTitle": "l’orientation par défaut de la carte, sans retournement",
  "zoom.in": "Zoom avant",
  "zoom.out": "Zoom arrière",
  /* A button: the whole board in the view. */
  "zoom.fit": "ajuster",

  /* The info line under the view (la vue: feminine, so the phrases after it agree) ... */
  "info.top": "vue de dessus",
  "info.bottom": "vue de dessous (en miroir)",
  /* ... then how it is turned or flipped; the phrases follow each other with a space. {deg}: degrees. */
  "info.rotated": "tournée de {deg}°",
  "info.asDrawn": "telle que dessinée dans KiCad",
  "info.flippedH": "retournée gauche-droite",
  "info.flippedV": "retournée haut-bas",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90, counter-clockwise). */
  "info.turned": "tournée de {deg}°, comme le site montre cette carte",
  /* A photo's credit (the info line): {owner} the photographer, {licence} the photos' licence (CC BY-SA 4.0). */
  photoCredit: "Photo : {owner}, {licence}, alignée sur la carte",

  /* Links from a selected part or net to the same part / net in the other tabs ("Couches": board:tab.layers). */
  "link.layers": "dans Couches",
  "link.schematic": "dans le schéma",
  "link.3d": "en 3D",
  "link.stack": "dans l’empilement 3D des couches",
  /* The link to a part's datasheet. */
  "link.datasheet": "fiche technique",
  /* Buttons: zoom the view to the selected part / net; clear the selection (Esc: the key that does it too). */
  "sel.zoomTo": "zoomer dessus",
  "sel.clear": "désélectionner",
  "sel.clearEsc": "désélectionner (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none. */
  noNet: "(pas de net)",
  /* A selected net's heading; {net}: its name (GND, VBUS). */
  "net.title": "Net {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Rechercher des composants et des nets",
  "loading.geometry": "Chargement de la géométrie de la carte...",
  /* The right panel (the selection): its name on its collapsed strip, then the same name inside a sentence. */
  "panel.selection": "Sélection",
  "panel.selectionInSentence": "sélection",

  /* A selected part's rows (the rows' names, lower case). */
  "part.mpn": "MPN",
  "part.replacement": "remplacement",
  "part.description": "description",
  "part.footprint": "empreinte",
  "part.side": "face",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "non monté",
  /* The pins table's columns: the pin's number, its name, its net. */
  "pins.pin": "broche",
  "pins.name": "nom",
  "pins.net": "net",
} satisfies Translation<"viewer", "fr">;
