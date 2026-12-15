/**
 * Namespace `model3d`, magyar. Translated from ../../locales/en/model3d.ts (keep its comments' meaning; you may
 * translate them): the 3D tab's model view, the Customise drawer, the looks' names, the axis legend. Keep as they are:
 * KiCad, WebGL, F and Esc (keys), mil, "3D", the look codes, colour values. "Testreszabás", "3D-renderkép" and
 * "fényképek" are this view's buttons: a sentence that names them gets them as params (all three start with a
 * consonant sound, so "a" before them).
 */
import type { Translation } from "../../types";

export default {
  noModel: "Ebben a változatban nincs 3D-modell.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "3D-modell: {board}",

  /* The toolbar: the camera's three views (a button group) ... */
  "view.label": "Nézet",
  "view.top": "felül",
  "view.bottom": "alul",
  "view.iso": "ferde",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Panelfelület",
  "surface.render": "3D-renderkép",
  "surface.photo": "fényképek",
  /* ... a checkbox: the parts shown ... */
  parts: "alkatrészek",
  /* ... and the help. F: the key. */
  keys: "Húzás = forgatás, jobb gombos húzás / két ujj = mozgatás, görgő / csippentés = nagyítás; kattintson egy alkatrészre; F = teljes képernyő.",
  /* Phones load the model on a tap; {size}: common:size.* (1,4 MB). */
  gate: "A 3D-modell betöltése ({size})",
  /* The status line over the view. {size}: common:size.*; {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "Ebben a böngészőben nincs WebGL: az áttekintés renderképei mutatják a panelt.",
  "status.model": "A modell betöltése ({size})...",
  "status.surface": "A panelfelület betöltése...",
  "status.photos": "A fényképek betöltése...",
  "status.surfaceFailed": "Nem sikerült betölteni a panelfelületet.",
  "status.modelFailed": "Nem sikerült betölteni a modellt: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Bezárás",
  /* Under the view. {render}, {photos}: the surface buttons; {customise}: the Customise button. */
  note:
    "A KiCad saját 3D-exportja: a panel, a reze és az alkatrészek modelljei (szabványos alkatrészek a KiCad-könyvtárból; az érzékelőlapka, a zárszerkezet és a csatlakozók a szerző saját modelljei). A „{render}” a KiCad rajzát festi a panelre (minden panelt az alapértelmezett megjelenésében; a „{customise}” a fényeket és a színeket módosítja); a „{photos}” az eredeti igazított fényképeit teszi rá, változatlanul.",

  /* The Customise button: its text, its tooltip, and the dot after it when the look differs from the board's default
   * (said to screen readers). */
  "customise.button": "Testreszabás",
  "customise.title": "A 3D-renderkép testreszabása",
  "customise.titleChanged": "A 3D-renderkép testreszabása (eltér a panel alapértelmezésétől)",
  "customise.changed": "(módosítva)",
  /* The drawer: its close button (Esc: the key). */
  "drawer.close": "A testreszabási panel bezárása",
  "drawer.closeTitle": "Bezárás (Esc)",
  /* "Start from": a list of whole looks; "Your settings" while the look is none of them. */
  "drawer.start": "Kiindulás",
  "drawer.yours": "Saját beállítások",
  "start.default": "A panel alapértelmezése",
  "start.outline": "Vékony körvonallal",
  "start.orthographic": "Ortografikus kamera (mint a KiCadben)",
  /* Only on the dev server. */
  "start.old": "Régi megjelenés (fejlesztői webhelyen)",
  /* Three lists: the lighting, the colours (a palette), the outline round the copper. */
  "field.lighting": "Világítás",
  "field.palette": "Színek",
  "field.edge": "Körvonal",
  "rig.L2": "Lágy matt",
  "rig.L1": "Megvilágítás nélkül (pontos színek)",
  "rig.L3": "Szatén",
  "rig.L0": "Stúdió (fényes, tükröződések)",
  "pal.PB": "Kék (a kék panelek alapértelmezése)",
  "pal.PG": "Zöld (a zöld panelek alapértelmezése)",
  "pal.P1": "A panel mért színei",
  "pal.P2": "Referenciaszínek",
  "pal.P3": "KiCad-színek",
  "edge.none": "Nincs",
  "edge.thin": "Vékony sötét körvonal",
  "edge.soft": "Lágy árnyék",
  /* The sliders (their value is shown beside them). */
  "slider.light": "Fény",
  "slider.contrast": "Kontraszt",
  "slider.gloss": "Fényesség",
  "slider.partsLight": "Alkatrészek világossága",
  "slider.partsGloss": "Alkatrészek fényessége",
  "slider.fov": "Látószög",
  "slider.outlineWidth": "Körvonal vastagsága",
  /* The contrast's value: off (a copper colour set by hand), or auto with the ratio in effect ({ratio}: 1,98). */
  "contrast.off": "ki",
  "contrast.auto": "auto {ratio}",
  /* The sliders' tooltips. "lent: Színek": the drawer's Colours section (colours.summary). */
  "contrast.offTitle": "Ki: a réz színe kézzel van beállítva (lent: Színek)",
  "contrast.title": "Mennyivel világosabb a maszk alatti réz a csupasz maszknál (0 = auto)",
  "gloss.title": "A maszk csillogása (a „Lágy matt” és a „Szatén” világításnál)",
  "partsLight.title": "Mennyire világosak az alkatrészek a panel mellett",
  "partsGloss.title":
    "Mennyire fényesek az alkatrészek: a műanyag tokjuk, a fém lábaik és a tekercs együtt (0 = teljesen matt, 1 = ahogy a modellek érkeznek, nagyobb = fényesebb)",
  "fov.title":
    "A kamera perspektívája: ortografikustól (perspektíva nélkül, mint a KiCad renderképei) a nagy látószögig; a panel mérete a képernyőn nem változik",
  /* The field of view's value at 0 (a narrow column: a soft hyphen, U+00AD, lets the word break). Other values are
   * degrees (45°). */
  "fov.ortho": "orto­grafikus",
  /* {w}: the outline's width (4,0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Színek",
  "colour.cu": "réz a maszk alatt",
  "colour.ba": "csupasz maszk",
  "colour.ed": "körvonal",
  "colour.pa": "forrszemek / felület",
  "colour.si": "szitanyomat",
  "colour.sd": "panel széle",
  "colour.bg": "háttér",
  "colour.cm": "tekercs",
  /* ... the hex field's name for screen readers ({name}: the colour's name above) ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "vissza",
  "colour.resetTitle": "vissza erre: {colour}",
  /* ... else what the colour is: the board's default, or the look's own (with tooltips), or no coil on this board. */
  "colour.default": "alapértelmezett",
  "colour.defaultTitle": "a panel alapértelmezett színe",
  "colour.auto": "auto",
  "colour.autoTitle": "a megjelenés saját színe",
  "colour.noCoil": "itt nincs tekercs",
  /* With the photos shown. {render}: the "3D-renderkép" button (surface.render). */
  "drawer.photosNote": "Ezek a beállítások a „{render}” nézetet módosítják; a fényképek változatlanul látszanak.",
  /* The drawer's foot: copy this view's link (and what happened), back to the board's default, keep the look on this
   * device for every board. */
  "drawer.copy": "hivatkozás másolása",
  "drawer.copied": "hivatkozás másolva",
  "drawer.copyBlocked": "másolás letiltva",
  "drawer.reset": "alaphelyzet",
  "drawer.everyBoard": "minden panelre",
  "drawer.everyBoardTitle":
    "Ez a megjelenés ezen az eszközön minden panelre érvényes marad, amíg ki nem kapcsolja vagy vissza nem állítja",
  /* The look's code: "megjelenés" then the code (<code/>: the code itself, kept as it is); its tooltip with the
   * board's default code ({look}). */
  "drawer.lookCode": "megjelenés <code/>",
  "drawer.defaultTitle": "A panel alapértelmezése: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: kék panel",
  "drawer.green": "{board}: zöld panel",

  /* The axis legend at the bottom left of both 3D views: its name for screen readers and its tooltip. */
  "axes.label":
    "Tengelyek: kattintson egy gömbre, hogy annak tengelye mentén nézzen (felülről, alulról, elölről, hátulról, balról, jobbról)",
  "axes.title": "Kattintson egy gömbre: nézet a tengely mentén",
} satisfies Translation<"model3d", "hu">;
