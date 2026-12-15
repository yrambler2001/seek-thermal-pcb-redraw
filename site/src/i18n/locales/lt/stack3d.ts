/**
 * Namespace `stack3d`, Lietuvių (lt). Translated from ../../locales/en/stack3d.ts (its comments kept): the 3D tab's
 * layer stack. Kept as they are: the layer names and net names that arrive as params.
 */
import type { Translation } from "../../types";

export default {
  /* The toolbar: the spread slider (lower case: said after the slider's own name) ... */
  pullApart: "išskleisti",
  /* ... a checkbox: every layer with a photo shows it ... */
  photos: "nuotraukos ant sluoksnių",
  /* ... one button per layer with a photo (the group's name for screen readers; a button's tooltip, {layer} its name). */
  "photos.group": "Nuotrauka kiekvienam sluoksniui",
  "photos.title": "nuotrauka sluoksnyje {layer}",
  /* The picked net: "grandinė" then its name (<net/>: the name, bold), then an "išvalyti" button. */
  net: "grandinė <net/>",
  /* The planes' order and the help; {layers}: the layer names, top to bottom, as a list. */
  order: "Iš viršaus į apačią: {layers}. Spustelėkite perkoją arba varį, kad pamatytumėte grandinę.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "{board} sluoksniai, išskleisti",
} satisfies Translation<"stack3d", "lt">;
