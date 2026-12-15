/**
 * Namespace `schematic`, Español (es). Translated from ../../locales/en/schematic.ts (keep its comments' meaning; you
 * may translate them): the interactive schematic. KiCad's terms (es): hoja, símbolo, línea (wire), etiqueta, pin de
 * hoja; the root sheet is "hoja principal". Kept as they are: the sheet names, references, pin and net names (params),
 * PDF, F and Enter.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers; its name on its collapsed strip and inside a sentence. */
  "panel.label": "Hojas y búsqueda",
  "panel.sheets": "Hojas",
  "panel.sheetsInSentence": "hojas",
  /* The search field (Enter: the key) and its name; a search with no match ({query}: what was typed). */
  "search.placeholder": "referencia o texto; Enter",
  "search.label": "Buscar en el esquema",
  "search.miss": "Ningún texto de las hojas coincide con «{query}».",
  /* The top sheet's name (KiCad es: "hoja principal"; said after "hoja" / alone in the tree and the path). */
  root: "principal",
  /* The tooltip of the dot after a sheet's name in the tree. */
  "sheet.hasNet": "la red seleccionada está en esta hoja",
  /* The link to the schematic as PDF. */
  pdf: "el PDF",
  keys:
    "Arrastrar = desplazar, rueda / pellizco = zoom. Haz clic en un símbolo para ver su componente; en un pin, una línea o una etiqueta para ver su red; en un bloque de hoja para abrir su hoja. F: pantalla completa.",
  /* The sheet's name for screen readers; {sheet}: the sheet's name. */
  "sheet.label": "Hoja del esquema {sheet}",
  /* A sheet block on the drawing (for screen readers); {sheet}: the sheet it opens. */
  "block.open": "Abrir la hoja {sheet}",
  /* The path of sheets over the drawing (for screen readers). */
  crumbs: "Ruta de hojas",
  /* The info line under the drawing. */
  "info.block": "{sheet}: haz clic para abrir la hoja",
  "info.sheetPin": "pin de hoja {pin}",
  "info.sheet": "hoja {sheet} · {count}",
  "count.sheets": { one: "{count} hoja", many: "{count} de hojas", other: "{count} hojas" },
  /* The selection panel with nothing selected. */
  hint: "Haz clic en un símbolo para ver su componente; en un pin, una línea o una etiqueta para ver su red; en un bloque de hoja para abrir su hoja. Busca por referencia o texto.",
  /* A selected net: the schematic's own names for it ({names}: a list) ... */
  "net.schNames": "en el esquema: {names}",
  /* ... where it is: {wires} = schematic:count.wires, {pins} = schematic:count.pins, {sheets}: the sheets' names. */
  "net.here": "{wires} y {pins} en esta hoja;",
  "net.hereAndSheets": "{wires} y {pins} en esta hoja; en las hojas {sheets}",
  "count.wires": { one: "{count} línea", many: "{count} de líneas", other: "{count} líneas" },
  "count.pins": { one: "{count} pin", many: "{count} de pines", other: "{count} pines" },
  /* On a pair's page: a part of one board in that board's Layers tab ("Capas") and in its own schematic. */
  "pair.inLayers": "{ref} en Capas ({board})",
  "pair.ownSchematic": "en su propio esquema",
} satisfies Translation<"schematic", "es">;
