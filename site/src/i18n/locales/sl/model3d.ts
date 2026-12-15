/** Namespace `model3d`, Slovenian (slovenščina). Translated from ../../locales/en/model3d.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The 3D tab's model view, the Customise drawer, the looks' names, the axis legend. Kept as they are: KiCad, WebGL, F
 * and Esc (keys), mil, "3D", the look codes (L2-PB-E0-…), colour values (#E9C577). The buttons "Prilagodi",
 * "3D-upodobitev" and "fotografije" arrive as params where a sentence names them: quoted »…«. */
export default {
  noModel: "V tej različici ni 3D-modela.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "3D-model plošče {board}",

  /* The toolbar: the camera's three views (a button group; lower case) ... */
  "view.label": "Pogled",
  "view.top": "od zgoraj",
  "view.bottom": "od spodaj",
  "view.iso": "poševno",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Površina plošče",
  "surface.render": "3D-upodobitev",
  "surface.photo": "fotografije",
  /* ... a checkbox: the parts shown ... */
  parts: "komponente",
  /* ... and the help. F: the key. */
  keys: "Vlečenje = vrtenje, vlečenje z desnim gumbom / z dvema prstoma = premik, kolesce / ščip = povečava; kliknite komponento; F = celozaslonski način.",
  /* Phones load the model on a tap; {size}: common:size.* (1,4 MB). */
  gate: "Naloži 3D-model ({size})",
  /* The status line over the view. {size}: common:size.*; {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "Ta brskalnik nima WebGL: ploščo prikazujejo upodobitve v zavihku Pregled.",
  "status.model": "Nalaganje modela ({size})...",
  "status.surface": "Nalaganje površine plošče...",
  "status.photos": "Nalaganje fotografij...",
  "status.surfaceFailed": "Površine plošče ni bilo mogoče naložiti.",
  "status.modelFailed": "Modela ni bilo mogoče naložiti: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Zapri",
  /* Under the view. {render}, {photos}: the surface buttons (surface.render, surface.photo); {customise}: the
   * Customise button (customise.button). */
  note:
    "Lastni 3D-izvoz programa KiCad: plošča, njen baker in modeli komponent (standardne komponente iz knjižnice KiCad; čip senzorja, zaklop in konektorji so avtorjevi lastni modeli). »{render}« na ploščo nanese risbo iz KiCada (vsako ploščo v njenem privzetem videzu; »{customise}« spremeni luči in barve); »{photos}« nanjo položi poravnane fotografije izvirnika, take, kot so.",

  /* The Customise button (it opens the drawer): its text, its tooltip, and the dot after it when the look differs from
   * the board's default (said to screen readers). */
  "customise.button": "Prilagodi",
  "customise.title": "Prilagodi 3D-upodobitev",
  "customise.titleChanged": "Prilagodi 3D-upodobitev (spremenjeno glede na privzeti videz te plošče)",
  "customise.changed": "(spremenjeno)",
  /* The drawer: its heading (also its name for screen readers: customise.title), its close button (Esc: the key). */
  "drawer.close": "Zapri podokno za prilagajanje",
  "drawer.closeTitle": "Zapri (Esc)",
  /* "Začni iz": a list of whole looks; "Vaše nastavitve" while the look is none of them. */
  "drawer.start": "Začni iz",
  "drawer.yours": "Vaše nastavitve",
  "start.default": "Privzeti videz te plošče",
  "start.outline": "S tankim obrisom",
  "start.orthographic": "Ortografska kamera (kot upodobitve KiCada)",
  /* Only on the dev server. */
  "start.old": "Stari videz (samo razvojno spletno mesto)",
  /* Three lists: the lighting, the colours (a palette), the outline round the copper. The lighting names agree with
   * "osvetlitev" (feminine). */
  "field.lighting": "Osvetlitev",
  "field.palette": "Barve",
  "field.edge": "Obris",
  "rig.L2": "Mehka, mat",
  "rig.L1": "Brez senčenja (natančne barve)",
  "rig.L3": "Satenasta",
  "rig.L0": "Studijska (sijoča, z odsevi)",
  "pal.PB": "Modra (privzeta za modre plošče)",
  "pal.PG": "Zelena (privzeta za zelene plošče)",
  "pal.P1": "Izmerjene barve te plošče",
  "pal.P2": "Referenčne barve",
  "pal.P3": "Barve KiCada",
  "edge.none": "Brez",
  "edge.thin": "Tanek temen obris",
  "edge.soft": "Mehka senca",
  /* The sliders (their value is shown beside them). */
  "slider.light": "Svetloba",
  "slider.contrast": "Kontrast",
  "slider.gloss": "Sijaj",
  "slider.partsLight": "Svetlost komponent",
  "slider.partsGloss": "Sijaj komponent",
  "slider.fov": "Vidno polje",
  "slider.outlineWidth": "Debelina obrisa",
  /* The contrast's value: off (a copper colour set by hand), or automatic with the ratio in effect ({ratio}: 1,98). */
  "contrast.off": "izkl.",
  "contrast.auto": "samod. {ratio}",
  /* The sliders' tooltips. "Barve spodaj": the drawer's Colours section (colours.summary). */
  "contrast.offTitle": "Izklopljeno: barva bakra je nastavljena ročno (Barve spodaj)",
  "contrast.title": "Koliko svetlejši je baker pod masko od gole maske (0 = samodejno)",
  "gloss.title": "Sijaj maske (mehka mat in satenasta osvetlitev)",
  "partsLight.title": "Kako svetle so komponente ob plošči",
  "partsGloss.title":
    "Kako sijoče so komponente: njihova plastična ohišja, kovinski priključki in tuljava skupaj (0 = povsem mat, 1 = kot so modeli, več = bolj sijoče)",
  "fov.title": "Perspektiva kamere: od ortografske (brez perspektive, kot upodobitve KiCada) do širokega kota; plošča na zaslonu ohrani velikost",
  /* The field of view's value at 0 (a narrow column: a soft hyphen, U+00AD, lets it break after "orto"). Other values
   * are degrees (45°). */
  "fov.ortho": "orto­grafsko",
  /* {w}: the outline's width (4,0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Barve",
  "colour.cu": "baker pod masko",
  "colour.ba": "gola maska",
  "colour.ed": "obris",
  "colour.pa": "otočki / površina",
  "colour.si": "sitotisk",
  "colour.sd": "rob plošče",
  "colour.bg": "ozadje",
  "colour.cm": "tuljava",
  /* ... the hex field's name for screen readers ({name}: the colour's name above) ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "ponastavi",
  "colour.resetTitle": "nazaj na {colour}",
  /* ... else what the colour is: the board's default, or the look's own (with tooltips), or no coil on this board. */
  "colour.default": "privzeta",
  "colour.defaultTitle": "privzeta barva te plošče",
  "colour.auto": "samod.",
  "colour.autoTitle": "lastna barva videza",
  "colour.noCoil": "tu ni tuljave",
  /* With the photos shown. {render}: the "3D-upodobitev" button (surface.render). */
  "drawer.photosNote": "Te nastavitve spremenijo »{render}«; fotografije so prikazane take, kot so.",
  /* The drawer's foot: copy this view's link (and what happened), back to the board's default, keep the look on this
   * device for every board. */
  "drawer.copy": "kopiraj povezavo",
  "drawer.copied": "povezava kopirana",
  "drawer.copyBlocked": "kopiranje blokirano",
  "drawer.reset": "ponastavi na privzeto",
  "drawer.everyBoard": "uporabi za vse plošče",
  "drawer.everyBoardTitle": "Ohrani ta videz na tej napravi za vse plošče, dokler ga ne izklopite ali ponastavite",
  /* The look's code: "videz" then the code (<code/>: the code itself, kept as it is); its tooltip with the board's
   * default code ({look}). */
  "drawer.lookCode": "videz <code/>",
  "drawer.defaultTitle": "Privzeto za to ploščo: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: modra plošča",
  "drawer.green": "{board}: zelena plošča",

  /* The axis legend at the bottom left of both 3D views (a canvas): its name for screen readers and its tooltip. The
   * balls carry KiCad's axis letters X, Y, Z (not translated). */
  "axes.label": "Osi: kliknite kroglico, da pogledate vzdolž nje (od zgoraj, od spodaj, od spredaj, od zadaj, z leve, z desne)",
  "axes.title": "Kliknite kroglico: pogled vzdolž te osi",
} satisfies Translation<"model3d", "sl">;
