/**
 * Namespace `viewer`, Español (es). Translated from ../../locales/en/viewer.ts (keep its comments' meaning; you may
 * translate them): the words the board's viewers share. Kept as they are: KiCad, MPN, the key names (Esc, h, v), and
 * what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  /* The side of the board the view shows: the group's name, then the two buttons (lower case). Also the values of a
   * part's "cara" row (board:parts.sideTop / sideBottom say the same). */
  "side.label": "Cara",
  "side.top": "superior",
  "side.bottom": "inferior",
  /* The legend over what the view draws. */
  "show.label": "Mostrar",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Orientación",
  "orient.group": "Girar y voltear",
  "orient.ccw": "Girar 90 grados en sentido antihorario",
  "orient.cw": "Girar 90 grados en sentido horario",
  /* The flip buttons' tooltips; h and v are the keys that do it. */
  "orient.flipH": "voltear izquierda-derecha (h)",
  "orient.flipV": "voltear arriba-abajo (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "rotación {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "restablecer",
  "orient.resetTitle": "la orientación predeterminada de la placa, sin volteos",
  "zoom.in": "Acercar",
  "zoom.out": "Alejar",
  /* A button: the whole board in the view. */
  "zoom.fit": "ajustar",

  /* The info line under the view (la vista: feminine, so the phrases after it agree) ... */
  "info.top": "vista superior",
  "info.bottom": "vista inferior (reflejada)",
  /* ... then how it is turned or flipped; the phrases follow each other with a space. {deg}: degrees. */
  "info.rotated": "girada {deg}°",
  "info.asDrawn": "tal como se dibuja en KiCad",
  "info.flippedH": "volteada izquierda-derecha",
  "info.flippedV": "volteada arriba-abajo",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90, counter-clockwise). */
  "info.turned": "girada {deg}°, como el sitio muestra esta placa",
  /* A photo's credit (the info line): {owner} the photographer, {licence} the photos' licence (CC BY-SA 4.0). */
  photoCredit: "Foto: {owner}, {licence}, alineada con la placa",

  /* Links from a selected part or net to the same part / net in the other tabs ("Capas": board:tab.layers). */
  "link.layers": "en Capas",
  "link.schematic": "en el esquema",
  "link.3d": "en 3D",
  "link.stack": "en la pila de capas 3D",
  /* The link to a part's datasheet. */
  "link.datasheet": "hoja de datos",
  /* Buttons: zoom the view to the selected part / net; clear the selection (Esc: the key that does it too). */
  "sel.zoomTo": "encuadrar",
  "sel.clear": "deseleccionar",
  "sel.clearEsc": "deseleccionar (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none. */
  noNet: "(sin red)",
  /* A selected net's heading; {net}: its name (GND, VBUS). */
  "net.title": "Red {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Buscar componentes y redes",
  "loading.geometry": "Cargando la geometría de la placa...",
  /* The right panel (the selection): its name on its collapsed strip, then the same name inside a sentence. */
  "panel.selection": "Selección",
  "panel.selectionInSentence": "selección",

  /* A selected part's rows (the rows' names, lower case). */
  "part.mpn": "MPN",
  "part.replacement": "sustituto",
  "part.description": "descripción",
  "part.footprint": "huella",
  "part.side": "cara",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "no montado",
  /* The pins table's columns: the pin's number, its name, its net. */
  "pins.pin": "pin",
  "pins.name": "nombre",
  "pins.net": "red",
} satisfies Translation<"viewer", "es">;
