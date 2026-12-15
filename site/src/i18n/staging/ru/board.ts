/**
 * Namespace `board`, Russian (ru). Translated from ../../locales/en/board.ts (its comments' meaning kept).
 * Kept as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML, AVIF, README, CI,
 * ENIG, DNP, MPN; "Boardview" (the tab and the format).
 */
import type { Translation } from "../../types";

export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "Платы `{board}` нет. <home>Все платы</home>",

  /* The head under the board's id: the board's title · this · the copper layer count · used with. */
  "head.marking": "маркировка «{marking}»",
  /* <boards/>: the linked ids of the boards it pairs with. */
  "head.usedWith": "используется с <boards/>",

  /* The tab row (its screen-reader name, then the tabs). */
  "tabs.label": "Режимы просмотра платы",
  "tab.overview": "Обзор",
  "tab.3d": "3D",
  "tab.layers": "Слои",
  "tab.boardview": "Boardview",
  "tab.schematic": "Схема",
  "tab.downloads": "Файлы",

  /* The 3D tab's two modes (a button pair; lower case, as a phrase). */
  "mode.label": "3D-вид",
  "mode.parts": "плата с компонентами",
  "mode.stack": "её слои в разнесённом виде",
  "loading.3d": "Загрузка 3D-просмотра…",
  "loading.layers": "Загрузка просмотра слоёв…",
  "loading.boardview": "Загрузка Boardview…",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Рендеры",
  "renders.3d": "3D-рендер",
  "renders.kicad": "Рендер KiCad",
  "renders.kicadNote": "Собственный рендер KiCad (kicad-cli) в цветах структуры слоёв платы",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "<view>3D-вид</view> сайта в стандартном оформлении этой платы",
  /* The renders' captions. */
  "caption.3d.top": "3D-рендер, верхняя сторона",
  "caption.3d.bottom": "3D-рендер, нижняя сторона (вид снизу)",
  "caption.3d.iso": "3D-рендер, под углом",
  "caption.kicad.top": "Рендер KiCad, верхняя сторона",
  "caption.kicad.bottom": "Рендер KiCad, нижняя сторона (вид снизу)",
  "caption.kicad.iso": "Рендер KiCad, под углом",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "3D-рендер {board} (3D-вид сайта, стандартное оформление), вид сверху",
  "alt.3d.bottom": "3D-рендер {board} (3D-вид сайта, стандартное оформление), вид снизу",
  "alt.3d.iso": "3D-рендер {board} (3D-вид сайта, стандартное оформление), вид под углом",
  "alt.kicad.top": "3D-рендер {board} в KiCad, вид сверху",
  "alt.kicad.bottom": "3D-рендер {board} в KiCad, вид снизу",
  "alt.kicad.iso": "3D-рендер {board} в KiCad, вид под углом",

  /* Overview: the Facts table (the row names, and the values that have words). */
  "facts.caption": "Характеристики (из проекта KiCad)",
  "facts.size": "Размер",
  "facts.sizeValue": "{w} × {h} мм (контур)",
  "facts.copper": "Медные слои",
  "facts.thickness": "Толщина",
  "facts.thicknessValue": "{mm} мм",
  "facts.finish": "Покрытие",
  "facts.maskSilk": "Паяльная маска / шелкография",
  /* The silkscreen's colour as KiCad's stack-up names it. */
  "facts.colourWhite": "Белый",
  "facts.parts": "Компоненты",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Цепи / переходные отверстия / дорожки / зоны",

  /* Overview: the photos of the original board. "Слои", "Фото" and "Рентген" are the Layers tab's own names.
   * {doc}: a document of the repository (docs/SITE.md). */
  "photos.title": "Фото оригинала",
  "photos.text":
    "Каждое фото совмещено с платой ({doc}, раздел 7). Щёлкните фото, чтобы открыть его во вкладке «Слои» (его пункт в группе «Фото» или «Рентген»; выберите там медный слой, чтобы наложить на фото чертёж KiCad).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Фото: {layers}",
  "photos.readme": "README платы (метод, измерения, состояние)",

  /* Overview: the parts table. */
  "parts.title": "Компоненты",
  "parts.mechanical": "также механические посадочные места (отверстия, метки)",
  "parts.ref": "Обозн.",
  "parts.value": "Номинал",
  "parts.side": "Сторона",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Производитель",
  "parts.replacement": "Замена",
  "parts.description": "Описание",
  "parts.datasheet": "Документация",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "выводы и цепи",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell). */
  "parts.sideTop": "верх",
  "parts.sideBottom": "низ",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "документация",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · лист схемы {sheet}",
  "pins.pin": "Вывод",
  "pins.name": "Имя",
  "pins.net": "Цепь",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (на схеме: {schNet})",
  "note.untested":
    "Не изготавливалась и не проверялась: по этим файлам ещё не сделано ни одной платы. Перерисовки по фотографиям могут содержать ошибки прочтения.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "В этой сборке нет PDF схемы.",
  "pdf.text": "Схема в PDF ({size}), нарисованная по списку цепей с учётом документации на компоненты.",
  "pdf.open": "Открыть PDF",
  "pdf.download": "Скачать",
  "pdf.label": "Схема {board}",
  "pdf.fallback": "Этот браузер не показывает здесь PDF: <open>откройте PDF схемы</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "Из релиза {tag}",
  "dl.releaseText":
    "Проектов KiCad нет в репозитории: их собирает CI из файлов решений и публикует как файлы релиза. Открывайте их в KiCad 10.0.x; в именах папок есть пробелы.",
  /* The release's files, as the data names them (matched by the English words). */
  "dl.boardZip": "Эта плата: проект KiCad, файлы для производства, boardview, PDF схемы, фото",
  "dl.allZip": "Все девять плат и пять пар",
  "dl.siteData": "Данные этого сайта для всех плат: 3D-модели, чертежи слоёв, геометрия, фрагменты фото",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(ещё не выпущено: ссылка заработает, когда появится релиз {tag})",
  "dl.missing": "(нет в этом релизе)",
  "dl.served": "На этом сайте",
  "dl.schematicPdf": "Схема (PDF)",
  "dl.brd": "Boardview (.brd): открывается в OpenBoardView, FlexBV и других программах просмотра boardview",
  "dl.d356": "Список цепей IPC-D-356 (.d356, экспорт KiCad): каждая контактная площадка с её цепью и положением",
  "dl.glb": "3D-модель (GLB, сжатие meshopt)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Чертежи слоёв (SVG, координаты KiCad в мм; viewBox — кадр фото):",
  "dl.repo": "В репозитории",
  "dl.decisions": "проектные решения (YAML), по которым собрана плата, её README и отчёты о проверках",
  "dl.photos": "фото в опубликованном виде (AVIF, вид сверху, с полосой подписи)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Лицензии</licences>: файлы KiCad — {hardware}, фото — {photos}.",
} satisfies Translation<"board", "ru">;
