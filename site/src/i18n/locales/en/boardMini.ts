/**
 * Namespace `boardMini`, English source: the two board previews on a pair's page (components/BoardMini.tsx), each the
 * connector's side of one board with the joined pin. Their links to the board's tabs, "no net" and the loading line are
 * shared (viewer:link.*, common:noNet, common:loading).
 *
 * Owner: phase 2. Keep as they are: the layer names (F.Cu, B.Cu), references and pin numbers that arrive as params.
 */

import type { NamespaceMessages } from "../../types";

export default {
  /* After the board's id and the connector: the copper layer shown, seen from below on the bottom side ({layer}: B.Cu). */
  "side.below": "({layer}, seen from below)",
  /* A button: the preview shows the whole board, or goes back to the connector (lower case in English). */
  "fit.board": "whole board",
  "fit.connector": "the connector",
  /* The preview's name for screen readers with the joined pin: {board} the board's id, {conn} the connector (P3),
   * {pin} the pin's number. */
  "canvas.pin": "{board}: {conn}, pin {pin}",
} as const satisfies NamespaceMessages;
