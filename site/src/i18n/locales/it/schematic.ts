/**
 * Namespace `schematic`, Italiano (it). Translated from ../../locales/en/schematic.ts (keep its comments' meaning; you
 * may translate them): the interactive schematic. KiCad's terms (it): foglio, simbolo, filo (wire), etichetta, pin del
 * foglio; the root sheet is "foglio radice". Kept as they are: the sheet names, references, pin and net names
 * (params), PDF, F and Enter.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence. */
  "panel.label": "Fogli e ricerca",
  "panel.sheets": "Fogli",
  "panel.sheetsInSentence": "fogli",
  /* The search field (Enter: the key) and its name; a search with no match ({query}: what was typed). */
  "search.placeholder": "riferimento o testo; Enter",
  "search.label": "Cerca nello schema",
  "search.miss": "Nessun testo dei fogli corrisponde a «{query}».",
  /* The top sheet's name (KiCad it: "foglio radice"; said after "foglio" / alone in the tree and the path). */
  root: "radice",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "il collegamento selezionato è su questo foglio",
  /* The link to the schematic as PDF. */
  pdf: "il PDF",
  keys:
    "Trascina = sposta, rotellina / pizzico = zoom. Fai clic su un simbolo per il suo componente, su un pin, un filo o un’etichetta per il suo collegamento, su un blocco di foglio per aprire il suo foglio. F: schermo intero.",
  /* The sheet's name for screen readers; {sheet}: the sheet's name. */
  "sheet.label": "Foglio dello schema {sheet}",
  /* A sheet block on the drawing (for screen readers); {sheet}: the sheet it opens. */
  "block.open": "Apri il foglio {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Percorso dei fogli",
  /* The info line under the drawing. */
  "info.block": "{sheet}: fai clic per aprire il foglio",
  "info.sheetPin": "pin del foglio {pin}",
  "info.sheet": "foglio {sheet} · {count}",
  "count.sheets": { one: "{count} foglio", many: "{count} di fogli", other: "{count} fogli" },
  /* The selection panel with nothing selected. */
  hint: "Fai clic su un simbolo per il suo componente, su un pin, un filo o un’etichetta per il suo collegamento, su un blocco di foglio per aprire il suo foglio; cerca per riferimento o testo.",
  /* A selected net: the schematic's own names for it ({names}: a list) ... */
  "net.schNames": "nello schema: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} e {pins} su questo foglio;",
  "net.hereAndSheets": "{wires} e {pins} su questo foglio; sui fogli {sheets}",
  "count.wires": { one: "{count} filo", many: "{count} di fili", other: "{count} fili" },
  "count.pins": { one: "{count} pin", many: "{count} di pin", other: "{count} pin" },
  /* On a pair's page: a part of one board in that board's Layers tab ("Strati") and in its own schematic. */
  "pair.inLayers": "{ref} in Strati ({board})",
  "pair.ownSchematic": "nel suo schema",
} satisfies Translation<"schematic", "it">;
