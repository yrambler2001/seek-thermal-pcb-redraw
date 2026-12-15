/**
 * Namespace `viewer`, Russian (ru). Translated from ../../locales/en/viewer.ts (its comments' meaning kept): the words
 * the board's viewers share. Kept as they are: KiCad, MPN, the key names (Esc, h, v) and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  /* The side of the board the view shows: the legend, then the two buttons; also a part's "side" row's values. */
  "side.label": "Сторона",
  "side.top": "верх",
  "side.bottom": "низ",
  /* The legend over what the view draws. */
  "show.label": "Показать",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Ориентация",
  "orient.group": "Поворот и отражение",
  "orient.ccw": "Повернуть на 90 градусов против часовой стрелки",
  "orient.cw": "Повернуть на 90 градусов по часовой стрелке",
  /* The flip buttons' tooltips; h and v are the keys. */
  "orient.flipH": "отразить по горизонтали (h)",
  "orient.flipV": "отразить по вертикали (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "поворот {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "сбросить",
  "orient.resetTitle": "исходная ориентация платы, без отражений",
  "zoom.in": "Увеличить",
  "zoom.out": "Уменьшить",
  /* A button: the whole board in the view. */
  "zoom.fit": "вписать",

  /* The info line under the view: which side is seen ... */
  "info.top": "вид сверху",
  "info.bottom": "вид снизу (зеркально)",
  /* ... then, when the view is turned or flipped, how (the phrases follow each other with a space). */
  "info.rotated": "повёрнуто на {deg}°",
  "info.asDrawn": "как нарисовано в KiCad",
  "info.flippedH": "отражено по горизонтали",
  "info.flippedV": "отражено по вертикали",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90). */
  "info.turned": "повёрнуто на {deg}°, как сайт показывает эту плату",
  /* A photo's credit: {owner} the photographer, {licence} the photos' licence. */
  photoCredit: "Фото: {owner}, {licence}, совмещено с платой",

  /* Links from a selected part or net to the other tabs. «Слои»: board:tab.layers; the layer stack: board:mode.stack. */
  "link.layers": "во вкладке «Слои»",
  "link.schematic": "на схеме",
  "link.3d": "в 3D",
  "link.stack": "в разнесённых 3D-слоях",
  /* The link to a part's datasheet. */
  "link.datasheet": "документация",
  /* Buttons: zoom the view to the selection; clear the selection (Esc: the key). */
  "sel.zoomTo": "показать крупно",
  "sel.clear": "очистить",
  "sel.clearEsc": "очистить (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none. */
  noNet: "(нет цепи)",
  /* A selected net's heading; {net}: its name. */
  "net.title": "Цепь {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Поиск компонентов и цепей",
  "loading.geometry": "Загрузка геометрии платы…",
  /* The right panel: its name on its strip, then the same name inside a sentence (quoted, so it keeps its capital). */
  "panel.selection": "Выделение",
  "panel.selectionInSentence": "Выделение",

  /* A selected part's rows. */
  "part.mpn": "MPN",
  "part.replacement": "замена",
  "part.description": "описание",
  "part.footprint": "посадочное место",
  "part.side": "сторона",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "не установлен",
  /* The pins table's columns. */
  "pins.pin": "вывод",
  "pins.name": "имя",
  "pins.net": "цепь",
} satisfies Translation<"viewer", "ru">;
