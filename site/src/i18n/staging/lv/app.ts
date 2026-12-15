/** Namespace `app`, Latviešu (lv). Translated from ../../locales/en/app.ts (its comments kept). */
import type { Translation } from "../../types";

export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id: kept as they are. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "Par projektu - {site}",

  "error.data": "Neizdevās ielādēt vietnes datus: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Šeit nekā nav: `{path}`. <home>Sākums</home>",

  /* The header. */
  skip: "Pāriet uz saturu",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev". */
  "tag.notReleased": "{tag} (nav izlaists)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). */
  "tag.built": "būvēts no {commit}, {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Vietne",
  "nav.boards": "Plates",
  "nav.about": "Par projektu",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to. */
  "theme.toLight": "Pārslēgt uz gaišo motīvu",
  "theme.toDark": "Pārslēgt uz tumšo motīvu",
  "theme.lightTitle": "gaišais motīvs",
  "theme.darkTitle": "tumšais motīvs",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Valoda",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Nav saistīts ar Seek Thermal.** Šis projekts nav saistīts ar uzņēmumu Seek Thermal, Inc., un šis uzņēmums to nav ne apstiprinājis, ne sponsorējis. Produktu nosaukumi ir to īpašnieku preču zīmes un šeit lietoti tikai, lai norādītu, kuras plates šie pārzīmējumi apraksta. Oriģinālo plašu projekti pieder Seek Thermal.",
  "foot.licences": "Pārzīmējumi: {hardware}. Fotogrāfijas un dokumentācija: {docs}. Rīki un šī vietne: {code}.",
  "foot.copyright": "© 2026 {owner}.",
  "foot.untested": "Plates nav izgatavotas un nav pārbaudītas.",
  "foot.credits": "Licences un avoti",
} satisfies Translation<"app", "lv">;
