/**
 * Namespace `model3d`, Ukrainian (uk). Translated from ../../locales/en/model3d.ts (its comments' meaning kept): the
 * 3D view, the Customise drawer, the looks' names, the axis legend. Kept as they are: KiCad, WebGL, F and Esc, mil,
 * "3D", the look codes, colour values. The buttons «3D-рендер», «фото», «Налаштувати» arrive as params where a
 * sentence names them.
 */
import type { Translation } from "../../types";

export default {
  noModel: "У цій збірці немає 3D-моделі.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "3D-модель {board}",

  /* The toolbar: the camera's three views ... */
  "view.label": "Вигляд",
  "view.top": "згори",
  "view.bottom": "знизу",
  "view.iso": "під кутом",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Поверхня плати",
  "surface.render": "3D-рендер",
  "surface.photo": "фото",
  /* ... a checkbox: the parts shown ... */
  parts: "компоненти",
  /* ... and the help. F: the key. */
  keys: "Перетягування — поворот, правою кнопкою / двома пальцями — зсув, коліщатко / щипок — масштаб; клацніть компонент; F — на весь екран.",
  /* Phones load the model on a tap; {size}: common:size.*. */
  gate: "Завантажити 3D-модель ({size})",
  /* The status line over the view. {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "У цьому браузері немає WebGL: плату показують рендери на вкладці «Огляд».",
  "status.model": "Завантаження моделі ({size})…",
  "status.surface": "Завантаження поверхні плати…",
  "status.photos": "Завантаження фото…",
  "status.surfaceFailed": "Не вдалося завантажити поверхню плати.",
  "status.modelFailed": "Не вдалося завантажити модель: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Закрити",
  /* Under the view. {render}, {photos}: the surface buttons; {customise}: the Customise button. */
  note:
    "Власний 3D-експорт KiCad: плата, її мідь і моделі компонентів (стандартні компоненти з бібліотеки KiCad; кристал сенсора, затвор і роз’єми — власні моделі автора). «{render}» наносить на плату малюнок KiCad (кожна плата у своєму стандартному оформленні; «{customise}» змінює освітлення й кольори); «{photos}» накладає на неї суміщені фото оригіналу як є.",

  /* The Customise button: its text, its tooltip, and the mark after it when the look differs from the default. */
  "customise.button": "Налаштувати",
  "customise.title": "Налаштувати 3D-рендер",
  "customise.titleChanged": "Налаштувати 3D-рендер (змінено порівняно зі стандартним для цієї плати)",
  "customise.changed": "(змінено)",
  /* The drawer: its close button (Esc: the key). */
  "drawer.close": "Закрити панель налаштування",
  "drawer.closeTitle": "Закрити (Esc)",
  /* "Start from": a list of whole looks; "Your settings" while the look is none of them. */
  "drawer.start": "Почати з",
  "drawer.yours": "Ваші налаштування",
  "start.default": "Стандартне для цієї плати",
  "start.outline": "З тонким контуром",
  "start.orthographic": "Ортогональна камера (KiCad)",
  /* Only on the dev server. */
  "start.old": "Старе оформлення (dev)",
  /* Three lists: the lighting, the colours, the outline round the copper. The options are short: the closed list is
   * ~200 px wide (the drawer), and a green board shows pal.PG there by default. */
  "field.lighting": "Освітлення",
  "field.palette": "Кольори",
  "field.edge": "Контур",
  "rig.L2": "М’яке матове",
  "rig.L1": "Без освітлення (точні кольори)",
  "rig.L3": "Сатин",
  "rig.L0": "Студія (блиск, відбиття)",
  "pal.PB": "Синій (для синіх плат)",
  "pal.PG": "Зелений (для зелених плат)",
  "pal.P1": "Виміряні кольори цієї плати",
  "pal.P2": "Еталонні кольори",
  "pal.P3": "Кольори KiCad",
  "edge.none": "Немає",
  "edge.thin": "Тонкий темний контур",
  "edge.soft": "М’яка тінь",
  /* The sliders. */
  "slider.light": "Світло",
  "slider.contrast": "Контраст",
  "slider.gloss": "Блиск",
  "slider.partsLight": "Яскравість компонентів",
  "slider.partsGloss": "Блиск компонентів",
  "slider.fov": "Кут огляду",
  "slider.outlineWidth": "Товщина контуру",
  /* The contrast's value: off, or auto with the ratio in effect ({ratio}: 1.98). */
  "contrast.off": "вимк.",
  "contrast.auto": "авто {ratio}",
  /* The sliders' tooltips. «Кольори»: the drawer's Colours section (colours.summary). */
  "contrast.offTitle": "Вимк.: колір міді задано вручну (розділ «Кольори» нижче)",
  "contrast.title": "Наскільки мідь під маскою світліша за маску без міді (0 = авто)",
  "gloss.title": "Блиск маски (за м’якого матового та сатинового освітлення)",
  "partsLight.title": "Наскільки яскраві компоненти порівняно з платою",
  "partsGloss.title":
    "Наскільки блищать компоненти: пластикові корпуси, металеві виводи й котушка разом (0 = повністю матові, 1 = як у моделях, більше = глянсовіші)",
  "fov.title":
    "Перспектива камери: від ортогональної (без перспективи, як у рендерах KiCad) до ширококутної; плата зберігає свій розмір на екрані",
  /* The field of view's value at 0 (a narrow column: a soft hyphen, U+00AD, lets the word break). */
  "fov.ortho": "орто­гональна",
  /* {w}: the outline's width (4.0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Кольори",
  "colour.cu": "мідь під маскою",
  "colour.ba": "маска без міді",
  "colour.ed": "контур",
  "colour.pa": "площадки / покриття",
  "colour.si": "шовкографія",
  "colour.sd": "торець плати",
  "colour.bg": "тло",
  "colour.cm": "котушка",
  /* ... the hex field's name for screen readers ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "скинути",
  "colour.resetTitle": "повернути {colour}",
  /* ... else what the colour is. */
  "colour.default": "стандартний",
  "colour.defaultTitle": "стандартний колір цієї плати",
  "colour.auto": "авто",
  "colour.autoTitle": "власний колір оформлення",
  "colour.noCoil": "тут немає котушки",
  /* With the photos shown. {render}: the «3D-рендер» button. */
  "drawer.photosNote": "Ці налаштування змінюють «{render}»; фото показано як є.",
  /* The drawer's foot. */
  "drawer.copy": "копіювати посилання",
  "drawer.copied": "посилання скопійовано",
  "drawer.copyBlocked": "копіювання заблоковано",
  "drawer.reset": "скинути до стандартного",
  "drawer.everyBoard": "застосувати до всіх плат",
  "drawer.everyBoardTitle": "Зберегти це оформлення на цьому пристрої для всіх плат, доки його не вимкнуть або не скинуть",
  /* The look's code (<code/>: the code itself); its tooltip with the board's default code ({look}). */
  "drawer.lookCode": "оформлення <code/>",
  "drawer.defaultTitle": "Стандартне для цієї плати: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: синя плата",
  "drawer.green": "{board}: зелена плата",

  /* The axis legend of both 3D views: its name for screen readers and its tooltip (the balls keep X, Y, Z). */
  "axes.label": "Осі: клацніть кульку, щоб дивитися вздовж осі (згори, знизу, спереду, ззаду, зліва, справа)",
  "axes.title": "Клацніть кульку: вигляд уздовж цієї осі",
} satisfies Translation<"model3d", "uk">;
