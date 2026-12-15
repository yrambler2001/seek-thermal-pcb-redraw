/**
 * Namespace `model3d`, Russian (ru). Translated from ../../locales/en/model3d.ts (its comments' meaning kept): the 3D
 * view, the Customise drawer, the looks' names, the axis legend. Kept as they are: KiCad, WebGL, F and Esc, mil, "3D",
 * the look codes, colour values. The buttons «3D-рендер», «фото», «Настроить» arrive as params where a sentence
 * names them.
 */
import type { Translation } from "../../types";

export default {
  noModel: "В этой сборке нет 3D-модели.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "3D-модель {board}",

  /* The toolbar: the camera's three views ... */
  "view.label": "Вид",
  "view.top": "сверху",
  "view.bottom": "снизу",
  "view.iso": "под углом",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Поверхность платы",
  "surface.render": "3D-рендер",
  "surface.photo": "фото",
  /* ... a checkbox: the parts shown ... */
  parts: "компоненты",
  /* ... and the help. F: the key. */
  keys: "Перетаскивание — поворот, правой кнопкой / двумя пальцами — сдвиг, колесо / щипок — масштаб; щёлкните компонент; F — весь экран.",
  /* Phones load the model on a tap; {size}: common:size.*. */
  gate: "Загрузить 3D-модель ({size})",
  /* The status line over the view. {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "В этом браузере нет WebGL: плату показывают рендеры на вкладке «Обзор».",
  "status.model": "Загрузка модели ({size})…",
  "status.surface": "Загрузка поверхности платы…",
  "status.photos": "Загрузка фото…",
  "status.surfaceFailed": "Не удалось загрузить поверхность платы.",
  "status.modelFailed": "Не удалось загрузить модель: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Закрыть",
  /* Under the view. {render}, {photos}: the surface buttons; {customise}: the Customise button. */
  note:
    "Собственный 3D-экспорт KiCad: плата, её медь и модели компонентов (стандартные компоненты из библиотеки KiCad; кристалл сенсора, затвор и разъёмы — собственные модели автора). «{render}» наносит на плату рисунок KiCad (каждая плата в своём стандартном оформлении; «{customise}» меняет освещение и цвета); «{photos}» накладывает на неё совмещённые фото оригинала как есть.",

  /* The Customise button: its text, its tooltip, and the mark after it when the look differs from the default. */
  "customise.button": "Настроить",
  "customise.title": "Настроить 3D-рендер",
  "customise.titleChanged": "Настроить 3D-рендер (изменён относительно стандартного для этой платы)",
  "customise.changed": "(изменено)",
  /* The drawer: its close button (Esc: the key). */
  "drawer.close": "Закрыть панель настройки",
  "drawer.closeTitle": "Закрыть (Esc)",
  /* "Start from": a list of whole looks; "Your settings" while the look is none of them. */
  "drawer.start": "Начать с",
  "drawer.yours": "Ваши настройки",
  "start.default": "Стандартное для этой платы",
  "start.outline": "С тонким контуром",
  "start.orthographic": "Ортогональная камера (KiCad)",
  /* Only on the dev server. */
  "start.old": "Старое оформление (dev)",
  /* Three lists: the lighting, the colours, the outline round the copper. The options are short: the closed list is
   * ~200 px wide (the drawer), and a green board shows pal.PG there by default. */
  "field.lighting": "Освещение",
  "field.palette": "Цвета",
  "field.edge": "Контур",
  "rig.L2": "Мягкое матовое",
  "rig.L1": "Без освещения (точные цвета)",
  "rig.L3": "Сатин",
  "rig.L0": "Студия (блеск, отражения)",
  "pal.PB": "Синий (для синих плат)",
  "pal.PG": "Зелёный (для зелёных плат)",
  "pal.P1": "Измеренные цвета этой платы",
  "pal.P2": "Эталонные цвета",
  "pal.P3": "Цвета KiCad",
  "edge.none": "Нет",
  "edge.thin": "Тонкий тёмный контур",
  "edge.soft": "Мягкая тень",
  /* The sliders. */
  "slider.light": "Свет",
  "slider.contrast": "Контраст",
  "slider.gloss": "Блеск",
  "slider.partsLight": "Яркость компонентов",
  "slider.partsGloss": "Блеск компонентов",
  "slider.fov": "Угол обзора",
  "slider.outlineWidth": "Толщина контура",
  /* The contrast's value: off, or auto with the ratio in effect ({ratio}: 1.98). */
  "contrast.off": "выкл.",
  "contrast.auto": "авто {ratio}",
  /* The sliders' tooltips. «Цвета»: the drawer's Colours section (colours.summary). */
  "contrast.offTitle": "Выкл.: цвет меди задан вручную (раздел «Цвета» ниже)",
  "contrast.title": "Насколько медь под маской светлее маски без меди (0 = авто)",
  "gloss.title": "Блеск маски (при мягком матовом и сатиновом освещении)",
  "partsLight.title": "Насколько ярки компоненты по сравнению с платой",
  "partsGloss.title":
    "Насколько блестят компоненты: пластиковые корпуса, металлические выводы и катушка вместе (0 = полностью матовые, 1 = как в моделях, больше = глянцевее)",
  "fov.title":
    "Перспектива камеры: от ортогональной (без перспективы, как в рендерах KiCad) до широкоугольной; плата сохраняет свой размер на экране",
  /* The field of view's value at 0 (a narrow column: a soft hyphen, U+00AD, lets the word break). */
  "fov.ortho": "орто­гональная",
  /* {w}: the outline's width (4.0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Цвета",
  "colour.cu": "медь под маской",
  "colour.ba": "маска без меди",
  "colour.ed": "контур",
  "colour.pa": "площадки / покрытие",
  "colour.si": "шелкография",
  "colour.sd": "торец платы",
  "colour.bg": "фон",
  "colour.cm": "катушка",
  /* ... the hex field's name for screen readers ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "сбросить",
  "colour.resetTitle": "вернуть {colour}",
  /* ... else what the colour is. */
  "colour.default": "стандартный",
  "colour.defaultTitle": "стандартный цвет этой платы",
  "colour.auto": "авто",
  "colour.autoTitle": "собственный цвет оформления",
  "colour.noCoil": "здесь нет катушки",
  /* With the photos shown. {render}: the «3D-рендер» button. */
  "drawer.photosNote": "Эти настройки меняют «{render}»; фото показываются как есть.",
  /* The drawer's foot. */
  "drawer.copy": "копировать ссылку",
  "drawer.copied": "ссылка скопирована",
  "drawer.copyBlocked": "копирование заблокировано",
  "drawer.reset": "сбросить к стандартному",
  "drawer.everyBoard": "применить ко всем платам",
  "drawer.everyBoardTitle": "Сохранить это оформление на этом устройстве для всех плат, пока его не отключат или не сбросят",
  /* The look's code (<code/>: the code itself); its tooltip with the board's default code ({look}). */
  "drawer.lookCode": "оформление <code/>",
  "drawer.defaultTitle": "Стандартное для этой платы: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: синяя плата",
  "drawer.green": "{board}: зелёная плата",

  /* The axis legend of both 3D views: its name for screen readers and its tooltip (the balls keep X, Y, Z). */
  "axes.label": "Оси: щёлкните шар, чтобы смотреть вдоль оси (сверху, снизу, спереди, сзади, слева, справа)",
  "axes.title": "Щёлкните шар: вид вдоль этой оси",
} satisfies Translation<"model3d", "ru">;
