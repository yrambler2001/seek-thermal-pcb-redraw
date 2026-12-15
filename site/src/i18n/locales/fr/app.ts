/** Namespace `app`, Français (fr). Translated from ../../locales/en/app.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "À propos - {site}",

  "error.data": "Impossible de charger les données du site : {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Rien ici : `{path}`. <home>Accueil</home>",

  /* The header. */
  skip: "Aller au contenu",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev" (la version: feminine). */
  "tag.notReleased": "{tag} (non publiée)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). Said of the site (masculine). */
  "tag.built": "généré à partir de {commit} le {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Site",
  "nav.boards": "Cartes",
  "nav.about": "À propos",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to. */
  "theme.toLight": "Passer au thème clair",
  "theme.toDark": "Passer au thème sombre",
  "theme.lightTitle": "thème clair",
  "theme.darkTitle": "thème sombre",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Langue",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Aucun lien avec Seek Thermal.** Ce projet n’est ni affilié à Seek Thermal, Inc., ni approuvé ou parrainé par cette société. Les noms de produits sont des marques de leurs propriétaires, utilisées uniquement pour indiquer quelles cartes ces redessins décrivent. Les conceptions originales des cartes appartiennent à Seek Thermal.",
  "foot.licences": "Redessins : {hardware}. Photos et documentation : {docs}. Outils et ce site : {code}.",
  "foot.copyright": "Copyright 2026 {owner}.",
  "foot.untested": "Ni fabriqué ni testé.",
  "foot.credits": "Licences et crédits",
} satisfies Translation<"app", "fr">;
