/**
 * Namespace `about`, Russian (ru). Translated from ../../locales/en/about.ts (its comments' meaning kept).
 * Kept as they are: product names, program and library names, licence ids, YAML, DRC.
 */
import type { Translation } from "../../types";

export default {
  title: "О проекте",

  "what.title": "Что это",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md. */
  "what.text":
    "Девять печатных плат из тепловизоров Seek Thermal, перерисованных в KiCad 10: четыре основные платы камер и пять плат сенсоров. Каждая плата перерисована по фотографиям оригинала, слой за слоем. Оригинальные платы сфотографированы под микроскопом, а затем сошлифованы слой за слоем, чтобы открыть каждый внутренний медный слой; платы сенсоров также просвечены рентгеном. ИИ-агенты прочитали фотографии и записали каждое проектное решение в файлы YAML вместе с подтверждающими снимками; скрипты превращают эти файлы в проекты KiCad; независимые агенты-рецензенты проверили каждый участок; проверка DRC в KiCad проходит без ошибок; автор просмотрел каждую плату в KiCad с фотографиями под ней. Подробности: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Не изготавливались и не проверялись.** По этим файлам ещё не сделано ни одной платы. Перерисовки по фотографиям могут содержать ошибки прочтения: проверьте деталь, прежде чем на неё полагаться.",

  "affiliation.title": "Не связан с Seek Thermal",
  "affiliation.text":
    "Этот проект не связан с компанией Seek Thermal, Inc., не одобрен и не спонсируется ею. «Seek Thermal», «Compact», «CompactPRO», «Nano», «Mosaic» и другие названия продуктов являются товарными знаками их владельцев и используются здесь только для того, чтобы указать, какие платы перерисованы. Оригинальные разработки плат принадлежат Seek Thermal; перерисовки опубликованы для документирования, ремонта и совместимости.",

  "licences.title": "Лицензии",
  /* {owner}: the copyright holder. */
  "licences.intro": "Авторские права © 2026 {owner}. Лицензии распространяются на собственную работу автора:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Аппаратная часть: проекты KiCad и всё, что этот сайт получает из них (чертежи слоёв, рендеры, 3D-модели, геометрия, схемы): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Фото и документация: **{licence}**. Фото на этом сайте совмещены с платой (один раз передискретизированы на сетку платы) и являются адаптацией опубликованных фото; оригиналы с полосой подписи находятся в репозитории (`{path}`).",
  "licences.code": "Инструменты и код этого сайта: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder. */
  "licences.full": "Полные тексты: <licence/> и <licences/>.",

  "credits.title": "Благодарности",
  "credits.models":
    "Модели стандартных компонентов в 3D-видах взяты из библиотеки KiCad (CC-BY-SA-4.0 с лицензионным исключением библиотек KiCad для проектов и сгенерированных файлов). Кристаллы сенсоров, затвор, разъёмы, фильтры и ферритовые сборки — собственные модели автора, построенные по документации на компоненты.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Сделано в KiCad {kicad}. Сайт использует React, three.js, deck.gl (с luma.gl, loaders.gl, math.gl, earcut) и Vite (MIT / ISC): <notices>их лицензионные уведомления</notices>.",
  "credits.datasheets": "Документация на компоненты дана ссылками на сайты производителей и здесь не размещается.",

  "site.title": "Этот сайт",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository. */
  "site.text":
    "Собран GitHub Actions из релиза `{tag}` (коммит `{commit}`, {built}). Без cookie, без аналитики, без запросов к другим сайтам. Исходный код и сообщения о проблемах: <repo/>.",

  "cite.title": "Как цитировать",
} satisfies Translation<"about", "ru">;
