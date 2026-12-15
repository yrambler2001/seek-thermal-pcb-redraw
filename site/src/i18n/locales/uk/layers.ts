/**
 * Namespace `layers`, Ukrainian (uk). Translated from ../../locales/en/layers.ts (its comments' meaning kept): the
 * Layers tab and its fallback without WebGL 2. Kept as they are: KiCad, Fab, MPN, mil, the key names, the layer and
 * photo names (F.Cu, X-ray 1 …), what arrives as params; "Boardview" (the tab's name).
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers, on its strip and inside a sentence (quoted: keeps its capital). */
  "panel.label": "Шари та відображення",
  "panel.layers": "Шари",
  "panel.layersInSentence": "Шари",
  /* The panel's groups of layers. «Рентген» and «Фото» are named in board:photos.text: keep them alike. */
  "group.copper": "Мідь",
  "group.mask": "Паяльна маска",
  "group.silk": "Шовкографія",
  "group.xray": "Рентген",
  "group.photos": "Фото",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Лише креслення",
  /* After a layer's name: one letter each, Ф a photo, К KiCad's drawing (креслення); screen readers skip them. */
  "avail.photo": "Ф",
  "avail.render": "К",
  /* The fallback viewer: an entry's tooltip, and the view's name for screen readers. */
  "what.photo": "фото",
  "what.drawing": "креслення KiCad",
  "what.photoPlusDrawing": "фото + креслення KiCad",
  "what.photoAndDrawing": "фото й креслення KiCad",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. */
  "extra.label": "також показати {layer}",
  "extra.title": "також показати цей шар",

  /* What the view shows (three buttons); the swipe line's two sides use the same keys. */
  "mode.photo": "фото",
  "mode.both": "обидва",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "непрозорість KiCad {pct}%",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "шторка (фото | KiCad)",
  "swipe.handle": "Лінія шторки: перетягніть",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "контури компонентів",
  "outlines.title":
    "корпус кожного компонента (його малюнок на шарі Fab, інакше його область встановлення, інакше прямокутник навколо його площадок: як у Boardview)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. The hint is drawn at 12.75 px
   * in 214 px (DejaVu Sans): it measures 193 / 209 px here; "или" / "або" in place of the comma would not fit. */
  "search.placeholder": "компонент, MPN, зв’язок; Enter",
  "search.miss": "На платі {board} немає збігів із «{query}».",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm), a copper zone. */
  "tip.via": "перехідний отвір · {net}",
  "tip.track": "доріжка {width} мм · {net} · {layer}",
  "tip.zone": "зона · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 — необроблений рентгенівський знімок усієї плати (усі шари одразу; мідь і перехідні отвори темні), фото внутрішніх шарів; 2–4 — його обробки (2 — глобальний контраст, мідь темна; 3 — плюс локальні деталі; 4 — лише локальні деталі, мідь світліша).",
  "help.inner":
    "Фото внутрішніх шарів: малюнок міді збігається; просвердлені отвори зміщені на ~2–3 mil від накреслених перехідних отворів (зміщення внутрішніх шарів у виробника оригіналу).",
  keys:
    "Наведення: що під вказівником; клацання на площадці / доріжці / перехідному отворі / зоні: зв’язок на всіх мідних шарах; клацання на компоненті: його виводи. Клавіші: стрілки, + / -, 0, Space — бік, r / R, h / v, [ ], / — пошук, Esc, F — на весь екран.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint":
    "Клацніть площадку, доріжку, перехідний отвір або зону, щоб побачити зв’язок, або компонент, щоб побачити його виводи. Пошук за компонентом, MPN або зв’язком.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "на схемі називається: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; мідь на {layers}.",
  /* English writes these in the plural for every count: here the real forms (other: fractions). */
  "count.pads": {
    one: "{count} площадка",
    few: "{count} площадки",
    many: "{count} площадок",
    other: "{count} площадки",
  },
  "count.vias": {
    one: "{count} перехідний отвір",
    few: "{count} перехідні отвори",
    many: "{count} перехідних отворів",
    other: "{count} перехідного отвору",
  },

  /* The fallback viewer (no WebGL 2). {bottom}: the "bottom" button's word (viewer:side.bottom), quoted. */
  "fallback.rotateLeft": "повернути ліворуч (R)",
  "fallback.rotateRight": "повернути праворуч (r)",
  "fallback.help.xray":
    "Внутрішні шари плат сенсорів сфотографувати не вдалося: їхнє фото — рентгенівський знімок усієї плати (усі шари одразу). X-ray 1 — необроблений знімок (фото внутрішніх шарів; мідь і перехідні отвори темні), 2–4 — його обробки (2 — одна глобальна крива контрасту, мідь темна; 3 — з доданими локальними деталями; 4 — лише локальні деталі, мідь світліша за оточення). Внутрішню мідь прочитано за ними.",
  "fallback.help.photos":
    "Одне фото оригіналу окремо, суміщене з платою (без креслення KiCad). Фото зберігаються у вигляді згори: фото нижнього боку виглядають дзеркально; натисніть «{bottom}», щоб побачити їх знизу.",
  "fallback.help.inner":
    "Внутрішні шари сфотографовано після зішліфовування плати. Малюнок міді збігається; просвердлені отвори на цих фото зміщені на ~2–3 mil від накреслених перехідних отворів (зміщення внутрішніх шарів у виробника оригінальної плати).",
  "fallback.help.bottom": "Усі фото зберігаються у вигляді згори: нижній шар виглядає дзеркально. Натисніть «{bottom}», щоб побачити його знизу.",
  "fallback.keys":
    "Перетягування — зсув, коліщатко / щипок — масштаб, клавіші: стрілки, + / -, 0 — вмістити, Space — бік, r / R — поворот, h / v — віддзеркалення, [ ] — шар, F — на весь екран.",
} satisfies Translation<"layers", "uk">;
