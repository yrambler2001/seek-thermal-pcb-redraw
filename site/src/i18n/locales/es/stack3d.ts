/**
 * Namespace `stack3d`, Español (es). Translated from ../../locales/en/stack3d.ts (keep its comments' meaning; you may
 * translate them): the 3D tab's layer stack. Kept as they are: the layer and net names that arrive as params.
 */
import type { Translation } from "../../types";

export default {
  /* The toolbar: the spread slider (lower case: said after the slider's own name) ... */
  pullApart: "separar",
  /* ... a checkbox: every layer with a photo shows it ... */
  photos: "fotos en las capas",
  /* ... one button per layer with a photo (the group's name; a button's tooltip, {layer} its name). */
  "photos.group": "Una foto por capa",
  "photos.title": "la foto de {layer}",
  /* The picked net: "red" then its name (<net/>: the name, bold). */
  net: "red <net/>",
  /* The planes' order and the help; {layers}: the layer names, top to bottom. */
  order: "De arriba abajo: {layers}. Haz clic en una vía o en el cobre para ver su red.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "Las capas de {board}, separadas",
} satisfies Translation<"stack3d", "es">;
