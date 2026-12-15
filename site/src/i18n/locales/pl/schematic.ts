/**
 * Namespace `schematic`, Polski (pl). Translated from ../../locales/en/schematic.ts (its comments kept): the
 * interactive schematic. KiCad pl terms: arkusz (sheet), symbol, połączenie (wire), etykieta (label), pin arkusza
 * (sheet pin), "Główny" (Root). Kept as they are: PDF, F and Enter, and the sheet names, references, pin and net names
 * that arrive as params.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers; on its collapsed strip (also the legend over the sheet tree) and
   * inside a sentence (common:panel.* quotes it, so it keeps its capital). */
  "panel.label": "Arkusze i wyszukiwanie",
  "panel.sheets": "Arkusze",
  "panel.sheetsInSentence": "Arkusze",
  /* The search field (Enter: the key) and its name for screen readers; a search with no match. */
  "search.placeholder": "oznaczenie lub tekst; Enter",
  "search.label": "Szukaj na schemacie",
  "search.miss": "Żaden tekst na arkuszach nie pasuje do „{query}”.",
  /* The top sheet's name, where KiCad names it "/" (KiCad pl: "Główny"; lower case, as English writes "root"). */
  root: "główny",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "zaznaczona sieć jest na tym arkuszu",
  /* The link to the schematic as PDF. */
  pdf: "plik PDF",
  keys: "Przeciągnij = przesuń, kółko / szczypanie = powiększenie. Kliknij symbol, aby zobaczyć jego element; pin, połączenie lub etykietę, aby zobaczyć sieć; blok arkusza, aby otworzyć arkusz. F: pełny ekran.",
  /* The sheet's name for screen readers; {sheet}: the sheet's name. */
  "sheet.label": "Arkusz schematu {sheet}",
  /* A sheet block on the drawing (Tab, then Enter opens it); {sheet}: the sheet it opens. */
  "block.open": "Otwórz arkusz {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Ścieżka arkuszy",
  /* The info line under the drawing. */
  "info.block": "{sheet}: kliknij, aby otworzyć arkusz",
  "info.sheetPin": "pin arkusza {pin}",
  "info.sheet": "arkusz {sheet} · {count}",
  "count.sheets": { one: "{count} arkusz", few: "{count} arkusze", many: "{count} arkuszy", other: "{count} arkusza" },
  /* The selection panel with nothing selected. */
  hint: "Kliknij symbol, aby zobaczyć jego element; pin, połączenie lub etykietę, aby zobaczyć sieć; blok arkusza, aby otworzyć arkusz. Szukaj po oznaczeniu lub tekście.",
  /* A selected net: the schematic's own names for it, when they differ from the board's ({names}: a list) ... */
  "net.schNames": "na schemacie: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} i {pins} na tym arkuszu;",
  "net.hereAndSheets": "{wires} i {pins} na tym arkuszu; na arkuszach {sheets}",
  "count.wires": {
    one: "{count} połączenie",
    few: "{count} połączenia",
    many: "{count} połączeń",
    other: "{count} połączenia",
  },
  "count.pins": { one: "{count} pin", few: "{count} piny", many: "{count} pinów", other: "{count} pina" },
  /* On a pair's page: a part of one board in that board's Layers tab ("Warstwy": board:tab.layers) and in that
   * board's own schematic. */
  "pair.inLayers": "{ref} w zakładce Warstwy ({board})",
  "pair.ownSchematic": "na własnym schemacie płytki",
} satisfies Translation<"schematic", "pl">;
