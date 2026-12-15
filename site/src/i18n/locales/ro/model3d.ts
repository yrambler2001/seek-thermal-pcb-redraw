/**
 * Namespace `model3d`, Romanian (ro). Translated from ../../locales/en/model3d.ts (its comments kept): the 3D view, the
 * Customise drawer, the looks' names, the axis legend. Kept as they are: KiCad, WebGL, F and Esc, mil, "3D", the look
 * codes, colour values. The buttons' words that sentences name arrive as params ({render}, {photos}, {customise}),
 * quoted „…”.
 */
import type { Translation } from "../../types";

export default {
  noModel: "Acest build nu conține un model 3D.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "Modelul 3D al plăcii {board}",

  /* The toolbar: the camera's three views (a button group; lower case) ... */
  "view.label": "Vedere",
  "view.top": "sus",
  "view.bottom": "jos",
  "view.iso": "oblic",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Suprafața plăcii",
  "surface.render": "Randare 3D",
  "surface.photo": "fotografii",
  /* ... a checkbox: the parts shown ... */
  parts: "componente",
  /* ... and the help. F: the key. */
  keys: "Tragere = rotire, tragere cu clic dreapta / două degete = deplasare, rotiță / ciupire = zoom; clic pe o componentă; F = ecran complet.",
  /* Phones load the model on a tap; {size}: common:size.* (1,4 MB). */
  gate: "Încărcați modelul 3D ({size})",
  /* The status line over the view. {size}: common:size.*; {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "Acest browser nu are WebGL: randările din Prezentare arată placa.",
  "status.model": "Se încarcă modelul ({size})...",
  "status.surface": "Se încarcă suprafața plăcii...",
  "status.photos": "Se încarcă fotografiile...",
  "status.surfaceFailed": "Suprafața plăcii nu a putut fi încărcată.",
  "status.modelFailed": "Modelul nu a putut fi încărcat: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Închidere",
  /* Under the view. {render}, {photos}: the surface buttons; {customise}: the Customise button. */
  note:
    "Exportul 3D propriu al KiCad: placa, cuprul ei și modelele componentelor (componentele standard din biblioteca KiCad; cipul senzorului, obturatorul și conectorii sunt modele proprii ale autorului). „{render}” pictează desenul KiCad pe placă (fiecare placă în aspectul ei implicit; „{customise}” schimbă luminile și culorile); „{photos}” pune pe ea fotografiile aliniate ale originalului, așa cum sunt.",

  /* The Customise button: its text, its tooltip, and the dot after it when the look differs from the board's default. */
  "customise.button": "Personalizare",
  "customise.title": "Personalizați randarea 3D",
  "customise.titleChanged": "Personalizați randarea 3D (modificată față de aspectul implicit al plăcii)",
  "customise.changed": "(modificat)",
  /* The drawer: its close button (Esc: the key). */
  "drawer.close": "Închideți panoul de personalizare",
  "drawer.closeTitle": "Închidere (Esc)",
  /* "Start from": a list of whole looks; "Your settings" while the look is none of them. */
  "drawer.start": "Pornind de la",
  "drawer.yours": "Setările dumneavoastră",
  "start.default": "Aspectul implicit al plăcii",
  "start.outline": "Cu un contur subțire",
  "start.orthographic": "Cameră ortografică (ca KiCad)",
  /* Only on the dev server. */
  "start.old": "Aspectul vechi (doar dev)",
  /* Three lists: the lighting, the colours (a palette), the outline round the copper. */
  "field.lighting": "Iluminare",
  "field.palette": "Culori",
  "field.edge": "Contur",
  "rig.L2": "Mat moale",
  "rig.L1": "Fără iluminare (culori exacte)",
  "rig.L3": "Satinat",
  "rig.L0": "Studio (lucios, reflexii)",
  "pal.PB": "Albastru (plăcile albastre)",
  "pal.PG": "Verde (plăcile verzi)",
  "pal.P1": "Culorile măsurate ale plăcii",
  "pal.P2": "Culori de referință",
  "pal.P3": "Culori KiCad",
  "edge.none": "Fără",
  "edge.thin": "Contur subțire închis",
  "edge.soft": "Umbră difuză",
  /* The sliders (their value is shown beside them). */
  "slider.light": "Lumină",
  "slider.contrast": "Contrast",
  "slider.gloss": "Luciu",
  "slider.partsLight": "Luminozitatea componentelor",
  "slider.partsGloss": "Luciul componentelor",
  "slider.fov": "Câmp vizual",
  "slider.outlineWidth": "Grosimea conturului",
  /* The contrast's value: off (a copper colour set by hand), or auto with the ratio in effect ({ratio}: 1,98). */
  "contrast.off": "oprit",
  "contrast.auto": "auto {ratio}",
  /* The sliders' tooltips. "Culori, mai jos": the drawer's Colours section (colours.summary). */
  "contrast.offTitle": "Oprit: culoarea cuprului este setată manual (Culori, mai jos)",
  "contrast.title": "Cu cât este mai deschis cuprul de sub mască decât masca simplă (0 = auto)",
  "gloss.title": "Luciul măștii (la iluminarea „Mat moale” și „Satinat”)",
  "partsLight.title": "Cât de luminoase sunt componentele față de placă",
  "partsGloss.title":
    "Cât de lucioase sunt componentele: corpurile din plastic, pinii metalici și bobina, împreună (0 = complet mat, 1 = ca în modele, mai mult = mai lucios)",
  "fov.title":
    "Perspectiva camerei: de la ortografică (fără perspectivă, ca randările KiCad) până la unghi larg; placa își păstrează mărimea pe ecran",
  /* The field of view's value at 0 (a narrow column: a soft hyphen, U+00AD, lets the word break). */
  "fov.ortho": "orto­grafic",
  /* {w}: the outline's width (4,0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Culori",
  "colour.cu": "cupru sub mască",
  "colour.ba": "mască simplă",
  "colour.ed": "contur",
  "colour.pa": "pad-uri / finisaj",
  "colour.si": "serigrafie",
  "colour.sd": "marginea plăcii",
  "colour.bg": "fundal",
  "colour.cm": "bobină",
  /* ... the hex field's name for screen readers ({name}: the colour's name above) ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "resetare",
  "colour.resetTitle": "înapoi la {colour}",
  /* ... else what the colour is: the board's default, or the look's own (with tooltips), or no coil on this board. */
  "colour.default": "implicit",
  "colour.defaultTitle": "culoarea implicită a acestei plăci",
  "colour.auto": "auto",
  "colour.autoTitle": "culoarea proprie a aspectului",
  "colour.noCoil": "fără bobină aici",
  /* With the photos shown. {render}: the "3D render" button (surface.render). */
  "drawer.photosNote": "Aceste setări schimbă „{render}”; fotografiile sunt afișate așa cum sunt.",
  /* The drawer's foot. */
  "drawer.copy": "copiere link",
  "drawer.copied": "link copiat",
  "drawer.copyBlocked": "copiere blocată",
  "drawer.reset": "resetare la implicit",
  "drawer.everyBoard": "aplicare la toate plăcile",
  "drawer.everyBoardTitle": "Păstrați acest aspect pe acest dispozitiv pentru toate plăcile, până la dezactivare sau resetare",
  /* The look's code: "aspect" then the code (<code/>: kept as it is); its tooltip with the board's default ({look}). */
  "drawer.lookCode": "aspect <code/>",
  "drawer.defaultTitle": "Implicit pentru această placă: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: o placă albastră",
  "drawer.green": "{board}: o placă verde",

  /* The axis legend at the bottom left of both 3D views. The balls carry KiCad's axis letters X, Y, Z. */
  "axes.label": "Axe: faceți clic pe o bilă pentru a privi de-a lungul ei (sus, jos, față, spate, stânga, dreapta)",
  "axes.title": "Clic pe o bilă: priviți de-a lungul acelei axe",
} satisfies Translation<"model3d", "ro">;
