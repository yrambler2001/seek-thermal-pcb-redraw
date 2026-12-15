/**
 * Namespace `schematic`, Lietuvių (lt). Translated from ../../locales/en/schematic.ts (its comments kept): the
 * interactive schematic. KiCad lt terms: lapas (sheet), simbolis, laidas (wire), etiketė (label), lapo išvadas (sheet
 * pin), "Šaknis" (Root). Kept as they are: PDF, F and Enter, and the sheet names, references, pin and net names that
 * arrive as params.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers; on its collapsed strip (also the legend over the sheet tree) and
   * inside a sentence (common:panel.* quotes it, so it keeps its capital). */
  "panel.label": "Lapai ir paieška",
  "panel.sheets": "Lapai",
  "panel.sheetsInSentence": "Lapai",
  /* The search field (Enter: the key) and its name for screen readers; a search with no match. */
  "search.placeholder": "nuoroda arba tekstas; Enter",
  "search.label": "Ieškoti schemoje",
  "search.miss": "Joks tekstas lapuose neatitinka „{query}“.",
  /* The top sheet's name, where KiCad names it "/" (KiCad lt: "Šaknis"; lower case, as English writes "root"). */
  root: "šaknis",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "pasirinkta grandinė yra šiame lape",
  /* The link to the schematic as PDF. */
  pdf: "PDF failas",
  keys: "Vilkimas = slinkti, ratukas / suspaudimas = mastelis. Spustelėkite simbolį – pamatysite jo komponentą; išvadą, laidą ar etiketę – grandinę; lapo bloką – atversite jo lapą. F: visas ekranas.",
  /* The sheet's name for screen readers; {sheet}: the sheet's name. */
  "sheet.label": "Schemos lapas {sheet}",
  /* A sheet block on the drawing (Tab, then Enter opens it); {sheet}: the sheet it opens. */
  "block.open": "Atverti lapą {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Lapų kelias",
  /* The info line under the drawing. */
  "info.block": "{sheet}: spustelėkite, kad atvertumėte lapą",
  "info.sheetPin": "lapo išvadas {pin}",
  "info.sheet": "lapas {sheet} · {count}",
  "count.sheets": { one: "{count} lapas", few: "{count} lapai", many: "{count} lapo", other: "{count} lapų" },
  /* The selection panel with nothing selected. */
  hint: "Spustelėkite simbolį – pamatysite jo komponentą; išvadą, laidą ar etiketę – grandinę; lapo bloką – atversite jo lapą. Ieškokite pagal nuorodą arba tekstą.",
  /* A selected net: the schematic's own names for it, when they differ from the board's ({names}: a list) ... */
  "net.schNames": "schemoje: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} ir {pins} šiame lape;",
  "net.hereAndSheets": "{wires} ir {pins} šiame lape; lapuose {sheets}",
  "count.wires": { one: "{count} laidas", few: "{count} laidai", many: "{count} laido", other: "{count} laidų" },
  "count.pins": { one: "{count} išvadas", few: "{count} išvadai", many: "{count} išvado", other: "{count} išvadų" },
  /* On a pair's page: a part of one board in that board's Layers tab („Sluoksniai“: board:tab.layers) and in that
   * board's own schematic. */
  "pair.inLayers": "{ref} skirtuke „Sluoksniai“ ({board})",
  "pair.ownSchematic": "savo plokštės schemoje",
} satisfies Translation<"schematic", "lt">;
