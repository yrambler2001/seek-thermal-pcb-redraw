/**
 * Namespace `model3d`, English source: the 3D tab's model view (components/Model3D.tsx): its toolbar, the loading and
 * error lines, the picked part's card, the note under the view, the Customise drawer (docs/SITE.md section 30) with
 * the looks' names (components/looks.ts), and the axis legend of both 3D views (components/turn.ts AxisGizmo, also in
 * the layer stack). The links to the other tabs are in `viewer`.
 *
 * Owner: phase 2. Keep as they are: KiCad, WebGL, F and Esc (keys), mil (a unit: a thousandth of an inch), "3D", the
 * look codes (L2-PB-E0-…: URL tokens, shown as they are), colour values (#E9C577). "Customise", "3D render" and
 * "photos" are the buttons of this view: where a sentence names them, it gets them as params.
 */

import type { NamespaceMessages } from "../../types";

export default {
  noModel: "No 3D model in this build.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "3D model of {board}",

  /* The toolbar: the camera's three views (a button group; lower case in English) ... */
  "view.label": "View",
  "view.top": "top",
  "view.bottom": "bottom",
  "view.iso": "angled",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Board surface",
  "surface.render": "3D render",
  "surface.photo": "photos",
  /* ... a checkbox: the parts shown ... */
  parts: "parts",
  /* ... and the help. F: the key. */
  keys: "Drag = rotate, right-drag / two fingers = pan, wheel / pinch = zoom; click a part; F = full screen.",
  /* Phones load the model on a tap; {size}: common:size.* (1.4 MB). */
  gate: "Load the 3D model ({size})",
  /* The status line over the view. {size}: common:size.*; {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "This browser has no WebGL: the renders on the overview show the board.",
  "status.model": "Loading the model ({size})...",
  "status.surface": "Loading the board surface...",
  "status.photos": "Loading the photos...",
  "status.surfaceFailed": "Could not load the board surface.",
  "status.modelFailed": "Could not load the model: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Close",
  /* Under the view. {render}, {photos}: the surface buttons (surface.render, surface.photo); {customise}: the
   * Customise button (customise.button). */
  note:
    "KiCad's own 3D export: the board, its copper and the parts' models (standard parts from the KiCad library; the sensor die, shutter and connectors are the author's own models). \"{render}\" paints KiCad's artwork on the board (each board in its default look; {customise} changes the lights and colours); \"{photos}\" puts the aligned photos of the original on it, as they are.",

  /* The Customise button (it opens the drawer): its text, its tooltip, and the dot after it when the look differs from
   * the board's default (said to screen readers). */
  "customise.button": "Customise",
  "customise.title": "Customise the 3D render",
  "customise.titleChanged": "Customise the 3D render (changed from this board's default)",
  "customise.changed": "(changed)",
  /* The drawer: its heading (also its name for screen readers: customise.title), its close button (Esc: the key). */
  "drawer.close": "Close the customise panel",
  "drawer.closeTitle": "Close (Esc)",
  /* "Start from": a list of whole looks; "Your settings" while the look is none of them. */
  "drawer.start": "Start from",
  "drawer.yours": "Your settings",
  "start.default": "This board's default",
  "start.outline": "With a thin outline",
  "start.orthographic": "Orthographic camera (as KiCad's renders)",
  /* Only on the dev server. */
  "start.old": "The old look (dev site only)",
  /* Three lists: the lighting, the colours (a palette), the outline round the copper. "Unlit", "Satin", the
   * reference, measured and KiCad colours are also whole looks of "Start from". */
  "field.lighting": "Lighting",
  "field.palette": "Colours",
  "field.edge": "Outline",
  "rig.L2": "Soft matte",
  "rig.L1": "Unlit (exact colours)",
  "rig.L3": "Satin",
  "rig.L0": "Studio (shiny, reflections)",
  "pal.PB": "Blue (the blue boards' default)",
  "pal.PG": "Green (the green boards' default)",
  "pal.P1": "This board's measured colours",
  "pal.P2": "Reference colours",
  "pal.P3": "KiCad colours",
  "edge.none": "None",
  "edge.thin": "Thin dark outline",
  "edge.soft": "Soft shadow",
  /* The sliders (their value is shown beside them). */
  "slider.light": "Light",
  "slider.contrast": "Contrast",
  "slider.gloss": "Gloss",
  "slider.partsLight": "Parts lightness",
  "slider.partsGloss": "Parts gloss",
  "slider.fov": "Field of view",
  "slider.outlineWidth": "Outline width",
  /* The contrast's value: off (a copper colour set by hand), or auto with the ratio in effect ({ratio}: 1.98). */
  "contrast.off": "off",
  "contrast.auto": "auto {ratio}",
  /* The sliders' tooltips. "Colours below": the drawer's Colours section (colours.summary). */
  "contrast.offTitle": "Off: the copper colour is set by hand (Colours below)",
  "contrast.title": "How much lighter the copper under the mask is than the bare mask (0 = auto)",
  "gloss.title": "The mask's sheen (soft matte and satin lighting)",
  "partsLight.title": "How bright the parts are next to the board",
  "partsGloss.title":
    "How shiny the parts are: their plastic bodies, metal pins and the coil together (0 = fully matte, 1 = as the models come, higher = glossier)",
  "fov.title": "The camera's perspective: orthographic (none, as KiCad's renders) up to a wide angle; the board keeps its size on screen",
  /* The field of view's value at 0 (a narrow column: the word may break after "ortho"; a long word in your language may
   * carry a soft hyphen, U+00AD). Other values are degrees (45°). */
  "fov.ortho": "orthographic",
  /* {w}: the outline's width (4.0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Colours",
  "colour.cu": "copper under mask",
  "colour.ba": "bare mask",
  "colour.ed": "outline",
  "colour.pa": "pads / finish",
  "colour.si": "silk",
  "colour.sd": "board side",
  "colour.bg": "background",
  "colour.cm": "coil",
  /* ... the hex field's name for screen readers ({name}: the colour's name above) ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "reset",
  "colour.resetTitle": "back to {colour}",
  /* ... else what the colour is: the board's default, or the look's own (with tooltips), or no coil on this board. */
  "colour.default": "default",
  "colour.defaultTitle": "this board's default colour",
  "colour.auto": "auto",
  "colour.autoTitle": "the look's own colour",
  "colour.noCoil": "no coil here",
  /* With the photos shown. {render}: the "3D render" button (surface.render). */
  "drawer.photosNote": "These settings change the \"{render}\"; the photos are shown as they are.",
  /* The drawer's foot: copy this view's link (and what happened), back to the board's default, keep the look on this
   * device for every board. */
  "drawer.copy": "copy link",
  "drawer.copied": "link copied",
  "drawer.copyBlocked": "copy blocked",
  "drawer.reset": "reset to default",
  "drawer.everyBoard": "apply to every board",
  "drawer.everyBoardTitle": "Keep this look on this device for every board, until switched off or reset",
  /* The look's code: "look" then the code (<code/>: the code itself, kept as it is); its tooltip with the board's
   * default code ({look}). */
  "drawer.lookCode": "look <code/>",
  "drawer.defaultTitle": "This board's default: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: a blue board",
  "drawer.green": "{board}: a green board",

  /* The axis legend at the bottom left of both 3D views (a canvas): its name for screen readers and its tooltip. The
   * balls carry KiCad's axis letters X, Y, Z (not translated). */
  "axes.label": "Axes: click a ball to look along it (top, bottom, front, back, left, right)",
  "axes.title": "Click a ball: look along that axis",
} as const satisfies NamespaceMessages;
