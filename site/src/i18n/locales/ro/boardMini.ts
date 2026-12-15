/**
 * Namespace `boardMini`, Romanian (ro). Translated from ../../locales/en/boardMini.ts (its comments kept): the two board
 * previews on a pair's page. Kept as they are: the layer names, references and pin numbers that arrive as params.
 */
import type { Translation } from "../../types";

export default {
  /* After the board's id and the connector: the copper layer shown, seen from below on the bottom side ({layer}: B.Cu). */
  "side.below": "({layer}, văzut de dedesubt)",
  /* A button: the preview shows the whole board, or goes back to the connector (lower case). */
  "fit.board": "placa întreagă",
  "fit.connector": "conectorul",
  /* The preview's name for screen readers with the joined pin: {board} the board's id, {conn} the connector (P3),
   * {pin} the pin's number. */
  "canvas.pin": "{board}: {conn}, pinul {pin}",
} satisfies Translation<"boardMini", "ro">;
