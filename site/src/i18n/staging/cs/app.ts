/** Namespace `app`, Czech (čeština). Translated from ../../locales/en/app.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The project's name (seek-thermal-pcb-redraw), "GitHub" and the licence ids are params, not in the text. */
export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id: kept as they are. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "O projektu - {site}",

  "error.data": "Data webu se nepodařilo načíst: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Tady nic není: `{path}`. <home>Domů</home>",

  /* The header. */
  skip: "Přeskočit na obsah",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev". */
  "tag.notReleased": "{tag} (nevydáno)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). */
  "tag.built": "sestaveno z {commit} dne {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Web",
  "nav.boards": "Desky",
  "nav.about": "O projektu",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to
   * (the toolkit's cs words: "motiv", "světlý", "tmavý"). */
  "theme.toLight": "Přepnout na světlý motiv",
  "theme.toDark": "Přepnout na tmavý motiv",
  "theme.lightTitle": "světlý motiv",
  "theme.darkTitle": "tmavý motiv",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Jazyk",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Bez vazby na Seek Thermal.** Tento projekt není spojen se společností Seek Thermal, Inc., ani jí není schválen či sponzorován. Názvy produktů jsou ochranné známky svých vlastníků a jsou použity jen k určení, které desky tato překreslení popisují. Původní návrhy desek jsou dílem společnosti Seek Thermal.",
  "foot.licences": "Překreslené desky: {hardware}. Fotografie a dokumentace: {docs}. Nástroje a tento web: {code}.",
  "foot.copyright": "Copyright 2026 {owner}.",
  "foot.untested": "Nevyrobeno ani neotestováno.",
  "foot.credits": "Licence a poděkování",
} satisfies Translation<"app", "cs">;
