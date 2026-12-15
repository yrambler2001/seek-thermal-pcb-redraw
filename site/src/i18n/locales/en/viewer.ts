/**
 * Namespace `viewer`, English source: the words the board's viewers share (Layers and its fallback without WebGL 2,
 * the 3D views, Boardview, Schematic, the pair page's board previews), so each viewer says them the same way: the side
 * and orientation controls, zoom, the info line under the view (src/viewxf.ts orientNote), the photo credit
 * (src/data.ts photoCredit), the links from a selection to the other tabs, a part's rows and its pins table.
 *
 * Owner: phase 2. The words of one viewer only are in its own namespace (layers, model3d, stack3d, boardview,
 * schematic, boardMini). Keep as they are: KiCad, MPN (or your language's usual abbreviation), the key names (Esc, h,
 * v), and what arrives as params (layer names F.Cu …, net names GND …, board ids, the photographer's name, licence
 * ids).
 */

import type { NamespaceMessages } from "../../types";

export default {
  /* The side of the board the view shows: the group's (and its legend's) name, then the two buttons (lower case in
   * English). "top" and "bottom" are also the values of a part's "side" row. */
  "side.label": "Side",
  "side.top": "top",
  "side.bottom": "bottom",
  /* The legend over what the view draws (Layers: photo / both / KiCad, the opacity, the swipe line; Boardview: vias,
   * the other side, labels). */
  "show.label": "Show",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Orientation",
  "orient.group": "Rotate and flip",
  "orient.ccw": "Rotate 90 degrees counter-clockwise",
  "orient.cw": "Rotate 90 degrees clockwise",
  /* The flip buttons' tooltips; h and v are the keys that do it. */
  "orient.flipH": "flip left-right (h)",
  "orient.flipV": "flip up-down (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "rotation {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "reset",
  "orient.resetTitle": "the board's default orientation, no flips",
  "zoom.in": "Zoom in",
  "zoom.out": "Zoom out",
  /* A button: the whole board in the view. */
  "zoom.fit": "fit",

  /* The info line under the view: which side is seen ... */
  "info.top": "top view",
  "info.bottom": "bottom view (mirrored)",
  /* ... then, when the view is turned or flipped, how; the phrases follow each other with a space ("rotated 90°
   * flipped left-right"). {deg}: degrees. "as drawn in KiCad": the rotation 0 of a board the site shows turned. */
  "info.rotated": "rotated {deg}°",
  "info.asDrawn": "as drawn in KiCad",
  "info.flippedH": "flipped left-right",
  "info.flippedV": "flipped up-down",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90, counter-clockwise). */
  "info.turned": "turned {deg}° as the site shows this board",
  /* A photo's credit (the info line): {owner} the photographer, {licence} the photos' licence (CC BY-SA 4.0). */
  photoCredit: "Photo: {owner}, {licence}, aligned to the board",

  /* Links from a selected part or net to the same part / net in the other tabs. "Layers" is the tab's name
   * (board:tab.layers); "3D layer stack" is the 3D tab's mode board:mode.stack. */
  "link.layers": "in Layers",
  "link.schematic": "in the schematic",
  "link.3d": "in 3D",
  "link.stack": "in the 3D layer stack",
  /* The link to a part's datasheet. */
  "link.datasheet": "datasheet",
  /* Buttons: zoom the view to the selected part / net; clear the selection (Esc: the key that does it too). */
  "sel.zoomTo": "zoom to it",
  "sel.clear": "clear",
  "sel.clearEsc": "clear (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none. */
  noNet: "(no net)",
  /* A selected net's heading; {net}: its name (GND, VBUS). */
  "net.title": "Net {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Search parts and nets",
  "loading.geometry": "Loading the board's geometry...",
  /* The right panel (the selection): its name on its collapsed strip and for screen readers, then the same name said
   * inside a sentence (its button's tooltip "show the {name} panel", common:panel.*). */
  "panel.selection": "Selection",
  "panel.selectionInSentence": "selection",

  /* A selected part's rows (a small table; the rows' names, lower case in English). */
  "part.mpn": "MPN",
  "part.replacement": "replacement",
  "part.description": "description",
  "part.footprint": "footprint",
  "part.side": "side",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "not fitted",
  /* The pins table's columns: the pin's number, its name, its net. */
  "pins.pin": "pin",
  "pins.name": "name",
  "pins.net": "net",
} as const satisfies NamespaceMessages;
