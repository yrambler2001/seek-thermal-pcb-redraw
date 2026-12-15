/**
 * Namespace `viewer`, Bulgarian (bg). Translated from ../../locales/en/viewer.ts (its comments kept): the words the
 * board's viewers share. Kept as they are: KiCad, MPN, the key names (Esc, h, v), and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  /* The side of the board the view shows: the group's (and its legend's) name, then the two buttons (lower case).
   * "горна" and "долна" are also the values of a part's "side" row (as board:parts.sideTop / sideBottom). */
  "side.label": "Страна",
  "side.top": "горна",
  "side.bottom": "долна",
  /* The legend over what the view draws. */
  "show.label": "Показване",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Ориентация",
  "orient.group": "Завъртане и обръщане",
  "orient.ccw": "Завъртане на 90 градуса обратно на часовниковата стрелка",
  "orient.cw": "Завъртане на 90 градуса по часовниковата стрелка",
  /* The flip buttons' tooltips; h and v are the keys that do it. */
  "orient.flipH": "огледално ляво-дясно (h)",
  "orient.flipV": "огледално горе-долу (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "завъртане {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "нулиране",
  "orient.resetTitle": "ориентацията на платката по подразбиране, без обръщане",
  "zoom.in": "Увеличаване",
  "zoom.out": "Намаляване",
  /* A button: the whole board in the view. */
  "zoom.fit": "побиране",

  /* The info line under the view: which side is seen ... */
  "info.top": "изглед отгоре",
  "info.bottom": "изглед отдолу (огледален)",
  /* ... then, when the view is turned or flipped, how; the phrases follow each other with a space. {deg}: degrees.
   * They agree with "изглед" (masculine). */
  "info.rotated": "завъртян на {deg}°",
  "info.asDrawn": "както е начертано в KiCad",
  "info.flippedH": "обърнат ляво-дясно",
  "info.flippedV": "обърнат горе-долу",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90, counter-clockwise). */
  "info.turned": "завъртян на {deg}°, както сайтът показва тази платка",
  /* A photo's credit (the info line): {owner} the photographer, {licence} the photos' licence (CC BY-SA 4.0). */
  photoCredit: "Снимка: {owner}, {licence}, подравнена спрямо платката",

  /* Links from a selected part or net to the same part / net in the other tabs („Слоеве“: board:tab.layers). */
  "link.layers": "в „Слоеве“",
  "link.schematic": "в схемата",
  "link.3d": "в 3D",
  "link.stack": "в раздалечените 3D слоеве",
  /* The link to a part's datasheet. */
  "link.datasheet": "каталожен лист",
  /* Buttons: zoom the view to the selected part / net; clear the selection (Esc: the key that does it too). */
  "sel.zoomTo": "приближи избраното",
  "sel.clear": "изчисти",
  "sel.clearEsc": "изчисти (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none. */
  noNet: "(без верига)",
  /* A selected net's heading; {net}: its name (GND, VBUS). */
  "net.title": "Верига {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Търсене на компоненти и вериги",
  "loading.geometry": "Зарежда се геометрията на платката...",
  /* The right panel (the selection): its name on its collapsed strip and for screen readers, then its form for the
   * tooltip "покажи панела {name}" (common:panel.*Title). */
  "panel.selection": "Избор",
  "panel.selectionInSentence": "на избраното",

  /* A selected part's rows (a small table; the rows' names, lower case). */
  "part.mpn": "MPN",
  "part.replacement": "заместител",
  "part.description": "описание",
  "part.footprint": "отпечатък",
  "part.side": "страна",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "не е монтиран",
  /* The pins table's columns: the pin's number, its name, its net. */
  "pins.pin": "извод",
  "pins.name": "име",
  "pins.net": "верига",
} satisfies Translation<"viewer", "bg">;
