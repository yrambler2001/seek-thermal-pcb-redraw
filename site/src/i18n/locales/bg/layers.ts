/**
 * Namespace `layers`, Bulgarian (bg). Translated from ../../locales/en/layers.ts (its comments kept): the Layers tab and
 * its fallback without WebGL 2. Kept as they are: KiCad, Fab, MPN, mil, the key names, the layer and photo names
 * (F.Cu, In1.Cu, X-ray 1 … 4), Boardview, and what arrives as params. The groups' names are those of
 * board:photos.text (Снимки, Рентген).
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers, its name on its collapsed strip, its form for the tooltip
   * "покажи панела {name}" (common:panel.*Title). */
  "panel.label": "Слоеве и показване",
  "panel.layers": "Слоеве",
  "panel.layersInSentence": "на слоевете",
  /* The panel's groups of layers (legends). */
  "group.copper": "Мед",
  "group.mask": "Защитна маска",
  "group.silk": "Ситопечат",
  "group.xray": "Рентген",
  "group.photos": "Снимки",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Само чертеж",
  /* After a layer's name: one letter each for what the entry has, С a photo (снимка), Ч KiCad's drawing (чертеж);
   * screen readers skip them. */
  "avail.photo": "С",
  "avail.render": "Ч",
  /* The fallback viewer: an entry's tooltip (what it has), and the view's name for screen readers. */
  "what.photo": "снимка",
  "what.drawing": "чертеж от KiCad",
  "what.photoPlusDrawing": "снимка + чертеж от KiCad",
  "what.photoAndDrawing": "снимка и чертеж от KiCad",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. {layer}: its name. */
  "extra.label": "покажи и {layer}",
  "extra.title": "покажи и този слой",

  /* What the view shows (three buttons); the swipe line's two sides say "снимка" and "KiCad" with the same keys. */
  "mode.photo": "снимка",
  "mode.both": "двете",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo; {pct}: 0-100. */
  opacity: "непрозрачност на KiCad {pct}%",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "линия за сравнение (снимка | KiCad)",
  "swipe.handle": "Линия за сравнение: плъзнете",
  /* A checkbox: each part's outline drawn over the view (and its tooltip). */
  "outlines.label": "контури на компонентите",
  "outlines.title":
    "тялото на всеки компонент (чертежът му във Fab, иначе заеманата от него зона (courtyard), иначе рамката на контактните му площадки: както в Boardview)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. */
  "search.placeholder": "означ., MPN, верига; Enter",
  "search.miss": "Нищо на {board} не отговаря на „{query}“.",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm), a copper zone. */
  "tip.via": "преходен отвор · {net}",
  "tip.track": "писта {width} мм · {net} · {layer}",
  "tip.zone": "зона · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 е необработената рентгенова снимка на цялата платка (всички слоеве наведнъж; медта и преходните отвори са тъмни), снимката на вътрешните слоеве; 2-4 са нейни обработки (2 глобален контраст, медта тъмна; 3 + локалните детайли; 4 само локалните детайли, медта по-светла).",
  "help.inner":
    "Снимки на вътрешните слоеве: медният рисунък съвпада; пробитите отвори са изместени с ~2-3 mil от начертаните преходни отвори (отместването на вътрешните слоеве при производството на оригинала).",
  keys:
    "Посочване: какво има под курсора; щракване върху контактна площадка / писта / преходен отвор / зона: веригата, към която принадлежи, на всеки меден слой; щракване върху компонент: изводите му. Клавиши: стрелки, + / -, 0, Space страна, r / R, h / v, [ ], / търсене, Esc, F цял екран.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint":
    "Щракнете върху контактна площадка, писта, преходен отвор или зона за веригата им или върху компонент за изводите му. Търсете по компонент, MPN или верига.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "в схемата се нарича: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; мед на {layers}.",
  /* Real Bulgarian forms (English writes the plural for one too). */
  "count.pads": { one: "{count} контактна площадка", other: "{count} контактни площадки" },
  "count.vias": { one: "{count} преходен отвор", other: "{count} преходни отвора" },

  /* The fallback viewer (no WebGL 2): its rotate buttons' tooltips (R and r: the keys), its help texts, its keys.
   * {bottom}: the "bottom" button's word (viewer:side.bottom), quoted. */
  "fallback.rotateLeft": "завъртане наляво (R)",
  "fallback.rotateRight": "завъртане надясно (r)",
  "fallback.help.xray":
    "Вътрешните слоеве на сензорните платки не можаха да бъдат заснети: тяхната снимка е рентгенова снимка на цялата платка (всички слоеве наведнъж). X-ray 1 е необработеното изображение (снимката на вътрешните слоеве; медта и преходните отвори са тъмни), 2-4 са негови обработки (2: една глобална крива на контраста, медта тъмна; 3: с добавени локални детайли; 4: само локалните детайли, медта по-светла от околността). Вътрешната мед е разчетена от тях.",
  "fallback.help.photos":
    "Една снимка на оригинала самостоятелно, подравнена спрямо платката (без чертеж от KiCad). Снимките се съхраняват в изглед отгоре: снимките на долната страна изглеждат огледално; използвайте „{bottom}“, за да ги видите като отдолу.",
  "fallback.help.inner":
    "Вътрешните слоеве са заснети след шлифоване на платката. Медният рисунък съвпада; на тези снимки пробитите отвори са изместени с ~2-3 mil от начертаните преходни отвори (отместването на вътрешните слоеве при производството на оригиналната платка).",
  "fallback.help.bottom":
    "Всички снимки се съхраняват в изглед отгоре: долен слой изглежда огледално. Използвайте „{bottom}“, за да го видите като отдолу.",
  "fallback.keys":
    "Плъзгане = преместване, колелце / щипване = мащаб, клавиши: стрелки, + / -, 0 побиране, Space страна, r / R завъртане, h / v обръщане, [ ] слой, F цял екран.",
} satisfies Translation<"layers", "bg">;
