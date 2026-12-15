/** Namespace `app`, Italiano (it). Translated from ../../locales/en/app.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "Informazioni - {site}",

  "error.data": "Impossibile caricare i dati del sito: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Qui non c’è niente: `{path}`. <home>Home</home>",

  /* The header. */
  skip: "Vai al contenuto",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev" (la versione: feminine). */
  "tag.notReleased": "{tag} (non pubblicata)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). Said of the site (masculine). */
  "tag.built": "generato da {commit} il {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Sito",
  "nav.boards": "Schede",
  "nav.about": "Informazioni",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to. */
  "theme.toLight": "Passa al tema chiaro",
  "theme.toDark": "Passa al tema scuro",
  "theme.lightTitle": "tema chiaro",
  "theme.darkTitle": "tema scuro",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Lingua",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Nessuna affiliazione con Seek Thermal.** Questo progetto non è affiliato a Seek Thermal, Inc., né approvato o sponsorizzato da essa. I nomi dei prodotti sono marchi dei rispettivi proprietari, usati solo per indicare quali schede descrivono questi ridisegni. I progetti originali delle schede sono di Seek Thermal.",
  "foot.licences": "Ridisegni: {hardware}. Foto e documentazione: {docs}. Strumenti e questo sito: {code}.",
  "foot.copyright": "Copyright 2026 {owner}.",
  "foot.untested": "Non fabbricato né collaudato.",
  "foot.credits": "Licenze e riconoscimenti",
} satisfies Translation<"app", "it">;
