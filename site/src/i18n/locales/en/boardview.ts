/**
 * Namespace `boardview`, English source: the Boardview tab (components/Boardview.tsx): the left panel (search, side,
 * what is shown, orientation, the colour key, the files), the view's flip button and info line, the hover tooltip, the
 * right panel (a net, a part, a search's result, the board's summary). The words it shares with the other viewers
 * (side, orientation, zoom, the links to the other tabs, a part's rows, the pins table) are in `viewer`.
 *
 * Owner: phase 2. Keep as they are: Boardview (the tab's name and a kind of viewer), KiCad, OpenBoardView, FlexBV,
 * IPC-D-356, GND (a net's name), MPN, `.brd` and `.d356` (file types), the key names (Space, Enter, Esc, F, r / R, h /
 * v, 0, /), and what arrives as params (refs, pins, nets, board ids).
 */

import type { NamespaceMessages } from "../../types";

export default {
  noData: "No boardview data in this build.",

  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence (the tooltip
   * "show the {name} panel", common:panel.*). */
  "panel.label": "Boardview controls",
  "panel.view": "View",
  "panel.viewInSentence": "view",
  /* The search field (Enter: the key). */
  "search.placeholder": "part, net or MPN; Enter",
  /* Show: three checkboxes. */
  "show.vias": "vias",
  "show.other": "the other side, faint",
  "show.labels": "labels (parts, pin numbers)",
  /* Orientation: the rotate buttons' tooltips (R, r: the keys), the flip buttons' names for screen readers, the
   * rotation slider's name for screen readers, the fit button's tooltip (0: the key). */
  "orient.ccwTitle": "rotate (R)",
  "orient.cwTitle": "rotate (r)",
  "orient.flipH": "Flip left-right",
  "orient.flipV": "Flip up-down",
  "orient.rotationLabel": "Rotation, degrees",
  "zoom.fitTitle": "fit (0)",
  /* The colour key (a legend, then one line per colour of the drawing). */
  "key.label": "Colours",
  "key.padTop": "pad (top)",
  "key.padBottom": "pad (bottom)",
  "key.noNet": "no net",
  "key.selNet": "selected net",
  "key.selPart": "selected part / pad",
  /* The boardview's files (their names are links); `.brd`, `.d356`: file types, kept as they are. */
  "files.label": "Files",
  "files.text":
    "The `.brd` opens in OpenBoardView, FlexBV and other boardview viewers; the `.d356` is KiCad's IPC-D-356 netlist of the board.",
  keys: "Drag to pan, wheel or pinch to zoom. Keys: Space side, 0 fit, r / R rotate, h / v flip, + / -, arrows, / search, Esc clear, F full screen.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "Boardview of {board}, top side",
  "view.bottom": "Boardview of {board}, bottom side",
  /* The button on the view that shows the other side (Space: the key): its name for screen readers and its tooltip;
   * its text is the side's word (viewer:side.*). */
  "flip.toBottom": "Show the bottom side (Space)",
  "flip.toTop": "Show the top side (Space)",
  "flip.toBottomTitle": "show the bottom side (Space)",
  "flip.toTopTitle": "show the top side (Space)",
  /* The info line: the bottom side as seen (the top: viewer:info.top), then what this view is. */
  "info.bottom": "bottom view (seen from below, mirrored)",
  "info.source": "boardview of the KiCad redraw",
  /* The tooltip of a via under the pointer ({net}: its net, or viewer:noNet); two spaces, as the pads' tooltip. */
  "tip.via": "via  {net}",

  /* The right panel: its name on its collapsed strip, inside a sentence, and for screen readers. */
  "panel.info": "Info",
  "panel.infoInSentence": "info",
  "panel.infoLabel": "Boardview info",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Nets matching \"{query}\"",
  "found.none": "Not found",
  "found.noneText": "No part, net or MPN on {board} matches \"{query}\".",
  /* A clicked pad's line over its net: {pad} (U2.A1), its pin's name {name} (when known), <part/> the part's reference
   * (a link). */
  "net.clicked": "clicked: pad {pad} of <part/>",
  "net.clickedName": "clicked: pad {pad} ({name}) of <part/>",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias. English writes "(s)" for every count, as
   * it always has: give your language's real forms. */
  "net.counts": "{pads}, {vias}",
  "net.pads": { one: "{count} pad(s)", other: "{count} pad(s)" },
  "net.vias": { one: "{count} via(s)", other: "{count} via(s)" },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "top",
  "side.bottomShort": "bot",
  /* A part: after its reference when it is not fitted; its rows (value, order code: the maker and the part number);
   * the side with "(through-hole)" ({side}: viewer:side.*); the pins table's heading. */
  "part.dnp": "(not fitted)",
  "part.value": "value",
  "part.orderCode": "order code",
  "part.sideTht": "{side} (through-hole)",
  "part.pins": "pins",
  /* A net or part the link asked for that this board lacks ({net}, {part}: as asked). */
  "notHere.net": "Not on this board: net {net}.",
  "notHere.part": "Not on this board: part {part}.",
  /* Nothing selected: the help, then the board's size ({parts} common:count.parts, {pads} common:count.pads, {nets}
   * boardview:count.nets, {vias} boardview:count.vias). */
  hint:
    "Click a pad or via: its net (its pads on the other side show as dashed rings). Click a part: its data and pins. The bottom view is seen from below (mirrored left-right). Hover: what is under the pointer.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": { one: "{count} net", other: "{count} nets" },
  "count.vias": { one: "{count} via", other: "{count} vias" },
} as const satisfies NamespaceMessages;
