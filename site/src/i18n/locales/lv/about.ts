/**
 * Namespace `about`, Latviešu (lv). Translated from ../../locales/en/about.ts (its comments kept).
 * Kept as they are: product names ("Seek Thermal", "Compact", "CompactPRO", "Nano", "Mosaic"), program and library
 * names (KiCad, React, three.js, deck.gl, luma.gl, loaders.gl, math.gl, earcut, Vite, GitHub Actions), licence ids
 * (MIT / ISC), YAML, DRC.
 */
import type { Translation } from "../../types";

export default {
  title: "Par projektu",

  "what.title": "Kas tas ir",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md (their file names
   * are the links' text). */
  "what.text":
    "Deviņu Seek Thermal termokameru iespiedshēmu plašu pārzīmējumi KiCad 10 vidē: četras kameras (galvenās) plates un piecas sensora plates. Katra plate pārzīmēta pēc oriģināla fotogrāfijām, slāni pa slānim. Oriģinālās plates tika nofotografētas mikroskopā un pēc tam slāni pa slānim noslīpētas, lai atsegtu katru iekšējo vara slāni; sensora platēm tika uzņemti arī rentgena attēli. MI aģenti nolasīja fotogrāfijas un katru projektēšanas lēmumu kopā ar tā pierādījumiem fotogrāfijās ierakstīja YAML failos; skripti no šiem failiem izveido KiCad projektus; neatkarīgi pārbaudes aģenti pārbaudīja katru apgabalu; KiCad DRC kļūdas neatrod; autors pārskatīja katru plati KiCad vidē ar fotogrāfijām zem tās. Sīkāk: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Nav izgatavots un nav pārbaudīts.** Pēc šiem failiem vēl nav izgatavota neviena plate. Pārzīmējumos pēc fotogrāfijām var būt nolasīšanas kļūdas: pirms paļaujaties uz kādu detaļu, pārbaudiet to.",

  "affiliation.title": "Nav saistīts ar Seek Thermal",
  "affiliation.text":
    "Šis projekts nav saistīts ar uzņēmumu Seek Thermal, Inc., un šis uzņēmums to nav ne apstiprinājis, ne sponsorējis. „Seek Thermal“, „Compact“, „CompactPRO“, „Nano“, „Mosaic“ un citi produktu nosaukumi ir to īpašnieku preču zīmes un šeit lietoti tikai, lai norādītu, kuras plates šie pārzīmējumi apraksta. Oriģinālo plašu projekti pieder Seek Thermal; pārzīmējumi publicēti dokumentācijas, remonta un sadarbspējas nolūkā.",

  "licences.title": "Licences",
  /* {owner}: the copyright holder. */
  "licences.intro": "© 2026 {owner}. Licences attiecas uz paša autora darbu:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Aparatūra: KiCad projekti un viss, ko šī vietne no tiem iegūst (slāņu zīmējumi, renderējumi, 3D modeļi, ģeometrija, shēmas): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Fotogrāfijas un dokumentācija: **{licence}**. Fotogrāfijas šajā vietnē ir salāgotas ar plati (vienreiz pārrēķinātas plates režģī) – tā ir publicēto fotogrāfiju adaptācija; oriģināli ar paraksta joslu ir repozitorijā (`{path}`).",
  "licences.code": "Rīki un šīs vietnes kods: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder (their names are the links' text). */
  "licences.full": "Pilni teksti: <licence/> un <licences/>.",

  "credits.title": "Avoti",
  "credits.models":
    "Standarta komponentu modeļi 3D skatos ņemti no KiCad bibliotēkas (CC-BY-SA-4.0 ar KiCad bibliotēku izņēmumu projektiem un ģenerētiem failiem). Sensoru kristāli, aizslēgs, savienotāji, filtri un ferīta pērlīšu masīvi ir paša autora modeļi, zīmēti pēc komponentu datu lapām.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Veidots ar KiCad {kicad}. Vietne izmanto React, three.js, deck.gl (ar luma.gl, loaders.gl, math.gl, earcut) un Vite (MIT / ISC): <notices>to licenču paziņojumi</notices>.",
  "credits.datasheets": "Datu lapas ir saites uz to ražotāju vietnēm; šeit tās netiek glabātas.",

  "site.title": "Šī vietne",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository
   * (github.com/<owner>/<repo>, its own text). */
  "site.text":
    "Būvēta ar GitHub Actions no laidiena `{tag}` (komits `{commit}`, {built}). Nav sīkdatņu, nav analītikas, nav pieprasījumu uz citām vietnēm. Pirmkods un problēmu ziņojumi: <repo/>.",

  "cite.title": "Kā citēt",
} satisfies Translation<"about", "lv">;
