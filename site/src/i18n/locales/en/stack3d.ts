/**
 * Namespace `stack3d`, English source: the 3D tab's layer stack (components/Stack3D.tsx): every layer of the board as a
 * plane, pulled apart with a slider, the layers' photos on them, a net picked by a click. Its loading line, its "clear"
 * and the axis legend are shared (viewer:loading.geometry, viewer:sel.clear, model3d:axes.*).
 *
 * Owner: phase 2. Keep as they are: the layer names (F.SilkS, F.Mask, F.Cu, In1.Cu …) and net names that arrive as
 * params.
 */

import type { NamespaceMessages } from "../../types";

export default {
  /* The toolbar: the spread slider (lower case in English: said after the slider's own name) ... */
  pullApart: "pull apart",
  /* ... a checkbox: every layer with a photo shows it ... */
  photos: "photos on the layers",
  /* ... one button per layer with a photo (the group's name for screen readers; a button's tooltip, {layer} its name). */
  "photos.group": "A photo per layer",
  "photos.title": "the photo on {layer}",
  /* The picked net: "net" then its name (<net/>: the name, bold), then a "clear" button. */
  net: "net <net/>",
  /* The planes' order and the help; {layers}: the layer names, top to bottom, as a list. */
  order: "Top to bottom: {layers}. Click a via or copper for its net.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "The layers of {board}, pulled apart",
} as const satisfies NamespaceMessages;
