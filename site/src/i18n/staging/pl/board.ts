/**
 * Namespace `board`, Polski (pl). Translated from ../../locales/en/board.ts (its comments kept).
 * Kept as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML, AVIF, README,
 * CI, ENIG, DNP, MPN, viewBox.
 */
import type { Translation } from "../../types";

export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "Nie ma płytki `{board}`. <home>Wszystkie płytki</home>",

  /* The head under the board's id: the board's title (boards namespace) · this · the copper layer count · used with. */
  "head.marking": "oznaczenie „{marking}”",
  /* <boards/>: the linked ids of the boards it pairs with. */
  "head.usedWith": "używana z <boards/>",

  /* The tab row (its screen-reader name, then the tabs). Layers, Boardview, Schematic: the viewers' names. */
  "tabs.label": "Widoki płytki",
  "tab.overview": "Przegląd",
  "tab.3d": "3D",
  "tab.layers": "Warstwy",
  "tab.boardview": "Boardview",
  "tab.schematic": "Schemat",
  "tab.downloads": "Do pobrania",

  /* The 3D tab's two modes (a button pair; lower case, as a phrase). */
  "mode.label": "Widok 3D",
  "mode.parts": "płytka z elementami",
  "mode.stack": "jej warstwy, rozsunięte",
  "loading.3d": "Wczytywanie przeglądarki 3D...",
  "loading.layers": "Wczytywanie przeglądarki warstw...",
  "loading.boardview": "Wczytywanie boardview...",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Rendery",
  "renders.3d": "Render 3D",
  "renders.kicad": "Render KiCad",
  "renders.kicadNote": "Własny render KiCad (kicad-cli), w kolorach stosu warstw płytki",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "<view>Widok 3D</view> strony w domyślnym wyglądzie tej płytki",
  /* The renders' captions. */
  "caption.3d.top": "Render 3D, strona górna",
  "caption.3d.bottom": "Render 3D, strona dolna (widok od spodu)",
  "caption.3d.iso": "Render 3D, widok pod kątem",
  "caption.kicad.top": "Render KiCad, strona górna",
  "caption.kicad.bottom": "Render KiCad, strona dolna (widok od spodu)",
  "caption.kicad.iso": "Render KiCad, widok pod kątem",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "Render 3D płytki {board} (widok 3D strony, domyślny wygląd), widok z góry",
  "alt.3d.bottom": "Render 3D płytki {board} (widok 3D strony, domyślny wygląd), widok z dołu",
  "alt.3d.iso": "Render 3D płytki {board} (widok 3D strony, domyślny wygląd), widok pod kątem",
  "alt.kicad.top": "Render 3D KiCad płytki {board}, widok z góry",
  "alt.kicad.bottom": "Render 3D KiCad płytki {board}, widok z dołu",
  "alt.kicad.iso": "Render 3D KiCad płytki {board}, widok pod kątem",

  /* Overview: the Facts table (the row names, and the values that have words). Numbers arrive written the language's
   * way. */
  "facts.caption": "Dane (z projektu KiCad)",
  "facts.size": "Rozmiar",
  "facts.sizeValue": "{w} x {h} mm (obrys)",
  "facts.copper": "Warstwy miedzi",
  "facts.thickness": "Grubość",
  "facts.thicknessValue": "{mm} mm",
  "facts.finish": "Wykończenie",
  "facts.maskSilk": "Maska lutownicza / warstwa opisowa",
  /* The silkscreen's colour as KiCad's stack-up names it (KiCad pl: "Biały"). */
  "facts.colourWhite": "Biały",
  "facts.parts": "Elementy",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Sieci / przelotki / ścieżki / strefy",

  /* Overview: the photos of the original board. "Warstwy" is the tab's name (tab.layers); "Zdjęcia" and "Rentgen" are
   * the Layers tab's own group names (round 2 uses the same). {doc}: a document of the repository (docs/SITE.md). */
  "photos.title": "Zdjęcia oryginału",
  "photos.text":
    "Każde zdjęcie dopasowane do płytki ({doc}, sekcja 7). Kliknij zdjęcie, aby otworzyć je w zakładce Warstwy (jego pozycja w grupie Zdjęcia lub Rentgen; wybierz tam warstwę miedzi, aby nałożyć na nie rysunek KiCad).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Zdjęcie: {layers}",
  "photos.readme": "README płytki (metoda, pomiary, stan)",

  /* Overview: the parts table. */
  "parts.title": "Elementy",
  "parts.mechanical": "także footprinty mechaniczne (otwory, znaczniki)",
  "parts.ref": "Oznaczenie",
  "parts.value": "Wartość",
  "parts.side": "Strona",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Producent",
  "parts.replacement": "Zamiennik",
  "parts.description": "Opis",
  "parts.datasheet": "Nota katalogowa",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "piny i sieci",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell). */
  "parts.sideTop": "góra",
  "parts.sideBottom": "dół",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "nota katalogowa",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · arkusz schematu {sheet}",
  "pins.pin": "Pin",
  "pins.name": "Nazwa",
  "pins.net": "Sieć",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (na schemacie: {schNet})",
  "note.untested":
    "Nie wyprodukowano ani nie przetestowano: z tych plików nie wykonano jeszcze żadnej płytki. Odrysowania ze zdjęć mogą zawierać błędy odczytu.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "W tej kompilacji brak schematu PDF.",
  "pdf.text": "Schemat w formacie PDF ({size}), narysowany na podstawie listy sieci i not katalogowych elementów.",
  "pdf.open": "Otwórz PDF",
  "pdf.download": "Pobierz",
  "pdf.label": "Schemat płytki {board}",
  "pdf.fallback": "Ta przeglądarka nie wyświetla tu plików PDF: <open>otwórz schemat w PDF</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "Z wydania {tag}",
  "dl.releaseText":
    "Projektów KiCad nie ma w repozytorium: buduje je CI z plików decyzji i publikuje jako zasoby wydania. Otwieraj je w KiCad 10.0.x; nazwy folderów zawierają spacje.",
  /* The release's files, as the data names them (matched by the English words; another wording shows as it is). */
  "dl.boardZip": "Ta płytka: projekt KiCad, pliki produkcyjne, boardview, schemat PDF, zdjęcia",
  "dl.allZip": "Wszystkie dziewięć płytek i pięć par",
  "dl.siteData": "Dane tej strony dla wszystkich płytek: modele 3D, rysunki warstw, geometria, kafelki zdjęć",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(jeszcze nie wydano: link zadziała, gdy pojawi się wydanie {tag})",
  "dl.missing": "(brak w tym wydaniu)",
  "dl.served": "Udostępniane przez tę stronę",
  "dl.schematicPdf": "Schemat (PDF)",
  "dl.brd": "Boardview (.brd): otwiera się w OpenBoardView, FlexBV i innych przeglądarkach boardview",
  "dl.d356": "Lista sieci IPC-D-356 (.d356, eksport z KiCad): każde pole lutownicze z jego siecią i położeniem",
  "dl.glb": "Model 3D (GLB, kompresja meshopt)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Rysunki warstw (SVG, milimetry KiCad; viewBox to kadr zdjęcia):",
  "dl.repo": "W repozytorium",
  "dl.decisions": "decyzje projektowe (YAML), z których zbudowana jest płytka, jej README i recenzje",
  "dl.photos": "zdjęcia w opublikowanej postaci (AVIF, widok z góry, z paskiem podpisu)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Licencje</licences>: pliki KiCad {hardware}, zdjęcia {photos}.",
} satisfies Translation<"board", "pl">;
