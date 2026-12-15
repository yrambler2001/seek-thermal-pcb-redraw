/**
 * Namespace `stack3d`, Ukrainian (uk). Translated from ../../locales/en/stack3d.ts (its comments' meaning kept): the 3D
 * tab's layer stack. Kept as they are: the layer and net names that arrive as params.
 */
import type { Translation } from "../../types";

export default {
  /* The toolbar: the spread slider (lower case: said after the slider's own name) ... */
  pullApart: "рознести",
  /* ... a checkbox: every layer with a photo shows it ... */
  photos: "фото на шарах",
  /* ... one button per layer with a photo (the group's name; a button's tooltip, {layer} its name). */
  "photos.group": "По фото на шар",
  "photos.title": "фото на {layer}",
  /* The picked net: "net" then its name (<net/>: the name, bold). */
  net: "зв’язок <net/>",
  /* The planes' order and the help; {layers}: the layer names, top to bottom. */
  order: "Згори вниз: {layers}. Клацніть перехідний отвір або мідь, щоб побачити зв’язок.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "Шари {board} у рознесеному вигляді",
} satisfies Translation<"stack3d", "uk">;
