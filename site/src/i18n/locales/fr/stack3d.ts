/**
 * Namespace `stack3d`, Français (fr). Translated from ../../locales/en/stack3d.ts (keep its comments' meaning; you may
 * translate them): the 3D tab's layer stack. Kept as they are: the layer and net names that arrive as params.
 */
import type { Translation } from "../../types";

export default {
  /* The toolbar: the spread slider (lower case: said after the slider's own name) ... */
  pullApart: "écarter",
  /* ... a checkbox: every layer with a photo shows it ... */
  photos: "photos sur les couches",
  /* ... one button per layer with a photo (the group's name; a button's tooltip, {layer} its name). */
  "photos.group": "Une photo par couche",
  "photos.title": "la photo sur {layer}",
  /* The picked net: "net" then its name (<net/>: the name, bold). */
  net: "net <net/>",
  /* The planes' order and the help; {layers}: the layer names, top to bottom. */
  order: "De haut en bas : {layers}. Cliquez sur un via ou sur du cuivre pour voir son net.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "Les couches de {board}, écartées",
} satisfies Translation<"stack3d", "fr">;
