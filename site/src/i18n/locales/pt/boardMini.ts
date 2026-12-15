/**
 * Namespace `boardMini`, Português europeu (pt). Translated from ../../locales/en/boardMini.ts (keep its comments'
 * meaning; you may translate them): the two board previews on a pair's page. Kept as they are: layer names,
 * references and pin numbers (params).
 */
import type { Translation } from "../../types";

export default {
  /* After the board's id and the connector: the copper layer shown, seen from below on the bottom side. */
  "side.below": "({layer}, vista de baixo)",
  /* A button: the preview shows the whole board, or goes back to the connector (lower case). */
  "fit.board": "placa inteira",
  "fit.connector": "o conector",
  /* The preview's name for screen readers with the joined pin. */
  "canvas.pin": "{board}: {conn}, pino {pin}",
} satisfies Translation<"boardMini", "pt">;
