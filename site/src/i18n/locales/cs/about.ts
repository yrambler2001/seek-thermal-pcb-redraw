/** Namespace `about`, Czech (čeština). Translated from ../../locales/en/about.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* Kept as they are: product names ("Seek Thermal", "Compact", "CompactPRO", "Nano", "Mosaic"), program and library
 * names (KiCad, React, three.js, deck.gl, luma.gl, loaders.gl, math.gl, earcut, Vite, GitHub Actions), licence ids
 * (MIT / ISC), YAML, DRC. File names, this project's licence ids, versions and the repository are params or slots. */
export default {
  title: "O projektu",

  "what.title": "Co to je",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md (their file names
   * are the links' text). */
  "what.text":
    "Překreslení devíti desek plošných spojů z termokamer Seek Thermal v KiCadu 10: čtyř desek kamer (hlavních) a pěti senzorových desek. Každá deska byla překreslena podle fotografií originálu, vrstvu po vrstvě. Původní desky byly vyfotografovány pod mikroskopem a pak broušeny vrstvu po vrstvě, aby se odkryla každá vnitřní vrstva mědi; senzorové desky byly navíc rentgenovány. Agenti AI přečetli fotografie a každé návrhové rozhodnutí zapsali i s fotografickým dokladem do souborů YAML; skripty z těchto souborů vytvářejí projekty KiCad; nezávislí kontrolní agenti zkontrolovali každou oblast; DRC v KiCadu je bez chyb; autor prošel každou desku v KiCadu s fotografiemi pod ní. Podrobnosti: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Nevyrobeno ani neotestováno.** Podle těchto souborů zatím nebyla vyrobena žádná deska. Překreslení podle fotografií může obsahovat chyby čtení: než se na nějaký detail spolehnete, ověřte si ho.",

  "affiliation.title": "Bez vazby na Seek Thermal",
  "affiliation.text":
    "Tento projekt není spojen se společností Seek Thermal, Inc., ani jí není schválen či sponzorován. „Seek Thermal“, „Compact“, „CompactPRO“, „Nano“, „Mosaic“ a další názvy produktů jsou ochranné známky svých vlastníků a jsou zde použity jen k určení, které desky tato překreslení popisují. Původní návrhy desek jsou dílem společnosti Seek Thermal; překreslení jsou zveřejněna pro účely dokumentace, oprav a interoperability.",

  "licences.title": "Licence",
  /* {owner}: the copyright holder. */
  "licences.intro": "Copyright 2026 {owner}. Licence se vztahují na vlastní práci autora:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Hardware: projekty KiCad a vše, co z nich tento web odvozuje (výkresy vrstev, vykreslení, 3D modely, geometrie, schémata): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Fotografie a dokumentace: **{licence}**. Fotografie na tomto webu jsou zarovnané na desku (jednou převzorkované do mřížky desky), jde tedy o úpravu zveřejněných fotografií; originály s popiskovým pruhem jsou v repozitáři (`{path}`).",
  "licences.code": "Nástroje a kód tohoto webu: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder (their names are the links' text). */
  "licences.full": "Plná znění: <licence/> a <licences/>.",

  "credits.title": "Poděkování",
  "credits.models":
    "Standardní modely součástek ve 3D pohledech pocházejí z knihovny KiCad (CC-BY-SA-4.0, doplněná o výjimku knihoven KiCad pro návrhy a generované soubory). Čipy senzorů, závěrka, konektory, filtry a pole feritových perel jsou vlastní modely autora, nakreslené podle katalogových listů součástek.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Vytvořeno v KiCadu {kicad}. Web používá React, three.js, deck.gl (s luma.gl, loaders.gl, math.gl, earcut) a Vite (MIT / ISC): <notices>jejich licenční upozornění</notices>.",
  "credits.datasheets": "Katalogové listy odkazují na weby svých výrobců, tento web je nehostuje.",

  "site.title": "Tento web",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository
   * (github.com/<owner>/<repo>, its own text). */
  "site.text":
    "Sestaveno pomocí GitHub Actions z vydání `{tag}` (commit `{commit}`, {built}). Žádné soubory cookie, žádná analytika, žádné požadavky na jiné weby. Zdrojový kód a hlášení chyb: <repo/>.",

  "cite.title": "Jak citovat",
} satisfies Translation<"about", "cs">;
