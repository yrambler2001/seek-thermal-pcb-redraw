/** Namespace `app`, Español (es). Translated from ../../locales/en/app.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "Acerca de - {site}",

  "error.data": "No se pudieron cargar los datos del sitio: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Aquí no hay nada: `{path}`. <home>Inicio</home>",

  /* The header. */
  skip: "Saltar al contenido",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev". */
  "tag.notReleased": "{tag} (sin publicar)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). */
  "tag.built": "compilado a partir de {commit} el {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Sitio",
  "nav.boards": "Placas",
  "nav.about": "Acerca de",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to. */
  "theme.toLight": "Cambiar al tema claro",
  "theme.toDark": "Cambiar al tema oscuro",
  "theme.lightTitle": "tema claro",
  "theme.darkTitle": "tema oscuro",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Idioma",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Sin relación con Seek Thermal.** Este proyecto no está afiliado a Seek Thermal, Inc., ni cuenta con su respaldo ni con su patrocinio. Los nombres de productos son marcas comerciales de sus propietarios y se usan solo para indicar qué placas describen estos redibujos. Los diseños originales de las placas son de Seek Thermal.",
  "foot.licences": "Redibujos: {hardware}. Fotos y documentación: {docs}. Herramientas y este sitio: {code}.",
  "foot.copyright": "Copyright 2026 {owner}.",
  "foot.untested": "Sin fabricar ni probar.",
  "foot.credits": "Licencias y créditos",
} satisfies Translation<"app", "es">;
