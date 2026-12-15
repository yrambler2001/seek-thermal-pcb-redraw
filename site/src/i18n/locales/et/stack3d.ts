/**
 * Namespace `stack3d`, eesti. Translated from ../../locales/en/stack3d.ts (keep its comments' meaning; you may
 * translate them): the 3D tab's layer stack. Keep as they are: the layer and net names that arrive as params.
 */
import type { Translation } from "../../types";

export default {
  /* The toolbar: the spread slider (said after the slider's own name) ... */
  pullApart: "tõmba lahku",
  /* ... a checkbox: every layer with a photo shows it ... */
  photos: "fotod kihtidel",
  /* ... one button per layer with a photo (the group's name for screen readers; a button's tooltip, {layer} its name). */
  "photos.group": "Üks foto kihi kohta",
  "photos.title": "foto kihil {layer}",
  /* The picked net: "võrk" then its name (<net/>: the name, bold), then a "clear" button. */
  net: "võrk <net/>",
  /* The planes' order and the help; {layers}: the layer names, top to bottom, as a list. */
  order: "Ülevalt alla: {layers}. Klõpsake läbiviigul või vasel, et näha selle võrku.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "Plaadi {board} kihid lahku tõmmatuna",
} satisfies Translation<"stack3d", "et">;
