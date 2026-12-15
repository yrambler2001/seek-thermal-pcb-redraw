/**
 * Namespace `about`, Romanian (ro). Translated from ../../locales/en/about.ts (its comments kept). Kept as they are:
 * Seek Thermal, Compact, CompactPRO, Nano, Mosaic, KiCad, React, three.js, deck.gl, luma.gl, loaders.gl, math.gl,
 * earcut, Vite, GitHub Actions, MIT / ISC, YAML, DRC.
 */
import type { Translation } from "../../types";

export default {
  title: "Despre",

  "what.title": "Ce este acest proiect",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md (their file names
   * are the links' text). */
  "what.text":
    "Nouă plăci de circuit imprimat din camerele termice Seek Thermal, redesenate în KiCad 10: patru plăci de cameră (principale) și cinci plăci de senzor. Fiecare placă a fost redesenată după fotografii ale originalului, strat cu strat. Plăcile originale au fost fotografiate la microscop, apoi șlefuite strat cu strat pentru a expune fiecare strat interior de cupru; plăcile de senzor au fost și radiografiate. Agenți IA au citit fotografiile și au scris fiecare decizie de proiectare în fișiere YAML, împreună cu dovezile din fotografii; scripturi transformă aceste fișiere în proiectele KiCad; agenți evaluatori independenți au verificat fiecare zonă; verificarea DRC din KiCad nu găsește erori; autorul a verificat fiecare placă în KiCad, cu fotografiile dedesubt. Detalii: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Nefabricate și netestate.** Încă nu s-a realizat nicio placă după aceste fișiere. Redesenările după fotografii pot conține erori de citire: verificați un detaliu înainte de a vă baza pe el.",

  "affiliation.title": "Neafiliat cu Seek Thermal",
  "affiliation.text":
    "Acest proiect nu este afiliat cu Seek Thermal, Inc. și nu este aprobat sau sponsorizat de aceasta. „Seek Thermal”, „Compact”, „CompactPRO”, „Nano”, „Mosaic” și alte nume de produse sunt mărci comerciale ale proprietarilor lor și sunt folosite aici doar pentru a spune ce plăci descriu aceste redesenări. Proiectele originale ale plăcilor aparțin Seek Thermal; redesenările sunt publicate pentru documentare, reparații și interoperabilitate.",

  "licences.title": "Licențe",
  /* {owner}: the copyright holder. */
  "licences.intro": "Drepturi de autor 2026 {owner}. Licențele acoperă munca proprie a autorului:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Hardware: proiectele KiCad și tot ce derivă acest site din ele (desene ale straturilor, randări, modele 3D, geometrie, scheme): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Fotografii și documentație: **{licence}**. Fotografiile de pe acest site sunt aliniate la placă (reeșantionate o singură dată pe grila plăcii), o adaptare a fotografiilor publicate; originalele, cu banda lor de legendă, se află în depozit (`{path}`).",
  "licences.code": "Instrumentele și codul acestui site: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder (their names are the links' text). */
  "licences.full": "Textele complete: <licence/> și <licences/>.",

  "credits.title": "Atribuiri",
  "credits.models":
    "Modelele componentelor standard din vederile 3D provin din biblioteca KiCad (CC-BY-SA-4.0, cu clauza de excepție a bibliotecilor KiCad pentru proiecte și fișiere generate). Cipurile nucapsulate ale senzorilor, obturatorul, conectorii, filtrele și rețelele de ferite sunt modele proprii ale autorului, desenate după fișele tehnice ale componentelor.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Realizat cu KiCad {kicad}. Site-ul folosește React, three.js, deck.gl (cu luma.gl, loaders.gl, math.gl, earcut) și Vite (MIT / ISC): <notices>notificările lor de licență</notices>.",
  "credits.datasheets": "Fișele tehnice au linkuri către site-urile producătorilor; nu sunt găzduite aici.",

  "site.title": "Acest site",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository
   * (github.com/<owner>/<repo>, its own text). */
  "site.text":
    "Generat de GitHub Actions din versiunea `{tag}` (commit `{commit}`, {built}). Fără cookie-uri, fără statistici de trafic, fără cereri către alte site-uri. Cod sursă și raportări de probleme: <repo/>.",

  "cite.title": "Cum se citează",
} satisfies Translation<"about", "ro">;
