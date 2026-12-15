/**
 * Namespace `model3d`, Polski (pl). Translated from ../../locales/en/model3d.ts (its comments kept): the 3D tab's
 * model view, the Customise drawer, the looks' names, the axis legend. Kept as they are: KiCad, WebGL, F and Esc, mil,
 * "3D", the look codes, colour values. The button words in a sentence arrive as params and are quoted („…”).
 */
import type { Translation } from "../../types";

export default {
  noModel: "W tej kompilacji brak modelu 3D.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "Model 3D płytki {board}",

  /* The toolbar: the camera's three views (a button group; lower case) ... */
  "view.label": "Widok",
  "view.top": "góra",
  "view.bottom": "dół",
  "view.iso": "pod kątem",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Powierzchnia płytki",
  "surface.render": "render 3D",
  "surface.photo": "zdjęcia",
  /* ... a checkbox: the parts shown ... */
  parts: "elementy",
  /* ... and the help. F: the key. */
  keys: "Przeciągnij = obrót, przeciągnij prawym przyciskiem / dwoma palcami = przesunięcie, kółko / szczypanie = powiększenie; kliknij element; F = pełny ekran.",
  /* Phones load the model on a tap; {size}: common:size.* (1,4 MB). */
  gate: "Wczytaj model 3D ({size})",
  /* The status line over the view. {size}: common:size.*; {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "Ta przeglądarka nie obsługuje WebGL: płytkę pokazują rendery w zakładce Przegląd.",
  "status.model": "Wczytywanie modelu ({size})...",
  "status.surface": "Wczytywanie powierzchni płytki...",
  "status.photos": "Wczytywanie zdjęć...",
  "status.surfaceFailed": "Nie udało się wczytać powierzchni płytki.",
  "status.modelFailed": "Nie udało się wczytać modelu: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Zamknij",
  /* Under the view. {render}, {photos}: the surface buttons; {customise}: the Customise button. */
  note: "Własny eksport 3D z KiCad: płytka, jej miedź i modele elementów (standardowe elementy z biblioteki KiCad; struktura czujnika, migawka i złącza to własne modele autora). „{render}” nakłada na płytkę rysunek z KiCad (każda płytka w swoim domyślnym wyglądzie; „{customise}” zmienia oświetlenie i kolory); „{photos}” nakłada na nią dopasowane zdjęcia oryginału, takie, jakie są.",

  /* The Customise button (it opens the drawer): its text, its tooltip, and the mark after it when the look differs
   * from the board's default (said to screen readers). */
  "customise.button": "Dostosuj",
  "customise.title": "Dostosuj render 3D",
  "customise.titleChanged": "Dostosuj render 3D (zmieniony względem domyślnego dla tej płytki)",
  "customise.changed": "(zmieniony)",
  /* The drawer: its close button (Esc: the key). */
  "drawer.close": "Zamknij panel dostosowania",
  "drawer.closeTitle": "Zamknij (Esc)",
  /* "Start from": a list of whole looks; "Your settings" while the look is none of them. */
  "drawer.start": "Zacznij od",
  "drawer.yours": "Twoje ustawienia",
  "start.default": "Domyślny dla tej płytki",
  "start.outline": "Z cienkim konturem",
  "start.orthographic": "Kamera ortograficzna (jak rendery KiCad)",
  /* Only on the dev server. */
  "start.old": "Stary wygląd (tylko wersja deweloperska)",
  /* Three lists: the lighting, the colours (a palette), the outline round the copper. */
  "field.lighting": "Oświetlenie",
  "field.palette": "Kolory",
  "field.edge": "Kontur",
  "rig.L2": "Miękki mat",
  "rig.L1": "Bez oświetlenia (dokładne kolory)",
  "rig.L3": "Satyna",
  "rig.L0": "Studio (połysk, odbicia)",
  "pal.PB": "Niebieski (dla niebieskich płytek)",
  "pal.PG": "Zielony (dla zielonych płytek)",
  "pal.P1": "Zmierzone kolory tej płytki",
  "pal.P2": "Kolory wzorcowe",
  "pal.P3": "Kolory KiCad",
  "edge.none": "Brak",
  "edge.thin": "Cienki ciemny kontur",
  "edge.soft": "Miękki cień",
  /* The sliders (their value is shown beside them). */
  "slider.light": "Światło",
  "slider.contrast": "Kontrast",
  "slider.gloss": "Połysk",
  "slider.partsLight": "Jasność elementów",
  "slider.partsGloss": "Połysk elementów",
  "slider.fov": "Pole widzenia",
  "slider.outlineWidth": "Grubość konturu",
  /* The contrast's value: off (a copper colour set by hand), or auto with the ratio in effect ({ratio}: 1,98). */
  "contrast.off": "wył.",
  "contrast.auto": "auto {ratio}",
  /* The sliders' tooltips. "Kolory poniżej": the drawer's Colours section (colours.summary). */
  "contrast.offTitle": "Wyłączony: kolor miedzi ustawiony ręcznie (Kolory poniżej)",
  "contrast.title": "O ile miedź pod maską jest jaśniejsza od samej maski (0 = auto)",
  "gloss.title": "Połysk maski (przy oświetleniu miękki mat i satyna)",
  "partsLight.title": "Jak jasne są elementy w porównaniu z płytką",
  "partsGloss.title":
    "Jak błyszczące są elementy: ich plastikowe korpusy, metalowe wyprowadzenia i cewka razem (0 = całkiem matowe, 1 = jak w modelach, więcej = bardziej błyszczące)",
  "fov.title":
    "Perspektywa kamery: od ortograficznej (bez perspektywy, jak rendery KiCad) do szerokiego kąta; płytka zachowuje swój rozmiar na ekranie",
  /* The field of view's value at 0 (a narrow column: a soft hyphen, U+00AD, lets the word break). */
  "fov.ortho": "orto­graficzna",
  /* {w}: the outline's width (4,0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Kolory",
  "colour.cu": "miedź pod maską",
  "colour.ba": "sama maska",
  "colour.ed": "kontur",
  "colour.pa": "pola / wykończenie",
  "colour.si": "opis",
  "colour.sd": "bok płytki",
  "colour.bg": "tło",
  "colour.cm": "cewka",
  /* ... the hex field's name for screen readers ({name}: the colour's name above) ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "resetuj",
  "colour.resetTitle": "powrót do {colour}",
  /* ... else what the colour is: the board's default, or the look's own (with tooltips), or no coil on this board. */
  "colour.default": "domyślny",
  "colour.defaultTitle": "domyślny kolor tej płytki",
  "colour.auto": "auto",
  "colour.autoTitle": "własny kolor wyglądu",
  "colour.noCoil": "brak cewki",
  /* With the photos shown. {render}: the "render 3D" button (surface.render). */
  "drawer.photosNote": "Te ustawienia zmieniają „{render}”; zdjęcia są pokazywane takie, jakie są.",
  /* The drawer's foot: copy this view's link (and what happened), back to the board's default, keep the look on this
   * device for every board. */
  "drawer.copy": "kopiuj link",
  "drawer.copied": "link skopiowany",
  "drawer.copyBlocked": "kopiowanie zablokowane",
  "drawer.reset": "przywróć domyślne",
  "drawer.everyBoard": "zastosuj do każdej płytki",
  "drawer.everyBoardTitle": "Zachowaj ten wygląd na tym urządzeniu dla każdej płytki, dopóki nie zostanie wyłączony lub zresetowany",
  /* The look's code: "wygląd" then the code (<code/>: the code itself); its tooltip with the board's default code. */
  "drawer.lookCode": "wygląd <code/>",
  "drawer.defaultTitle": "Domyślny dla tej płytki: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: płytka niebieska",
  "drawer.green": "{board}: płytka zielona",

  /* The axis legend at the bottom left of both 3D views: its name for screen readers and its tooltip. */
  "axes.label": "Osie: kliknij kulkę, aby patrzeć wzdłuż niej (góra, dół, przód, tył, lewo, prawo)",
  "axes.title": "Kliknij kulkę: widok wzdłuż tej osi",
} satisfies Translation<"model3d", "pl">;
