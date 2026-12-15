/**
 * Namespace `model3d`, Italiano (it). Translated from ../../locales/en/model3d.ts (keep its comments' meaning; you may
 * translate them): the 3D tab's model view, the Customise drawer, the looks' names, the axis legend. Kept as they are:
 * KiCad, WebGL, F and Esc, mil, "3D", the look codes, colour values. The buttons a sentence names arrive as params
 * ({render}, {photos}, {customise}) and are quoted « ».
 */
import type { Translation } from "../../types";

export default {
  noModel: "Nessun modello 3D in questa build.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "Modello 3D di {board}",

  /* The toolbar: the camera's three views (a button group; lower case) ... */
  "view.label": "Vista",
  "view.top": "dall’alto",
  "view.bottom": "dal basso",
  "view.iso": "obliqua",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Superficie della scheda",
  "surface.render": "Rendering 3D",
  "surface.photo": "foto",
  /* ... a checkbox: the parts shown ... */
  parts: "componenti",
  /* ... and the help. F: the key. */
  keys: "Trascina = ruota, trascina col tasto destro / due dita = sposta, rotellina / pizzico = zoom; fai clic su un componente; F = schermo intero.",
  /* Phones load the model on a tap; {size}: common:size.*. */
  gate: "Carica il modello 3D ({size})",
  /* The status line over the view. {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "Questo browser non ha WebGL: i rendering della Panoramica mostrano la scheda.",
  "status.model": "Caricamento del modello ({size})...",
  "status.surface": "Caricamento della superficie della scheda...",
  "status.photos": "Caricamento delle foto...",
  "status.surfaceFailed": "Impossibile caricare la superficie della scheda.",
  "status.modelFailed": "Impossibile caricare il modello: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Chiudi",
  /* Under the view. {render}, {photos}: the surface buttons; {customise}: the Customise button. */
  note:
    "L’esportazione 3D di KiCad stesso: la scheda, il suo rame e i modelli dei componenti (i componenti standard dalla libreria di KiCad; il die del sensore, l’otturatore e i connettori sono modelli dell’autore). «{render}» dipinge il disegno di KiCad sulla scheda (ogni scheda con il suo aspetto predefinito; «{customise}» cambia luci e colori); «{photos}» vi applica le foto allineate dell’originale, così come sono.",

  /* The Customise button: its text, its tooltip, and the mark after it when the look differs from the default. */
  "customise.button": "Personalizza",
  "customise.title": "Personalizza il rendering 3D",
  "customise.titleChanged": "Personalizza il rendering 3D (modificato rispetto al predefinito di questa scheda)",
  "customise.changed": "(modificato)",
  /* The drawer: its close button (Esc: the key). */
  "drawer.close": "Chiudi il pannello di personalizzazione",
  "drawer.closeTitle": "Chiudi (Esc)",
  /* "Start from": a list of whole looks; "Your settings" while the look is none of them. */
  "drawer.start": "Parti da",
  "drawer.yours": "Le tue impostazioni",
  "start.default": "Predefinito di questa scheda",
  "start.outline": "Con un contorno sottile",
  "start.orthographic": "Camera ortogonale (come KiCad)",
  /* Only on the dev server. */
  "start.old": "Vecchio aspetto (solo sviluppo)",
  /* Three lists: the lighting, the colours (a palette), the outline round the copper. */
  "field.lighting": "Illuminazione",
  "field.palette": "Colori",
  "field.edge": "Contorno",
  "rig.L2": "Opaco morbido",
  "rig.L1": "Non illuminato (colori esatti)",
  "rig.L3": "Satinato",
  "rig.L0": "Studio (lucido, riflessi)",
  "pal.PB": "Blu (quello delle schede blu)",
  "pal.PG": "Verde (quello delle schede verdi)",
  "pal.P1": "Colori misurati di questa scheda",
  "pal.P2": "Colori di riferimento",
  "pal.P3": "Colori di KiCad",
  "edge.none": "Nessuno",
  "edge.thin": "Contorno scuro sottile",
  "edge.soft": "Ombra morbida",
  /* The sliders (their value is shown beside them). */
  "slider.light": "Luce",
  "slider.contrast": "Contrasto",
  "slider.gloss": "Lucentezza",
  "slider.partsLight": "Luminosità dei componenti",
  "slider.partsGloss": "Lucentezza dei componenti",
  "slider.fov": "Campo visivo",
  "slider.outlineWidth": "Spessore del contorno",
  /* The contrast's value: off (a copper colour set by hand), or auto with the ratio in effect ({ratio}: 1,98). */
  "contrast.off": "disatt.",
  "contrast.auto": "auto {ratio}",
  /* The sliders' tooltips. "Colori, più sotto": the drawer's Colours section. */
  "contrast.offTitle": "Disattivato: il colore del rame è impostato a mano (Colori, più sotto)",
  "contrast.title": "Quanto il rame sotto la maschera è più chiaro della maschera nuda (0 = auto)",
  "gloss.title": "La lucentezza della maschera (illuminazione opaca morbida e satinata)",
  "partsLight.title": "Quanto sono luminosi i componenti accanto alla scheda",
  "partsGloss.title":
    "Quanto sono lucidi i componenti: i corpi in plastica, i pin metallici e la bobina insieme (0 = del tutto opachi, 1 = come arrivano i modelli, di più = più lucidi)",
  "fov.title":
    "La prospettiva della camera: da ortogonale (nessuna, come i rendering di KiCad) a grandangolo; la scheda mantiene le sue dimensioni sullo schermo",
  /* The field of view's value at 0 (a narrow column; a soft hyphen lets it break). KiCad it: proiezione ortogonale. */
  "fov.ortho": "orto­gonale",
  /* {w}: the outline's width (4,0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Colori",
  "colour.cu": "rame sotto maschera",
  "colour.ba": "maschera nuda",
  "colour.ed": "contorno",
  "colour.pa": "piazzole / finitura",
  "colour.si": "serigrafia",
  "colour.sd": "bordo della scheda",
  "colour.bg": "sfondo",
  "colour.cm": "bobina",
  /* ... the hex field's name for screen readers ({name}: the colour's name above) ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "ripristina",
  "colour.resetTitle": "torna a {colour}",
  /* ... else what the colour is: the board's default, or the look's own, or no coil on this board. */
  "colour.default": "predef.",
  "colour.defaultTitle": "il colore predefinito di questa scheda",
  "colour.auto": "auto",
  "colour.autoTitle": "il colore proprio dell’aspetto",
  "colour.noCoil": "nessuna bobina qui",
  /* With the photos shown. {render}: the "Rendering 3D" button. */
  "drawer.photosNote": "Queste impostazioni cambiano il «{render}»; le foto sono mostrate così come sono.",
  /* The drawer's foot: copy this view's link (and what happened), back to the default, keep the look for every board. */
  "drawer.copy": "copia link",
  "drawer.copied": "link copiato",
  "drawer.copyBlocked": "copia bloccata",
  "drawer.reset": "ripristina il predefinito",
  "drawer.everyBoard": "applica a tutte le schede",
  "drawer.everyBoardTitle":
    "Mantieni questo aspetto su questo dispositivo per tutte le schede, finché non lo disattivi o lo ripristini",
  /* The look's code: "aspetto" then the code (<code/>: the code itself); its tooltip with the default code. */
  "drawer.lookCode": "aspetto <code/>",
  "drawer.defaultTitle": "Predefinito di questa scheda: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: una scheda blu",
  "drawer.green": "{board}: una scheda verde",

  /* The axis legend of both 3D views: its name for screen readers and its tooltip (the balls: X, Y, Z). */
  "axes.label":
    "Assi: fai clic su una sfera per guardare lungo il suo asse (sopra, sotto, davanti, dietro, sinistra, destra)",
  "axes.title": "Fai clic su una sfera: guarda lungo quell’asse",
} satisfies Translation<"model3d", "it">;
