/** Namespace `app`, Slovak (slovenčina). Translated from ../../locales/en/app.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The project's name (seek-thermal-pcb-redraw), "GitHub" and the licence ids are params, not in the text. */
export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id: kept as they are. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "O projekte - {site}",

  "error.data": "Údaje webu sa nepodarilo načítať: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Tu nič nie je: `{path}`. <home>Domov</home>",

  /* The header. */
  skip: "Preskočiť na obsah",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev". */
  "tag.notReleased": "{tag} (nevydané)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). */
  "tag.built": "zostavené z {commit} dňa {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Web",
  "nav.boards": "Dosky",
  "nav.about": "O projekte",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to
   * (the toolkit's sk words: "motív", "svetlý", "tmavý"). */
  "theme.toLight": "Prepnúť na svetlý motív",
  "theme.toDark": "Prepnúť na tmavý motív",
  "theme.lightTitle": "svetlý motív",
  "theme.darkTitle": "tmavý motív",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Jazyk",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Bez prepojenia so Seek Thermal.** Tento projekt nie je prepojený so spoločnosťou Seek Thermal, Inc., ani ňou schválený či sponzorovaný. Názvy produktov sú ochranné známky ich vlastníkov a sú použité len na určenie, ktoré dosky tieto prekreslenia opisujú. Pôvodné návrhy dosiek sú dielom spoločnosti Seek Thermal.",
  "foot.licences": "Prekreslené dosky: {hardware}. Fotografie a dokumentácia: {docs}. Nástroje a tento web: {code}.",
  "foot.copyright": "Copyright 2026 {owner}.",
  "foot.untested": "Nevyrobené ani neotestované.",
  "foot.credits": "Licencie a poďakovanie",
} satisfies Translation<"app", "sk">;
