/**
 * Namespace `pair`, Simplified Chinese (zh-Hans). Translated from ../../locales/en/pair.ts (its comments' meaning kept).
 * The pair's own notes are data of the pair maps and stay English.
 */
import type { Translation } from "../../types";

export default {
  /* {pair}: what the URL asked for, no pair of the site. */
  notFound: "没有配对 `{pair}`。<home>首页</home>",

  /* The two boards' cards: their role, then the board's marking. */
  "card.sensor": "传感器板",
  "card.main": "主板",
  "card.roleMarking": "{role}，{marking}",
  "card.alt": "{board} 的 KiCad 渲染图",

  "join.title": "连接处",
  "join.text":
    "点击连接对照表中的一行或连接器焊盘：将显示两块板上的该引脚、它在每块板上的网络，以及下方配对原理图中的网络。",
  /* One connector join: {aBoard}, {bBoard} board ids; {aRef}, {bRef} the connectors' references (P3, J3). */
  "connector.title": "连接器对接：{aBoard} {aRef} ↔ {bBoard} {bRef}",
  /* The join map's columns: {ref} a connector's reference, {board} a board's id. */
  "connector.pin": "{ref} 引脚",
  "connector.net": "{board} 网络",
  /* A badge on a pin that is open (not connected) on one board; its tooltip is the pair map's note. */
  "connector.open": "悬空",
  "contacts.title": "不相连的触点",

  "schematic.title": "配对原理图",
  /* {prefixes}: "S_ = S206_32FPS, Mosaic_ = Mosaic_PCB604_REV_B" (the prefixes stay as they are). */
  "schematic.text": "两块板作为一个电路；位号带有所属电路板的前缀（{prefixes}）。",
  /* {size}: common:size.*; <open>…</open>: the link to the PDF. */
  "schematic.pdf": "PDF（{size}）：<open>打开</open>。",
  "schematic.pdfOnly": "两块板作为一个电路（{size}）。<open>打开 PDF</open>",
  "schematic.pdfFallback": "打开配对原理图 PDF",
  "schematic.none": "此构建中没有配对原理图。",

  "download.title": "下载",
  /* The pair's zip, as the data names it (matched by the English words). */
  "dl.pairZip": "此配对：包含两块板的配对原理图项目",
} satisfies Translation<"pair", "zh-Hans">;
