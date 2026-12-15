/** Namespace `app`, Romanian (ro). Translated from ../../locales/en/app.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id: keep them as they are. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "Despre - {site}",

  "error.data": "Datele site-ului nu au putut fi încărcate: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Nu există nimic aici: `{path}`. <home>Pagina principală</home>",

  /* The header. */
  skip: "Salt la conținut",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev". */
  "tag.notReleased": "{tag} (nepublicată)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). */
  "tag.built": "compilat din {commit} pe {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Site",
  "nav.boards": "Plăci",
  "nav.about": "Despre",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to. */
  "theme.toLight": "Comutați la tema luminoasă",
  "theme.toDark": "Comutați la tema întunecată",
  "theme.lightTitle": "temă luminoasă",
  "theme.darkTitle": "temă întunecată",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Limbă",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Neafiliat cu Seek Thermal.** Acest proiect nu este afiliat cu Seek Thermal, Inc. și nu este aprobat sau sponsorizat de aceasta. Numele de produse sunt mărci comerciale ale proprietarilor lor, folosite doar pentru a spune ce plăci descriu aceste redesenări. Proiectele originale ale plăcilor aparțin Seek Thermal.",
  "foot.licences": "Redesenări: {hardware}. Fotografii și documentație: {docs}. Instrumente și acest site: {code}.",
  "foot.copyright": "Drepturi de autor 2026 {owner}.",
  "foot.untested": "Plăcile nu au fost fabricate sau testate.",
  "foot.credits": "Licențe și atribuiri",
} satisfies Translation<"app", "ro">;
