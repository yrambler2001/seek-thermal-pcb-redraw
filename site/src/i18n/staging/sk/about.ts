/** Namespace `about`, Slovak (slovenčina). Translated from ../../locales/en/about.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* Kept as they are: product names ("Seek Thermal", "Compact", "CompactPRO", "Nano", "Mosaic"), program and library
 * names (KiCad, React, three.js, deck.gl, luma.gl, loaders.gl, math.gl, earcut, Vite, GitHub Actions), licence ids
 * (MIT / ISC), YAML, DRC. File names, this project's licence ids, versions and the repository are params or slots. */
export default {
  title: "O projekte",

  "what.title": "Čo to je",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md (their file names
   * are the links' text). */
  "what.text":
    "Prekreslenia deviatich dosiek plošných spojov z termokamier Seek Thermal v KiCade 10: štyroch dosiek kamier (hlavných) a piatich senzorových dosiek. Každá doska bola prekreslená podľa fotografií originálu, vrstvu po vrstve. Pôvodné dosky boli odfotografované pod mikroskopom a potom brúsené vrstvu po vrstve, aby sa odkryla každá vnútorná medená vrstva; senzorové dosky boli navyše zrentgenované. Agenti AI prečítali fotografie a každé návrhové rozhodnutie zapísali aj s fotografickým dôkazom do súborov YAML; skripty z týchto súborov vytvárajú projekty KiCad; nezávislí kontrolní agenti skontrolovali každú oblasť; DRC v KiCade je bez chýb; autor prešiel každú dosku v KiCade s fotografiami pod ňou. Podrobnosti: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Nevyrobené ani neotestované.** Podľa týchto súborov zatiaľ nebola vyrobená žiadna doska. Prekreslenia podľa fotografií môžu obsahovať chyby čítania: skôr než sa na nejaký detail spoľahnete, overte si ho.",

  "affiliation.title": "Bez prepojenia so Seek Thermal",
  "affiliation.text":
    "Tento projekt nie je prepojený so spoločnosťou Seek Thermal, Inc., ani ňou schválený či sponzorovaný. „Seek Thermal“, „Compact“, „CompactPRO“, „Nano“, „Mosaic“ a ďalšie názvy produktov sú ochranné známky ich vlastníkov a sú tu použité len na určenie, ktoré dosky tieto prekreslenia opisujú. Pôvodné návrhy dosiek sú dielom spoločnosti Seek Thermal; prekreslenia sú zverejnené na účely dokumentácie, opráv a interoperability.",

  "licences.title": "Licencie",
  /* {owner}: the copyright holder. */
  "licences.intro": "Copyright 2026 {owner}. Licencie sa vzťahujú na vlastnú prácu autora:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Hardvér: projekty KiCad a všetko, čo z nich tento web odvodzuje (výkresy vrstiev, vykreslenia, 3D modely, geometria, schémy): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Fotografie a dokumentácia: **{licence}**. Fotografie na tomto webe sú zarovnané na dosku (raz prevzorkované do mriežky dosky), ide teda o úpravu zverejnených fotografií; originály s pruhom popisu sú v repozitári (`{path}`).",
  "licences.code": "Nástroje a kód tohto webu: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder (their names are the links' text). */
  "licences.full": "Úplné znenia: <licence/> a <licences/>.",

  "credits.title": "Poďakovanie",
  "credits.models":
    "Štandardné modely súčiastok v 3D pohľadoch pochádzajú z knižnice KiCad (CC-BY-SA-4.0, doplnená o výnimku knižníc KiCad pre návrhy a generované súbory). Čipy senzorov, uzávierka, konektory, filtre a polia feritových perličiek sú vlastné modely autora, nakreslené podľa technických listov súčiastok.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Vytvorené v KiCade {kicad}. Web používa React, three.js, deck.gl (s luma.gl, loaders.gl, math.gl, earcut) a Vite (MIT / ISC): <notices>ich licenčné upozornenia</notices>.",
  "credits.datasheets": "Technické listy odkazujú na weby svojich výrobcov, tento web ich nehosťuje.",

  "site.title": "Tento web",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository
   * (github.com/<owner>/<repo>, its own text). */
  "site.text":
    "Zostavené pomocou GitHub Actions z vydania `{tag}` (commit `{commit}`, {built}). Žiadne súbory cookie, žiadna analytika, žiadne požiadavky na iné weby. Zdrojový kód a hlásenia chýb: <repo/>.",

  "cite.title": "Ako citovať",
} satisfies Translation<"about", "sk">;
