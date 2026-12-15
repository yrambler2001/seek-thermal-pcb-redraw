/**
 * Namespace `about`, Bulgarian (bg). Translated from ../../locales/en/about.ts (its comments kept). Kept as they are:
 * Seek Thermal, Compact, CompactPRO, Nano, Mosaic, KiCad, React, three.js, deck.gl, luma.gl, loaders.gl, math.gl,
 * earcut, Vite, GitHub Actions, MIT / ISC, YAML, DRC.
 */
import type { Translation } from "../../types";

export default {
  title: "За проекта",

  "what.title": "Какво е това",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md (their file names
   * are the links' text). */
  "what.text":
    "Девет печатни платки от термокамери Seek Thermal, прерисувани в KiCad 10: четири платки на камери (основни) и пет сензорни платки. Всяка платка е прерисувана по снимки на оригинала, слой по слой. Оригиналните платки са заснети под микроскоп, след което са шлифовани слой по слой, за да се разкрие всеки вътрешен меден слой; сензорните платки са и рентгенографирани. ИИ агенти разчетоха снимките и записаха всяко проектно решение в YAML файлове заедно с доказателствата от снимките; скриптове превръщат тези файлове в проектите на KiCad; независими агенти рецензенти провериха всяка област; проверката DRC на KiCad не открива грешки; авторът прегледа всяка платка в KiCad със снимките под нея. Подробности: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Не са произведени, нито тествани.** По тези файлове още не е изработена нито една платка. Платките, прерисувани по снимки, може да съдържат грешки при разчитането: проверете даден детайл, преди да разчитате на него.",

  "affiliation.title": "Няма връзка със Seek Thermal",
  "affiliation.text":
    "Този проект не е свързан със Seek Thermal, Inc., нито е одобрен или спонсориран от нея. „Seek Thermal“, „Compact“, „CompactPRO“, „Nano“, „Mosaic“ и другите имена на продукти са търговски марки на съответните им притежатели и се използват тук само за да се посочи кои платки са прерисувани. Оригиналните проекти на платките са на Seek Thermal; прерисуваните платки са публикувани за документация, ремонт и оперативна съвместимост.",

  "licences.title": "Лицензи",
  /* {owner}: the copyright holder. */
  "licences.intro": "Авторски права 2026 {owner}. Лицензите обхващат собствената работа на автора:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Хардуер: проектите на KiCad и всичко, което този сайт извлича от тях (чертежи на слоевете, рендери, 3D модели, геометрия, схеми): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Снимки и документация: **{licence}**. Снимките на този сайт са подравнени спрямо платката (преизчислени веднъж върху растера на платката) и са адаптация на публикуваните снимки; оригиналите, с лентата с надпис, са в хранилището (`{path}`).",
  "licences.code": "Инструментите и кодът на този сайт: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder (their names are the links' text). */
  "licences.full": "Пълните текстове: <licence/> и <licences/>.",

  "credits.title": "Признания",
  "credits.models":
    "Моделите на стандартните компоненти в 3D изгледите са от библиотеката на KiCad (CC-BY-SA-4.0 с лицензионното изключение на библиотеките на KiCad за проекти и генерирани файлове). Кристалите на сензорите, затворът, конекторите, филтрите и масивите от феритни перли са собствени модели на автора, начертани по каталожните листове на компонентите.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Създадено с KiCad {kicad}. Сайтът използва React, three.js, deck.gl (с luma.gl, loaders.gl, math.gl, earcut) и Vite (MIT / ISC): <notices>техните лицензионни бележки</notices>.",
  "credits.datasheets": "Каталожните листове водят към сайтовете на производителите и не се съхраняват тук.",

  "site.title": "Този сайт",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository
   * (github.com/<owner>/<repo>, its own text). */
  "site.text":
    "Изграден от GitHub Actions от изданието `{tag}` (къмит `{commit}`, {built}). Без бисквитки, без статистика на посещенията, без заявки към други сайтове. Изходен код и съобщения за проблеми: <repo/>.",

  "cite.title": "Как да цитирате",
} satisfies Translation<"about", "bg">;
