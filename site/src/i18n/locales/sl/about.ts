/** Namespace `about`, Slovenian (slovenščina). Translated from ../../locales/en/about.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* Kept as they are: product names ("Seek Thermal", "Compact", "CompactPRO", "Nano", "Mosaic"), program and library
 * names (KiCad, React, three.js, deck.gl, luma.gl, loaders.gl, math.gl, earcut, Vite, GitHub Actions), licence ids
 * (MIT / ISC), YAML, DRC. File names, this project's licence ids, versions and the repository are params or slots. */
export default {
  title: "O projektu",

  "what.title": "Kaj je to",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md (their file names
   * are the links' text). */
  "what.text":
    "Prerisbe devetih tiskanih vezij iz termokamer Seek Thermal v KiCadu 10: štirih plošč kamer (glavnih) in petih senzorskih plošč. Vsaka plošča je bila prerisana po fotografijah izvirnika, sloj za slojem. Izvirne plošče so bile fotografirane pod mikroskopom, nato pa brušene sloj za slojem, da se je razkril vsak notranji bakreni sloj; senzorske plošče so bile tudi rentgensko posnete. Agenti UI so prebrali fotografije in vsako odločitev zasnove skupaj z dokazom s fotografij zapisali v datoteke YAML; skripte iz teh datotek naredijo projekte KiCad; neodvisni agenti pregledovalci so pregledali vsako območje; DRC v KiCadu ne najde napak; avtor je vsako ploščo pregledal v KiCadu s fotografijami pod njo. Podrobnosti: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Ni izdelano in ni preizkušeno.** Po teh datotekah še ni bila izdelana nobena plošča. Prerisbe po fotografijah lahko vsebujejo napake pri branju: preden se zanesete na podrobnost, jo preverite.",

  "affiliation.title": "Ni povezano s podjetjem Seek Thermal",
  "affiliation.text":
    "Ta projekt ni povezan s podjetjem Seek Thermal, Inc., niti ga to podjetje ne podpira ali sponzorira. »Seek Thermal«, »Compact«, »CompactPRO«, »Nano«, »Mosaic« in druga imena izdelkov so blagovne znamke njihovih lastnikov in so tukaj uporabljena le za navedbo, katere plošče opisujejo te prerisbe. Izvirne zasnove plošč pripadajo podjetju Seek Thermal; prerisbe so objavljene za namene dokumentacije, popravil in interoperabilnosti.",

  "licences.title": "Licence",
  /* {owner}: the copyright holder. */
  "licences.intro": "Copyright 2026 {owner}. Licence pokrivajo avtorjevo lastno delo:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Strojna oprema: projekti KiCad in vse, kar to spletno mesto izpelje iz njih (risbe slojev, upodobitve, 3D-modeli, geometrija, sheme): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Fotografije in dokumentacija: **{licence}**. Fotografije na tem spletnem mestu so poravnane s ploščo (enkrat prevzorčene na mrežo plošče), kar je priredba objavljenih fotografij; izvirniki s pasom z napisom so v repozitoriju (`{path}`).",
  "licences.code": "Orodja in koda tega spletnega mesta: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder (their names are the links' text). */
  "licences.full": "Celotna besedila: <licence/> in <licences/>.",

  "credits.title": "Zasluge",
  "credits.models":
    "Standardni modeli komponent v 3D-pogledih so iz knjižnice KiCad (CC-BY-SA-4.0, dopolnjena z izjemo knjižnic KiCad za zasnove in ustvarjene datoteke). Čipi senzorjev, zaklop, konektorji, filtri in nizi feritnih perl so avtorjevi lastni modeli, narisani po podatkovnih listih komponent.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Narejeno s KiCadom {kicad}. Spletno mesto uporablja React, three.js, deck.gl (z luma.gl, loaders.gl, math.gl, earcut) in Vite (MIT / ISC): <notices>njihova licenčna obvestila</notices>.",
  "credits.datasheets": "Podatkovni listi so povezani na spletna mesta njihovih proizvajalcev, tukaj niso shranjeni.",

  "site.title": "To spletno mesto",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository
   * (github.com/<owner>/<repo>, its own text). */
  "site.text":
    "Zgrajeno z GitHub Actions iz izdaje `{tag}` (commit `{commit}`, {built}). Brez piškotkov, brez analitike, brez zahtev na druga spletna mesta. Izvorna koda in prijave težav: <repo/>.",

  "cite.title": "Kako citirati",
} satisfies Translation<"about", "sl">;
