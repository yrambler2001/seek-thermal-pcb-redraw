/** Namespace `app`, Serbian, Latin script, ekavian (sr). Translated from ../../locales/en/app.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id: keep them as they are. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "O projektu - {site}",

  "error.data": "Nije moguće učitati podatke sajta: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Ovde nema ničega: `{path}`. <home>Početna</home>",

  /* The header. */
  skip: "Preskoči na sadržaj",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev". */
  "tag.notReleased": "{tag} (nije objavljeno)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). */
  "tag.built": "izgrađeno iz {commit}, {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Sajt",
  "nav.boards": "Ploče",
  "nav.about": "O projektu",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to. */
  "theme.toLight": "Pređi na svetlu temu",
  "theme.toDark": "Pređi na tamnu temu",
  "theme.lightTitle": "svetla tema",
  "theme.darkTitle": "tamna tema",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Jezik",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Nije povezano sa kompanijom Seek Thermal.** Ovaj projekat nije povezan sa kompanijom Seek Thermal, Inc., niti ga ona podržava ili sponzoriše. Nazivi proizvoda su žigovi svojih vlasnika i koriste se samo da bi se reklo koje ploče ovi ponovni crteži opisuju. Originalni dizajni ploča pripadaju kompaniji Seek Thermal.",
  "foot.licences": "Ponovni crteži: {hardware}. Fotografije i dokumentacija: {docs}. Alati i ovaj sajt: {code}.",
  "foot.copyright": "Autorska prava 2026 {owner}.",
  "foot.untested": "Ploče nisu proizvedene niti testirane.",
  "foot.credits": "Licence i zasluge",
} satisfies Translation<"app", "sr">;
