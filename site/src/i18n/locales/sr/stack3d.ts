/**
 * Namespace `stack3d`, Serbian, Latin script, ekavian (sr). Translated from ../../locales/en/stack3d.ts (its comments
 * kept): the 3D tab's layer stack. Kept as they are: the layer names and net names that arrive as params.
 */
import type { Translation } from "../../types";

export default {
  /* The toolbar: the spread slider (lower case: said after the slider's own name) ... */
  pullApart: "razmicanje",
  /* ... a checkbox: every layer with a photo shows it ... */
  photos: "fotografije na slojevima",
  /* ... one button per layer with a photo (the group's name for screen readers; a button's tooltip, {layer} its name). */
  "photos.group": "Po jedna fotografija za sloj",
  "photos.title": "fotografija na sloju {layer}",
  /* The picked net: "mreža" then its name (<net/>: the name, bold), then a "poništi" button. */
  net: "mreža <net/>",
  /* The planes' order and the help; {layers}: the layer names, top to bottom, as a list. */
  order: "Odozgo nadole: {layers}. Kliknite na viju ili bakar da biste videli mrežu.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "Slojevi ploče {board}, razmaknuti",
} satisfies Translation<"stack3d", "sr">;
