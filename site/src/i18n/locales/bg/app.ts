/** Namespace `app`, Bulgarian (bg). Translated from ../../locales/en/app.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id: keep them as they are. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "За проекта - {site}",

  "error.data": "Данните на сайта не можаха да се заредят: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Тук няма нищо: `{path}`. <home>Начало</home>",

  /* The header. */
  skip: "Към съдържанието",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev". */
  "tag.notReleased": "{tag} (непубликувано)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). */
  "tag.built": "изградено от {commit} на {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Сайт",
  "nav.boards": "Платки",
  "nav.about": "За проекта",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to. */
  "theme.toLight": "Превключи към светлата тема",
  "theme.toDark": "Превключи към тъмната тема",
  "theme.lightTitle": "светла тема",
  "theme.darkTitle": "тъмна тема",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Език",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Няма връзка със Seek Thermal.** Този проект не е свързан със Seek Thermal, Inc., нито е одобрен или спонсориран от нея. Имената на продуктите са търговски марки на съответните им притежатели и се използват само за да се посочи кои платки са прерисувани тук. Оригиналните проекти на платките са на Seek Thermal.",
  "foot.licences": "Прерисуваните платки: {hardware}. Снимки и документация: {docs}. Инструменти и този сайт: {code}.",
  "foot.copyright": "Авторски права 2026 {owner}.",
  "foot.untested": "Платките не са произведени, нито тествани.",
  "foot.credits": "Лицензи и признания",
} satisfies Translation<"app", "bg">;
