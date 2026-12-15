/**
 * Namespace `model3d`, Serbian, Latin script, ekavian (sr). Translated from ../../locales/en/model3d.ts (its comments
 * kept): the 3D view, the Customise drawer, the looks' names, the axis legend. Kept as they are: KiCad, WebGL, F and
 * Esc, mil, "3D", the look codes, colour values. The buttons' words that sentences name arrive as params ({render},
 * {photos}, {customise}), quoted „…“.
 */
import type { Translation } from "../../types";

export default {
  noModel: "U ovoj verziji sajta nema 3D modela.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "3D model ploče {board}",

  /* The toolbar: the camera's three views (a button group; lower case) ... */
  "view.label": "Pogled",
  "view.top": "odozgo",
  "view.bottom": "odozdo",
  "view.iso": "pod uglom",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Površina ploče",
  "surface.render": "3D render",
  "surface.photo": "fotografije",
  /* ... a checkbox: the parts shown ... */
  parts: "komponente",
  /* ... and the help. F: the key. */
  keys: "Prevlačenje = rotacija, prevlačenje desnim tasterom / dva prsta = pomeranje, točkić / štipanje = zum; kliknite na komponentu; F = ceo ekran.",
  /* Phones load the model on a tap; {size}: common:size.* (1,4 MB). */
  gate: "Učitaj 3D model ({size})",
  /* The status line over the view. {size}: common:size.*; {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "Ovaj pregledač nema WebGL: renderi u kartici „Pregled“ prikazuju ploču.",
  "status.model": "Učitavanje modela ({size})...",
  "status.surface": "Učitavanje površine ploče...",
  "status.photos": "Učitavanje fotografija...",
  "status.surfaceFailed": "Nije moguće učitati površinu ploče.",
  "status.modelFailed": "Nije moguće učitati model: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Zatvori",
  /* Under the view. {render}, {photos}: the surface buttons; {customise}: the Customise button. */
  note:
    "Sopstveni 3D izvoz KiCada: ploča, njen bakar i modeli komponenata (standardne komponente iz KiCad biblioteke; čip senzora, zatvarač i konektori su autorovi sopstveni modeli). „{render}“ nanosi KiCad crtež na ploču (svaka ploča u svom podrazumevanom izgledu; „{customise}“ menja svetla i boje); „{photos}“ postavlja na nju poravnate fotografije originala, onakve kakve jesu.",

  /* The Customise button: its text, its tooltip, and the dot after it when the look differs from the board's default. */
  "customise.button": "Prilagodi",
  "customise.title": "Prilagodi 3D render",
  "customise.titleChanged": "Prilagodi 3D render (izmenjen u odnosu na podrazumevani izgled ploče)",
  "customise.changed": "(izmenjeno)",
  /* The drawer: its close button (Esc: the key). */
  "drawer.close": "Zatvori panel za prilagođavanje",
  "drawer.closeTitle": "Zatvori (Esc)",
  /* "Start from": a list of whole looks; "Your settings" while the look is none of them. */
  "drawer.start": "Polazni izgled",
  "drawer.yours": "Vaša podešavanja",
  "start.default": "Podrazumevani izgled ove ploče",
  "start.outline": "Sa tankom konturom",
  "start.orthographic": "Ortografska kamera (kao KiCad)",
  /* Only on the dev server. */
  "start.old": "Stari izgled (samo dev)",
  /* Three lists: the lighting, the colours (a palette), the outline round the copper. */
  "field.lighting": "Osvetljenje",
  "field.palette": "Boje",
  "field.edge": "Kontura",
  "rig.L2": "Meko mat",
  "rig.L1": "Bez osvetljenja (tačne boje)",
  "rig.L3": "Saten",
  "rig.L0": "Studio (sjajno, odsjaji)",
  "pal.PB": "Plava (za plave ploče)",
  "pal.PG": "Zelena (za zelene ploče)",
  "pal.P1": "Izmerene boje ove ploče",
  "pal.P2": "Referentne boje",
  "pal.P3": "KiCad boje",
  "edge.none": "Bez konture",
  "edge.thin": "Tanka tamna kontura",
  "edge.soft": "Meka senka",
  /* The sliders (their value is shown beside them). */
  "slider.light": "Svetlo",
  "slider.contrast": "Kontrast",
  "slider.gloss": "Sjaj",
  "slider.partsLight": "Svetlina komponenata",
  "slider.partsGloss": "Sjaj komponenata",
  "slider.fov": "Vidno polje",
  "slider.outlineWidth": "Debljina konture",
  /* The contrast's value: off (a copper colour set by hand), or auto with the ratio in effect ({ratio}: 1,98). */
  "contrast.off": "isključen",
  "contrast.auto": "auto {ratio}",
  /* The sliders' tooltips. "Boje, ispod": the drawer's Colours section (colours.summary). */
  "contrast.offTitle": "Isključen: boja bakra je podešena ručno (Boje, ispod)",
  "contrast.title": "Koliko je bakar ispod maske svetliji od gole maske (0 = auto)",
  "gloss.title": "Sjaj maske (meko mat i satensko osvetljenje)",
  "partsLight.title": "Koliko su komponente svetle u odnosu na ploču",
  "partsGloss.title":
    "Koliko su komponente sjajne: njihova plastična kućišta, metalni pinovi i kalem zajedno (0 = potpuno mat, 1 = kako modeli dolaze, više = sjajnije)",
  "fov.title":
    "Perspektiva kamere: od ortografske (bez perspektive, kao KiCad renderi) do širokog ugla; ploča zadržava svoju veličinu na ekranu",
  /* The field of view's value at 0 (a narrow column: a soft hyphen, U+00AD, lets the word break). */
  "fov.ortho": "orto­grafska",
  /* {w}: the outline's width (4,0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Boje",
  "colour.cu": "bakar ispod maske",
  "colour.ba": "gola maska",
  "colour.ed": "kontura",
  "colour.pa": "padovi / završna obrada",
  "colour.si": "sitoštampa",
  "colour.sd": "ivica ploče",
  "colour.bg": "pozadina",
  "colour.cm": "kalem",
  /* ... the hex field's name for screen readers ({name}: the colour's name above) ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "resetuj",
  "colour.resetTitle": "nazad na {colour}",
  /* ... else what the colour is: the board's default, or the look's own (with tooltips), or no coil on this board. */
  "colour.default": "podrazumevana",
  "colour.defaultTitle": "podrazumevana boja ove ploče",
  "colour.auto": "auto",
  "colour.autoTitle": "sopstvena boja izgleda",
  "colour.noCoil": "ovde nema kalema",
  /* With the photos shown. {render}: the "3D render" button (surface.render). */
  "drawer.photosNote": "Ova podešavanja menjaju „{render}“; fotografije se prikazuju onakve kakve jesu.",
  /* The drawer's foot. */
  "drawer.copy": "kopiraj link",
  "drawer.copied": "link kopiran",
  "drawer.copyBlocked": "kopiranje blokirano",
  "drawer.reset": "vrati podrazumevano",
  "drawer.everyBoard": "primeni na sve ploče",
  "drawer.everyBoardTitle": "Zadrži ovaj izgled na ovom uređaju za sve ploče, dok se ne isključi ili resetuje",
  /* The look's code: "izgled" then the code (<code/>: kept as it is); its tooltip with the board's default ({look}). */
  "drawer.lookCode": "izgled <code/>",
  "drawer.defaultTitle": "Podrazumevano za ovu ploču: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: plava ploča",
  "drawer.green": "{board}: zelena ploča",

  /* The axis legend at the bottom left of both 3D views. The balls carry KiCad's axis letters X, Y, Z. */
  "axes.label": "Ose: kliknite na kuglicu da biste gledali duž nje (odozgo, odozdo, spreda, pozadi, levo, desno)",
  "axes.title": "Kliknite na kuglicu: gledajte duž te ose",
} satisfies Translation<"model3d", "sr">;
