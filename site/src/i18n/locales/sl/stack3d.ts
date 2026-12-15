/** Namespace `stack3d`, Slovenian (slovenščina). Translated from ../../locales/en/stack3d.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The 3D tab's layer stack. Kept as they are: the layer names (F.SilkS, F.Mask, F.Cu, In1.Cu …) and net names that
 * arrive as params. */
export default {
  /* The toolbar: the spread slider (lower case: said after the slider's own name) ... */
  pullApart: "razmik",
  /* ... a checkbox: every layer with a photo shows it ... */
  photos: "fotografije na slojih",
  /* ... one button per layer with a photo (the group's name for screen readers; a button's tooltip, {layer} its name). */
  "photos.group": "Fotografija za vsak sloj",
  "photos.title": "fotografija na {layer}",
  /* The picked net: "vozlišče" then its name (<net/>: the name, bold), then a "počisti" button. */
  net: "vozlišče <net/>",
  /* The planes' order and the help; {layers}: the layer names, top to bottom, as a list. */
  order: "Od zgoraj navzdol: {layers}. Kliknite skoznjo luknjo ali baker, da vidite vozlišče.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "Sloji plošče {board}, razmaknjeni",
} satisfies Translation<"stack3d", "sl">;
