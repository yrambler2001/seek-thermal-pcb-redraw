/**
 * Namespace `boardMini`, Ukrainian (uk). Translated from ../../locales/en/boardMini.ts (its comments' meaning kept): the
 * pair page's board previews. Kept as they are: layer names, references and pin numbers (params).
 */
import type { Translation } from "../../types";

export default {
  /* After the board's id and the connector: the copper layer shown, seen from below on the bottom side. */
  "side.below": "({layer}, вигляд знизу)",
  /* A button: the whole board, or back to the connector (lower case). */
  "fit.board": "уся плата",
  "fit.connector": "роз’єм",
  /* The preview's name for screen readers: {board} the board's id, {conn} the connector, {pin} the pin's number. */
  "canvas.pin": "{board}: {conn}, вивід {pin}",
} satisfies Translation<"boardMini", "uk">;
