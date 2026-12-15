/**
 * Namespace `about`, Polski (pl). Translated from ../../locales/en/about.ts (its comments kept).
 * Kept as they are: product names ("Seek Thermal", "Compact", "CompactPRO", "Nano", "Mosaic"), program and library
 * names (KiCad, React, three.js, deck.gl, luma.gl, loaders.gl, math.gl, earcut, Vite, GitHub Actions), licence ids
 * (MIT / ISC), YAML, DRC.
 */
import type { Translation } from "../../types";

export default {
  title: "O projekcie",

  "what.title": "Czym jest ten projekt",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md (their file names
   * are the links' text). */
  "what.text":
    "Odrysowania w KiCad 10 dziewięciu płytek drukowanych z kamer termowizyjnych Seek Thermal: czterech płytek kamery (głównych) i pięciu płytek czujnika. Każdą płytkę odrysowano ze zdjęć oryginału, warstwa po warstwie. Oryginalne płytki sfotografowano pod mikroskopem, a następnie zeszlifowywano warstwa po warstwie, aby odsłonić każdą wewnętrzną warstwę miedzi; płytki czujników prześwietlono też rentgenem. Agenci AI odczytali zdjęcia i zapisali każdą decyzję projektową w plikach YAML wraz z jej dowodem na zdjęciach; skrypty przekształcają te pliki w projekty KiCad; niezależni agenci recenzenci sprawdzili każdy obszar; DRC w KiCad nie zgłasza błędów; autor przejrzał każdą płytkę w KiCad z podłożonymi zdjęciami. Szczegóły: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Nie wyprodukowano ani nie przetestowano.** Z tych plików nie wykonano jeszcze żadnej płytki. Odrysowania ze zdjęć mogą zawierać błędy odczytu: sprawdź szczegół, zanim zaczniesz na nim polegać.",

  "affiliation.title": "Brak powiązań z Seek Thermal",
  "affiliation.text":
    "Ten projekt nie jest powiązany z firmą Seek Thermal, Inc. ani przez nią zatwierdzony czy sponsorowany. „Seek Thermal”, „Compact”, „CompactPRO”, „Nano”, „Mosaic” i inne nazwy produktów są znakami towarowymi ich właścicieli i służą tu tylko do wskazania, które płytki opisują te odrysowania. Oryginalne projekty płytek należą do Seek Thermal; odrysowania opublikowano w celach dokumentacji, naprawy i interoperacyjności.",

  "licences.title": "Licencje",
  /* {owner}: the copyright holder. */
  "licences.intro": "© 2026 {owner}. Licencje obejmują własną pracę autora:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Sprzęt: projekty KiCad i wszystko, co ta strona z nich wyprowadza (rysunki warstw, rendery, modele 3D, geometria, schematy): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Zdjęcia i dokumentacja: **{licence}**. Zdjęcia na tej stronie są dopasowane do płytki (jednokrotnie przepróbkowane na siatkę płytki), co stanowi adaptację opublikowanych zdjęć; oryginały, z paskiem podpisu, są w repozytorium (`{path}`).",
  "licences.code": "Narzędzia i kod tej strony: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder (their names are the links' text). */
  "licences.full": "Pełne teksty: <licence/> i <licences/>.",

  "credits.title": "Źródła",
  "credits.models":
    "Standardowe modele elementów w widokach 3D pochodzą z biblioteki KiCad (CC-BY-SA-4.0 z klauzulą wyjątku bibliotek KiCad dla projektów i plików wygenerowanych). Struktury czujników, migawka, złącza, filtry i zestawy koralików ferrytowych to własne modele autora, narysowane na podstawie not katalogowych elementów.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Wykonano w KiCad {kicad}. Strona korzysta z React, three.js, deck.gl (z luma.gl, loaders.gl, math.gl, earcut) i Vite (MIT / ISC): <notices>ich informacje licencyjne</notices>.",
  "credits.datasheets": "Noty katalogowe prowadzą do stron ich producentów; nie są przechowywane tutaj.",

  "site.title": "Ta strona",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository
   * (github.com/<owner>/<repo>, its own text). */
  "site.text":
    "Zbudowana przez GitHub Actions z wydania `{tag}` (commit `{commit}`, {built}). Bez plików cookie, bez analityki, bez żądań do innych witryn. Kod źródłowy i zgłoszenia: <repo/>.",

  "cite.title": "Jak cytować",
} satisfies Translation<"about", "pl">;
