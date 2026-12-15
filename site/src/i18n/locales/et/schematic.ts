/**
 * Namespace `schematic`, eesti. Translated from ../../locales/en/schematic.ts (keep its comments' meaning; you may
 * translate them): the interactive schematic. The sheets are KiCad's drawings, and the sheet names (Power, MCU, USB),
 * references, pin and net names arrive as params: keep them as they are. Keep: PDF, F and Enter (keys).
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence. */
  "panel.label": "Lehed ja otsing",
  "panel.sheets": "Lehed",
  "panel.sheetsInSentence": "Lehed",
  /* The search field (Enter: the key) and its name for screen readers; a search with no match. */
  "search.placeholder": "tähis või tekst; Enter",
  "search.label": "Otsi skeemist",
  "search.miss": "Lehtedel ei vasta päringule „{query}“ ükski tekst.",
  /* The top sheet's name, where KiCad names it "/". */
  root: "juurleht",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "valitud võrk on sellel lehel",
  /* The link to the schematic as PDF. */
  pdf: "PDF",
  keys:
    "Lohistamine = nihutamine, ratas / näpistus = suum. Klõpsake sümbolil, et näha selle komponenti, viigul, juhtmel või sildil, et näha selle võrku, lehe plokil, et avada selle leht. F: täisekraan.",
  /* The sheet's name for screen readers (the view, the drawing's alt text); {sheet}: the sheet's name. */
  "sheet.label": "Skeemileht {sheet}",
  /* A sheet block on the drawing (Tab, then Enter opens it); {sheet}: the sheet it opens. */
  "block.open": "Ava leht {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Lehtede rada",
  /* The info line under the drawing: a block under the pointer; a sheet pin under the pointer; else the sheet and how
   * many there are ({count}: schematic:count.sheets). */
  "info.block": "{sheet}: klõpsake lehe avamiseks",
  "info.sheetPin": "lehe viik {pin}",
  "info.sheet": "leht {sheet} · {count}",
  "count.sheets": { one: "{count} leht", other: "{count} lehte" },
  /* The selection panel with nothing selected. */
  hint: "Klõpsake sümbolil, et näha selle komponenti, viigul, juhtmel või sildil, et näha selle võrku, lehe plokil, et avada selle leht; otsige tähise või teksti järgi.",
  /* A selected net: the schematic's own names for it, when they differ from the board's ({names}: a list) ... */
  "net.schNames": "skeemil: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} ja {pins} sellel lehel;",
  "net.hereAndSheets": "{wires} ja {pins} sellel lehel; lehtedel {sheets}",
  "count.wires": { one: "{count} juhe", other: "{count} juhet" },
  "count.pins": { one: "{count} viik", other: "{count} viiku" },
  /* On a pair's page: a part of one board in that board's Layers tab („Kihid“, viewer:link.layers) and in that
   * board's own schematic. */
  "pair.inLayers": "{ref} vahekaardil „Kihid“ ({board})",
  "pair.ownSchematic": "oma skeemil",
} satisfies Translation<"schematic", "et">;
