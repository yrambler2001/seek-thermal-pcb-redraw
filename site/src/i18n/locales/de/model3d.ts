/**
 * Namespace `model3d`, Deutsch. Translated from ../../locales/en/model3d.ts (keep its comments' meaning; you may
 * translate them): the 3D tab's model view, the Customise drawer, the looks' names, the axis legend. Keep as they are:
 * KiCad, WebGL, F and Esc (keys), mil, "3D", the look codes, colour values. "Anpassen", "3D-Rendering" and "Fotos" are
 * this view's buttons: a sentence that names them gets them as params.
 */
import type { Translation } from "../../types";

export default {
  noModel: "In diesem Build gibt es kein 3D-Modell.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "3D-Modell von {board}",

  /* The toolbar: the camera's three views (a button group) ... */
  "view.label": "Ansicht",
  "view.top": "oben",
  "view.bottom": "unten",
  "view.iso": "schräg",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Oberfläche der Platine",
  "surface.render": "3D-Rendering",
  "surface.photo": "Fotos",
  /* ... a checkbox: the parts shown ... */
  parts: "Bauteile",
  /* ... and the help. F: the key. */
  keys: "Ziehen = drehen, Rechts-Ziehen / zwei Finger = verschieben, Rad / Pinch-Geste = zoomen; Bauteil anklicken; F = Vollbild.",
  /* Phones load the model on a tap; {size}: common:size.* (1,4 MB). */
  gate: "3D-Modell laden ({size})",
  /* The status line over the view. {size}: common:size.*; {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "Dieser Browser hat kein WebGL: Die Renderings in der Übersicht zeigen die Platine.",
  "status.model": "Modell wird geladen ({size})...",
  "status.surface": "Oberfläche der Platine wird geladen...",
  "status.photos": "Fotos werden geladen...",
  "status.surfaceFailed": "Die Oberfläche der Platine konnte nicht geladen werden.",
  "status.modelFailed": "Das Modell konnte nicht geladen werden: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Schließen",
  /* Under the view. {render}, {photos}: the surface buttons; {customise}: the Customise button. */
  note:
    "KiCads eigener 3D-Export: die Platine, ihr Kupfer und die Modelle der Bauteile (Standardbauteile aus der KiCad-Bibliothek; Sensor-Die, Shutter und Steckverbinder sind eigene Modelle des Autors). „{render}“ malt KiCads Zeichnung auf die Platine (jede Platine in ihrer Standarddarstellung; „{customise}“ ändert Licht und Farben); „{photos}“ legt die ausgerichteten Fotos des Originals unverändert darauf.",

  /* The Customise button: its text, its tooltip, and the dot after it when the look differs from the board's default
   * (said to screen readers). */
  "customise.button": "Anpassen",
  "customise.title": "3D-Rendering anpassen",
  "customise.titleChanged": "3D-Rendering anpassen (gegenüber dem Standard dieser Platine geändert)",
  "customise.changed": "(geändert)",
  /* The drawer: its close button (Esc: the key). */
  "drawer.close": "Anpassungsbereich schließen",
  "drawer.closeTitle": "Schließen (Esc)",
  /* "Start from": a list of whole looks; "Your settings" while the look is none of them. */
  "drawer.start": "Ausgangspunkt",
  "drawer.yours": "Eigene Einstellungen",
  "start.default": "Standard dieser Platine",
  "start.outline": "Mit dünnem Umriss",
  "start.orthographic": "Orthografische Kamera (wie in KiCad)",
  /* Only on the dev server. */
  "start.old": "Alte Darstellung (nur Entwicklungsseite)",
  /* Three lists: the lighting, the colours (a palette), the outline round the copper. */
  "field.lighting": "Beleuchtung",
  "field.palette": "Farben",
  "field.edge": "Umriss",
  "rig.L2": "Weich matt",
  "rig.L1": "Unbeleuchtet (exakte Farben)",
  "rig.L3": "Seidenglanz",
  "rig.L0": "Studio (glänzend, Spiegelungen)",
  "pal.PB": "Blau (Standard der blauen Platinen)",
  "pal.PG": "Grün (Standard der grünen Platinen)",
  "pal.P1": "Gemessene Farben dieser Platine",
  "pal.P2": "Referenzfarben",
  "pal.P3": "KiCad-Farben",
  "edge.none": "Ohne",
  "edge.thin": "Dünner dunkler Umriss",
  "edge.soft": "Weicher Schatten",
  /* The sliders (their value is shown beside them). */
  "slider.light": "Licht",
  "slider.contrast": "Kontrast",
  "slider.gloss": "Glanz",
  "slider.partsLight": "Bauteil-Helligkeit",
  "slider.partsGloss": "Bauteil-Glanz",
  "slider.fov": "Sichtfeld",
  "slider.outlineWidth": "Umrissbreite",
  /* The contrast's value: off (a copper colour set by hand), or auto with the ratio in effect ({ratio}: 1,98). */
  "contrast.off": "aus",
  "contrast.auto": "auto {ratio}",
  /* The sliders' tooltips. "Farben unten": the drawer's Colours section (colours.summary). */
  "contrast.offTitle": "Aus: Die Kupferfarbe ist von Hand gesetzt (Farben unten)",
  "contrast.title": "Wie viel heller das Kupfer unter dem Lötstopplack ist als der blanke Lack (0 = auto)",
  "gloss.title": "Der Glanz des Lötstopplacks (Beleuchtung „Weich matt“ und „Seidenglanz“)",
  "partsLight.title": "Wie hell die Bauteile neben der Platine sind",
  "partsGloss.title":
    "Wie glänzend die Bauteile sind: ihre Kunststoffkörper, Metallpins und die Spule zusammen (0 = ganz matt, 1 = wie die Modelle geliefert werden, höher = glänzender)",
  "fov.title":
    "Die Perspektive der Kamera: orthografisch (keine, wie KiCads Renderings) bis Weitwinkel; die Platine behält ihre Größe auf dem Bildschirm",
  /* The field of view's value at 0 (a narrow column: a soft hyphen, U+00AD, lets the word break). Other values are
   * degrees (45°). */
  "fov.ortho": "ortho­grafisch",
  /* {w}: the outline's width (4,0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Farben",
  "colour.cu": "Kupfer unter Lack",
  "colour.ba": "blanker Lack",
  "colour.ed": "Umriss",
  "colour.pa": "Pads / Oberfläche",
  "colour.si": "Bestückungs\u00ADdruck",
  "colour.sd": "Platinenkante",
  "colour.bg": "Hintergrund",
  "colour.cm": "Spule",
  /* ... the hex field's name for screen readers ({name}: the colour's name above) ... */
  "colour.hex": "{name} (Hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "zurück",
  "colour.resetTitle": "zurück zu {colour}",
  /* ... else what the colour is: the board's default, or the look's own (with tooltips), or no coil on this board. */
  "colour.default": "Standard",
  "colour.defaultTitle": "die Standardfarbe dieser Platine",
  "colour.auto": "auto",
  "colour.autoTitle": "die eigene Farbe der Darstellung",
  "colour.noCoil": "hier keine Spule",
  /* With the photos shown. {render}: the "3D-Rendering" button (surface.render). */
  "drawer.photosNote": "Diese Einstellungen ändern das „{render}“; die Fotos werden unverändert gezeigt.",
  /* The drawer's foot: copy this view's link (and what happened), back to the board's default, keep the look on this
   * device for every board. */
  "drawer.copy": "Link kopieren",
  "drawer.copied": "Link kopiert",
  "drawer.copyBlocked": "Kopieren blockiert",
  "drawer.reset": "auf Standard zurücksetzen",
  "drawer.everyBoard": "für jede Platine verwenden",
  "drawer.everyBoardTitle":
    "Diese Darstellung auf diesem Gerät für jede Platine behalten, bis sie ausgeschaltet oder zurückgesetzt wird",
  /* The look's code: "Darstellung" then the code (<code/>: the code itself, kept as it is); its tooltip with the
   * board's default code ({look}). */
  "drawer.lookCode": "Darstellung <code/>",
  "drawer.defaultTitle": "Standard dieser Platine: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: eine blaue Platine",
  "drawer.green": "{board}: eine grüne Platine",

  /* The axis legend at the bottom left of both 3D views: its name for screen readers and its tooltip. */
  "axes.label":
    "Achsen: Klicken Sie auf eine Kugel, um entlang dieser Achse zu schauen (oben, unten, vorne, hinten, links, rechts)",
  "axes.title": "Kugel anklicken: entlang dieser Achse schauen",
} satisfies Translation<"model3d", "de">;
