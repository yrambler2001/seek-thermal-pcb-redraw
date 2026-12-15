/** Namespace `app`, Polski (pl). Translated from ../../locales/en/app.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id: kept as they are. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "O projekcie - {site}",

  "error.data": "Nie udało się wczytać danych strony: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Nic tu nie ma: `{path}`. <home>Strona główna</home>",

  /* The header. */
  skip: "Przejdź do treści",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev". */
  "tag.notReleased": "{tag} (nie wydano)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). */
  "tag.built": "zbudowano z {commit}, {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Strona",
  "nav.boards": "Płytki",
  "nav.about": "O projekcie",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to. */
  "theme.toLight": "Przełącz na jasny motyw",
  "theme.toDark": "Przełącz na ciemny motyw",
  "theme.lightTitle": "jasny motyw",
  "theme.darkTitle": "ciemny motyw",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Język",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Brak powiązań z Seek Thermal.** Ten projekt nie jest powiązany z firmą Seek Thermal, Inc. ani przez nią zatwierdzony czy sponsorowany. Nazwy produktów są znakami towarowymi ich właścicieli i służą tu tylko do wskazania, które płytki opisują te odrysowania. Oryginalne projekty płytek należą do Seek Thermal.",
  "foot.licences": "Odrysowania: {hardware}. Zdjęcia i dokumentacja: {docs}. Narzędzia i ta strona: {code}.",
  "foot.copyright": "© 2026 {owner}.",
  "foot.untested": "Płytek nie wyprodukowano ani nie przetestowano.",
  "foot.credits": "Licencje i źródła",
} satisfies Translation<"app", "pl">;
