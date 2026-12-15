/** Namespace `app`, Russian (ru). Translated from ../../locales/en/app.ts (its comments' meaning kept). */
import type { Translation } from "../../types";

export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id: keep them as they are. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "О проекте - {site}",

  "error.data": "Не удалось загрузить данные сайта: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Здесь ничего нет: `{path}`. <home>На главную</home>",

  /* The header. */
  skip: "Перейти к содержимому",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev". */
  "tag.notReleased": "{tag} (не выпущен)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). */
  "tag.built": "сборка из {commit} от {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Сайт",
  "nav.boards": "Платы",
  "nav.about": "О проекте",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to. */
  "theme.toLight": "Включить светлую тему",
  "theme.toDark": "Включить тёмную тему",
  "theme.lightTitle": "светлая тема",
  "theme.darkTitle": "тёмная тема",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Язык",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Не связан с Seek Thermal.** Этот проект не связан с компанией Seek Thermal, Inc., не одобрен и не спонсируется ею. Названия продуктов являются товарными знаками их владельцев и используются только для того, чтобы указать, какие платы здесь перерисованы. Оригинальные разработки плат принадлежат Seek Thermal.",
  "foot.licences": "Перерисованные платы: {hardware}. Фото и документация: {docs}. Инструменты и этот сайт: {code}.",
  "foot.copyright": "Авторские права © 2026 {owner}.",
  "foot.untested": "Платы не изготавливались и не проверялись.",
  "foot.credits": "Лицензии и благодарности",
} satisfies Translation<"app", "ru">;
