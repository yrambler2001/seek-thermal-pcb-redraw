/**
 * Namespace `about`, Ukrainian (uk). Translated from ../../locales/en/about.ts (its comments' meaning kept).
 * Kept as they are: product names, program and library names, licence ids, YAML, DRC.
 */
import type { Translation } from "../../types";

export default {
  title: "Про проєкт",

  "what.title": "Що це",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md. */
  "what.text":
    "Дев’ять друкованих плат із тепловізорів Seek Thermal, перемальованих у KiCad 10: чотири основні плати камер і п’ять плат сенсорів. Кожну плату перемальовано за фотографіями оригіналу, шар за шаром. Оригінальні плати сфотографовано під мікроскопом, а потім зішліфовано шар за шаром, щоб відкрити кожен внутрішній мідний шар; плати сенсорів також просвічено рентгеном. ШІ-агенти прочитали фотографії й записали кожне проєктне рішення у файли YAML разом зі знімками, що його підтверджують; скрипти перетворюють ці файли на проєкти KiCad; незалежні агенти-рецензенти перевірили кожну ділянку; перевірка DRC у KiCad проходить без помилок; автор переглянув кожну плату в KiCad із фотографіями під нею. Подробиці: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Не виготовлялися й не перевірялися.** За цими файлами ще не зроблено жодної плати. Плати, перемальовані за фотографіями, можуть містити помилки прочитання: перевірте деталь, перш ніж на неї покладатися.",

  "affiliation.title": "Не пов’язаний із Seek Thermal",
  "affiliation.text":
    "Цей проєкт не пов’язаний із компанією Seek Thermal, Inc., не схвалений і не спонсорований нею. «Seek Thermal», «Compact», «CompactPRO», «Nano», «Mosaic» та інші назви продуктів є торговельними марками їхніх власників і вживаються тут лише для того, щоб вказати, які плати перемальовано. Оригінальні розробки плат належать Seek Thermal; перемальовані плати опубліковано для документування, ремонту та сумісності.",

  "licences.title": "Ліцензії",
  /* {owner}: the copyright holder. */
  "licences.intro": "Авторські права © 2026 {owner}. Ліцензії поширюються на власну роботу автора:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Апаратна частина: проєкти KiCad і все, що цей сайт отримує з них (креслення шарів, рендери, 3D-моделі, геометрія, схеми): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Фото й документація: **{licence}**. Фото на цьому сайті суміщено з платою (один раз передискретизовано на сітку плати), це адаптація опублікованих фото; оригінали зі смугою підпису є в репозиторії (`{path}`).",
  "licences.code": "Інструменти та код цього сайту: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder. */
  "licences.full": "Повні тексти: <licence/> і <licences/>.",

  "credits.title": "Подяки",
  "credits.models":
    "Моделі стандартних компонентів у 3D-виглядах узято з бібліотеки KiCad (CC-BY-SA-4.0 з ліцензійним винятком бібліотек KiCad для проєктів і згенерованих файлів). Кристали сенсорів, затвор, роз’єми, фільтри та феритові збірки — власні моделі автора, побудовані за документацією компонентів.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Зроблено в KiCad {kicad}. Сайт використовує React, three.js, deck.gl (з luma.gl, loaders.gl, math.gl, earcut) і Vite (MIT / ISC): <notices>їхні ліцензійні повідомлення</notices>.",
  "credits.datasheets": "Документацію компонентів подано посиланнями на сайти виробників, тут її не розміщено.",

  "site.title": "Цей сайт",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository. */
  "site.text":
    "Зібрано за допомогою GitHub Actions з релізу `{tag}` (коміт `{commit}`, {built}). Без cookie, без аналітики, без запитів до інших сайтів. Вихідний код і повідомлення про проблеми: <repo/>.",

  "cite.title": "Як цитувати",
} satisfies Translation<"about", "uk">;
