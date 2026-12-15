/**
 * Namespace `stack3d`, Italiano (it). Translated from ../../locales/en/stack3d.ts (keep its comments' meaning; you may
 * translate them): the 3D tab's layer stack. Kept as they are: the layer and net names that arrive as params.
 */
import type { Translation } from "../../types";

export default {
  /* The toolbar: the spread slider (lower case: said after the slider's own name) ... */
  pullApart: "separa",
  /* ... a checkbox: every layer with a photo shows it ... */
  photos: "foto sugli strati",
  /* ... one button per layer with a photo (the group's name; a button's tooltip, {layer} its name). */
  "photos.group": "Una foto per strato",
  "photos.title": "la foto su {layer}",
  /* The picked net: "collegamento" then its name (<net/>: the name, bold). */
  net: "collegamento <net/>",
  /* The planes' order and the help; {layers}: the layer names, top to bottom. */
  order: "Dall’alto in basso: {layers}. Fai clic su una via o sul rame per il suo collegamento.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "Gli strati di {board}, separati",
} satisfies Translation<"stack3d", "it">;
