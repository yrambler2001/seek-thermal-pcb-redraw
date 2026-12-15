/**
 * Namespace `viewer`, Português europeu (pt). Translated from ../../locales/en/viewer.ts (keep its comments' meaning;
 * you may translate them): the words the board's viewers share. Kept as they are: KiCad, MPN, the key names (Esc, h,
 * v), and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  /* The side of the board the view shows: the group's name, then the two buttons (lower case). Also the values of a
   * part's "face" row (board:parts.sideTop / sideBottom say the same). */
  "side.label": "Face",
  "side.top": "superior",
  "side.bottom": "inferior",
  /* The legend over what the view draws. */
  "show.label": "Mostrar",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Orientação",
  "orient.group": "Rodar e inverter",
  "orient.ccw": "Rodar 90 graus no sentido anti-horário",
  "orient.cw": "Rodar 90 graus no sentido horário",
  /* The flip buttons' tooltips; h and v are the keys that do it. */
  "orient.flipH": "inverter esquerda-direita (h)",
  "orient.flipV": "inverter cima-baixo (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "rotação {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "repor",
  "orient.resetTitle": "a orientação predefinida da placa, sem inversões",
  "zoom.in": "Ampliar",
  "zoom.out": "Reduzir",
  /* A button: the whole board in the view. */
  "zoom.fit": "ajustar",

  /* The info line under the view (a vista: feminine, so the phrases after it agree) ... */
  "info.top": "vista superior",
  "info.bottom": "vista inferior (espelhada)",
  /* ... then how it is turned or flipped; the phrases follow each other with a space. {deg}: degrees. */
  "info.rotated": "rodada {deg}°",
  "info.asDrawn": "tal como desenhada no KiCad",
  "info.flippedH": "invertida esquerda-direita",
  "info.flippedV": "invertida cima-baixo",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90, counter-clockwise). */
  "info.turned": "rodada {deg}°, como o site mostra esta placa",
  /* A photo's credit (the info line): {owner} the photographer, {licence} the photos' licence (CC BY-SA 4.0). */
  photoCredit: "Fotografia: {owner}, {licence}, alinhada com a placa",

  /* Links from a selected part or net to the same part / net in the other tabs ("Camadas": board:tab.layers). */
  "link.layers": "em Camadas",
  "link.schematic": "no esquema",
  "link.3d": "em 3D",
  "link.stack": "na pilha de camadas 3D",
  /* The link to a part's datasheet. */
  "link.datasheet": "ficha técnica",
  /* Buttons: zoom the view to the selected part / net; clear the selection (Esc: the key that does it too). */
  "sel.zoomTo": "aproximar",
  "sel.clear": "desmarcar",
  "sel.clearEsc": "desmarcar (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none. */
  noNet: "(sem rede)",
  /* A selected net's heading; {net}: its name (GND, VBUS). */
  "net.title": "Rede {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Procurar componentes e redes",
  "loading.geometry": "A carregar a geometria da placa...",
  /* The right panel (the selection): its name on its collapsed strip, then the same name inside a sentence. */
  "panel.selection": "Seleção",
  "panel.selectionInSentence": "seleção",

  /* A selected part's rows (the rows' names, lower case). KiCad pt keeps "footprint". */
  "part.mpn": "MPN",
  "part.replacement": "substituto",
  "part.description": "descrição",
  "part.footprint": "footprint",
  "part.side": "face",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "não montado",
  /* The pins table's columns: the pin's number, its name, its net. */
  "pins.pin": "pino",
  "pins.name": "nome",
  "pins.net": "rede",
} satisfies Translation<"viewer", "pt">;
