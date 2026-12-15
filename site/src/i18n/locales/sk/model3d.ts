/** Namespace `model3d`, Slovak (slovenčina). Translated from ../../locales/en/model3d.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The 3D tab's model view, the Customise drawer, the looks' names, the axis legend. Kept as they are: KiCad, WebGL, F
 * and Esc (keys), mil, "3D", the look codes (L2-PB-E0-…), colour values (#E9C577). The buttons "Upraviť",
 * "3D vykreslenie" and "fotografie" arrive as params where a sentence names them: quoted „…“. */
export default {
  noModel: "V tomto zostavení nie je 3D model.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "3D model dosky {board}",

  /* The toolbar: the camera's three views (a button group; lower case) ... */
  "view.label": "Pohľad",
  "view.top": "zhora",
  "view.bottom": "zdola",
  "view.iso": "pod uhlom",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Povrch dosky",
  "surface.render": "3D vykreslenie",
  "surface.photo": "fotografie",
  /* ... a checkbox: the parts shown ... */
  parts: "súčiastky",
  /* ... and the help. F: the key. */
  keys: "Ťahanie = otáčanie, ťahanie pravým tlačidlom / dvoma prstami = posun, koliesko / stiahnutie prstov = zoom; kliknite na súčiastku; F = celá obrazovka.",
  /* Phones load the model on a tap; {size}: common:size.* (1,4 MB). */
  gate: "Načítať 3D model ({size})",
  /* The status line over the view. {size}: common:size.*; {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "Tento prehliadač nemá WebGL: dosku ukazujú vykreslenia na karte Prehľad.",
  "status.model": "Načítava sa model ({size})...",
  "status.surface": "Načítava sa povrch dosky...",
  "status.photos": "Načítavajú sa fotografie...",
  "status.surfaceFailed": "Povrch dosky sa nepodarilo načítať.",
  "status.modelFailed": "Model sa nepodarilo načítať: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Zavrieť",
  /* Under the view. {render}, {photos}: the surface buttons (surface.render, surface.photo); {customise}: the
   * Customise button (customise.button). */
  note:
    "Vlastný 3D export KiCadu: doska, jej meď a modely súčiastok (štandardné súčiastky z knižnice KiCad; čip senzora, uzávierka a konektory sú vlastné modely autora). „{render}“ maľuje na dosku kresbu z KiCadu (každú dosku v jej predvolenom vzhľade; „{customise}“ mení svetlá a farby); „{photos}“ na ňu kladie zarovnané fotografie originálu tak, ako sú.",

  /* The Customise button (it opens the drawer): its text, its tooltip, and the dot after it when the look differs from
   * the board's default (said to screen readers). */
  "customise.button": "Upraviť",
  "customise.title": "Upraviť 3D vykreslenie",
  "customise.titleChanged": "Upraviť 3D vykreslenie (zmenené oproti predvolenému vzhľadu tejto dosky)",
  "customise.changed": "(zmenené)",
  /* The drawer: its heading (also its name for screen readers: customise.title), its close button (Esc: the key). */
  "drawer.close": "Zavrieť panel úprav",
  "drawer.closeTitle": "Zavrieť (Esc)",
  /* "Začať od": a list of whole looks; "Vaše nastavenia" while the look is none of them. */
  "drawer.start": "Začať od",
  "drawer.yours": "Vaše nastavenia",
  "start.default": "Predvolený vzhľad tejto dosky",
  "start.outline": "S tenkým obrysom",
  "start.orthographic": "Ortografická kamera (ako vykreslenia KiCadu)",
  /* Only on the dev server. */
  "start.old": "Starý vzhľad (len vývojový web)",
  /* Three lists: the lighting, the colours (a palette), the outline round the copper. The lighting names agree with
   * "osvetlenie" (neuter). */
  "field.lighting": "Osvetlenie",
  "field.palette": "Farby",
  "field.edge": "Obrys",
  "rig.L2": "Mäkké matné",
  "rig.L1": "Bez tieňovania (presné farby)",
  "rig.L3": "Saténové",
  "rig.L0": "Štúdiové (lesklé, s odleskami)",
  "pal.PB": "Modrá (predvolená pre modré dosky)",
  "pal.PG": "Zelená (predvolená pre zelené dosky)",
  "pal.P1": "Namerané farby tejto dosky",
  "pal.P2": "Referenčné farby",
  "pal.P3": "Farby KiCadu",
  "edge.none": "Žiadny",
  "edge.thin": "Tenký tmavý obrys",
  "edge.soft": "Mäkký tieň",
  /* The sliders (their value is shown beside them). */
  "slider.light": "Svetlo",
  "slider.contrast": "Kontrast",
  "slider.gloss": "Lesk",
  "slider.partsLight": "Svetlosť súčiastok",
  "slider.partsGloss": "Lesk súčiastok",
  "slider.fov": "Zorné pole",
  "slider.outlineWidth": "Šírka obrysu",
  /* The contrast's value: off (a copper colour set by hand), or automatic with the ratio in effect ({ratio}: 1,98). */
  "contrast.off": "vyp.",
  "contrast.auto": "autom. {ratio}",
  /* The sliders' tooltips. "Farby nižšie": the drawer's Colours section (colours.summary). */
  "contrast.offTitle": "Vypnuté: farba medi je nastavená ručne (Farby nižšie)",
  "contrast.title": "O koľko je meď pod maskou svetlejšia než holá maska (0 = automaticky)",
  "gloss.title": "Lesk masky (mäkké matné a saténové osvetlenie)",
  "partsLight.title": "Aké svetlé sú súčiastky vedľa dosky",
  "partsGloss.title":
    "Aké lesklé sú súčiastky: ich plastové telá, kovové vývody a cievka spolu (0 = úplne matné, 1 = ako modely prichádzajú, viac = lesklejšie)",
  "fov.title": "Perspektíva kamery: od ortografickej (žiadna, ako vykreslenia KiCadu) po široký uhol; doska si na obrazovke zachováva veľkosť",
  /* The field of view's value at 0 (a narrow column: a soft hyphen, U+00AD, lets it break after "orto"). Other values
   * are degrees (45°). */
  "fov.ortho": "orto­grafické",
  /* {w}: the outline's width (4,0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Farby",
  "colour.cu": "meď pod maskou",
  "colour.ba": "holá maska",
  "colour.ed": "obrys",
  "colour.pa": "plôšky / povrch",
  "colour.si": "potlač",
  "colour.sd": "bok dosky",
  "colour.bg": "pozadie",
  "colour.cm": "cievka",
  /* ... the hex field's name for screen readers ({name}: the colour's name above) ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "vrátiť",
  "colour.resetTitle": "späť na {colour}",
  /* ... else what the colour is: the board's default, or the look's own (with tooltips), or no coil on this board. */
  "colour.default": "predvolená",
  "colour.defaultTitle": "predvolená farba tejto dosky",
  "colour.auto": "autom.",
  "colour.autoTitle": "vlastná farba vzhľadu",
  "colour.noCoil": "tu bez cievky",
  /* With the photos shown. {render}: the "3D vykreslenie" button (surface.render). */
  "drawer.photosNote": "Tieto nastavenia menia „{render}“; fotografie sa zobrazujú tak, ako sú.",
  /* The drawer's foot: copy this view's link (and what happened), back to the board's default, keep the look on this
   * device for every board. */
  "drawer.copy": "kopírovať odkaz",
  "drawer.copied": "odkaz skopírovaný",
  "drawer.copyBlocked": "kopírovanie zablokované",
  "drawer.reset": "obnoviť predvolené",
  "drawer.everyBoard": "použiť pre všetky dosky",
  "drawer.everyBoardTitle": "Zachovať tento vzhľad na tomto zariadení pre všetky dosky, kým ho nevypnete alebo neobnovíte predvolené",
  /* The look's code: "vzhľad" then the code (<code/>: the code itself, kept as it is); its tooltip with the board's
   * default code ({look}). */
  "drawer.lookCode": "vzhľad <code/>",
  "drawer.defaultTitle": "Predvolený pre túto dosku: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: modrá doska",
  "drawer.green": "{board}: zelená doska",

  /* The axis legend at the bottom left of both 3D views (a canvas): its name for screen readers and its tooltip. The
   * balls carry KiCad's axis letters X, Y, Z (not translated). */
  "axes.label": "Osi: kliknite na guľôčku a pozrite sa pozdĺž nej (zhora, zdola, spredu, zozadu, zľava, sprava)",
  "axes.title": "Kliknite na guľôčku: pohľad pozdĺž tejto osi",
} satisfies Translation<"model3d", "sk">;
