/**
 * Namespace `boardview`, Bulgarian (bg). Translated from ../../locales/en/boardview.ts (its comments kept): the
 * Boardview tab. Kept as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND, MPN, `.brd` and `.d356`,
 * the key names, and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  noData: "В тази версия на сайта няма данни за Boardview.",

  /* The left panel: its name for screen readers; its name on its collapsed strip and its form for the tooltip
   * "покажи панела {name}" (common:panel.*Title). */
  "panel.label": "Управление на Boardview",
  "panel.view": "Изглед",
  "panel.viewInSentence": "на изгледа",
  /* The search field (Enter: the key). */
  "search.placeholder": "компонент, верига, MPN; Enter",
  /* Show: three checkboxes. */
  "show.vias": "преходни отвори",
  "show.other": "другата страна, бледо",
  "show.labels": "надписи (компоненти, номера на изводи)",
  /* Orientation: the rotate buttons' tooltips (R, r: the keys), the flip buttons' names for screen readers, the
   * rotation slider's name for screen readers, the fit button's tooltip (0: the key). */
  "orient.ccwTitle": "завъртане (R)",
  "orient.cwTitle": "завъртане (r)",
  "orient.flipH": "Огледално ляво-дясно",
  "orient.flipV": "Огледално горе-долу",
  "orient.rotationLabel": "Завъртане, градуси",
  "zoom.fitTitle": "побиране (0)",
  /* The colour key (a legend, then one line per colour of the drawing). */
  "key.label": "Цветове",
  "key.padTop": "площадка (горна)",
  "key.padBottom": "площадка (долна)",
  "key.noNet": "без верига",
  "key.selNet": "избрана верига",
  "key.selPart": "избран компонент / площадка",
  /* The boardview's files (their names are links); `.brd`, `.d356`: file types, kept as they are. */
  "files.label": "Файлове",
  "files.text":
    "Файлът `.brd` се отваря в OpenBoardView, FlexBV и други програми за Boardview; `.d356` е списъкът на веригите IPC-D-356 на платката, експортиран от KiCad.",
  keys: "Плъзнете за преместване, колелце или щипване за мащаб. Клавиши: Space страна, 0 побиране, r / R завъртане, h / v обръщане, + / -, стрелки, / търсене, Esc изчистване, F цял екран.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "Boardview на {board}, горна страна",
  "view.bottom": "Boardview на {board}, долна страна",
  /* The button on the view that shows the other side (Space: the key): its name for screen readers and its tooltip;
   * its text is the side's word (viewer:side.*). */
  "flip.toBottom": "Покажи долната страна (Space)",
  "flip.toTop": "Покажи горната страна (Space)",
  "flip.toBottomTitle": "покажи долната страна (Space)",
  "flip.toTopTitle": "покажи горната страна (Space)",
  /* The info line: the bottom side as seen (the top: viewer:info.top), then what this view is. */
  "info.bottom": "изглед отдолу (гледан отдолу, огледален)",
  "info.source": "Boardview на прерисуваната в KiCad платка",
  /* The tooltip of a via under the pointer ({net}: its net, or viewer:noNet); two spaces, as the pads' tooltip. */
  "tip.via": "преходен отвор  {net}",

  /* The right panel: its name on its collapsed strip, its form for the tooltip, its name for screen readers. */
  "panel.info": "Инфо",
  "panel.infoInSentence": "с информация",
  "panel.infoLabel": "Информация за Boardview",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Вериги, отговарящи на „{query}“",
  "found.none": "Няма намерени",
  "found.noneText": "Нито един компонент, верига или MPN на {board} не отговаря на „{query}“.",
  /* A clicked pad's line over its net: {pad} (U2.A1), its pin's name {name}, <part/> the part's reference (a link). */
  "net.clicked": "щракнато: площадка {pad} на <part/>",
  "net.clickedName": "щракнато: площадка {pad} ({name}) на <part/>",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias (real Bulgarian forms). */
  "net.counts": "{pads}, {vias}",
  "net.pads": { one: "{count} контактна площадка", other: "{count} контактни площадки" },
  "net.vias": { one: "{count} преходен отвор", other: "{count} преходни отвора" },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "горе",
  "side.bottomShort": "долу",
  /* A part: after its reference when it is not fitted; its rows (value, order code: the maker and the part number);
   * the side with "(through-hole)" ({side}: viewer:side.*); the pins table's heading. */
  "part.dnp": "(не е монтиран)",
  "part.value": "стойност",
  "part.orderCode": "код за поръчка",
  "part.sideTht": "{side} (монтаж в отвори)",
  "part.pins": "изводи",
  /* A net or part the link asked for that this board lacks ({net}, {part}: as asked). */
  "notHere.net": "Не е на тази платка: верига {net}.",
  "notHere.part": "Не е на тази платка: компонент {part}.",
  /* Nothing selected: the help, then the board's size ({parts} common:count.parts, {pads} common:count.pads, {nets}
   * boardview:count.nets, {vias} boardview:count.vias). */
  hint:
    "Щракнете върху контактна площадка или преходен отвор: веригата, към която принадлежи (контактните ѝ площадки на другата страна се показват като пунктирани пръстени). Щракнете върху компонент: данните и изводите му. Изгледът отдолу е гледан отдолу (огледален ляво-дясно). Посочване: какво има под курсора.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": { one: "{count} верига", other: "{count} вериги" },
  "count.vias": { one: "{count} преходен отвор", other: "{count} преходни отвора" },
} satisfies Translation<"boardview", "bg">;
