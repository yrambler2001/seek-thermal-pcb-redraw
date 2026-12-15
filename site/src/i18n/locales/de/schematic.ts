/**
 * Namespace `schematic`, Deutsch. Translated from ../../locales/en/schematic.ts (keep its comments' meaning; you may
 * translate them): the interactive schematic. The sheets are KiCad's drawings, and the sheet names (Power, MCU, USB),
 * references, pin and net names arrive as params: keep them as they are. Keep: PDF, F and Enter (keys).
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence. */
  "panel.label": "Blätter und Suche",
  "panel.sheets": "Blätter",
  "panel.sheetsInSentence": "Blätter",
  /* The search field (Enter: the key) and its name for screen readers; a search with no match. */
  "search.placeholder": "Referenz oder Text; Enter",
  "search.label": "Schaltplan durchsuchen",
  "search.miss": "Kein Text auf den Blättern passt zu „{query}“.",
  /* The top sheet's name, where KiCad names it "/". */
  root: "Hauptblatt",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "das ausgewählte Netz ist auf diesem Blatt",
  /* The link to the schematic as PDF. */
  pdf: "das PDF",
  keys:
    "Ziehen = verschieben, Rad / Pinch-Geste = zoomen. Klicken Sie auf ein Symbol für sein Bauteil, auf einen Pin, eine Verbindung oder ein Label für das Netz, auf ein Blattsymbol, um sein Blatt zu öffnen. F: Vollbild.",
  /* The sheet's name for screen readers (the view, the drawing's alt text); {sheet}: the sheet's name. */
  "sheet.label": "Schaltplanblatt {sheet}",
  /* A sheet block on the drawing (Tab, then Enter opens it); {sheet}: the sheet it opens. */
  "block.open": "Blatt {sheet} öffnen",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Blattpfad",
  /* The info line under the drawing: a block under the pointer; a sheet pin under the pointer; else the sheet and how
   * many there are ({count}: schematic:count.sheets). */
  "info.block": "{sheet}: Klicken öffnet das Blatt",
  "info.sheetPin": "Blatt-Pin {pin}",
  "info.sheet": "Blatt {sheet} · {count}",
  "count.sheets": { one: "{count} Blatt", other: "{count} Blätter" },
  /* The selection panel with nothing selected. */
  hint: "Klicken Sie auf ein Symbol für sein Bauteil, auf einen Pin, eine Verbindung oder ein Label für das Netz, auf ein Blattsymbol, um sein Blatt zu öffnen; suchen Sie nach Referenz oder Text.",
  /* A selected net: the schematic's own names for it, when they differ from the board's ({names}: a list) ... */
  "net.schNames": "im Schaltplan: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} und {pins} auf diesem Blatt;",
  "net.hereAndSheets": "{wires} und {pins} auf diesem Blatt; auf den Blättern {sheets}",
  "count.wires": { one: "{count} Verbindung", other: "{count} Verbindungen" },
  "count.pins": { one: "{count} Pin", other: "{count} Pins" },
  /* On a pair's page: a part of one board in that board's Layers tab ("Lagen") and in that board's own schematic. */
  "pair.inLayers": "{ref} in „Lagen“ ({board})",
  "pair.ownSchematic": "in seinem eigenen Schaltplan",
} satisfies Translation<"schematic", "de">;
