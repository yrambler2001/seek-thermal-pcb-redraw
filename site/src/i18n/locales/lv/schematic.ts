/**
 * Namespace `schematic`, Latviešu (lv). Translated from ../../locales/en/schematic.ts (its comments kept): the
 * interactive schematic. KiCad lv terms: lapa (sheet), simbols, vads (wire), etiķete (label), lapas izvads (sheet pin),
 * "Sakne" (Root). Kept as they are: PDF, F and Enter, and the sheet names, references, pin and net names that arrive
 * as params.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers; on its collapsed strip (also the legend over the sheet tree) and
   * inside a sentence (common:panel.* quotes it, so it keeps its capital). */
  "panel.label": "Lapas un meklēšana",
  "panel.sheets": "Lapas",
  "panel.sheetsInSentence": "Lapas",
  /* The search field (Enter: the key) and its name for screen readers; a search with no match. */
  "search.placeholder": "atsauce vai teksts; Enter",
  "search.label": "Meklēt shēmā",
  "search.miss": "Neviens teksts lapās neatbilst „{query}“.",
  /* The top sheet's name, where KiCad names it "/" (KiCad lv: "Sakne"; lower case, as English writes "root"). */
  root: "sakne",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "atlasītais tīkls ir šajā lapā",
  /* The link to the schematic as PDF. */
  pdf: "PDF fails",
  keys: "Vilkt = pārvietot, ritenītis / savilkšana = tālummaiņa. Noklikšķiniet uz simbola, lai redzētu tā komponentu; uz izvada, vada vai etiķetes, lai redzētu tīklu; uz lapas bloka, lai atvērtu tā lapu. F: pilnekrāna režīms.",
  /* The sheet's name for screen readers; {sheet}: the sheet's name. */
  "sheet.label": "Shēmas lapa {sheet}",
  /* A sheet block on the drawing (Tab, then Enter opens it); {sheet}: the sheet it opens. */
  "block.open": "Atvērt lapu {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Lapu ceļš",
  /* The info line under the drawing. */
  "info.block": "{sheet}: noklikšķiniet, lai atvērtu lapu",
  "info.sheetPin": "lapas izvads {pin}",
  "info.sheet": "lapa {sheet} · {count}",
  "count.sheets": { zero: "{count} lapu", one: "{count} lapa", other: "{count} lapas" },
  /* The selection panel with nothing selected. */
  hint: "Noklikšķiniet uz simbola, lai redzētu tā komponentu; uz izvada, vada vai etiķetes, lai redzētu tīklu; uz lapas bloka, lai atvērtu tā lapu. Meklējiet pēc atsauces vai teksta.",
  /* A selected net: the schematic's own names for it, when they differ from the board's ({names}: a list) ... */
  "net.schNames": "shēmā: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} un {pins} šajā lapā;",
  "net.hereAndSheets": "{wires} un {pins} šajā lapā; lapās {sheets}",
  "count.wires": { zero: "{count} vadu", one: "{count} vads", other: "{count} vadi" },
  "count.pins": { zero: "{count} izvadu", one: "{count} izvads", other: "{count} izvadi" },
  /* On a pair's page: a part of one board in that board's Layers tab („Slāņi“: board:tab.layers) and in that board's
   * own schematic. */
  "pair.inLayers": "{ref} cilnē „Slāņi“ ({board})",
  "pair.ownSchematic": "savas plates shēmā",
} satisfies Translation<"schematic", "lv">;
