/**
 * Namespace `model3d`, Lietuvių (lt). Translated from ../../locales/en/model3d.ts (its comments kept): the 3D tab's
 * model view, the Customise drawer, the looks' names, the axis legend. Kept as they are: KiCad, WebGL, F and Esc, mil,
 * "3D", the look codes, colour values. The button words in a sentence arrive as params and are quoted („…“).
 */
import type { Translation } from "../../types";

export default {
  noModel: "Šioje versijoje 3D modelio nėra.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "{board} 3D modelis",

  /* The toolbar: the camera's three views (a button group; lower case) ... */
  "view.label": "Vaizdas",
  "view.top": "viršus",
  "view.bottom": "apačia",
  "view.iso": "kampu",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Plokštės paviršius",
  "surface.render": "3D atvaizdas",
  "surface.photo": "nuotraukos",
  /* ... a checkbox: the parts shown ... */
  parts: "komponentai",
  /* ... and the help. F: the key. */
  keys: "Vilkimas = sukti, dešinysis vilkimas / du pirštai = slinkti, ratukas / suspaudimas = mastelis; spustelėkite komponentą; F = visas ekranas.",
  /* Phones load the model on a tap; {size}: common:size.* (1,4 MB). */
  gate: "Įkelti 3D modelį ({size})",
  /* The status line over the view. {size}: common:size.*; {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "Ši naršyklė nepalaiko WebGL: plokštę rodo skirtuko „Apžvalga“ atvaizdai.",
  "status.model": "Įkeliamas modelis ({size})...",
  "status.surface": "Įkeliamas plokštės paviršius...",
  "status.photos": "Įkeliamos nuotraukos...",
  "status.surfaceFailed": "Nepavyko įkelti plokštės paviršiaus.",
  "status.modelFailed": "Nepavyko įkelti modelio: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Uždaryti",
  /* Under the view. {render}, {photos}: the surface buttons; {customise}: the Customise button. */
  note: "Paties KiCad 3D eksportas: plokštė, jos varis ir komponentų modeliai (standartiniai komponentai iš KiCad bibliotekos; jutiklio kristalas, užraktas ir jungtys – paties autoriaus modeliai). „{render}“ uždeda KiCad piešinį ant plokštės (kiekviena plokštė su numatytąja išvaizda; „{customise}“ keičia apšvietimą ir spalvas); „{photos}“ uždeda ant jos sulygiuotas originalo nuotraukas, tokias, kokios yra.",

  /* The Customise button (it opens the drawer): its text, its tooltip, and the mark after it when the look differs
   * from the board's default (said to screen readers). */
  "customise.button": "Tinkinti",
  "customise.title": "Tinkinti 3D atvaizdą",
  "customise.titleChanged": "Tinkinti 3D atvaizdą (pakeista, palyginti su numatytąja šios plokštės išvaizda)",
  "customise.changed": "(pakeista)",
  /* The drawer: its close button (Esc: the key). */
  "drawer.close": "Uždaryti tinkinimo skydelį",
  "drawer.closeTitle": "Uždaryti (Esc)",
  /* "Start from": a list of whole looks; "Your settings" while the look is none of them. */
  "drawer.start": "Pradėti nuo",
  "drawer.yours": "Jūsų nustatymai",
  "start.default": "Numatytoji šios plokštės išvaizda",
  "start.outline": "Su plonu kontūru",
  "start.orthographic": "Stačiakampė kamera (kaip KiCad)",
  /* Only on the dev server. */
  "start.old": "Senoji išvaizda (tik kūrimo svetainėje)",
  /* Three lists: the lighting, the colours (a palette), the outline round the copper. */
  "field.lighting": "Apšvietimas",
  "field.palette": "Spalvos",
  "field.edge": "Kontūras",
  "rig.L2": "Minkštas matinis",
  "rig.L1": "Be apšvietimo (tikslios spalvos)",
  "rig.L3": "Satinas",
  "rig.L0": "Studija (blizgus, atspindžiai)",
  "pal.PB": "Mėlyna (mėlynų plokščių numatytoji)",
  "pal.PG": "Žalia (žalių plokščių numatytoji)",
  "pal.P1": "Išmatuotos šios plokštės spalvos",
  "pal.P2": "Etaloninės spalvos",
  "pal.P3": "KiCad spalvos",
  "edge.none": "Nėra",
  "edge.thin": "Plonas tamsus kontūras",
  "edge.soft": "Minkštas šešėlis",
  /* The sliders (their value is shown beside them). */
  "slider.light": "Šviesa",
  "slider.contrast": "Kontrastas",
  "slider.gloss": "Blizgesys",
  "slider.partsLight": "Komponentų šviesumas",
  "slider.partsGloss": "Komponentų blizgesys",
  "slider.fov": "Matymo laukas",
  "slider.outlineWidth": "Kontūro plotis",
  /* The contrast's value: off (a copper colour set by hand), or auto with the ratio in effect ({ratio}: 1,98). */
  "contrast.off": "išj.",
  "contrast.auto": "auto {ratio}",
  /* The sliders' tooltips. "Spalvos žemiau": the drawer's Colours section (colours.summary). */
  "contrast.offTitle": "Išjungta: vario spalva nustatyta rankiniu būdu (Spalvos žemiau)",
  "contrast.title": "Kiek varis po kauke šviesesnis už pliką kaukę (0 = auto)",
  "gloss.title": "Kaukės blizgesys (minkšto matinio ir satino apšvietime)",
  "partsLight.title": "Kokie šviesūs komponentai, palyginti su plokšte",
  "partsGloss.title":
    "Kokie blizgūs komponentai: jų plastikiniai korpusai, metaliniai išvadai ir ritė kartu (0 = visiškai matiniai, 1 = kaip modeliuose, daugiau = blizgesni)",
  "fov.title":
    "Kameros perspektyva: nuo stačiakampės projekcijos (be perspektyvos, kaip KiCad atvaizdai) iki plataus kampo; plokštės dydis ekrane nesikeičia",
  /* The field of view's value at 0 (a narrow column: a soft hyphen, U+00AD, lets the word break). */
  "fov.ortho": "stačia­kampė",
  /* {w}: the outline's width (4,0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Spalvos",
  "colour.cu": "varis po kauke",
  "colour.ba": "plika kaukė",
  "colour.ed": "kontūras",
  "colour.pa": "aikštelės / danga",
  "colour.si": "šilkografija",
  "colour.sd": "plokštės šonas",
  "colour.bg": "fonas",
  "colour.cm": "ritė",
  /* ... the hex field's name for screen readers ({name}: the colour's name above) ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "atstatyti",
  "colour.resetTitle": "grąžinti {colour}",
  /* ... else what the colour is: the board's default, or the look's own (with tooltips), or no coil on this board. */
  "colour.default": "numatytoji",
  "colour.defaultTitle": "numatytoji šios plokštės spalva",
  "colour.auto": "auto",
  "colour.autoTitle": "pačios išvaizdos spalva",
  "colour.noCoil": "čia nėra ritės",
  /* With the photos shown. {render}: the "3D atvaizdas" button (surface.render). */
  "drawer.photosNote": "Šie nustatymai keičia „{render}“; nuotraukos rodomos tokios, kokios yra.",
  /* The drawer's foot: copy this view's link (and what happened), back to the board's default, keep the look on this
   * device for every board. */
  "drawer.copy": "kopijuoti nuorodą",
  "drawer.copied": "nuoroda nukopijuota",
  "drawer.copyBlocked": "kopijuoti neleidžiama",
  "drawer.reset": "atstatyti numatytąją",
  "drawer.everyBoard": "taikyti visoms plokštėms",
  "drawer.everyBoardTitle": "Išlaikyti šią išvaizdą šiame įrenginyje visoms plokštėms, kol bus išjungta arba atstatyta",
  /* The look's code: "išvaizda" then the code (<code/>: the code itself); its tooltip with the board's default code. */
  "drawer.lookCode": "išvaizda <code/>",
  "drawer.defaultTitle": "Šios plokštės numatytoji: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: mėlyna plokštė",
  "drawer.green": "{board}: žalia plokštė",

  /* The axis legend at the bottom left of both 3D views: its name for screen readers and its tooltip. */
  "axes.label": "Ašys: spustelėkite rutuliuką, kad žiūrėtumėte išilgai jo (viršus, apačia, priekis, galas, kairė, dešinė)",
  "axes.title": "Spustelėkite rutuliuką: žiūrėti išilgai tos ašies",
} satisfies Translation<"model3d", "lt">;
