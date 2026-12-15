/**
 * Namespace `boardMini`, Simplified Chinese (zh-Hans). Translated from ../../locales/en/boardMini.ts (its comments'
 * meaning kept): the pair page's board previews. Kept as they are: layer names, references and pin numbers (params).
 */
import type { Translation } from "../../types";

export default {
  /* After the board's id and the connector: the copper layer shown, seen from below on the bottom side. */
  "side.below": "（{layer}，从下方看）",
  /* A button: the whole board, or back to the connector. */
  "fit.board": "整板",
  "fit.connector": "连接器",
  /* The preview's name for screen readers: {board} the board's id, {conn} the connector, {pin} the pin's number. */
  "canvas.pin": "{board}：{conn}，引脚 {pin}",
} satisfies Translation<"boardMini", "zh-Hans">;
