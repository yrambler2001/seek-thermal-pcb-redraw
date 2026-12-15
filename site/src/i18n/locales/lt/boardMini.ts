/**
 * Namespace `boardMini`, Lietuvių (lt). Translated from ../../locales/en/boardMini.ts (its comments kept): the two
 * board previews on a pair's page. Kept as they are: the layer names, references and pin numbers that arrive as params.
 */
import type { Translation } from "../../types";

export default {
  /* After the board's id and the connector: the copper layer shown, seen from below on the bottom side. */
  "side.below": "({layer}, žiūrint iš apačios)",
  /* A button: the preview shows the whole board, or goes back to the connector (lower case). */
  "fit.board": "visa plokštė",
  "fit.connector": "jungtis",
  /* The preview's name for screen readers with the joined pin. */
  "canvas.pin": "{board}: {conn}, išvadas {pin}",
} satisfies Translation<"boardMini", "lt">;
