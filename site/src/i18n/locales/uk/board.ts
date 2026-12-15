/**
 * Namespace `board`, Ukrainian (uk). Translated from ../../locales/en/board.ts (its comments' meaning kept).
 * Kept as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML, AVIF, README, CI,
 * ENIG, DNP, MPN; "Boardview" (the tab and the format).
 */
import type { Translation } from "../../types";

export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "Плати `{board}` немає. <home>Усі плати</home>",

  /* The head under the board's id: the board's title · this · the copper layer count · used with. */
  "head.marking": "маркування «{marking}»",
  /* <boards/>: the linked ids of the boards it pairs with. */
  "head.usedWith": "використовується з <boards/>",

  /* The tab row (its screen-reader name, then the tabs). */
  "tabs.label": "Режими перегляду плати",
  "tab.overview": "Огляд",
  "tab.3d": "3D",
  "tab.layers": "Шари",
  "tab.boardview": "Boardview",
  "tab.schematic": "Схема",
  "tab.downloads": "Файли",

  /* The 3D tab's two modes (a button pair; lower case, as a phrase). */
  "mode.label": "3D-вигляд",
  "mode.parts": "плата з компонентами",
  "mode.stack": "її шари в рознесеному вигляді",
  "loading.3d": "Завантаження 3D-перегляду…",
  "loading.layers": "Завантаження перегляду шарів…",
  "loading.boardview": "Завантаження Boardview…",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Рендери",
  "renders.3d": "3D-рендер",
  "renders.kicad": "Рендер KiCad",
  "renders.kicadNote": "Власний рендер KiCad (kicad-cli) у кольорах стека шарів плати",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "<view>3D-вигляд</view> сайту в стандартному оформленні цієї плати",
  /* The renders' captions. */
  "caption.3d.top": "3D-рендер, верхній бік",
  "caption.3d.bottom": "3D-рендер, нижній бік (вигляд знизу)",
  "caption.3d.iso": "3D-рендер, під кутом",
  "caption.kicad.top": "Рендер KiCad, верхній бік",
  "caption.kicad.bottom": "Рендер KiCad, нижній бік (вигляд знизу)",
  "caption.kicad.iso": "Рендер KiCad, під кутом",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "3D-рендер {board} (3D-вигляд сайту, стандартне оформлення), вигляд згори",
  "alt.3d.bottom": "3D-рендер {board} (3D-вигляд сайту, стандартне оформлення), вигляд знизу",
  "alt.3d.iso": "3D-рендер {board} (3D-вигляд сайту, стандартне оформлення), вигляд під кутом",
  "alt.kicad.top": "3D-рендер {board} у KiCad, вигляд згори",
  "alt.kicad.bottom": "3D-рендер {board} у KiCad, вигляд знизу",
  "alt.kicad.iso": "3D-рендер {board} у KiCad, вигляд під кутом",

  /* Overview: the Facts table (the row names, and the values that have words). */
  "facts.caption": "Характеристики (з проєкту KiCad)",
  "facts.size": "Розмір",
  "facts.sizeValue": "{w} × {h} мм (контур)",
  "facts.copper": "Мідні шари",
  "facts.thickness": "Товщина",
  "facts.thicknessValue": "{mm} мм",
  "facts.finish": "Покриття",
  "facts.maskSilk": "Паяльна маска / шовкографія",
  /* The silkscreen's colour as KiCad's stack-up names it. */
  "facts.colourWhite": "Білий",
  "facts.parts": "Компоненти",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Зв’язки / перехідні отвори / доріжки / зони",

  /* Overview: the photos of the original board. "Шари", "Фото" and "Рентген" are the Layers tab's own names.
   * {doc}: a document of the repository (docs/SITE.md). */
  "photos.title": "Фото оригіналу",
  "photos.text":
    "Кожне фото суміщено з платою ({doc}, розділ 7). Клацніть фото, щоб відкрити його на вкладці «Шари» (його пункт у групі «Фото» або «Рентген»; виберіть там мідний шар, щоб накласти на фото креслення KiCad).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Фото: {layers}",
  "photos.readme": "README плати (метод, вимірювання, стан)",

  /* Overview: the parts table. */
  "parts.title": "Компоненти",
  "parts.mechanical": "також механічні посадкові місця (отвори, мітки)",
  "parts.ref": "Позн.",
  "parts.value": "Номінал",
  "parts.side": "Бік",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Виробник",
  "parts.replacement": "Заміна",
  "parts.description": "Опис",
  "parts.datasheet": "Документація",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "виводи та зв’язки",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell). */
  "parts.sideTop": "верх",
  "parts.sideBottom": "низ",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "документація",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · аркуш схеми {sheet}",
  "pins.pin": "Вивід",
  "pins.name": "Назва",
  "pins.net": "Зв’язок",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (на схемі: {schNet})",
  "note.untested":
    "Не виготовлялася й не перевірялася: за цими файлами ще не зроблено жодної плати. Плати, перемальовані за фотографіями, можуть містити помилки прочитання.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "У цій збірці немає PDF схеми.",
  "pdf.text": "Схема в PDF ({size}), накреслена за списком зв’язків з урахуванням документації компонентів.",
  "pdf.open": "Відкрити PDF",
  "pdf.download": "Завантажити",
  "pdf.label": "Схема {board}",
  "pdf.fallback": "Цей браузер не показує тут PDF: <open>відкрийте PDF схеми</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "З релізу {tag}",
  "dl.releaseText":
    "Проєктів KiCad немає в репозиторії: їх збирає CI з файлів рішень і публікує як файли релізу. Відкривайте їх у KiCad 10.0.x; назви тек містять пробіли.",
  /* The release's files, as the data names them (matched by the English words). */
  "dl.boardZip": "Ця плата: проєкт KiCad, файли для виробництва, boardview, PDF схеми, фото",
  "dl.allZip": "Усі дев’ять плат і п’ять пар",
  "dl.siteData": "Дані цього сайту для всіх плат: 3D-моделі, креслення шарів, геометрія, фрагменти фото",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(ще не випущено: посилання запрацює, коли з’явиться реліз {tag})",
  "dl.missing": "(немає в цьому релізі)",
  "dl.served": "На цьому сайті",
  "dl.schematicPdf": "Схема (PDF)",
  "dl.brd": "Boardview (.brd): відкривається в OpenBoardView, FlexBV та інших переглядачах boardview",
  "dl.d356": "Список зв’язків IPC-D-356 (.d356, експорт KiCad): кожна контактна площадка з її зв’язком і положенням",
  "dl.glb": "3D-модель (GLB, стиснення meshopt)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Креслення шарів (SVG, координати KiCad у мм; viewBox — кадр фото):",
  "dl.repo": "У репозиторії",
  "dl.decisions": "проєктні рішення (YAML), за якими зібрано плату, її README та звіти перевірок",
  "dl.photos": "фото в опублікованому вигляді (AVIF, вигляд згори, зі смугою підпису)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Ліцензії</licences>: файли KiCad — {hardware}, фото — {photos}.",
} satisfies Translation<"board", "uk">;
