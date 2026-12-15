/**
 * Namespace `layers`, Polski (pl). Translated from ../../locales/en/layers.ts (its comments kept): the Layers tab and
 * its fallback without WebGL 2. Kept as they are: KiCad, Fab, MPN, mil, the key names, the layer and photo names
 * (F.Cu, In1.Cu, X-ray 1 … 4), Boardview, and what arrives as params.
 */
import type { Translation } from "../../types";

export default {
  /* The left panel: its name for screen readers, then on its collapsed strip and inside a sentence (common:panel.*
   * quotes it, so it keeps its capital). */
  "panel.label": "Warstwy i wyświetlanie",
  "panel.layers": "Warstwy",
  "panel.layersInSentence": "Warstwy",
  /* The panel's groups of layers (legends): "Zdjęcia" and "Rentgen" as board:photos.text names them. */
  "group.copper": "Miedź",
  "group.mask": "Maska lutownicza",
  "group.silk": "Warstwa opisowa",
  "group.xray": "Rentgen",
  "group.photos": "Zdjęcia",
  /* KiCad layers with no photo (paste, fab, the outline). */
  "group.drawing": "Tylko rysunek",
  /* After a layer's name: one letter each, Z a photo (zdjęcie), R KiCad's drawing (rysunek); screen readers skip them. */
  "avail.photo": "Z",
  "avail.render": "R",
  /* The fallback viewer: an entry's tooltip, and the view's name for screen readers. */
  "what.photo": "zdjęcie",
  "what.drawing": "rysunek KiCad",
  "what.photoPlusDrawing": "zdjęcie + rysunek KiCad",
  "what.photoAndDrawing": "zdjęcie i rysunek KiCad",
  "fallback.view": "{board} {layer}: {what}",
  /* The eye button beside a layer: draw it too, under the active one. {layer}: its name. */
  "extra.label": "rysuj także {layer}",
  "extra.title": "rysuj także tę warstwę",

  /* What the view shows (three buttons); the swipe line's two sides use the same keys. */
  "mode.photo": "zdjęcie",
  "mode.both": "oba",
  "mode.render": "KiCad",
  /* The drawing's opacity over the photo (KiCad pl: "Krycie"); {pct}: 0-100. */
  opacity: "Krycie KiCad {pct}%",
  /* A checkbox: a line across the view, the photo on its left, KiCad's drawing on its right. */
  "swipe.label": "linia podziału (zdjęcie | KiCad)",
  "swipe.handle": "Linia podziału: przeciągnij",
  /* A checkbox: each part's outline drawn over the view (and its tooltip; courtyard: KiCad pl "pole zajętości"). */
  "outlines.label": "obrysy elementów",
  "outlines.title":
    "korpus każdego elementu (jego rysunek Fab, a bez niego pole zajętości, a bez niego prostokąt jego pól lutowniczych: jak w Boardview)",

  /* The search field (Enter: the key). {board}: the board's id; {query}: what was typed. */
  "search.placeholder": "element, MPN lub sieć; Enter",
  "search.miss": "Na płytce {board} nic nie pasuje do „{query}”.",
  /* The tooltip of what is under the pointer: a via, a track ({width}: mm), a copper zone. */
  "tip.via": "przelotka · {net}",
  "tip.track": "ścieżka {width} mm · {net} · {layer}",
  "tip.zone": "strefa · {net} · {layer}",

  /* Under the panel: the X-ray entries' help, the inner layers' help, the keys. */
  "help.xray":
    "X-ray 1 to surowe zdjęcie rentgenowskie całej płytki (wszystkie warstwy naraz; miedź i przelotki ciemne), czyli zdjęcie warstw wewnętrznych; 2-4 to jego przetworzone wersje (2 kontrast globalny, miedź ciemna; 3 + lokalne szczegóły; 4 same lokalne szczegóły, miedź jaśniejsza).",
  "help.inner":
    "Zdjęcia warstw wewnętrznych: wzór miedzi się pokrywa; wiercone otwory leżą ~2-3 mil obok narysowanych przelotek (przesunięcie warstw wewnętrznych u producenta oryginału).",
  keys:
    "Najechanie: co jest pod wskaźnikiem; kliknięcie pola / ścieżki / przelotki / strefy: sieć na każdej warstwie miedzi; kliknięcie elementu: jego piny. Klawisze: strzałki, + / -, 0, Space strona, r / R, h / v, [ ], / szukaj, Esc, F pełny ekran.",

  /* The selection panel (right) with nothing selected. */
  "sel.hint":
    "Kliknij pole lutownicze, ścieżkę, przelotkę lub strefę, aby zobaczyć sieć, albo element, aby zobaczyć jego piny. Szukaj po elemencie, MPN lub sieci.",
  /* A selected net: the names the schematic gives it, when they differ ({names}: a list) ... */
  "net.schNames": "nazwy na schemacie: {names}",
  /* ... and its size: {pads} = layers:count.pads, {vias} = layers:count.vias, {layers}: the copper layers it is on. */
  "net.summary": "{pads}, {vias}; miedź na {layers}.",
  /* The real Polish forms (English writes "1 vias"). */
  "count.pads": {
    one: "{count} pole lutownicze",
    few: "{count} pola lutownicze",
    many: "{count} pól lutowniczych",
    other: "{count} pola lutowniczego",
  },
  "count.vias": { one: "{count} przelotka", few: "{count} przelotki", many: "{count} przelotek", other: "{count} przelotki" },

  /* The fallback viewer (no WebGL 2): its rotate buttons' tooltips (R and r: the keys), its help texts, its keys.
   * {bottom}: the "bottom" button's word (viewer:side.bottom), quoted. */
  "fallback.rotateLeft": "obróć w lewo (R)",
  "fallback.rotateRight": "obróć w prawo (r)",
  "fallback.help.xray":
    "Warstw wewnętrznych płytek czujników nie dało się sfotografować: ich zdjęciem jest zdjęcie rentgenowskie całej płytki (wszystkie warstwy naraz). X-ray 1 to surowy obraz (zdjęcie warstw wewnętrznych; miedź i przelotki ciemne), 2-4 to jego przetworzone wersje (2: jedna globalna krzywa kontrastu, miedź ciemna; 3: z dodanymi lokalnymi szczegółami; 4: same lokalne szczegóły, miedź jaśniejsza od otoczenia). Z nich odczytano miedź wewnętrzną.",
  "fallback.help.photos":
    "Samo zdjęcie oryginału, dopasowane do płytki (bez rysunku KiCad). Zdjęcia są zapisane w widoku z góry: zdjęcia strony dolnej wyglądają na odbite lustrzanie; użyj przycisku „{bottom}”, aby zobaczyć je jak od spodu.",
  "fallback.help.inner":
    "Warstwy wewnętrzne sfotografowano po zeszlifowaniu płytki. Wzór miedzi się pokrywa; wiercone otwory leżą na tych zdjęciach ~2-3 mil obok narysowanych przelotek (przesunięcie warstw wewnętrznych u producenta oryginalnej płytki).",
  "fallback.help.bottom":
    "Wszystkie zdjęcia są zapisane w widoku z góry: warstwa dolna wygląda na odbitą lustrzanie. Użyj przycisku „{bottom}”, aby zobaczyć ją jak od spodu.",
  "fallback.keys":
    "Przeciągnij = przesuń, kółko / szczypanie = powiększenie, klawisze: strzałki, + / -, 0 dopasuj, Space strona, r / R obrót, h / v odbicie, [ ] warstwa, F pełny ekran.",
} satisfies Translation<"layers", "pl">;
