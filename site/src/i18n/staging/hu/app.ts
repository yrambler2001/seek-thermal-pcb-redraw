/** Namespace `app`, magyar. Translated from ../../locales/en/app.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id: keep them as they are. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "A projektről - {site}",

  "error.data": "Nem sikerült betölteni a webhely adatait: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Itt nincs semmi: `{path}`. <home>Kezdőlap</home>",

  /* The header. */
  skip: "Ugrás a tartalomra",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev". */
  "tag.notReleased": "{tag} (nincs kiadva)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). */
  "tag.built": "{commit} commitból készült, {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Webhely",
  "nav.boards": "Panelek",
  "nav.about": "A projektről",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to. */
  "theme.toLight": "Váltás világos témára",
  "theme.toDark": "Váltás sötét témára",
  "theme.lightTitle": "világos téma",
  "theme.darkTitle": "sötét téma",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Nyelv",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Nem kapcsolódik a Seek Thermal céghez.** Ez a projekt nem kapcsolódik a Seek Thermal, Inc. vállalathoz, a vállalat nem hagyta jóvá és nem is szponzorálja. A terméknevek tulajdonosaik védjegyei, és csak azért szerepelnek, hogy megmondják, mely panelekről szólnak ezek az újrarajzolások. Az eredeti paneltervek a Seek Thermal tulajdonában vannak.",
  "foot.licences": "Újrarajzolások: {hardware}. Fényképek és dokumentáció: {docs}. Eszközök és ez a webhely: {code}.",
  "foot.copyright": "Copyright 2026 {owner}.",
  "foot.untested": "Nem gyártották le és nem tesztelték.",
  "foot.credits": "Licencek és köszönetnyilvánítás",
} satisfies Translation<"app", "hu">;
