/** Namespace `app`, Deutsch. Translated from ../../locales/en/app.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id: keep them as they are. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "Über das Projekt - {site}",

  "error.data": "Die Daten der Website konnten nicht geladen werden: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Hier ist nichts: `{path}`. <home>Startseite</home>",

  /* The header. */
  skip: "Zum Inhalt springen",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev". */
  "tag.notReleased": "{tag} (nicht veröffentlicht)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). */
  "tag.built": "erstellt aus {commit} am {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Website",
  "nav.boards": "Platinen",
  "nav.about": "Über",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to. */
  "theme.toLight": "Zum hellen Design wechseln",
  "theme.toDark": "Zum dunklen Design wechseln",
  "theme.lightTitle": "helles Design",
  "theme.darkTitle": "dunkles Design",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Sprache",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Keine Verbindung zu Seek Thermal.** Dieses Projekt ist nicht mit Seek Thermal, Inc. verbunden und wird von Seek Thermal, Inc. weder unterstützt noch gesponsert. Produktnamen sind Marken ihrer Inhaber und werden nur genannt, um zu sagen, welche Platinen diese Nachzeichnungen beschreiben. Die Originaldesigns der Platinen stammen von Seek Thermal.",
  "foot.licences": "Nachzeichnungen: {hardware}. Fotos und Dokumentation: {docs}. Werkzeuge und diese Website: {code}.",
  "foot.copyright": "Copyright 2026 {owner}.",
  "foot.untested": "Weder gefertigt noch getestet.",
  "foot.credits": "Lizenzen und Nachweise",
} satisfies Translation<"app", "de">;
