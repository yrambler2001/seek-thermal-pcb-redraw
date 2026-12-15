/**
 * Namespace `model3d`, Bulgarian (bg). Translated from ../../locales/en/model3d.ts (its comments kept): the 3D view, the
 * Customise drawer, the looks' names, the axis legend. Kept as they are: KiCad, WebGL, F and Esc, mil, "3D", the look
 * codes, colour values. The buttons' words that sentences name arrive as params ({render}, {photos}, {customise}),
 * quoted „…“.
 */
import type { Translation } from "../../types";

export default {
  noModel: "В тази версия на сайта няма 3D модел.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "3D модел на {board}",

  /* The toolbar: the camera's three views (a button group; lower case) ... */
  "view.label": "Изглед",
  "view.top": "отгоре",
  "view.bottom": "отдолу",
  "view.iso": "под ъгъл",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Повърхност на платката",
  "surface.render": "3D рендер",
  "surface.photo": "снимки",
  /* ... a checkbox: the parts shown ... */
  parts: "компоненти",
  /* ... and the help. F: the key. */
  keys: "Плъзгане = завъртане, плъзгане с десния бутон / два пръста = преместване, колелце / щипване = мащаб; щракнете върху компонент; F = цял екран.",
  /* Phones load the model on a tap; {size}: common:size.* (1,4 МБ). */
  gate: "Зареди 3D модела ({size})",
  /* The status line over the view. {size}: common:size.*; {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "Този браузър няма WebGL: рендерите в „Преглед“ показват платката.",
  "status.model": "Зарежда се моделът ({size})...",
  "status.surface": "Зарежда се повърхността на платката...",
  "status.photos": "Зареждат се снимките...",
  "status.surfaceFailed": "Повърхността на платката не можа да се зареди.",
  "status.modelFailed": "Моделът не можа да се зареди: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Затвори",
  /* Under the view. {render}, {photos}: the surface buttons; {customise}: the Customise button. */
  note:
    "Собственият 3D експорт на KiCad: платката, медта ѝ и моделите на компонентите (стандартните компоненти са от библиотеката на KiCad; кристалът на сензора, затворът и конекторите са собствени модели на автора). „{render}“ нанася рисунъка от KiCad върху платката (всяка платка във вида ѝ по подразбиране; „{customise}“ променя светлините и цветовете); „{photos}“ поставя върху нея подравнените снимки на оригинала, такива, каквито са.",

  /* The Customise button: its text, its tooltip, and the dot after it when the look differs from the board's default. */
  "customise.button": "Настройки",
  "customise.title": "Настройки на 3D рендера",
  "customise.titleChanged": "Настройки на 3D рендера (променени спрямо вида по подразбиране на платката)",
  "customise.changed": "(променено)",
  /* The drawer: its close button (Esc: the key). */
  "drawer.close": "Затвори панела с настройки",
  "drawer.closeTitle": "Затвори (Esc)",
  /* "Start from": a list of whole looks; "Your settings" while the look is none of them. */
  "drawer.start": "Начален вид",
  "drawer.yours": "Вашите настройки",
  "start.default": "По подразбиране за платката",
  "start.outline": "С тънък контур",
  "start.orthographic": "Ортографска камера (KiCad)",
  /* Only on the dev server. */
  "start.old": "Старият вид (само dev)",
  /* Three lists: the lighting, the colours (a palette), the outline round the copper. */
  "field.lighting": "Осветление",
  "field.palette": "Цветове",
  "field.edge": "Контур",
  "rig.L2": "Мек мат",
  "rig.L1": "Без осветление (точни цветове)",
  "rig.L3": "Сатен",
  "rig.L0": "Студио (лъскаво, отражения)",
  "pal.PB": "Синьо (за сините платки)",
  "pal.PG": "Зелено (за зелените платки)",
  "pal.P1": "Измерени цветове на платката",
  "pal.P2": "Референтни цветове",
  "pal.P3": "Цветовете на KiCad",
  "edge.none": "Без контур",
  "edge.thin": "Тънък тъмен контур",
  "edge.soft": "Мека сянка",
  /* The sliders (their value is shown beside them). */
  "slider.light": "Светлина",
  "slider.contrast": "Контраст",
  "slider.gloss": "Гланц",
  "slider.partsLight": "Яркост на компонентите",
  "slider.partsGloss": "Гланц на компонентите",
  "slider.fov": "Зрителен ъгъл",
  "slider.outlineWidth": "Дебелина на контура",
  /* The contrast's value: off (a copper colour set by hand), or auto with the ratio in effect ({ratio}: 1,98). */
  "contrast.off": "изкл.",
  "contrast.auto": "авто {ratio}",
  /* The sliders' tooltips. "Цветове, по-долу": the drawer's Colours section (colours.summary). */
  "contrast.offTitle": "Изключен: цветът на медта е зададен ръчно (Цветове, по-долу)",
  "contrast.title": "Колко по-светла е медта под маската от голата маска (0 = авто)",
  "gloss.title": "Блясъкът на маската (осветление „Мек мат“ и „Сатен“)",
  "partsLight.title": "Колко ярки са компонентите спрямо платката",
  "partsGloss.title":
    "Колко лъскави са компонентите: пластмасовите им корпуси, металните изводи и бобината заедно (0 = напълно матово, 1 = както са моделите, повече = по-лъскаво)",
  "fov.title":
    "Перспективата на камерата: от ортографска (без перспектива, както рендерите на KiCad) до широкоъгълна; платката запазва размера си на екрана",
  /* The field of view's value at 0 (a narrow column: a soft hyphen, U+00AD, lets the word break). */
  "fov.ortho": "орто­графска",
  /* {w}: the outline's width (4,0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Цветове",
  "colour.cu": "мед под маската",
  "colour.ba": "гола маска",
  "colour.ed": "контур",
  "colour.pa": "площадки / покритие",
  "colour.si": "ситопечат",
  "colour.sd": "ръб на платката",
  "colour.bg": "фон",
  "colour.cm": "бобина",
  /* ... the hex field's name for screen readers ({name}: the colour's name above) ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "нулиране",
  "colour.resetTitle": "обратно към {colour}",
  /* ... else what the colour is: the board's default, or the look's own (with tooltips), or no coil on this board. */
  "colour.default": "по подразбиране",
  "colour.defaultTitle": "цветът по подразбиране на тази платка",
  "colour.auto": "авто",
  "colour.autoTitle": "собственият цвят на вида",
  "colour.noCoil": "тук няма бобина",
  /* With the photos shown. {render}: the "3D render" button (surface.render). */
  "drawer.photosNote": "Тези настройки променят „{render}“; снимките се показват такива, каквито са.",
  /* The drawer's foot. */
  "drawer.copy": "копирай връзката",
  "drawer.copied": "връзката е копирана",
  "drawer.copyBlocked": "копирането е блокирано",
  "drawer.reset": "върни по подразбиране",
  "drawer.everyBoard": "за всички платки",
  "drawer.everyBoardTitle": "Запази този вид на това устройство за всички платки, докато не бъде изключен или нулиран",
  /* The look's code: "вид" then the code (<code/>: kept as it is); its tooltip with the board's default ({look}). */
  "drawer.lookCode": "вид <code/>",
  "drawer.defaultTitle": "По подразбиране за тази платка: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: синя платка",
  "drawer.green": "{board}: зелена платка",

  /* The axis legend at the bottom left of both 3D views. The balls carry KiCad's axis letters X, Y, Z. */
  "axes.label": "Оси: щракнете върху топче, за да гледате по него (отгоре, отдолу, отпред, отзад, отляво, отдясно)",
  "axes.title": "Щракнете върху топче: гледайте по тази ос",
} satisfies Translation<"model3d", "bg">;
