/**
 * Namespace `about`, eesti. Translated from ../../locales/en/about.ts (keep its comments' meaning; you may translate
 * them). Keep as they are: product names ("Seek Thermal", "Compact", "CompactPRO", "Nano", "Mosaic"), program and
 * library names (KiCad, React, three.js, deck.gl, luma.gl, loaders.gl, math.gl, earcut, Vite, GitHub Actions), licence
 * ids (MIT / ISC), YAML, DRC.
 */
import type { Translation } from "../../types";

export default {
  title: "Teave",

  "what.title": "Mis see on",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md (their file names
   * are the links' text). */
  "what.text":
    "Üheksa trükkplaadi ümberjoonestused programmis KiCad 10, plaadid pärinevad Seek Thermali termokaameratest: neli kaameraplaati (põhiplaati) ja viis anduriplaati. Iga plaat joonestati originaali fotode järgi kiht-kihilt ümber. Originaalplaadid pildistati mikroskoobi all ja lihviti seejärel kiht-kihilt maha, et paljastada iga sisemine vasekiht; anduriplaatidest tehti ka röntgenülesvõtted. Tehisintellekti agendid lugesid fotosid ja kirjutasid iga kujundusotsuse koos fototõendiga YAML-failidesse; skriptid teevad neist failidest KiCadi projektid; sõltumatud ülevaataja-agendid kontrollisid iga ala; KiCadi DRC vigu ei leia; autor vaatas iga plaadi KiCadis üle, fotod joonise all. Üksikasjad: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Pole valmistatud ega testitud.** Nende failide järgi pole veel ühtegi plaati tehtud. Fotode järgi tehtud ümberjoonestustes võib olla lugemisvigu: kontrollige detaili, enne kui sellele tuginete.",

  "affiliation.title": "Pole seotud ettevõttega Seek Thermal",
  "affiliation.text":
    "See projekt ei ole seotud ettevõttega Seek Thermal, Inc. ning see ettevõte ei ole projekti heaks kiitnud ega sponsoreerinud. „Seek Thermal“, „Compact“, „CompactPRO“, „Nano“, „Mosaic“ ja teised tootenimed on nende omanike kaubamärgid ning neid kasutatakse siin ainult selleks, et öelda, milliseid plaate need ümberjoonestused kirjeldavad. Plaatide originaalkujundused kuuluvad ettevõttele Seek Thermal; ümberjoonestused avaldatakse dokumenteerimise, remondi ja koostalitlusvõime jaoks.",

  "licences.title": "Litsentsid",
  /* {owner}: the copyright holder. */
  "licences.intro": "Autoriõigus 2026 {owner}. Litsentsid hõlmavad autori enda tööd:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Riistvara: KiCadi projektid ja kõik, mida see sait neist tuletab (kihijoonised, renderdused, 3D-mudelid, geomeetria, skeemid): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Fotod ja dokumentatsioon: **{licence}**. Selle saidi fotod on plaadiga joondatud (üks kord plaadi ruudustikule ümber diskreetitud), mis teeb neist avaldatud fotode adaptsiooni; originaalid koos allkirjaribaga on hoidlas (`{path}`).",
  "licences.code": "Tööriistad ja selle saidi kood: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder (their names are the links' text). */
  "licences.full": "Täistekstid: <licence/> ja <licences/>.",

  "credits.title": "Tänuavaldused",
  "credits.models":
    "3D-vaadete standardkomponentide mudelid pärinevad KiCadi teegist (CC-BY-SA-4.0 koos KiCadi teekide erandiga kujunduste ja genereeritud failide jaoks). Andurikristallid, katik, pistikud, filtrid ja ferriitpärlite massiivid on autori enda mudelid, joonestatud komponentide andmelehtede järgi.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Tehtud programmiga KiCad {kicad}. Sait kasutab teeke React, three.js, deck.gl (koos teekidega luma.gl, loaders.gl, math.gl, earcut) ja Vite (MIT / ISC): <notices>nende litsentsiteated</notices>.",
  "credits.datasheets": "Andmelehed on lingitud nende tootjate saitidele, siin neid ei hoita.",

  "site.title": "See sait",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository
   * (github.com/<owner>/<repo>, its own text). */
  "site.text":
    "Ehitatud teenusega GitHub Actions väljalaskest `{tag}` (kommit `{commit}`, {built}). Küpsiseid pole, analüütikat pole, päringuid teistele saitidele pole. Lähtekood ja probleemid: <repo/>.",

  "cite.title": "Kuidas viidata",
} satisfies Translation<"about", "et">;
