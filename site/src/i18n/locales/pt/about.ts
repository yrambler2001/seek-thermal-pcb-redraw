/**
 * Namespace `about`, Português europeu (pt). Translated from ../../locales/en/about.ts (keep its comments' meaning;
 * you may translate them). Kept as they are: product names, program and library names, licence ids, YAML, DRC.
 */
import type { Translation } from "../../types";

export default {
  title: "Sobre",

  "what.title": "O que é isto",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md. */
  "what.text":
    "Redesenhos no KiCad 10 de nove placas de circuito impresso de câmaras térmicas da Seek Thermal: quatro placas de câmara (principais) e cinco placas de sensor. Cada placa foi redesenhada a partir de fotografias do original, camada a camada. As placas originais foram fotografadas ao microscópio e depois desbastadas camada a camada para expor cada camada interna de cobre; as placas de sensor também foram radiografadas com raios X. Agentes de IA leram as fotografias e registaram cada decisão de projeto em ficheiros YAML, com a respetiva prova fotográfica; scripts convertem esses ficheiros nos projetos KiCad; agentes revisores independentes verificaram cada área; o DRC do KiCad não assinala erros; o autor reviu cada placa no KiCad com as fotografias por baixo. Detalhes: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Não fabricado nem testado.** Ainda não foi fabricada nenhuma placa a partir destes ficheiros. Os redesenhos a partir de fotografias podem conter erros de leitura: verifique um pormenor antes de confiar nele.",

  "affiliation.title": "Sem ligação à Seek Thermal",
  "affiliation.text":
    "Este projeto não está afiliado à Seek Thermal, Inc., nem é apoiado ou patrocinado por ela. «Seek Thermal», «Compact», «CompactPRO», «Nano», «Mosaic» e outros nomes de produtos são marcas comerciais dos respetivos proprietários e são usados aqui apenas para indicar que placas estes redesenhos descrevem. Os projetos originais das placas são da Seek Thermal; os redesenhos são publicados para fins de documentação, reparação e interoperabilidade.",

  "licences.title": "Licenças",
  /* {owner}: the copyright holder. */
  "licences.intro": "Copyright 2026 {owner}. As licenças abrangem o trabalho próprio do autor:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Hardware: os projetos KiCad e tudo o que este site deriva deles (desenhos das camadas, renderizações, modelos 3D, geometria, esquemas): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Fotografias e documentação: **{licence}**. As fotografias deste site estão alinhadas com a placa (reamostradas uma única vez na grelha da placa), uma adaptação das fotografias publicadas; os originais, com a sua faixa de legenda, estão no repositório (`{path}`).",
  "licences.code": "Ferramentas e código deste site: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder. */
  "licences.full": "Textos completos: <licence/> e <licences/>.",

  "credits.title": "Créditos",
  "credits.models":
    "Os modelos de componentes padrão nas vistas 3D vêm da biblioteca do KiCad (CC-BY-SA-4.0 com a cláusula de exceção das bibliotecas do KiCad para projetos e ficheiros gerados). Os chips dos sensores, o obturador, os conectores, os filtros e as matrizes de ferrites são modelos próprios do autor, desenhados a partir das fichas técnicas dos componentes.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Feito com o KiCad {kicad}. O site usa React, three.js, deck.gl (com luma.gl, loaders.gl, math.gl, earcut) e Vite (MIT / ISC): <notices>os seus avisos de licença</notices>.",
  "credits.datasheets": "As fichas técnicas apontam para os sites dos seus fabricantes; não estão alojadas aqui.",

  "site.title": "Este site",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository. */
  "site.text":
    "Gerado pelo GitHub Actions a partir da versão `{tag}` (commit `{commit}`, {built}). Sem cookies, sem estatísticas de visitas, sem pedidos a outros sites. Código-fonte e problemas: <repo/>.",

  "cite.title": "Como citar",
} satisfies Translation<"about", "pt">;
