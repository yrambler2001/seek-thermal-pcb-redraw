/** Namespace `app`, Ukrainian (uk). Translated from ../../locales/en/app.ts (its comments' meaning kept). */
import type { Translation } from "../../types";

export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id: keep them as they are. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "Про проєкт - {site}",

  "error.data": "Не вдалося завантажити дані сайту: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Тут нічого немає: `{path}`. <home>На головну</home>",

  /* The header. */
  skip: "Перейти до вмісту",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev". */
  "tag.notReleased": "{tag} (не випущено)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). */
  "tag.built": "збірка з {commit} від {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Сайт",
  "nav.boards": "Плати",
  "nav.about": "Про проєкт",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to. */
  "theme.toLight": "Увімкнути світлу тему",
  "theme.toDark": "Увімкнути темну тему",
  "theme.lightTitle": "світла тема",
  "theme.darkTitle": "темна тема",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Мова",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Не пов’язаний із Seek Thermal.** Цей проєкт не пов’язаний із компанією Seek Thermal, Inc., не схвалений і не спонсорований нею. Назви продуктів є торговельними марками їхніх власників і вживаються лише для того, щоб вказати, які плати тут перемальовано. Оригінальні розробки плат належать Seek Thermal.",
  "foot.licences": "Перемальовані плати: {hardware}. Фото й документація: {docs}. Інструменти та цей сайт: {code}.",
  "foot.copyright": "Авторські права © 2026 {owner}.",
  "foot.untested": "Плати не виготовлялися й не перевірялися.",
  "foot.credits": "Ліцензії та подяки",
} satisfies Translation<"app", "uk">;
