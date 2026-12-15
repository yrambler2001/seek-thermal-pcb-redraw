/**
 * Namespace `model3d`, eesti. Translated from ../../locales/en/model3d.ts (keep its comments' meaning; you may
 * translate them): the 3D tab's model view, the Customise drawer, the looks' names, the axis legend. Keep as they are:
 * KiCad, WebGL, F and Esc (keys), mil, "3D", the look codes, colour values. "Kohanda", "3D-renderdus" and "fotod" are
 * this view's buttons: a sentence that names them gets them as params.
 */
import type { Translation } from "../../types";

export default {
  noModel: "Selles järgus pole 3D-mudelit.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "Plaadi {board} 3D-mudel",

  /* The toolbar: the camera's three views (a button group) ... */
  "view.label": "Vaade",
  "view.top": "pealt",
  "view.bottom": "alt",
  "view.iso": "nurga alt",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Plaadi pind",
  "surface.render": "3D-renderdus",
  "surface.photo": "fotod",
  /* ... a checkbox: the parts shown ... */
  parts: "komponendid",
  /* ... and the help. F: the key. */
  keys: "Lohistamine = pööramine, paremklahviga lohistamine / kaks sõrme = nihutamine, ratas / näpistus = suum; klõpsake komponendil; F = täisekraan.",
  /* Phones load the model on a tap; {size}: common:size.* (1,4 MB). */
  gate: "Laadi 3D-mudel ({size})",
  /* The status line over the view. {size}: common:size.*; {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "Selles brauseris pole WebGL-i: plaati näitavad ülevaate renderdused.",
  "status.model": "Mudeli laadimine ({size})...",
  "status.surface": "Plaadi pinna laadimine...",
  "status.photos": "Fotode laadimine...",
  "status.surfaceFailed": "Plaadi pinda ei õnnestunud laadida.",
  "status.modelFailed": "Mudelit ei õnnestunud laadida: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Sulge",
  /* Under the view. {render}, {photos}: the surface buttons; {customise}: the Customise button. */
  note:
    "KiCadi enda 3D-eksport: plaat, selle vask ja komponentide mudelid (standardkomponendid KiCadi teegist; andurikristall, katik ja pistikud on autori enda mudelid). „{render}“ maalib KiCadi joonise plaadile (iga plaat oma vaikimisi välimuses; „{customise}“ muudab valgust ja värve); „{photos}“ paneb plaadile originaali joondatud fotod muutmata kujul.",

  /* The Customise button: its text, its tooltip, and the dot after it when the look differs from the board's default
   * (said to screen readers). */
  "customise.button": "Kohanda",
  "customise.title": "Kohanda 3D-renderdust",
  "customise.titleChanged": "Kohanda 3D-renderdust (erineb selle plaadi vaikimisi välimusest)",
  "customise.changed": "(muudetud)",
  /* The drawer: its close button (Esc: the key). */
  "drawer.close": "Sulge kohandamispaneel",
  "drawer.closeTitle": "Sulge (Esc)",
  /* "Start from": a list of whole looks; "Your settings" while the look is none of them. */
  "drawer.start": "Lähtealus",
  "drawer.yours": "Teie sätted",
  "start.default": "Selle plaadi vaikimisi välimus",
  "start.outline": "Õhukese kontuuriga",
  "start.orthographic": "Ortograafiline kaamera (nagu KiCadis)",
  /* Only on the dev server. */
  "start.old": "Vana välimus (ainult arendussaidil)",
  /* Three lists: the lighting, the colours (a palette), the outline round the copper. */
  "field.lighting": "Valgustus",
  "field.palette": "Värvid",
  "field.edge": "Kontuur",
  "rig.L2": "Pehme matt",
  "rig.L1": "Valgustamata (täpsed värvid)",
  "rig.L3": "Satiin",
  "rig.L0": "Stuudio (läikiv, peegeldused)",
  "pal.PB": "Sinine (siniste plaatide vaikimisi)",
  "pal.PG": "Roheline (roheliste plaatide vaikimisi)",
  "pal.P1": "Selle plaadi mõõdetud värvid",
  "pal.P2": "Võrdlusvärvid",
  "pal.P3": "KiCadi värvid",
  "edge.none": "Puudub",
  "edge.thin": "Õhuke tume kontuur",
  "edge.soft": "Pehme vari",
  /* The sliders (their value is shown beside them). */
  "slider.light": "Valgus",
  "slider.contrast": "Kontrast",
  "slider.gloss": "Läige",
  "slider.partsLight": "Komponentide heledus",
  "slider.partsGloss": "Komponentide läige",
  "slider.fov": "Vaateväli",
  "slider.outlineWidth": "Kontuuri laius",
  /* The contrast's value: off (a copper colour set by hand), or auto with the ratio in effect ({ratio}: 1,98). */
  "contrast.off": "väljas",
  "contrast.auto": "auto {ratio}",
  /* The sliders' tooltips. "Värvid allpool": the drawer's Colours section (colours.summary). */
  "contrast.offTitle": "Väljas: vase värv on käsitsi määratud (Värvid allpool)",
  "contrast.title": "Kui palju heledam on maski all olev vask paljast maskist (0 = auto)",
  "gloss.title": "Maski läige (valgustus „Pehme matt“ ja „Satiin“)",
  "partsLight.title": "Kui heledad on komponendid plaadi kõrval",
  "partsGloss.title":
    "Kui läikivad on komponendid: nende plastkorpused, metallviigud ja mähis koos (0 = täiesti matt, 1 = nagu mudelid on, suurem = läikivam)",
  "fov.title":
    "Kaamera perspektiiv: ortograafilisest (perspektiivita, nagu KiCadi renderdused) kuni lainurgani; plaat säilitab ekraanil oma suuruse",
  /* The field of view's value at 0 (a narrow column: a soft hyphen, U+00AD, lets the word break). Other values are
   * degrees (45°). */
  "fov.ortho": "orto­graafiline",
  /* {w}: the outline's width (4,0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Värvid",
  "colour.cu": "vask maski all",
  "colour.ba": "paljas mask",
  "colour.ed": "kontuur",
  "colour.pa": "kontaktpadjad / viimistlus",
  "colour.si": "siiditrükk",
  "colour.sd": "plaadi serv",
  "colour.bg": "taust",
  "colour.cm": "mähis",
  /* ... the hex field's name for screen readers ({name}: the colour's name above) ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "lähtesta",
  "colour.resetTitle": "tagasi värvile {colour}",
  /* ... else what the colour is: the board's default, or the look's own (with tooltips), or no coil on this board. */
  "colour.default": "vaikimisi",
  "colour.defaultTitle": "selle plaadi vaikevärv",
  "colour.auto": "auto",
  "colour.autoTitle": "välimuse enda värv",
  "colour.noCoil": "siin mähist pole",
  /* With the photos shown. {render}: the "3D-renderdus" button (surface.render). */
  "drawer.photosNote": "Need sätted kehtivad valikule „{render}“; fotosid näidatakse muutmata kujul.",
  /* The drawer's foot: copy this view's link (and what happened), back to the board's default, keep the look on this
   * device for every board. */
  "drawer.copy": "kopeeri link",
  "drawer.copied": "link kopeeritud",
  "drawer.copyBlocked": "kopeerimine blokeeritud",
  "drawer.reset": "taasta vaikesätted",
  "drawer.everyBoard": "rakenda kõigile plaatidele",
  "drawer.everyBoardTitle":
    "Hoia see välimus selles seadmes kõigi plaatide jaoks, kuni see välja lülitatakse või lähtestatakse",
  /* The look's code: "välimus" then the code (<code/>: the code itself, kept as it is); its tooltip with the board's
   * default code ({look}). */
  "drawer.lookCode": "välimus <code/>",
  "drawer.defaultTitle": "Selle plaadi vaikimisi välimus: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: sinine plaat",
  "drawer.green": "{board}: roheline plaat",

  /* The axis legend at the bottom left of both 3D views: its name for screen readers and its tooltip. */
  "axes.label":
    "Teljed: klõpsake kuulil, et vaadata piki seda telge (pealt, alt, eest, tagant, vasakult, paremalt)",
  "axes.title": "Klõpsake kuulil: vaade piki seda telge",
} satisfies Translation<"model3d", "et">;
