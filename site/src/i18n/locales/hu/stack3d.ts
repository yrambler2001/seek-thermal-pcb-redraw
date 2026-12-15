/**
 * Namespace `stack3d`, magyar. Translated from ../../locales/en/stack3d.ts (keep its comments' meaning; you may
 * translate them): the 3D tab's layer stack. Keep as they are: the layer and net names that arrive as params.
 */
import type { Translation } from "../../types";

export default {
  /* The toolbar: the spread slider (said after the slider's own name) ... */
  pullApart: "széthúzás",
  /* ... a checkbox: every layer with a photo shows it ... */
  photos: "fényképek a rétegeken",
  /* ... one button per layer with a photo (the group's name for screen readers; a button's tooltip, {layer} its name). */
  "photos.group": "Rétegenként egy fénykép",
  "photos.title": "fénykép ezen a rétegen: {layer}",
  /* The picked net: "hálózat:" then its name (<net/>: the name, bold), then a "clear" button. */
  net: "hálózat: <net/>",
  /* The planes' order and the help; {layers}: the layer names, top to bottom, as a list. */
  order: "Felülről lefelé: {layers}. Kattintson egy viára vagy rézre a hálózatáért.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "A rétegek széthúzva: {board}",
} satisfies Translation<"stack3d", "hu">;
