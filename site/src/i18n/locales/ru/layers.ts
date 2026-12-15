/**
 * Namespace `layers`, Russian (ru). Translated from ../../locales/en/layers.ts (its comments' meaning kept): the Layers
 * tab and its fallback without WebGL 2. Kept as they are: KiCad, Fab, MPN, mil, the key names, the layer and photo
 * names (F.Cu, X-ray 1 …), what arrives as params; "Boardview" (the tab's name).
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers, on its strip and inside a sentence (quoted: keeps its capital). */
  "panel.label": "Слои и отображение",
  "panel.layers": "Слои",
  "panel.layersInSentence": "Слои",
  /* The panel's groups of layers. «Рентген» and «Фото» are named in board:photos.text: keep them alike. */
  "group.copper": "Медь",
  "group.mask": "Паяльная маска",
  "group.silk": "Шелкография",
  "group.xray": "Рентген",
  "group.photos": "Фото",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Только чертёж",
  /* After a layer's name: one letter each, Ф a photo, Ч KiCad's drawing; screen readers skip them. */
  "avail.photo": "Ф",
  "avail.render": "Ч",
  /* The fallback viewer: an entry's tooltip, and the view's name for screen readers. */
  "what.photo": "фото",
  "what.drawing": "чертёж KiCad",
  "what.photoPlusDrawing": "фото + чертёж KiCad",
  "what.photoAndDrawing": "фото и чертёж KiCad",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. */
  "extra.label": "также показать {layer}",
  "extra.title": "также показать этот слой",

  /* What the view shows (three buttons); the swipe line's two sides use the same keys. */
  "mode.photo": "фото",
  "mode.both": "оба",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "непрозрачность KiCad {pct}%",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "шторка (фото | KiCad)",
  "swipe.handle": "Линия шторки: перетащите",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "контуры компонентов",
  "outlines.title":
    "корпус каждого компонента (его рисунок на слое Fab, иначе его область установки, иначе прямоугольник вокруг его площадок: как в Boardview)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. The hint is drawn at 12.75 px
   * in 214 px (DejaVu Sans): it measures 193 / 209 px here; "или" / "або" in place of the comma would not fit. */
  "search.placeholder": "компонент, MPN, цепь; Enter",
  "search.miss": "На плате {board} нет совпадений с «{query}».",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm), a copper zone. */
  "tip.via": "переходное отверстие · {net}",
  "tip.track": "дорожка {width} мм · {net} · {layer}",
  "tip.zone": "зона · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 — необработанный рентгеновский снимок всей платы (все слои сразу; медь и переходные отверстия тёмные), фото внутренних слоёв; 2–4 — его обработки (2 — глобальный контраст, медь тёмная; 3 — плюс локальные детали; 4 — только локальные детали, медь светлее).",
  "help.inner":
    "Фото внутренних слоёв: рисунок меди совпадает; просверленные отверстия смещены на ~2–3 mil от нарисованных переходных отверстий (смещение внутренних слоёв у производителя оригинала).",
  keys:
    "Наведение: что под указателем; щелчок по площадке / дорожке / переходному отверстию / зоне: цепь на всех медных слоях; щелчок по компоненту: его выводы. Клавиши: стрелки, + / -, 0, Space — сторона, r / R, h / v, [ ], / — поиск, Esc, F — весь экран.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint":
    "Щёлкните площадку, дорожку, переходное отверстие или зону, чтобы увидеть цепь, или компонент, чтобы увидеть его выводы. Поиск по компоненту, MPN или цепи.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "на схеме называется: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; медь на {layers}.",
  /* English writes these in the plural for every count: here the real forms (other: fractions). */
  "count.pads": {
    one: "{count} площадка",
    few: "{count} площадки",
    many: "{count} площадок",
    other: "{count} площадки",
  },
  "count.vias": {
    one: "{count} переходное отверстие",
    few: "{count} переходных отверстия",
    many: "{count} переходных отверстий",
    other: "{count} переходного отверстия",
  },

  /* The fallback viewer (no WebGL 2). {bottom}: the "bottom" button's word (viewer:side.bottom), quoted. */
  "fallback.rotateLeft": "повернуть влево (R)",
  "fallback.rotateRight": "повернуть вправо (r)",
  "fallback.help.xray":
    "Внутренние слои плат сенсоров сфотографировать не удалось: их фото — рентгеновский снимок всей платы (все слои сразу). X-ray 1 — необработанный снимок (фото внутренних слоёв; медь и переходные отверстия тёмные), 2–4 — его обработки (2 — одна глобальная кривая контраста, медь тёмная; 3 — с добавленными локальными деталями; 4 — только локальные детали, медь светлее окружения). Внутренняя медь прочитана по ним.",
  "fallback.help.photos":
    "Одно фото оригинала само по себе, совмещённое с платой (без чертежа KiCad). Фото хранятся в виде сверху: фото нижней стороны выглядят зеркально; нажмите «{bottom}», чтобы увидеть их снизу.",
  "fallback.help.inner":
    "Внутренние слои сфотографированы после сошлифовки платы. Рисунок меди совпадает; просверленные отверстия на этих фото смещены на ~2–3 mil от нарисованных переходных отверстий (смещение внутренних слоёв у производителя оригинальной платы).",
  "fallback.help.bottom": "Все фото хранятся в виде сверху: нижний слой выглядит зеркально. Нажмите «{bottom}», чтобы увидеть его снизу.",
  "fallback.keys":
    "Перетаскивание — сдвиг, колесо / щипок — масштаб, клавиши: стрелки, + / -, 0 — вписать, Space — сторона, r / R — поворот, h / v — отражение, [ ] — слой, F — весь экран.",
} satisfies Translation<"layers", "ru">;
