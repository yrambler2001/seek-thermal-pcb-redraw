/**
 * Namespace `layers`, English source: the Layers tab (components/Layers.tsx, drawn with WebGL 2) and its fallback for
 * browsers without WebGL 2 (components/LayerView.tsx, the "fallback.*" keys). The words the viewers share (side,
 * orientation, zoom, the info line, the links to the other tabs, a part's rows) are in the `viewer` namespace.
 *
 * Owner: phase 2. Keep as they are: KiCad, Fab (KiCad's fabrication layer), MPN, mil (a unit: a thousandth of an inch),
 * the key names (Enter, Space, Esc, F, r / R, h / v, [ ], /), the layer and photo names (F.Cu, In1.Cu, X-ray 1 … 4),
 * and what arrives as params. "Boardview" is the tab's name (board:tab.boardview).
 */

import type { NamespaceMessages } from "../../types";

export default {
  /* The left panel: its name for screen readers, then its name on its collapsed strip and inside a sentence (the
   * tooltip "show the {name} panel", common:panel.*). */
  "panel.label": "Layers and display",
  "panel.layers": "Layers",
  "panel.layersInSentence": "layers",
  /* The panel's groups of layers (legends). */
  "group.copper": "Copper",
  "group.mask": "Solder mask",
  "group.silk": "Silkscreen",
  "group.xray": "X-ray",
  "group.photos": "Photos",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Drawing only",
  /* After a layer's name: one letter each for what the entry has, P a photo, R KiCad's drawing (rendered); screen
   * readers skip them. */
  "avail.photo": "P",
  "avail.render": "R",
  /* The fallback viewer: an entry's tooltip (what it has), and the view's name for screen readers, "{board} {layer}:
   * {what}" with {what} one of the "what.*" below. */
  "what.photo": "photo",
  "what.drawing": "KiCad drawing",
  "what.photoPlusDrawing": "photo + KiCad drawing",
  "what.photoAndDrawing": "photo and KiCad drawing",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. {layer}: its name. */
  "extra.label": "also draw {layer}",
  "extra.title": "also draw this layer",

  /* What the view shows (three buttons): the photo, both (KiCad's drawing over the photo), KiCad's drawing alone. The
   * swipe line's two sides say "photo" and "KiCad" with the same keys. */
  "mode.photo": "photo",
  "mode.both": "both",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "KiCad opacity {pct}%",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "swipe (photo | KiCad)",
  "swipe.handle": "Swipe line: drag",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "part outlines",
  "outlines.title": "each part's body (its Fab drawing, else its courtyard, else the box of its pads: as the Boardview)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. */
  "search.placeholder": "part, MPN or net; Enter",
  "search.miss": "Nothing on {board} matches \"{query}\".",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm, three decimals), a copper zone; {net} the net
   * (or viewer:noNet), {layer} the layer's name. A pad's tooltip has no words of its own. */
  "tip.via": "via · {net}",
  "tip.track": "track {width} mm · {net} · {layer}",
  "tip.zone": "zone · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 is the raw X-ray of the whole board (every layer at once; copper and vias dark), the inner layers' photo; 2-4 are its renders (2 global contrast, copper dark; 3 + local detail; 4 the local detail alone, copper lighter).",
  "help.inner":
    "Inner-layer photos: the copper artwork lines up; the drilled holes sit ~2-3 mil off the drawn vias (the fab's inner-layer offset of the original).",
  keys:
    "Hover: what is under the pointer; click a pad / track / via / zone: its net on every copper layer; click a part: its pins. Keys: arrows, + / -, 0, Space side, r / R, h / v, [ ], / search, Esc, F full screen.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint": "Click a pad, track, via or zone for its net, or a part for its pins. Search by part, MPN or net.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "named in the schematic: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; copper on {layers}.",
  /* English has always written these two in the plural, also for one ("1 vias"): give your language's real forms. */
  "count.pads": { one: "{count} pads", other: "{count} pads" },
  "count.vias": { one: "{count} vias", other: "{count} vias" },

  /* The fallback viewer (no WebGL 2): its rotate buttons' tooltips (R and r: the keys), its help texts, its keys.
   * {bottom}: the "bottom" button's word (viewer:side.bottom). */
  "fallback.rotateLeft": "rotate left (R)",
  "fallback.rotateRight": "rotate right (r)",
  "fallback.help.xray":
    "The sensor boards' inner layers could not be photographed: their photo is an X-ray of the whole board (every layer at once). X-ray 1 is the raw image (the inner layers' photo; copper and vias dark), 2-4 are its renders (2: one global contrast curve, copper dark; 3: with the local detail added; 4: the local detail alone, copper lighter than its surroundings). The inner copper was read from them.",
  "fallback.help.photos":
    "One photo of the original by itself, aligned to the board (no KiCad drawing). Photos are stored in top view: bottom-side photos appear mirrored; use \"{bottom}\" to see them as from below.",
  "fallback.help.inner":
    "Inner layers were photographed after grinding the board down. The copper artwork lines up; the drilled holes sit ~2-3 mil off the drawn vias on these photos (the fab's inner-layer offset of the original board).",
  "fallback.help.bottom": "All photos are stored in top view: a bottom layer appears mirrored. Use \"{bottom}\" to see it as from below.",
  "fallback.keys":
    "Drag = pan, wheel / pinch = zoom, keys: arrows, + / -, 0 fit, Space side, r / R rotate, h / v flip, [ ] layer, F full screen.",
} as const satisfies NamespaceMessages;
