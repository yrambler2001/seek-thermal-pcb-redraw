/** Namespace `boardMini`, Slovenian (slovenščina). Translated from ../../locales/en/boardMini.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The two board previews on a pair's page. Kept as they are: the layer names (F.Cu, B.Cu), references and pin numbers
 * that arrive as params. */
export default {
  /* After the board's id and the connector: the copper layer shown, seen from below on the bottom side ({layer}: B.Cu). */
  "side.below": "({layer}, gledano od spodaj)",
  /* A button: the preview shows the whole board, or goes back to the connector (lower case). */
  "fit.board": "cela plošča",
  "fit.connector": "konektor",
  /* The preview's name for screen readers with the joined pin: {board} the board's id, {conn} the connector (P3),
   * {pin} the pin's number. */
  "canvas.pin": "{board}: {conn}, priključek {pin}",
} satisfies Translation<"boardMini", "sl">;
