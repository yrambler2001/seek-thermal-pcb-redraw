/**
 * Namespace `stack3d`, Português europeu (pt). Translated from ../../locales/en/stack3d.ts (keep its comments'
 * meaning; you may translate them): the 3D tab's layer stack. Kept as they are: the layer and net names that arrive
 * as params.
 */
import type { Translation } from "../../types";

export default {
  /* The toolbar: the spread slider (lower case: said after the slider's own name) ... */
  pullApart: "separar",
  /* ... a checkbox: every layer with a photo shows it ... */
  photos: "fotografias nas camadas",
  /* ... one button per layer with a photo (the group's name; a button's tooltip, {layer} its name). */
  "photos.group": "Uma fotografia por camada",
  "photos.title": "a fotografia em {layer}",
  /* The picked net: "rede" then its name (<net/>: the name, bold). */
  net: "rede <net/>",
  /* The planes' order and the help; {layers}: the layer names, top to bottom. */
  order: "De cima para baixo: {layers}. Clique numa via ou no cobre para ver a sua rede.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "As camadas de {board}, separadas",
} satisfies Translation<"stack3d", "pt">;
