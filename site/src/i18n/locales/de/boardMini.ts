/**
 * Namespace `boardMini`, Deutsch. Translated from ../../locales/en/boardMini.ts (keep its comments' meaning; you may
 * translate them): the two board previews on a pair's page. Keep as they are: the layer names, references and pin
 * numbers that arrive as params.
 */
import type { Translation } from "../../types";

export default {
  /* After the board's id and the connector: the copper layer shown, seen from below on the bottom side ({layer}: B.Cu). */
  "side.below": "({layer}, von unten gesehen)",
  /* A button: the preview shows the whole board, or goes back to the connector. */
  "fit.board": "ganze Platine",
  "fit.connector": "Steckverbinder",
  /* The preview's name for screen readers with the joined pin: {board} the board's id, {conn} the connector (P3),
   * {pin} the pin's number. */
  "canvas.pin": "{board}: {conn}, Pin {pin}",
} satisfies Translation<"boardMini", "de">;
