/**
 * Namespace `boardview`, Russian (ru). Translated from ../../locales/en/boardview.ts (its comments' meaning kept): the
 * Boardview tab. Kept as they are: Boardview, KiCad, OpenBoardView, FlexBV, IPC-D-356, GND, MPN, `.brd`, `.d356`, the
 * key names, and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  noData: "В этой сборке нет данных Boardview.",

  /* The left panel: its name for screen readers; on its strip and inside a sentence (quoted: keeps its capital). */
  "panel.label": "Управление Boardview",
  "panel.view": "Вид",
  "panel.viewInSentence": "Вид",
  /* The search field. The placeholder leaves out "; Enter": with it the words do not fit the panel's field (194 px). */
  "search.placeholder": "компонент, цепь, MPN",
  /* Show: three checkboxes. */
  "show.vias": "переходные отверстия",
  "show.other": "другая сторона, бледно",
  "show.labels": "подписи (компоненты, номера выводов)",
  /* Orientation: tooltips (R, r, 0: the keys) and names for screen readers. */
  "orient.ccwTitle": "повернуть (R)",
  "orient.cwTitle": "повернуть (r)",
  "orient.flipH": "Отразить по горизонтали",
  "orient.flipV": "Отразить по вертикали",
  "orient.rotationLabel": "Поворот, градусы",
  "zoom.fitTitle": "вписать (0)",
  /* The colour key. */
  "key.label": "Цвета",
  "key.padTop": "площадка (верх)",
  "key.padBottom": "площадка (низ)",
  "key.noNet": "нет цепи",
  "key.selNet": "выбранная цепь",
  "key.selPart": "выбранный компонент / площадка",
  /* The boardview's files; `.brd`, `.d356`: file types, kept as they are. */
  "files.label": "Файлы",
  "files.text":
    "`.brd` открывается в OpenBoardView, FlexBV и других программах просмотра boardview; `.d356` — список цепей платы IPC-D-356 из KiCad.",
  keys: "Перетаскивание — сдвиг, колесо или щипок — масштаб. Клавиши: Space — сторона, 0 — вписать, r / R — поворот, h / v — отражение, + / -, стрелки, / — поиск, Esc — очистить, F — весь экран.",

  /* The view's name for screen readers; {board}: the board's id. */
  "view.top": "Boardview {board}, верхняя сторона",
  "view.bottom": "Boardview {board}, нижняя сторона",
  /* The button that shows the other side (Space: the key): its name and its tooltip; its text is viewer:side.*. */
  "flip.toBottom": "Показать нижнюю сторону (Space)",
  "flip.toTop": "Показать верхнюю сторону (Space)",
  "flip.toBottomTitle": "показать нижнюю сторону (Space)",
  "flip.toTopTitle": "показать верхнюю сторону (Space)",
  /* The info line: the bottom side as seen, then what this view is. */
  "info.bottom": "вид нижней стороны (снизу, зеркально)",
  "info.source": "boardview перерисованной в KiCad платы",
  /* The tooltip of a via under the pointer; two spaces, as the pads' tooltip. */
  "tip.via": "переходное отверстие  {net}",

  /* The right panel: on its strip, inside a sentence, and for screen readers. */
  "panel.info": "Сведения",
  "panel.infoInSentence": "Сведения",
  "panel.infoLabel": "Сведения Boardview",
  /* A search with several nets: the list's heading; a search with no match. {query}: what was typed. */
  "found.title": "Цепи, соответствующие «{query}»",
  "found.none": "Не найдено",
  "found.noneText": "На плате {board} нет компонента, цепи или MPN, соответствующих «{query}».",
  /* A clicked pad: {pad} (U2.A1), its pin's name {name}, <part/> the part's reference (a link). */
  "net.clicked": "выбрано: площадка {pad} компонента <part/>",
  "net.clickedName": "выбрано: площадка {pad} ({name}) компонента <part/>",
  /* The net's size: {pads} = boardview:net.pads, {vias} = boardview:net.vias (the real forms here). */
  "net.counts": "{pads}, {vias}",
  "net.pads": {
    one: "{count} площадка",
    few: "{count} площадки",
    many: "{count} площадок",
    other: "{count} площадки",
  },
  "net.vias": {
    one: "{count} переходное отверстие",
    few: "{count} переходных отверстия",
    many: "{count} переходных отверстий",
    other: "{count} переходного отверстия",
  },
  /* The net's parts table: the part's side, short. */
  "side.topShort": "верх",
  "side.bottomShort": "низ",
  /* A part: not fitted; its rows; the side with "through-hole" ({side}: viewer:side.*); the pins table's heading. */
  "part.dnp": "(не установлен)",
  "part.value": "номинал",
  "part.orderCode": "код для заказа",
  "part.sideTht": "{side} (монтаж в отверстия)",
  "part.pins": "выводы",
  /* A net or part the link asked for that this board lacks. */
  "notHere.net": "Нет на этой плате: цепь {net}.",
  "notHere.part": "Нет на этой плате: компонент {part}.",
  /* Nothing selected: the help, then the board's size. */
  hint:
    "Щёлкните площадку или переходное отверстие, чтобы увидеть цепь (её площадки на другой стороне показаны пунктирными кольцами). Щёлкните компонент, чтобы увидеть его данные и выводы. Нижняя сторона показана так, как видна снизу (зеркально по горизонтали). Наведение: что под указателем.",
  summary: "{parts}, {pads}, {nets}, {vias}.",
  "count.nets": {
    one: "{count} цепь",
    few: "{count} цепи",
    many: "{count} цепей",
    other: "{count} цепи",
  },
  "count.vias": {
    one: "{count} переходное отверстие",
    few: "{count} переходных отверстия",
    many: "{count} переходных отверстий",
    other: "{count} переходного отверстия",
  },
} satisfies Translation<"boardview", "ru">;
