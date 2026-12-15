/** Namespace `stack3d`, Slovak (slovenčina). Translated from ../../locales/en/stack3d.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The 3D tab's layer stack. Kept as they are: the layer names (F.SilkS, F.Mask, F.Cu, In1.Cu …) and net names that
 * arrive as params. */
export default {
  /* The toolbar: the spread slider (lower case: said after the slider's own name) ... */
  pullApart: "oddialenie",
  /* ... a checkbox: every layer with a photo shows it ... */
  photos: "fotografie na vrstvách",
  /* ... one button per layer with a photo (the group's name for screen readers; a button's tooltip, {layer} its name). */
  "photos.group": "Fotografia pre každú vrstvu",
  "photos.title": "fotografia na {layer}",
  /* The picked net: "spoj" then its name (<net/>: the name, bold), then a "zrušiť" button. */
  net: "spoj <net/>",
  /* The planes' order and the help; {layers}: the layer names, top to bottom, as a list. */
  order: "Zhora nadol: {layers}. Kliknutím na prekov alebo meď zobrazíte spoj.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "Vrstvy dosky {board}, oddialené od seba",
} satisfies Translation<"stack3d", "sk">;
