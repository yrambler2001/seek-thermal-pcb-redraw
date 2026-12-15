/**
 * Namespace `boardview`, Ukrainian (uk). Translated from ../../locales/en/boardview.ts (its comments' meaning kept):
 * the Boardview tab. Kept as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND, MPN, `.brd`, `.d356`,
 * the key names, and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  noData: "У цій збірці немає даних Boardview.",

  /* The left panel: its name for screen readers; on its strip and inside a sentence (quoted: keeps its capital). */
  "panel.label": "Керування Boardview",
  "panel.view": "Вигляд",
  "panel.viewInSentence": "Вигляд",
  /* The search field. The placeholder leaves out "; Enter": with it the words do not fit the panel's field (194 px). */
  "search.placeholder": "компонент, коло, MPN",
  /* Show: three checkboxes. */
  "show.vias": "перехідні отвори",
  "show.other": "інший бік, блідо",
  "show.labels": "підписи (компоненти, номери виводів)",
  /* Orientation: tooltips (R, r, 0: the keys) and names for screen readers. */
  "orient.ccwTitle": "повернути (R)",
  "orient.cwTitle": "повернути (r)",
  "orient.flipH": "Віддзеркалити по горизонталі",
  "orient.flipV": "Віддзеркалити по вертикалі",
  "orient.rotationLabel": "Поворот, градуси",
  "zoom.fitTitle": "вмістити (0)",
  /* The colour key. */
  "key.label": "Кольори",
  "key.padTop": "площадка (верх)",
  "key.padBottom": "площадка (низ)",
  "key.noNet": "немає зв’язку",
  "key.selNet": "вибраний зв’язок",
  "key.selPart": "вибраний компонент / площадка",
  /* The boardview's files; `.brd`, `.d356`: file types, kept as they are. */
  "files.label": "Файли",
  "files.text":
    "`.brd` відкривається в OpenBoardView, FlexBV та інших переглядачах boardview; `.d356` — список зв’язків плати IPC-D-356 з KiCad.",
  keys: "Перетягування — зсув, коліщатко або щипок — масштаб. Клавіші: Space — бік, 0 — вмістити, r / R — поворот, h / v — віддзеркалення, + / -, стрілки, / — пошук, Esc — очистити, F — на весь екран.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "Boardview {board}, верхній бік",
  "view.bottom": "Boardview {board}, нижній бік",
  /* The button that shows the other side (Space: the key): its name and its tooltip; its text is viewer:side.*. */
  "flip.toBottom": "Показати нижній бік (Space)",
  "flip.toTop": "Показати верхній бік (Space)",
  "flip.toBottomTitle": "показати нижній бік (Space)",
  "flip.toTopTitle": "показати верхній бік (Space)",
  /* The info line: the bottom side as seen, then what this view is. */
  "info.bottom": "вигляд нижнього боку (знизу, дзеркально)",
  "info.source": "boardview перемальованої в KiCad плати",
  /* The tooltip of a via under the pointer; two spaces, as the pads' tooltip. */
  "tip.via": "перехідний отвір  {net}",

  /* The right panel: on its strip, inside a sentence, and for screen readers. */
  "panel.info": "Інформація",
  "panel.infoInSentence": "Інформація",
  "panel.infoLabel": "Інформація Boardview",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Зв’язки, що відповідають «{query}»",
  "found.none": "Не знайдено",
  "found.noneText": "На платі {board} немає компонента, зв’язку чи MPN, що відповідають «{query}».",
  /* A clicked pad: {pad} (U2.A1), its pin's name {name}, <part/> the part's reference (a link). */
  "net.clicked": "вибрано: площадка {pad} компонента <part/>",
  "net.clickedName": "вибрано: площадка {pad} ({name}) компонента <part/>",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias (the real forms here). */
  "net.counts": "{pads}, {vias}",
  "net.pads": {
    one: "{count} площадка",
    few: "{count} площадки",
    many: "{count} площадок",
    other: "{count} площадки",
  },
  "net.vias": {
    one: "{count} перехідний отвір",
    few: "{count} перехідні отвори",
    many: "{count} перехідних отворів",
    other: "{count} перехідного отвору",
  },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "верх",
  "side.bottomShort": "низ",
  /* A part: not fitted; its rows; the side with "through-hole" ({side}: viewer:side.*); the pins table's heading. */
  "part.dnp": "(не встановлено)",
  "part.value": "номінал",
  "part.orderCode": "код для замовлення",
  "part.sideTht": "{side} (монтаж в отвори)",
  "part.pins": "виводи",
  /* A net or part the link asked for that this board lacks. */
  "notHere.net": "Немає на цій платі: зв’язок {net}.",
  "notHere.part": "Немає на цій платі: компонент {part}.",
  /* Nothing selected: the help, then the board's size. */
  hint:
    "Клацніть площадку або перехідний отвір, щоб побачити зв’язок (його площадки на іншому боці показано пунктирними кільцями). Клацніть компонент, щоб побачити його дані й виводи. Нижній бік показано так, як його видно знизу (дзеркально по горизонталі). Наведення: що під вказівником.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": {
    one: "{count} зв’язок",
    few: "{count} зв’язки",
    many: "{count} зв’язків",
    other: "{count} зв’язку",
  },
  "count.vias": {
    one: "{count} перехідний отвір",
    few: "{count} перехідні отвори",
    many: "{count} перехідних отворів",
    other: "{count} перехідного отвору",
  },
} satisfies Translation<"boardview", "uk">;
