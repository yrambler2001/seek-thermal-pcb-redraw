/**
 * Namespace `stack3d`, Russian (ru). Translated from ../../locales/en/stack3d.ts (its comments' meaning kept): the 3D
 * tab's layer stack. Kept as they are: the layer and net names that arrive as params.
 */
import type { Translation } from "../../types";

export default {
  /* The toolbar: the spread slider (lower case: said after the slider's own name) ... */
  pullApart: "разнести",
  /* ... a checkbox: every layer with a photo shows it ... */
  photos: "фото на слоях",
  /* ... one button per layer with a photo (the group's name; a button's tooltip, {layer} its name). */
  "photos.group": "По фото на слой",
  "photos.title": "фото на {layer}",
  /* The picked net: "net" then its name (<net/>: the name, bold). */
  net: "цепь <net/>",
  /* The planes' order and the help; {layers}: the layer names, top to bottom. */
  order: "Сверху вниз: {layers}. Щёлкните переходное отверстие или медь, чтобы увидеть цепь.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "Слои {board} в разнесённом виде",
} satisfies Translation<"stack3d", "ru">;
