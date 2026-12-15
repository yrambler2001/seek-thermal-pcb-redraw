/** Namespace `app`, Slovenian (slovenščina). Translated from ../../locales/en/app.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The project's name (seek-thermal-pcb-redraw), "GitHub" and the licence ids are params, not in the text. */
export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id: kept as they are. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "O projektu - {site}",

  "error.data": "Podatkov spletnega mesta ni bilo mogoče naložiti: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Tukaj ni ničesar: `{path}`. <home>Domov</home>",

  /* The header. */
  skip: "Preskoči na vsebino",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev". */
  "tag.notReleased": "{tag} (ni izdano)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). */
  "tag.built": "zgrajeno iz {commit} dne {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Spletno mesto",
  "nav.boards": "Plošče",
  "nav.about": "O projektu",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to
   * (the toolkit's sl words: "tema", "svetla", "temna"). */
  "theme.toLight": "Preklopi na svetlo temo",
  "theme.toDark": "Preklopi na temno temo",
  "theme.lightTitle": "svetla tema",
  "theme.darkTitle": "temna tema",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Jezik",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Ni povezano s podjetjem Seek Thermal.** Ta projekt ni povezan s podjetjem Seek Thermal, Inc., niti ga to podjetje ne podpira ali sponzorira. Imena izdelkov so blagovne znamke njihovih lastnikov in so uporabljena le za navedbo, katere plošče opisujejo te prerisbe. Izvirne zasnove plošč pripadajo podjetju Seek Thermal.",
  "foot.licences": "Prerisane plošče: {hardware}. Fotografije in dokumentacija: {docs}. Orodja in to spletno mesto: {code}.",
  "foot.copyright": "Copyright 2026 {owner}.",
  "foot.untested": "Ni izdelano in ni preizkušeno.",
  "foot.credits": "Licence in zasluge",
} satisfies Translation<"app", "sl">;
