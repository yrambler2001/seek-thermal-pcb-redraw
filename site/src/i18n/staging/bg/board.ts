/**
 * Namespace `board`, Bulgarian (bg). Translated from ../../locales/en/board.ts (its comments kept). Kept as they are:
 * KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML, AVIF, README, CI, DNP, MPN.
 * The Layers tab's names used here: Слоеве (Layers), Снимки (Photos), Рентген (X-ray).
 */
import type { Translation } from "../../types";

export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "Няма платка `{board}`. <home>Всички платки</home>",

  /* The head under the board's id: the board's title (boards namespace) · this · the copper layer count · used with. */
  "head.marking": "маркировка „{marking}“",
  /* <boards/>: the linked ids of the boards it pairs with. */
  "head.usedWith": "използва се с <boards/>",

  /* The tab row (its screen-reader name, then the tabs). Layers, Boardview, Schematic: the viewers' names. */
  "tabs.label": "Изгледи на платката",
  "tab.overview": "Преглед",
  "tab.3d": "3D",
  "tab.layers": "Слоеве",
  "tab.boardview": "Boardview",
  "tab.schematic": "Схема",
  "tab.downloads": "Изтегляния",

  /* The 3D tab's two modes (a button pair; lower case, as a phrase). */
  "mode.label": "3D изглед",
  "mode.parts": "платката с компонентите ѝ",
  "mode.stack": "слоевете ѝ, раздалечени",
  "loading.3d": "Зарежда се 3D изгледът...",
  "loading.layers": "Зарежда се изгледът на слоевете...",
  "loading.boardview": "Зарежда се Boardview...",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Рендери",
  "renders.3d": "3D рендер",
  "renders.kicad": "KiCad рендер",
  "renders.kicadNote": "Собственият рендер на KiCad (kicad-cli), в цветовете от структурата на слоевете на платката",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "<view>3D изгледът</view> на сайта във вида по подразбиране на тази платка",
  /* The renders' captions. */
  "caption.3d.top": "3D рендер, горна страна",
  "caption.3d.bottom": "3D рендер, долна страна (гледана отдолу)",
  "caption.3d.iso": "3D рендер, под ъгъл",
  "caption.kicad.top": "KiCad рендер, горна страна",
  "caption.kicad.bottom": "KiCad рендер, долна страна (гледана отдолу)",
  "caption.kicad.iso": "KiCad рендер, под ъгъл",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "3D рендер на {board} (3D изгледът на сайта, вид по подразбиране), изглед отгоре",
  "alt.3d.bottom": "3D рендер на {board} (3D изгледът на сайта, вид по подразбиране), изглед отдолу",
  "alt.3d.iso": "3D рендер на {board} (3D изгледът на сайта, вид по подразбиране), изглед под ъгъл",
  "alt.kicad.top": "3D рендер на {board} от KiCad, изглед отгоре",
  "alt.kicad.bottom": "3D рендер на {board} от KiCad, изглед отдолу",
  "alt.kicad.iso": "3D рендер на {board} от KiCad, изглед под ъгъл",

  /* Overview: the Facts table (the row names, and the values that have words). Numbers arrive written the language's
   * way. */
  "facts.caption": "Данни (от проекта в KiCad)",
  "facts.size": "Размер",
  "facts.sizeValue": "{w} x {h} мм (контур)",
  "facts.copper": "Медни слоеве",
  "facts.thickness": "Дебелина",
  "facts.thicknessValue": "{mm} мм",
  "facts.finish": "Покритие",
  "facts.maskSilk": "Защитна маска / ситопечат",
  /* The silkscreen's colour as KiCad's stack-up names it. */
  "facts.colourWhite": "Бял",
  "facts.parts": "Компоненти",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Вериги / преходни отвори / писти / зони",

  /* Overview: the photos of the original board. "Layers", "Photos" and "X-ray" are the Layers tab's own names: use the
   * words that tab uses. {doc}: a document of the repository (docs/SITE.md). */
  "photos.title": "Снимки на оригинала",
  "photos.text":
    "Всяка снимка е подравнена спрямо платката ({doc}, раздел 7). Щракнете върху някоя, за да я отворите в „Слоеве“ (записа ѝ в „Снимки“ или „Рентген“; изберете там меден слой, за да наложите чертежа от KiCad върху нея).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Снимка: {layers}",
  "photos.readme": "README на платката (метод, измервания, състояние)",

  /* Overview: the parts table. */
  "parts.title": "Компоненти",
  "parts.mechanical": "и механичните отпечатъци (отвори, маркировки)",
  "parts.ref": "Означение",
  "parts.value": "Стойност",
  "parts.side": "Страна",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Производител",
  "parts.replacement": "Заместител",
  "parts.description": "Описание",
  "parts.datasheet": "Каталожен лист",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "изводи и вериги",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell). */
  "parts.sideTop": "горна",
  "parts.sideBottom": "долна",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "каталожен лист",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · лист от схемата {sheet}",
  "pins.pin": "Извод",
  "pins.name": "Име",
  "pins.net": "Верига",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (в схемата: {schNet})",
  "note.untested":
    "Не са произведени, нито тествани: по тези файлове още не е изработена нито една платка. Платките, прерисувани по снимки, може да съдържат грешки при разчитането.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "В тази версия на сайта няма PDF на схемата.",
  "pdf.text": "Схемата като PDF ({size}), начертана по списъка на веригите, с каталожните листове на компонентите.",
  "pdf.open": "Отвори PDF",
  "pdf.download": "Изтегли",
  "pdf.label": "Схема на {board}",
  "pdf.fallback": "Този браузър не показва PDF тук: <open>отворете PDF на схемата</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "От изданието {tag}",
  "dl.releaseText":
    "Проектите на KiCad не са в хранилището: CI ги изгражда от файловете с решения и ги публикува като файлове към изданието. Отваряйте ги с KiCad 10.0.x; имената на папките съдържат интервали.",
  /* The release's files, as the data names them (matched by their English words; another wording shows as it is). */
  "dl.boardZip": "Тази платка: проект на KiCad, файлове за производство, Boardview, PDF на схемата, снимки",
  "dl.allZip": "Всичките девет платки и петте двойки",
  "dl.siteData": "Данните на този сайт за всички платки: 3D модели, чертежи на слоевете, геометрия, фрагменти от снимките",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(още не е публикувано: връзката работи, щом изданието {tag} съществува)",
  "dl.missing": "(липсва в това издание)",
  "dl.served": "Предоставени от този сайт",
  "dl.schematicPdf": "Схема (PDF)",
  "dl.brd": "Boardview (.brd): отваря се в OpenBoardView, FlexBV и други програми за Boardview",
  "dl.d356": "Списък на веригите IPC-D-356 (.d356, експорт от KiCad): всяка контактна площадка с веригата и положението ѝ",
  "dl.glb": "3D модел (GLB, компресиран с meshopt)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Чертежи на слоевете (SVG, в мм на KiCad; viewBox е рамката на снимката):",
  "dl.repo": "В хранилището",
  "dl.decisions": "проектните решения (YAML), по които е изградена платката, нейният README и прегледите",
  "dl.photos": "снимките във вида, в който са публикувани (AVIF, изглед отгоре, с лента с надпис)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Лицензи</licences>: файловете на KiCad {hardware}, снимките {photos}.",
} satisfies Translation<"board", "bg">;
