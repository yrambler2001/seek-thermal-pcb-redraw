/**
 * Namespace `viewer`, Italiano (it). Translated from ../../locales/en/viewer.ts (keep its comments' meaning; you may
 * translate them): the words the board's viewers share. Kept as they are: KiCad, MPN, the key names (Esc, h, v), and
 * what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  /* The side of the board the view shows: the group's name, then the two buttons (lower case). Also the values of a
   * part's "lato" row (board:parts.sideTop / sideBottom say the same). */
  "side.label": "Lato",
  "side.top": "superiore",
  "side.bottom": "inferiore",
  /* The legend over what the view draws. */
  "show.label": "Mostra",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Orientamento",
  "orient.group": "Ruota e capovolgi",
  "orient.ccw": "Ruota di 90 gradi in senso antiorario",
  "orient.cw": "Ruota di 90 gradi in senso orario",
  /* The flip buttons' tooltips; h and v are the keys that do it. */
  "orient.flipH": "capovolgi sinistra-destra (h)",
  "orient.flipV": "capovolgi sopra-sotto (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "rotazione {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "ripristina",
  "orient.resetTitle": "l’orientamento predefinito della scheda, senza capovolgimenti",
  "zoom.in": "Ingrandisci",
  "zoom.out": "Riduci",
  /* A button: the whole board in the view. */
  "zoom.fit": "adatta",

  /* The info line under the view (la vista: feminine, so the phrases after it agree) ... */
  "info.top": "vista dall’alto",
  "info.bottom": "vista dal basso (speculare)",
  /* ... then how it is turned or flipped; the phrases follow each other with a space. {deg}: degrees. */
  "info.rotated": "ruotata di {deg}°",
  "info.asDrawn": "come disegnata in KiCad",
  "info.flippedH": "capovolta sinistra-destra",
  "info.flippedV": "capovolta sopra-sotto",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90, counter-clockwise). */
  "info.turned": "ruotata di {deg}° come il sito mostra questa scheda",
  /* A photo's credit (the info line): {owner} the photographer, {licence} the photos' licence (CC BY-SA 4.0). */
  photoCredit: "Foto: {owner}, {licence}, allineata alla scheda",

  /* Links from a selected part or net to the same part / net in the other tabs ("Strati": board:tab.layers). */
  "link.layers": "in Strati",
  "link.schematic": "nello schema",
  "link.3d": "in 3D",
  "link.stack": "nella pila di strati 3D",
  /* The link to a part's datasheet. */
  "link.datasheet": "datasheet",
  /* Buttons: zoom the view to the selected part / net; clear the selection (Esc: the key that does it too). */
  "sel.zoomTo": "inquadra",
  "sel.clear": "deseleziona",
  "sel.clearEsc": "deseleziona (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none (KiCad: net = collegamento). */
  noNet: "(nessun collegamento)",
  /* A selected net's heading; {net}: its name (GND, VBUS). */
  "net.title": "Collegamento {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Cerca componenti e collegamenti",
  "loading.geometry": "Caricamento della geometria della scheda...",
  /* The right panel (the selection): its name on its collapsed strip, then the same name inside a sentence. */
  "panel.selection": "Selezione",
  "panel.selectionInSentence": "selezione",

  /* A selected part's rows (the rows' names, lower case). */
  "part.mpn": "MPN",
  "part.replacement": "sostituto",
  "part.description": "descrizione",
  "part.footprint": "impronta",
  "part.side": "lato",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "non montato",
  /* The pins table's columns: the pin's number, its name, its net. */
  "pins.pin": "pin",
  "pins.name": "nome",
  "pins.net": "collegamento",
} satisfies Translation<"viewer", "it">;
