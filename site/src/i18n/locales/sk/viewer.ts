/** Namespace `viewer`, Slovak (slovenčina). Translated from ../../locales/en/viewer.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The words the board's viewers share. Kept as they are: KiCad, MPN, the key names (Esc, h, v), and what arrives as
 * params (layer names, net names, board ids, the photographer's name, licence ids). */
export default {
  /* The side of the board the view shows: the group's (and its legend's) name, then the two buttons (lower case).
   * "horná" / "spodná" are also the values of a part's "strana" row (feminine, as board:parts.side*). */
  "side.label": "Strana",
  "side.top": "horná",
  "side.bottom": "spodná",
  /* The legend over what the view draws (Layers: photo / both / KiCad, the opacity, the swipe line; Boardview: vias,
   * the other side, labels). */
  "show.label": "Zobraziť",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Orientácia",
  "orient.group": "Otočiť a prevrátiť",
  "orient.ccw": "Otočiť o 90 stupňov proti smeru hodinových ručičiek",
  "orient.cw": "Otočiť o 90 stupňov v smere hodinových ručičiek",
  /* The flip buttons' tooltips; h and v are the keys that do it. */
  "orient.flipH": "prevrátiť zľava doprava (h)",
  "orient.flipV": "prevrátiť zhora nadol (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "otočenie {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "predvolená",
  "orient.resetTitle": "predvolená orientácia dosky, bez prevrátenia",
  "zoom.in": "Priblížiť",
  "zoom.out": "Oddialiť",
  /* A button: the whole board in the view. */
  "zoom.fit": "celá doska",

  /* The info line under the view: which side is seen ... */
  "info.top": "pohľad zhora",
  "info.bottom": "pohľad zdola (zrkadlovo)",
  /* ... then, when the view is turned or flipped, how; the phrases follow each other with a space. {deg}: degrees.
   * "ako je nakreslená v KiCade": the rotation 0 of a board the site shows turned. */
  "info.rotated": "otočené o {deg}°",
  "info.asDrawn": "ako je nakreslená v KiCade",
  "info.flippedH": "prevrátené zľava doprava",
  "info.flippedV": "prevrátené zhora nadol",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90, counter-clockwise). */
  "info.turned": "otočené o {deg}°, ako túto dosku zobrazuje tento web",
  /* A photo's credit (the info line): {owner} the photographer, {licence} the photos' licence (CC BY-SA 4.0). */
  photoCredit: "Foto: {owner}, {licence}, zarovnané na dosku",

  /* Links from a selected part or net to the same part / net in the other tabs. "Vrstvy" is the tab's name
   * (board:tab.layers); the layer stack is the 3D tab's mode board:mode.stack. */
  "link.layers": "na karte Vrstvy",
  "link.schematic": "v schéme",
  "link.3d": "v 3D",
  "link.stack": "v 3D s oddialenými vrstvami",
  /* The link to a part's datasheet. */
  "link.datasheet": "technický list",
  /* Buttons: zoom the view to the selected part / net; clear the selection (Esc: the key that does it too). */
  "sel.zoomTo": "priblížiť",
  "sel.clear": "zrušiť",
  "sel.clearEsc": "zrušiť (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none (KiCad sk "(žiadny spoj)"). */
  noNet: "(žiadny spoj)",
  /* A selected net's heading; {net}: its name (GND, VBUS). */
  "net.title": "Spoj {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Hľadať súčiastky a spoje",
  "loading.geometry": "Načítava sa geometria dosky...",
  /* The right panel (the selection): its name on its collapsed strip and for screen readers, then the same name said
   * inside a sentence (its button's tooltip "zobraziť panel {name}", common:panel.*; a panel's name keeps its capital
   * there). */
  "panel.selection": "Výber",
  "panel.selectionInSentence": "Výber",

  /* A selected part's rows (a small table; the rows' names, lower case). */
  "part.mpn": "MPN",
  "part.replacement": "náhrada",
  "part.description": "popis",
  "part.footprint": "puzdro",
  "part.side": "strana",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "neosadené",
  /* The pins table's columns: the pin's number, its name, its net. */
  "pins.pin": "vývod",
  "pins.name": "názov",
  "pins.net": "spoj",
} satisfies Translation<"viewer", "sk">;
