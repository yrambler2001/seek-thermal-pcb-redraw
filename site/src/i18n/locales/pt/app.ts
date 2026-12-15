/** Namespace `app`, Português europeu (pt). Translated from ../../locales/en/app.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

export default {
  /* The browser tab's title. {site} is the project's name, {board} / {pair} an id. */
  "title.board": "{board} - {site}",
  "title.pair": "{pair} - {site}",
  "title.about": "Sobre - {site}",

  "error.data": "Não foi possível carregar os dados do site: {error}",
  /* A URL that is no page of the site; {path} is the URL's path. */
  notFound: "Não há nada aqui: `{path}`. <home>Início</home>",

  /* The header. */
  skip: "Saltar para o conteúdo",
  /* The release badge beside the name: {tag} is a release tag ("v1.2.0") or "dev" (a versão: feminine). */
  "tag.notReleased": "{tag} (não publicada)",
  /* Its tooltip: {commit} is a git commit, {date} the build date (2026-12-15). Said of the site (masculine). */
  "tag.built": "compilado a partir de {commit} em {date}",
  /* The header's links (the nav's own name for screen readers, then its links). */
  "nav.label": "Site",
  "nav.boards": "Placas",
  "nav.about": "Sobre",

  /* The light / dark button: its label says what a click does, its tooltip names the theme it switches to. */
  "theme.toLight": "Mudar para o tema claro",
  "theme.toDark": "Mudar para o tema escuro",
  "theme.lightTitle": "tema claro",
  "theme.darkTitle": "tema escuro",

  /* The language switch (screen-reader label and tooltip). */
  "language.label": "Idioma",

  /* The footer. {hardware}, {docs}, {code}: licence ids; {owner}: the copyright holder. */
  "foot.notAffiliated":
    "**Sem ligação à Seek Thermal.** Este projeto não está afiliado à Seek Thermal, Inc., nem é apoiado ou patrocinado por ela. Os nomes de produtos são marcas comerciais dos respetivos proprietários, usadas apenas para indicar que placas estes redesenhos descrevem. Os projetos originais das placas são da Seek Thermal.",
  "foot.licences": "Redesenhos: {hardware}. Fotografias e documentação: {docs}. Ferramentas e este site: {code}.",
  "foot.copyright": "Copyright 2026 {owner}.",
  "foot.untested": "Não fabricado nem testado.",
  "foot.credits": "Licenças e créditos",
} satisfies Translation<"app", "pt">;
