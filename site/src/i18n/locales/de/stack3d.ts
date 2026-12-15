/**
 * Namespace `stack3d`, Deutsch. Translated from ../../locales/en/stack3d.ts (keep its comments' meaning; you may
 * translate them): the 3D tab's layer stack. Keep as they are: the layer and net names that arrive as params.
 */
import type { Translation } from "../../types";

export default {
  /* The toolbar: the spread slider (said after the slider's own name) ... */
  pullApart: "auseinanderziehen",
  /* ... a checkbox: every layer with a photo shows it ... */
  photos: "Fotos auf den Lagen",
  /* ... one button per layer with a photo (the group's name for screen readers; a button's tooltip, {layer} its name). */
  "photos.group": "Ein Foto pro Lage",
  "photos.title": "das Foto auf {layer}",
  /* The picked net: "Netz" then its name (<net/>: the name, bold), then a "clear" button. */
  net: "Netz <net/>",
  /* The planes' order and the help; {layers}: the layer names, top to bottom, as a list. */
  order: "Von oben nach unten: {layers}. Klicken Sie auf ein Via oder Kupfer für sein Netz.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "Die Lagen von {board}, auseinandergezogen",
} satisfies Translation<"stack3d", "de">;
