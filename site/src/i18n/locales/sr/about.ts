/**
 * Namespace `about`, Serbian, Latin script, ekavian (sr). Translated from ../../locales/en/about.ts (its comments
 * kept). Kept as they are: Seek Thermal, Compact, CompactPRO, Nano, Mosaic, KiCad (declined: KiCadu, KiCada), React,
 * three.js, deck.gl, luma.gl, loaders.gl, math.gl, earcut, Vite, GitHub Actions, MIT / ISC, YAML, DRC.
 */
import type { Translation } from "../../types";

export default {
  title: "O projektu",

  "what.title": "Šta je ovo",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md (their file names
   * are the links' text). */
  "what.text":
    "Devet štampanih ploča iz termovizijskih kamera Seek Thermal, ponovo nacrtanih u KiCadu 10: četiri ploče kamere (glavne) i pet ploča senzora. Svaka ploča je ponovo nacrtana prema fotografijama originala, sloj po sloj. Originalne ploče su fotografisane pod mikroskopom, a zatim brušene sloj po sloj da bi se otkrio svaki unutrašnji bakarni sloj; ploče senzora su i snimljene rendgenom. AI agenti su čitali fotografije i svaku projektnu odluku upisali u YAML datoteke, zajedno sa dokazima sa fotografija; skripte od tih datoteka prave KiCad projekte; nezavisni agenti recenzenti proverili su svaku oblast; DRC provera u KiCadu ne nalazi greške; autor je pregledao svaku ploču u KiCadu sa fotografijama ispod. Detalji: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Nije proizvedeno niti testirano.** Nijedna ploča još nije napravljena po ovim datotekama. Ponovni crteži prema fotografijama mogu sadržati greške u očitavanju: proverite detalj pre nego što se oslonite na njega.",

  "affiliation.title": "Nije povezano sa kompanijom Seek Thermal",
  "affiliation.text":
    "Ovaj projekat nije povezan sa kompanijom Seek Thermal, Inc., niti ga ona podržava ili sponzoriše. „Seek Thermal“, „Compact“, „CompactPRO“, „Nano“, „Mosaic“ i drugi nazivi proizvoda su žigovi svojih vlasnika i ovde se koriste samo da bi se reklo koje ploče ovi ponovni crteži opisuju. Originalni dizajni ploča pripadaju kompaniji Seek Thermal; ponovni crteži su objavljeni radi dokumentacije, popravki i interoperabilnosti.",

  "licences.title": "Licence",
  /* {owner}: the copyright holder. */
  "licences.intro": "Autorska prava 2026 {owner}. Licence pokrivaju autorov sopstveni rad:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Hardver: KiCad projekti i sve što ovaj sajt izvodi iz njih (crteži slojeva, renderi, 3D modeli, geometrija, šeme): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Fotografije i dokumentacija: **{licence}**. Fotografije na ovom sajtu su poravnate sa pločom (jednom preuzorkovane na raster ploče), što je prerada objavljenih fotografija; originali, sa trakom natpisa, nalaze se u repozitorijumu (`{path}`).",
  "licences.code": "Alati i kod ovog sajta: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder (their names are the links' text). */
  "licences.full": "Puni tekstovi: <licence/> i <licences/>.",

  "credits.title": "Zasluge",
  "credits.models":
    "Modeli standardnih komponenata u 3D prikazima potiču iz KiCad biblioteke (CC-BY-SA-4.0, sa licencnim izuzetkom KiCad biblioteka za dizajne i generisane datoteke). Goli čipovi senzora, zatvarač, konektori, filteri i nizovi feritnih perli autorovi su sopstveni modeli, nacrtani prema tehničkim listovima komponenata.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Napravljeno u KiCadu {kicad}. Sajt koristi React, three.js, deck.gl (sa luma.gl, loaders.gl, math.gl, earcut) i Vite (MIT / ISC): <notices>njihova obaveštenja o licencama</notices>.",
  "credits.datasheets": "Tehnički listovi vode na sajtove proizvođača; ne nalaze se ovde.",

  "site.title": "Ovaj sajt",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository
   * (github.com/<owner>/<repo>, its own text). */
  "site.text":
    "Izgradio GitHub Actions iz izdanja `{tag}` (komit `{commit}`, {built}). Bez kolačića, bez analitike, bez zahteva ka drugim sajtovima. Izvorni kod i prijave problema: <repo/>.",

  "cite.title": "Kako citirati",
} satisfies Translation<"about", "sr">;
