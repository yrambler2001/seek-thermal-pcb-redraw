/** Namespace `model3d`, Czech (čeština). Translated from ../../locales/en/model3d.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* The 3D tab's model view, the Customise drawer, the looks' names, the axis legend. Kept as they are: KiCad, WebGL, F
 * and Esc (keys), mil, "3D", the look codes (L2-PB-E0-…), colour values (#E9C577). The buttons "Upravit",
 * "3D vykreslení" and "fotografie" arrive as params where a sentence names them: quoted „…“. */
export default {
  noModel: "V tomto sestavení není 3D model.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "3D model desky {board}",

  /* The toolbar: the camera's three views (a button group; lower case) ... */
  "view.label": "Pohled",
  "view.top": "shora",
  "view.bottom": "zespodu",
  "view.iso": "pod úhlem",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Povrch desky",
  "surface.render": "3D vykreslení",
  "surface.photo": "fotografie",
  /* ... a checkbox: the parts shown ... */
  parts: "součástky",
  /* ... and the help. F: the key. */
  keys: "Tažení = otáčení, tažení pravým tlačítkem / dvěma prsty = posun, kolečko / sevření prstů = zoom; klikněte na součástku; F = celá obrazovka.",
  /* Phones load the model on a tap; {size}: common:size.* (1,4 MB). */
  gate: "Načíst 3D model ({size})",
  /* The status line over the view. {size}: common:size.*; {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "Tento prohlížeč nemá WebGL: desku ukazují vykreslení na kartě Přehled.",
  "status.model": "Načítání modelu ({size})...",
  "status.surface": "Načítání povrchu desky...",
  "status.photos": "Načítání fotografií...",
  "status.surfaceFailed": "Povrch desky se nepodařilo načíst.",
  "status.modelFailed": "Model se nepodařilo načíst: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Zavřít",
  /* Under the view. {render}, {photos}: the surface buttons (surface.render, surface.photo); {customise}: the
   * Customise button (customise.button). */
  note:
    "Vlastní 3D export KiCadu: deska, její měď a modely součástek (standardní součástky z knihovny KiCad; čip senzoru, závěrka a konektory jsou vlastní modely autora). „{render}“ maluje na desku kresbu z KiCadu (každou desku v jejím výchozím vzhledu; „{customise}“ mění světla a barvy); „{photos}“ na ni pokládá zarovnané fotografie originálu tak, jak jsou.",

  /* The Customise button (it opens the drawer): its text, its tooltip, and the dot after it when the look differs from
   * the board's default (said to screen readers). */
  "customise.button": "Upravit",
  "customise.title": "Upravit 3D vykreslení",
  "customise.titleChanged": "Upravit 3D vykreslení (změněno oproti výchozímu vzhledu této desky)",
  "customise.changed": "(změněno)",
  /* The drawer: its heading (also its name for screen readers: customise.title), its close button (Esc: the key). */
  "drawer.close": "Zavřít panel úprav",
  "drawer.closeTitle": "Zavřít (Esc)",
  /* "Začít od": a list of whole looks; "Vaše nastavení" while the look is none of them. */
  "drawer.start": "Začít od",
  "drawer.yours": "Vaše nastavení",
  "start.default": "Výchozí vzhled této desky",
  "start.outline": "S tenkým obrysem",
  "start.orthographic": "Ortografická kamera (jako vykreslení KiCadu)",
  /* Only on the dev server. */
  "start.old": "Starý vzhled (jen vývojový web)",
  /* Three lists: the lighting, the colours (a palette), the outline round the copper. The lighting names agree with
   * "osvětlení" (neuter). */
  "field.lighting": "Osvětlení",
  "field.palette": "Barvy",
  "field.edge": "Obrys",
  "rig.L2": "Měkké matné",
  "rig.L1": "Bez stínování (přesné barvy)",
  "rig.L3": "Saténové",
  "rig.L0": "Studiové (lesklé, s odlesky)",
  "pal.PB": "Modrá (výchozí pro modré desky)",
  "pal.PG": "Zelená (výchozí pro zelené desky)",
  "pal.P1": "Naměřené barvy této desky",
  "pal.P2": "Referenční barvy",
  "pal.P3": "Barvy KiCadu",
  "edge.none": "Žádný",
  "edge.thin": "Tenký tmavý obrys",
  "edge.soft": "Měkký stín",
  /* The sliders (their value is shown beside them). */
  "slider.light": "Světlo",
  "slider.contrast": "Kontrast",
  "slider.gloss": "Lesk",
  "slider.partsLight": "Světlost součástek",
  "slider.partsGloss": "Lesk součástek",
  "slider.fov": "Zorné pole",
  "slider.outlineWidth": "Šířka obrysu",
  /* The contrast's value: off (a copper colour set by hand), or automatic with the ratio in effect ({ratio}: 1,98). */
  "contrast.off": "vyp.",
  "contrast.auto": "autom. {ratio}",
  /* The sliders' tooltips. "Barvy níže": the drawer's Colours section (colours.summary). */
  "contrast.offTitle": "Vypnuto: barva mědi je nastavena ručně (Barvy níže)",
  "contrast.title": "O kolik je měď pod maskou světlejší než holá maska (0 = automaticky)",
  "gloss.title": "Lesk masky (měkké matné a saténové osvětlení)",
  "partsLight.title": "Jak světlé jsou součástky vedle desky",
  "partsGloss.title":
    "Jak lesklé jsou součástky: jejich plastová těla, kovové vývody a cívka dohromady (0 = zcela matné, 1 = jak modely přicházejí, víc = lesklejší)",
  "fov.title": "Perspektiva kamery: od ortografické (žádná, jako vykreslení KiCadu) po široký úhel; deska si na obrazovce zachovává velikost",
  /* The field of view's value at 0 (a narrow column: a soft hyphen, U+00AD, lets it break after "orto"). Other values
   * are degrees (45°). */
  "fov.ortho": "orto­grafické",
  /* {w}: the outline's width (4,0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Barvy",
  "colour.cu": "měď pod maskou",
  "colour.ba": "holá maska",
  "colour.ed": "obrys",
  "colour.pa": "plošky / povrch",
  "colour.si": "potisk",
  "colour.sd": "bok desky",
  "colour.bg": "pozadí",
  "colour.cm": "cívka",
  /* ... the hex field's name for screen readers ({name}: the colour's name above) ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "vrátit",
  "colour.resetTitle": "zpět na {colour}",
  /* ... else what the colour is: the board's default, or the look's own (with tooltips), or no coil on this board. */
  "colour.default": "výchozí",
  "colour.defaultTitle": "výchozí barva této desky",
  "colour.auto": "autom.",
  "colour.autoTitle": "vlastní barva vzhledu",
  "colour.noCoil": "zde bez cívky",
  /* With the photos shown. {render}: the "3D vykreslení" button (surface.render). */
  "drawer.photosNote": "Tato nastavení mění „{render}“; fotografie se zobrazují tak, jak jsou.",
  /* The drawer's foot: copy this view's link (and what happened), back to the board's default, keep the look on this
   * device for every board. */
  "drawer.copy": "kopírovat odkaz",
  "drawer.copied": "odkaz zkopírován",
  "drawer.copyBlocked": "kopírování zablokováno",
  "drawer.reset": "obnovit výchozí",
  "drawer.everyBoard": "použít pro všechny desky",
  "drawer.everyBoardTitle": "Zachovat tento vzhled na tomto zařízení pro všechny desky, dokud jej nevypnete nebo neobnovíte výchozí",
  /* The look's code: "vzhled" then the code (<code/>: the code itself, kept as it is); its tooltip with the board's
   * default code ({look}). */
  "drawer.lookCode": "vzhled <code/>",
  "drawer.defaultTitle": "Výchozí pro tuto desku: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: modrá deska",
  "drawer.green": "{board}: zelená deska",

  /* The axis legend at the bottom left of both 3D views (a canvas): its name for screen readers and its tooltip. The
   * balls carry KiCad's axis letters X, Y, Z (not translated). */
  "axes.label": "Osy: klikněte na kuličku a podívejte se podél ní (shora, zespodu, zepředu, zezadu, zleva, zprava)",
  "axes.title": "Klikněte na kuličku: pohled podél této osy",
} satisfies Translation<"model3d", "cs">;
