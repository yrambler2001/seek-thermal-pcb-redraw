/** Namespace `app`, Lietuvių (lt). Translated from ../../locales/en/app.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id: kept as they are. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "Apie projektą - {site}",

  "error.data": "Nepavyko įkelti svetainės duomenų: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Čia nieko nėra: `{path}`. <home>Pradžia</home>",

  /* The header. */
  skip: "Pereiti prie turinio",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev". */
  "tag.notReleased": "{tag} (neišleista)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). */
  "tag.built": "sukurta iš {commit}, {date}",
  /* The header's links (the nav's own name for screen readers, then its links). "Apie": short for the phone header;
   * the About page's own title is "Apie projektą". */
  "nav.label": "Svetainė",
  "nav.boards": "Plokštės",
  "nav.about": "Apie",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to. */
  "theme.toLight": "Perjungti į šviesią temą",
  "theme.toDark": "Perjungti į tamsią temą",
  "theme.lightTitle": "šviesi tema",
  "theme.darkTitle": "tamsi tema",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Kalba",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Nesusijęs su Seek Thermal.** Šis projektas nesusijęs su bendrove Seek Thermal, Inc., ji jo nepatvirtino ir neremia. Produktų pavadinimai yra jų savininkų prekių ženklai ir čia naudojami tik nurodyti, kurias plokštes aprašo šie perbraižymai. Originalūs plokščių projektai priklauso Seek Thermal.",
  "foot.licences": "Perbraižymai: {hardware}. Nuotraukos ir dokumentacija: {docs}. Įrankiai ir ši svetainė: {code}.",
  "foot.copyright": "© 2026 {owner}.",
  "foot.untested": "Plokštės nepagamintos ir neišbandytos.",
  "foot.credits": "Licencijos ir šaltiniai",
} satisfies Translation<"app", "lt">;
