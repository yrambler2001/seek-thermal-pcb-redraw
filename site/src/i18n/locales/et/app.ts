/** Namespace `app`, eesti. Translated from ../../locales/en/app.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id: keep them as they are. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "Teave - {site}",

  "error.data": "Saidi andmeid ei õnnestunud laadida: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Siin pole midagi: `{path}`. <home>Avaleht</home>",

  /* The header. */
  skip: "Liigu sisu juurde",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev". */
  "tag.notReleased": "{tag} (pole välja antud)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). */
  "tag.built": "ehitatud kommitist {commit}, {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Sait",
  "nav.boards": "Plaadid",
  "nav.about": "Teave",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to. */
  "theme.toLight": "Lülitu heledale teemale",
  "theme.toDark": "Lülitu tumedale teemale",
  "theme.lightTitle": "hele teema",
  "theme.darkTitle": "tume teema",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Keel",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Pole seotud ettevõttega Seek Thermal.** See projekt ei ole seotud ettevõttega Seek Thermal, Inc. ning see ettevõte ei ole projekti heaks kiitnud ega sponsoreerinud. Tootenimed on nende omanike kaubamärgid ja neid kasutatakse ainult selleks, et öelda, milliseid plaate need ümberjoonestused kirjeldavad. Plaatide originaalkujundused kuuluvad ettevõttele Seek Thermal.",
  "foot.licences": "Ümberjoonestused: {hardware}. Fotod ja dokumentatsioon: {docs}. Tööriistad ja see sait: {code}.",
  "foot.copyright": "Autoriõigus 2026 {owner}.",
  "foot.untested": "Pole valmistatud ega testitud.",
  "foot.credits": "Litsentsid ja tänuavaldused",
} satisfies Translation<"app", "et">;
