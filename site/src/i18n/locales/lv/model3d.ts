/**
 * Namespace `model3d`, Latviešu (lv). Translated from ../../locales/en/model3d.ts (its comments kept): the 3D tab's
 * model view, the Customise drawer, the looks' names, the axis legend. Kept as they are: KiCad, WebGL, F and Esc, mil,
 * "3D", the look codes, colour values. The button words in a sentence arrive as params and are quoted („…“).
 */
import type { Translation } from "../../types";

export default {
  noModel: "Šajā būvējumā nav 3D modeļa.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "{board} 3D modelis",

  /* The toolbar: the camera's three views (a button group; lower case) ... */
  "view.label": "Skats",
  "view.top": "augša",
  "view.bottom": "apakša",
  "view.iso": "slīpi",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Plates virsma",
  "surface.render": "3D renderējums",
  "surface.photo": "fotogrāfijas",
  /* ... a checkbox: the parts shown ... */
  parts: "komponenti",
  /* ... and the help. F: the key. */
  keys: "Vilkt = griezt, vilkt ar labo pogu / divi pirksti = pārvietot, ritenītis / savilkšana = tālummaiņa; noklikšķiniet uz komponenta; F = pilnekrāna režīms.",
  /* Phones load the model on a tap; {size}: common:size.* (1,4 MB). */
  gate: "Ielādēt 3D modeli ({size})",
  /* The status line over the view. {size}: common:size.*; {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "Šī pārlūkprogramma neatbalsta WebGL: plati rāda cilnes „Pārskats“ renderējumi.",
  "status.model": "Ielādē modeli ({size})...",
  "status.surface": "Ielādē plates virsmu...",
  "status.photos": "Ielādē fotogrāfijas...",
  "status.surfaceFailed": "Neizdevās ielādēt plates virsmu.",
  "status.modelFailed": "Neizdevās ielādēt modeli: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Aizvērt",
  /* Under the view. {render}, {photos}: the surface buttons; {customise}: the Customise button. */
  note: "Paša KiCad 3D eksports: plate, tās varš un komponentu modeļi (standarta komponenti no KiCad bibliotēkas; sensora kristāls, aizslēgs un savienotāji ir paša autora modeļi). „{render}“ uzklāj platei KiCad zīmējumu (katra plate savā noklusējuma izskatā; „{customise}“ maina apgaismojumu un krāsas); „{photos}“ uzklāj tai salāgotās oriģināla fotogrāfijas tādas, kādas tās ir.",

  /* The Customise button (it opens the drawer): its text, its tooltip, and the mark after it when the look differs
   * from the board's default (said to screen readers). */
  "customise.button": "Pielāgot",
  "customise.title": "Pielāgot 3D renderējumu",
  "customise.titleChanged": "Pielāgot 3D renderējumu (mainīts salīdzinājumā ar šīs plates noklusējumu)",
  "customise.changed": "(mainīts)",
  /* The drawer: its close button (Esc: the key). */
  "drawer.close": "Aizvērt pielāgošanas paneli",
  "drawer.closeTitle": "Aizvērt (Esc)",
  /* "Start from": a list of whole looks; "Your settings" while the look is none of them. */
  "drawer.start": "Sākt no",
  "drawer.yours": "Jūsu iestatījumi",
  "start.default": "Šīs plates noklusējums",
  "start.outline": "Ar plānu kontūru",
  "start.orthographic": "Ortogonālā kamera (kā KiCad)",
  /* Only on the dev server. */
  "start.old": "Vecais izskats (tikai izstrādes vietnē)",
  /* Three lists: the lighting, the colours (a palette), the outline round the copper. */
  "field.lighting": "Apgaismojums",
  "field.palette": "Krāsas",
  "field.edge": "Kontūra",
  "rig.L2": "Mīksts matēts",
  "rig.L1": "Bez apgaismojuma (precīzas krāsas)",
  "rig.L3": "Satīns",
  "rig.L0": "Studija (spīdīgs, atspulgi)",
  "pal.PB": "Zila (zilo plašu noklusējums)",
  "pal.PG": "Zaļa (zaļo plašu noklusējums)",
  "pal.P1": "Šīs plates izmērītās krāsas",
  "pal.P2": "Atsauces krāsas",
  "pal.P3": "KiCad krāsas",
  "edge.none": "Nav",
  "edge.thin": "Plāna tumša kontūra",
  "edge.soft": "Mīksta ēna",
  /* The sliders (their value is shown beside them). */
  "slider.light": "Gaisma",
  "slider.contrast": "Kontrasts",
  "slider.gloss": "Spīdums",
  "slider.partsLight": "Komponentu gaišums",
  "slider.partsGloss": "Komponentu spīdums",
  "slider.fov": "Redzes lauks",
  "slider.outlineWidth": "Kontūras platums",
  /* The contrast's value: off (a copper colour set by hand), or auto with the ratio in effect ({ratio}: 1,98). */
  "contrast.off": "izsl.",
  "contrast.auto": "auto {ratio}",
  /* The sliders' tooltips. "Krāsas zemāk": the drawer's Colours section (colours.summary). */
  "contrast.offTitle": "Izslēgts: vara krāsa iestatīta manuāli (Krāsas zemāk)",
  "contrast.title": "Cik daudz gaišāks ir varš zem maskas nekā tukša maska (0 = auto)",
  "gloss.title": "Maskas spīdums (mīksta matēta un satīna apgaismojumā)",
  "partsLight.title": "Cik gaiši ir komponenti salīdzinājumā ar plati",
  "partsGloss.title":
    "Cik spīdīgi ir komponenti: to plastmasas korpusi, metāla izvadi un spole kopā (0 = pilnīgi matēti, 1 = kā modeļos, vairāk = spīdīgāki)",
  "fov.title":
    "Kameras perspektīva: no ortogonālās (bez perspektīvas, kā KiCad renderējumi) līdz platleņķim; plates izmērs ekrānā nemainās",
  /* The field of view's value at 0 (a narrow column: a soft hyphen, U+00AD, lets the word break). */
  "fov.ortho": "orto­gonāla",
  /* {w}: the outline's width (4,0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Krāsas",
  "colour.cu": "varš zem maskas",
  "colour.ba": "tukša maska",
  "colour.ed": "kontūra",
  "colour.pa": "kontaktlaukumi / pārklājums",
  "colour.si": "zīdspiedums",
  "colour.sd": "plates mala",
  "colour.bg": "fons",
  "colour.cm": "spole",
  /* ... the hex field's name for screen readers ({name}: the colour's name above) ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "atiestatīt",
  "colour.resetTitle": "atpakaļ uz {colour}",
  /* ... else what the colour is: the board's default, or the look's own (with tooltips), or no coil on this board. */
  "colour.default": "noklusējums",
  "colour.defaultTitle": "šīs plates noklusējuma krāsa",
  "colour.auto": "auto",
  "colour.autoTitle": "paša izskata krāsa",
  "colour.noCoil": "šeit nav spoles",
  /* With the photos shown. {render}: the "3D renderējums" button (surface.render). */
  "drawer.photosNote": "Šie iestatījumi maina „{render}“; fotogrāfijas rādītas tādas, kādas tās ir.",
  /* The drawer's foot: copy this view's link (and what happened), back to the board's default, keep the look on this
   * device for every board. */
  "drawer.copy": "kopēt saiti",
  "drawer.copied": "saite nokopēta",
  "drawer.copyBlocked": "kopēšana bloķēta",
  "drawer.reset": "atjaunot noklusējumu",
  "drawer.everyBoard": "lietot visām platēm",
  "drawer.everyBoardTitle": "Paturēt šo izskatu šajā ierīcē visām platēm, līdz tas tiek izslēgts vai atiestatīts",
  /* The look's code: "izskats" then the code (<code/>: the code itself); its tooltip with the board's default code. */
  "drawer.lookCode": "izskats <code/>",
  "drawer.defaultTitle": "Šīs plates noklusējums: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: zila plate",
  "drawer.green": "{board}: zaļa plate",

  /* The axis legend at the bottom left of both 3D views: its name for screen readers and its tooltip. */
  "axes.label": "Asis: noklikšķiniet uz lodītes, lai skatītos gar to (augša, apakša, priekša, aizmugure, kreisā puse, labā puse)",
  "axes.title": "Noklikšķiniet uz lodītes: skats gar šo asi",
} satisfies Translation<"model3d", "lv">;
