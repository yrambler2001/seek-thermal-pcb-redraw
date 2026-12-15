/**
 * Namespace `viewer`, Ukrainian (uk). Translated from ../../locales/en/viewer.ts (its comments' meaning kept): the
 * words the board's viewers share. Kept as they are: KiCad, MPN, the key names (Esc, h, v) and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  /* The side of the board the view shows: the legend, then the two buttons; also a part's "side" row's values. */
  "side.label": "Бік",
  "side.top": "верх",
  "side.bottom": "низ",
  /* The legend over what the view draws. */
  "show.label": "Показати",

  /* The orientation controls: the legend, the button group's name, the buttons' names for screen readers. */
  "orient.label": "Орієнтація",
  "orient.group": "Поворот і віддзеркалення",
  "orient.ccw": "Повернути на 90 градусів проти годинникової стрілки",
  "orient.cw": "Повернути на 90 градусів за годинниковою стрілкою",
  /* The flip buttons' tooltips; h and v are the keys. */
  "orient.flipH": "віддзеркалити по горизонталі (h)",
  "orient.flipV": "віддзеркалити по вертикалі (v)",
  /* The rotation slider; {deg}: whole degrees, 0-359. */
  "orient.rotation": "поворот {deg}°",
  /* A button: back to the board's default orientation (and its tooltip). */
  "orient.reset": "скинути",
  "orient.resetTitle": "початкова орієнтація плати, без віддзеркалень",
  "zoom.in": "Збільшити",
  "zoom.out": "Зменшити",
  /* A button: the whole board in the view. */
  "zoom.fit": "вмістити",

  /* The info line under the view: which side is seen ... */
  "info.top": "вигляд згори",
  "info.bottom": "вигляд знизу (дзеркально)",
  /* ... then, when the view is turned or flipped, how (the phrases follow each other with a space). */
  "info.rotated": "повернуто на {deg}°",
  "info.asDrawn": "як накреслено в KiCad",
  "info.flippedH": "віддзеркалено по горизонталі",
  "info.flippedV": "віддзеркалено по вертикалі",
  /* At the default view of a board the site shows turned (S304_Nano_27FPS: {deg} = 90). */
  "info.turned": "повернуто на {deg}°, як сайт показує цю плату",
  /* A photo's credit: {owner} the photographer, {licence} the photos' licence. */
  photoCredit: "Фото: {owner}, {licence}, суміщено з платою",

  /* Links from a selected part or net to the other tabs. «Шари»: board:tab.layers; the layer stack: board:mode.stack. */
  "link.layers": "на вкладці «Шари»",
  "link.schematic": "на схемі",
  "link.3d": "у 3D",
  "link.stack": "у рознесених 3D-шарах",
  /* The link to a part's datasheet. */
  "link.datasheet": "документація",
  /* Buttons: zoom the view to the selection; clear the selection (Esc: the key). */
  "sel.zoomTo": "наблизити",
  "sel.clear": "очистити",
  "sel.clearEsc": "очистити (Esc)",
  /* Where a pad's, via's or pin's net name would be, when it has none. */
  noNet: "(немає зв’язку)",
  /* A selected net's heading; {net}: its name. */
  "net.title": "Зв’язок {net}",
  /* The search field's name for screen readers (Layers, Boardview). */
  "search.label": "Пошук компонентів і зв’язків",
  "loading.geometry": "Завантаження геометрії плати…",
  /* The right panel: its name on its strip, then the same name inside a sentence (quoted, so it keeps its capital). */
  "panel.selection": "Виділення",
  "panel.selectionInSentence": "Виділення",

  /* A selected part's rows. */
  "part.mpn": "MPN",
  "part.replacement": "заміна",
  "part.description": "опис",
  "part.footprint": "посадкове місце",
  "part.side": "бік",
  /* After the side, for a part marked "do not populate". */
  "part.notFitted": "не встановлено",
  /* The pins table's columns. */
  "pins.pin": "вивід",
  "pins.name": "назва",
  "pins.net": "зв’язок",
} satisfies Translation<"viewer", "uk">;
