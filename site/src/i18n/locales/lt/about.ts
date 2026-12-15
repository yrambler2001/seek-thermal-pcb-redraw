/**
 * Namespace `about`, Lietuvių (lt). Translated from ../../locales/en/about.ts (its comments kept).
 * Kept as they are: product names ("Seek Thermal", "Compact", "CompactPRO", "Nano", "Mosaic"), program and library
 * names (KiCad, React, three.js, deck.gl, luma.gl, loaders.gl, math.gl, earcut, Vite, GitHub Actions), licence ids
 * (MIT / ISC), YAML, DRC.
 */
import type { Translation } from "../../types";

export default {
  title: "Apie projektą",

  "what.title": "Kas tai yra",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md (their file names
   * are the links' text). */
  "what.text":
    "Devynių Seek Thermal termovizinių kamerų spausdintinių plokščių perbraižymai KiCad 10 programa: keturios kameros (pagrindinės) plokštės ir penkios jutiklio plokštės. Kiekviena plokštė perbraižyta iš originalo nuotraukų, sluoksnis po sluoksnio. Originalios plokštės buvo nufotografuotos per mikroskopą, o paskui šlifuojamos sluoksnis po sluoksnio, kad atsidengtų kiekvienas vidinis vario sluoksnis; jutiklio plokštės dar buvo peršviestos rentgenu. DI agentai skaitė nuotraukas ir kiekvieną projektavimo sprendimą kartu su jo įrodymais nuotraukose įrašė į YAML failus; scenarijai iš šių failų sukuria KiCad projektus; nepriklausomi tikrinimo agentai patikrino kiekvieną sritį; KiCad DRC klaidų neranda; autorius peržiūrėjo kiekvieną plokštę KiCad programoje su po ja padėtomis nuotraukomis. Išsamiau: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Nepagaminta ir neišbandyta.** Pagal šiuos failus dar nepagaminta nė viena plokštė. Perbraižymuose iš nuotraukų gali būti skaitymo klaidų: prieš pasikliaudami kokia nors detale, ją patikrinkite.",

  "affiliation.title": "Nesusijęs su Seek Thermal",
  "affiliation.text":
    "Šis projektas nesusijęs su bendrove Seek Thermal, Inc., ji jo nepatvirtino ir neremia. „Seek Thermal“, „Compact“, „CompactPRO“, „Nano“, „Mosaic“ ir kiti produktų pavadinimai yra jų savininkų prekių ženklai ir čia naudojami tik nurodyti, kurias plokštes aprašo šie perbraižymai. Originalūs plokščių projektai priklauso Seek Thermal; perbraižymai paskelbti dokumentavimo, remonto ir sąveikumo tikslais.",

  "licences.title": "Licencijos",
  /* {owner}: the copyright holder. */
  "licences.intro": "© 2026 {owner}. Licencijos taikomos paties autoriaus darbui:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Aparatinė įranga: KiCad projektai ir viskas, ką ši svetainė iš jų gauna (sluoksnių brėžiniai, atvaizdai, 3D modeliai, geometrija, schemos): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Nuotraukos ir dokumentacija: **{licence}**. Šios svetainės nuotraukos sulygiuotos su plokšte (vieną kartą perskaičiuotos į plokštės tinklelį) – tai paskelbtų nuotraukų adaptacija; originalai su antraštės juosta yra saugykloje (`{path}`).",
  "licences.code": "Įrankiai ir šios svetainės kodas: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder (their names are the links' text). */
  "licences.full": "Visi tekstai: <licence/> ir <licences/>.",

  "credits.title": "Šaltiniai",
  "credits.models":
    "Standartinių komponentų modeliai 3D rodiniuose paimti iš KiCad bibliotekos (CC-BY-SA-4.0 su KiCad bibliotekų išimtimi projektams ir sugeneruotiems failams). Jutiklių kristalai, užraktas, jungtys, filtrai ir feritinių karoliukų rinkiniai yra paties autoriaus modeliai, nubraižyti pagal komponentų duomenų lapus.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Sukurta su KiCad {kicad}. Svetainė naudoja React, three.js, deck.gl (su luma.gl, loaders.gl, math.gl, earcut) ir Vite (MIT / ISC): <notices>jų licencijų pranešimai</notices>.",
  "credits.datasheets": "Duomenų lapai pateikiami kaip nuorodos į jų gamintojų svetaines, o ne laikomi čia.",

  "site.title": "Ši svetainė",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository
   * (github.com/<owner>/<repo>, its own text). */
  "site.text":
    "Sukurta su GitHub Actions iš leidimo `{tag}` (komitas `{commit}`, {built}). Jokių slapukų, jokios analitikos, jokių užklausų į kitas svetaines. Išeities kodas ir problemų pranešimai: <repo/>.",

  "cite.title": "Kaip cituoti",
} satisfies Translation<"about", "lt">;
