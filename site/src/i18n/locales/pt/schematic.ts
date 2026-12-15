/**
 * Namespace `schematic`, Português europeu (pt). Translated from ../../locales/en/schematic.ts (keep its comments'
 * meaning; you may translate them): the interactive schematic. KiCad's terms (pt): folha, símbolo, fio (wire), rótulo
 * (label), pino da folha; the root sheet is "folha raiz". Kept as they are: the sheet names, references, pin and net
 * names (params), PDF, F and Enter.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence. */
  "panel.label": "Folhas e pesquisa",
  "panel.sheets": "Folhas",
  "panel.sheetsInSentence": "folhas",
  /* The search field (Enter: the key) and its name; a search with no match ({query}: what was typed). */
  "search.placeholder": "referência ou texto; Enter",
  "search.label": "Procurar no esquema",
  "search.miss": "Nenhum texto das folhas corresponde a «{query}».",
  /* The top sheet's name (KiCad pt: "folha raiz"; said after "folha" / alone in the tree and the path). */
  root: "raiz",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "a rede selecionada está nesta folha",
  /* The link to the schematic as PDF. */
  pdf: "o PDF",
  keys:
    "Arrastar = deslocar, roda / pinça = zoom. Clique num símbolo para ver o seu componente, num pino, fio ou rótulo para ver a sua rede, num bloco de folha para abrir a sua folha. F: ecrã inteiro.",
  /* The sheet's name for screen readers; {sheet}: the sheet's name. */
  "sheet.label": "Folha do esquema {sheet}",
  /* A sheet block on the drawing (for screen readers); {sheet}: the sheet it opens. */
  "block.open": "Abrir a folha {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Caminho das folhas",
  /* The info line under the drawing. */
  "info.block": "{sheet}: clique para abrir a folha",
  "info.sheetPin": "pino da folha {pin}",
  "info.sheet": "folha {sheet} · {count}",
  "count.sheets": { one: "{count} folha", many: "{count} de folhas", other: "{count} folhas" },
  /* The selection panel with nothing selected. */
  hint: "Clique num símbolo para ver o seu componente, num pino, fio ou rótulo para ver a sua rede, num bloco de folha para abrir a sua folha; procure por referência ou texto.",
  /* A selected net: the schematic's own names for it ({names}: a list) ... */
  "net.schNames": "no esquema: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} e {pins} nesta folha;",
  "net.hereAndSheets": "{wires} e {pins} nesta folha; nas folhas {sheets}",
  "count.wires": { one: "{count} fio", many: "{count} de fios", other: "{count} fios" },
  "count.pins": { one: "{count} pino", many: "{count} de pinos", other: "{count} pinos" },
  /* On a pair's page: a part of one board in that board's Layers tab ("Camadas") and in its own schematic. */
  "pair.inLayers": "{ref} em Camadas ({board})",
  "pair.ownSchematic": "no seu próprio esquema",
} satisfies Translation<"schematic", "pt">;
