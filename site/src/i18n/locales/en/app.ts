/**
 * Namespace `app`, English source: the site's shell. App.tsx (page titles, the data error, "nothing here"),
 * Layout.tsx (the header, the theme button, the footer), LanguageSwitch.tsx.
 *
 * Owner: phase 1. The project's name (seek-thermal-pcb-redraw), "GitHub" and the licence ids stay as they are and are
 * not in the dictionary: they are passed as params.
 */

import type { NamespaceMessages } from "../../types";

export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id: keep them as they are. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "About - {site}",

  "error.data": "Could not load the site data: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Nothing here: `{path}`. <home>Home</home>",

  /* The header. */
  skip: "Skip to content",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev". */
  "tag.notReleased": "{tag} (not released)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). */
  "tag.built": "built from {commit} on {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Site",
  "nav.boards": "Boards",
  "nav.about": "About",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to. */
  "theme.toLight": "Switch to the light theme",
  "theme.toDark": "Switch to the dark theme",
  "theme.lightTitle": "light theme",
  "theme.darkTitle": "dark theme",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Language",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Not affiliated with Seek Thermal.** This project is not affiliated with, endorsed by or sponsored by Seek Thermal, Inc. Product names are trademarks of their owners, used only to say which boards these redraws describe. The original board designs are Seek Thermal's.",
  "foot.licences": "Redraws: {hardware}. Photos and documentation: {docs}. Tools and this site: {code}.",
  "foot.copyright": "Copyright 2026 {owner}.",
  "foot.untested": "Not fabricated or tested.",
  "foot.credits": "Licences and credits",
} as const satisfies NamespaceMessages;
