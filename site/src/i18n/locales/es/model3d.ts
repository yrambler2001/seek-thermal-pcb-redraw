/**
 * Namespace `model3d`, Español (es). Translated from ../../locales/en/model3d.ts (keep its comments' meaning; you may
 * translate them): the 3D tab's model view, the Customise drawer, the looks' names, the axis legend. Kept as they are:
 * KiCad, WebGL, F and Esc, mil, "3D", the look codes, colour values. The buttons a sentence names arrive as params
 * ({render}, {photos}, {customise}) and are quoted « ».
 */
import type { Translation } from "../../types";

export default {
  noModel: "No hay modelo 3D en esta compilación.",
  /* The view's name for screen readers; {board}: the board's id. */
  label: "Modelo 3D de {board}",

  /* The toolbar: the camera's three views (a button group; lower case; la vista: feminine) ... */
  "view.label": "Vista",
  "view.top": "superior",
  "view.bottom": "inferior",
  "view.iso": "oblicua",
  /* ... the board's surface: the site's 3D render (a look) or the aligned photos ... */
  "surface.label": "Superficie de la placa",
  "surface.render": "Renderizado 3D",
  "surface.photo": "fotos",
  /* ... a checkbox: the parts shown ... */
  parts: "componentes",
  /* ... and the help. F: the key. */
  keys: "Arrastrar = girar, arrastrar con el botón derecho / dos dedos = desplazar, rueda / pellizco = zoom; haz clic en un componente; F = pantalla completa.",
  /* Phones load the model on a tap; {size}: common:size.*. */
  gate: "Cargar el modelo 3D ({size})",
  /* The status line over the view. {error}: the browser's own message (English, as it comes). */
  "status.noWebGL": "Este navegador no tiene WebGL: los renderizados de la pestaña Resumen muestran la placa.",
  "status.model": "Cargando el modelo ({size})...",
  "status.surface": "Cargando la superficie de la placa...",
  "status.photos": "Cargando las fotos...",
  "status.surfaceFailed": "No se pudo cargar la superficie de la placa.",
  "status.modelFailed": "No se pudo cargar el modelo: {error}",
  /* The clicked part's card: its close button's name for screen readers. */
  "pick.close": "Cerrar",
  /* Under the view. {render}, {photos}: the surface buttons; {customise}: the Customise button. */
  note:
    "La exportación 3D propia de KiCad: la placa, su cobre y los modelos de los componentes (los componentes estándar, de la biblioteca de KiCad; el chip del sensor, el obturador y los conectores son modelos propios del autor). «{render}» pinta el dibujo de KiCad sobre la placa (cada placa con su aspecto predeterminado; «{customise}» cambia las luces y los colores); «{photos}» le pone encima las fotos alineadas del original, tal cual.",

  /* The Customise button: its text, its tooltip, and the mark after it when the look differs from the default. */
  "customise.button": "Personalizar",
  "customise.title": "Personalizar el renderizado 3D",
  "customise.titleChanged": "Personalizar el renderizado 3D (cambiado respecto al predeterminado de esta placa)",
  "customise.changed": "(cambiado)",
  /* The drawer: its close button (Esc: the key). */
  "drawer.close": "Cerrar el panel de personalización",
  "drawer.closeTitle": "Cerrar (Esc)",
  /* "Start from": a list of whole looks; "Your settings" while the look is none of them. */
  "drawer.start": "Partir de",
  "drawer.yours": "Tus ajustes",
  "start.default": "Predeterminado de esta placa",
  "start.outline": "Con un contorno fino",
  "start.orthographic": "Cámara ortográfica (como en KiCad)",
  /* Only on the dev server. */
  "start.old": "Aspecto antiguo (solo desarrollo)",
  /* Three lists: the lighting, the colours (a palette), the outline round the copper. */
  "field.lighting": "Iluminación",
  "field.palette": "Colores",
  "field.edge": "Contorno",
  "rig.L2": "Mate suave",
  "rig.L1": "Sin iluminar (colores exactos)",
  "rig.L3": "Satinado",
  "rig.L0": "Estudio (brillante, reflejos)",
  "pal.PB": "Azul (el de las placas azules)",
  "pal.PG": "Verde (el de las placas verdes)",
  "pal.P1": "Colores medidos de esta placa",
  "pal.P2": "Colores de referencia",
  "pal.P3": "Colores de KiCad",
  "edge.none": "Ninguno",
  "edge.thin": "Contorno oscuro fino",
  "edge.soft": "Sombra suave",
  /* The sliders (their value is shown beside them). */
  "slider.light": "Luz",
  "slider.contrast": "Contraste",
  "slider.gloss": "Brillo",
  "slider.partsLight": "Claridad de los componentes",
  "slider.partsGloss": "Brillo de los componentes",
  "slider.fov": "Campo de visión",
  "slider.outlineWidth": "Ancho del contorno",
  /* The contrast's value: off (a copper colour set by hand), or auto with the ratio in effect ({ratio}: 1.98). */
  "contrast.off": "desact.",
  "contrast.auto": "auto {ratio}",
  /* The sliders' tooltips. "Colores, más abajo": the drawer's Colours section. */
  "contrast.offTitle": "Desactivado: el color del cobre se fija a mano (Colores, más abajo)",
  "contrast.title": "Cuánto más claro es el cobre bajo la máscara que la máscara sola (0 = auto)",
  "gloss.title": "El brillo de la máscara (iluminación mate suave y satinada)",
  "partsLight.title": "Lo luminosos que se ven los componentes junto a la placa",
  "partsGloss.title":
    "Lo brillantes que son los componentes: sus cuerpos de plástico, los pines metálicos y la bobina a la vez (0 = totalmente mate, 1 = como vienen los modelos, más = más brillantes)",
  "fov.title":
    "La perspectiva de la cámara: de ortográfica (ninguna, como los renderizados de KiCad) a gran angular; la placa conserva su tamaño en pantalla",
  /* The field of view's value at 0 (a narrow column; a soft hyphen lets it break). */
  "fov.ortho": "orto­gráfica",
  /* {w}: the outline's width (4.0). */
  "outlineWidth.value": "{w} mil",

  /* The colours set by hand (a folding section), one row each: the colour's name ... */
  "colours.summary": "Colores",
  "colour.cu": "cobre bajo máscara",
  "colour.ba": "máscara sola",
  "colour.ed": "contorno",
  "colour.pa": "pads / acabado",
  "colour.si": "serigrafía",
  "colour.sd": "canto de la placa",
  "colour.bg": "fondo",
  "colour.cm": "bobina",
  /* ... the hex field's name for screen readers ({name}: the colour's name above) ... */
  "colour.hex": "{name} (hex)",
  /* ... a colour set by hand: a button back to the look's own ({colour}: #E9C577) ... */
  "colour.reset": "restablecer",
  "colour.resetTitle": "volver a {colour}",
  /* ... else what the colour is: the board's default, or the look's own, or no coil on this board. */
  "colour.default": "predet.",
  "colour.defaultTitle": "el color predeterminado de esta placa",
  "colour.auto": "auto",
  "colour.autoTitle": "el color propio del aspecto",
  "colour.noCoil": "sin bobina aquí",
  /* With the photos shown. {render}: the "Renderizado 3D" button. */
  "drawer.photosNote": "Estos ajustes cambian el «{render}»; las fotos se muestran tal cual.",
  /* The drawer's foot: copy this view's link (and what happened), back to the default, keep the look for every board. */
  "drawer.copy": "copiar enlace",
  "drawer.copied": "enlace copiado",
  "drawer.copyBlocked": "copia bloqueada",
  "drawer.reset": "restablecer el predeterminado",
  "drawer.everyBoard": "aplicar a todas las placas",
  "drawer.everyBoardTitle":
    "Mantener este aspecto en este dispositivo para todas las placas, hasta desactivarlo o restablecerlo",
  /* The look's code: "aspecto" then the code (<code/>: the code itself); its tooltip with the default code ({look}). */
  "drawer.lookCode": "aspecto <code/>",
  "drawer.defaultTitle": "Predeterminado de esta placa: {look}",
  /* The board's family (its default look); {board}: the board's id. */
  "drawer.blue": "{board}: una placa azul",
  "drawer.green": "{board}: una placa verde",

  /* The axis legend of both 3D views: its name for screen readers and its tooltip (the balls: X, Y, Z). */
  "axes.label": "Ejes: haz clic en una bola para mirar a lo largo de su eje (arriba, abajo, delante, detrás, izquierda, derecha)",
  "axes.title": "Haz clic en una bola: mirar a lo largo de ese eje",
} satisfies Translation<"model3d", "es">;
