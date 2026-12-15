/**
 * Namespace `about`, magyar. Translated from ../../locales/en/about.ts (keep its comments' meaning; you may translate
 * them). Keep as they are: product names ("Seek Thermal", "Compact", "CompactPRO", "Nano", "Mosaic"), program and
 * library names (KiCad, React, three.js, deck.gl, luma.gl, loaders.gl, math.gl, earcut, Vite, GitHub Actions), licence
 * ids (MIT / ISC), YAML, DRC.
 */
import type { Translation } from "../../types";

export default {
  title: "A projektről",

  "what.title": "Mi ez?",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md (their file names
   * are the links' text). */
  "what.text":
    "Kilenc nyomtatott áramköri lap KiCad 10-es újrarajzolása Seek Thermal hőkamerákból: négy kamerapanel (főpanel) és öt érzékelőpanel. Minden panelt az eredeti fényképei alapján, rétegről rétegre rajzoltak újra. Az eredeti paneleket mikroszkóp alatt lefényképezték, majd rétegről rétegre lecsiszolták, hogy minden belső rézréteg láthatóvá váljon; az érzékelőpanelekről röntgenfelvétel is készült. MI-ügynökök olvasták el a fényképeket, és minden tervezési döntést a fényképes bizonyítékával együtt YAML-fájlokba írtak; szkriptek készítik el ezekből a fájlokból a KiCad-projekteket; független ellenőrző ügynökök vizsgáltak át minden területet; a KiCad DRC-ellenőrzése nem talál hibát; a szerző minden panelt átnézett a KiCadben, alatta a fényképekkel. Részletek: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Nem gyártották le és nem tesztelték.** Ezekből a fájlokból még egyetlen panel sem készült. A fényképek alapján készült újrarajzolások leolvasási hibákat tartalmazhatnak: mielőtt egy részletre támaszkodna, ellenőrizze.",

  "affiliation.title": "Nem kapcsolódik a Seek Thermal céghez",
  "affiliation.text":
    "Ez a projekt nem kapcsolódik a Seek Thermal, Inc. vállalathoz, a vállalat nem hagyta jóvá és nem is szponzorálja. A „Seek Thermal”, „Compact”, „CompactPRO”, „Nano”, „Mosaic” és más terméknevek tulajdonosaik védjegyei, és itt csak azért szerepelnek, hogy megmondják, mely panelekről szólnak ezek az újrarajzolások. Az eredeti paneltervek a Seek Thermal tulajdonában vannak; az újrarajzolások dokumentációs, javítási és interoperabilitási célból jelennek meg.",

  "licences.title": "Licencek",
  /* {owner}: the copyright holder. */
  "licences.intro": "Copyright 2026 {owner}. A licencek a szerző saját munkájára vonatkoznak:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Hardver: a KiCad-projektek és minden, amit ez a webhely belőlük származtat (rétegrajzok, renderképek, 3D-modellek, geometria, kapcsolási rajzok): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Fényképek és dokumentáció: **{licence}**. A webhely fényképei a panelhez vannak igazítva (egyszer újramintavételezve a panel rácsára), így a közzétett fényképek átdolgozásai; az eredetiek a feliratsávjukkal együtt a tárolóban vannak (`{path}`).",
  "licences.code": "Eszközök és a webhely kódja: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder (their names are the links' text). */
  "licences.full": "Teljes szövegek: <licence/> és <licences/>.",

  "credits.title": "Köszönetnyilvánítás",
  "credits.models":
    "A 3D-nézetekben a szabványos alkatrészek modelljei a KiCad-könyvtárból származnak (CC-BY-SA-4.0, kiegészítve a KiCad-könyvtárak kivételi záradékával, amely a tervekre és a generált fájlokra vonatkozik). Az érzékelőlapkák, a zárszerkezet, a csatlakozók, a szűrők és a ferritgyöngy-tömbök a szerző saját modelljei, az alkatrészek adatlapjai alapján rajzolva.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Készült a KiCad {kicad} programmal. A webhely ezeket használja: React, three.js, deck.gl (luma.gl, loaders.gl, math.gl és earcut mellett) és Vite (MIT / ISC): <notices>a licencmegjegyzéseik</notices>.",
  "credits.datasheets": "Az adatlapok a gyártóik webhelyére mutatnak, itt nem tároljuk őket.",

  "site.title": "Erről a webhelyről",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository
   * (github.com/<owner>/<repo>, its own text). */
  "site.text":
    "A GitHub Actions építette a `{tag}` kiadásból (commit: `{commit}`, {built}). Nincsenek sütik, nincs analitika, nincsenek kérések más webhelyekre. Forráskód és hibajegyek: <repo/>.",

  "cite.title": "Hogyan hivatkozzunk rá?",
} satisfies Translation<"about", "hu">;
