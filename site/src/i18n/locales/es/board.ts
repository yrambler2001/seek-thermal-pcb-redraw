/**
 * Namespace `board`, Español (es). Translated from ../../locales/en/board.ts (keep its comments' meaning; you may
 * translate them). Kept as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML,
 * AVIF, README, CI, ENIG, DNP, MPN, viewBox.
 */
import type { Translation } from "../../types";

export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "No existe la placa `{board}`. <home>Todas las placas</home>",

  /* The head under the board's id: the board's title · this · the copper layer count · used with. */
  "head.marking": "marcado «{marking}»",
  /* <boards/>: the linked ids of the boards it pairs with. Said of the board (feminine). */
  "head.usedWith": "usada con <boards/>",

  /* The tab row (its screen-reader name, then the tabs). */
  "tabs.label": "Vistas de la placa",
  "tab.overview": "Resumen",
  "tab.3d": "3D",
  "tab.layers": "Capas",
  "tab.boardview": "Boardview",
  "tab.schematic": "Esquema",
  "tab.downloads": "Descargas",

  /* The 3D tab's two modes (a button pair; lower case, as a phrase). */
  "mode.label": "Vista 3D",
  "mode.parts": "la placa con sus componentes",
  "mode.stack": "sus capas, separadas",
  "loading.3d": "Cargando el visor 3D...",
  "loading.layers": "Cargando el visor de capas...",
  "loading.boardview": "Cargando el Boardview...",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Renderizados",
  "renders.3d": "Renderizado 3D",
  "renders.kicad": "Renderizado de KiCad",
  "renders.kicadNote": "El propio renderizado de KiCad (kicad-cli), con los colores del apilado de la placa",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "La <view>vista 3D</view> del sitio, con el aspecto predeterminado de esta placa",
  /* The renders' captions. */
  "caption.3d.top": "Renderizado 3D, cara superior",
  "caption.3d.bottom": "Renderizado 3D, cara inferior (vista desde abajo)",
  "caption.3d.iso": "Renderizado 3D, vista oblicua",
  "caption.kicad.top": "Renderizado de KiCad, cara superior",
  "caption.kicad.bottom": "Renderizado de KiCad, cara inferior (vista desde abajo)",
  "caption.kicad.iso": "Renderizado de KiCad, vista oblicua",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "Renderizado 3D de {board} (la vista 3D del sitio, aspecto predeterminado), vista superior",
  "alt.3d.bottom": "Renderizado 3D de {board} (la vista 3D del sitio, aspecto predeterminado), vista inferior",
  "alt.3d.iso": "Renderizado 3D de {board} (la vista 3D del sitio, aspecto predeterminado), vista oblicua",
  "alt.kicad.top": "Renderizado 3D de KiCad de {board}, vista superior",
  "alt.kicad.bottom": "Renderizado 3D de KiCad de {board}, vista inferior",
  "alt.kicad.iso": "Renderizado 3D de KiCad de {board}, vista oblicua",

  /* Overview: the Facts table (the row names, and the values that have words). */
  "facts.caption": "Características (del proyecto de KiCad)",
  "facts.size": "Tamaño",
  "facts.sizeValue": "{w} x {h} mm (contorno)",
  "facts.copper": "Capas de cobre",
  "facts.thickness": "Espesor",
  "facts.thicknessValue": "{mm} mm",
  "facts.finish": "Acabado",
  "facts.maskSilk": "Máscara de soldadura / serigrafía",
  /* The silkscreen's colour as KiCad's stack-up names it. */
  "facts.colourWhite": "Blanco",
  "facts.parts": "Componentes",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Redes / vías / pistas / zonas",

  /* Overview: the photos of the original board. "Capas" is the Layers tab; "Fotos" and "Rayos X" the Layers tab's
   * own group names (phase 2 must use the same). {doc}: a document of the repository (docs/SITE.md). */
  "photos.title": "Fotos del original",
  "photos.text":
    "Cada foto está alineada con la placa ({doc}, sección 7). Haz clic en una para abrirla en la pestaña Capas (su entrada en Fotos o en Rayos X; elige allí una capa de cobre para superponerle el dibujo de KiCad).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Foto: {layers}",
  "photos.readme": "El README de la placa (método, medidas, estado)",

  /* Overview: the parts table. */
  "parts.title": "Componentes",
  "parts.mechanical": "también las huellas mecánicas (orificios, marcas)",
  "parts.ref": "Ref.",
  "parts.value": "Valor",
  "parts.side": "Cara",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Fabricante",
  "parts.replacement": "Sustituto",
  "parts.description": "Descripción",
  "parts.datasheet": "Hoja de datos",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "pines y redes",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell). */
  "parts.sideTop": "superior",
  "parts.sideBottom": "inferior",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "hoja de datos",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · hoja del esquema {sheet}",
  "pins.pin": "Pin",
  "pins.name": "Nombre",
  "pins.net": "Red",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (esquema: {schNet})",
  "note.untested":
    "Sin fabricar ni probar: todavía no se ha fabricado ninguna placa con estos archivos. Un redibujo a partir de fotos puede contener errores de lectura.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "No hay PDF del esquema en esta compilación.",
  "pdf.text":
    "El esquema en PDF ({size}), dibujado a partir de la lista de redes con las hojas de datos de los componentes.",
  "pdf.open": "Abrir el PDF",
  "pdf.download": "Descargar",
  "pdf.label": "Esquema de {board}",
  "pdf.fallback": "Este navegador no muestra el PDF aquí: <open>abre el PDF del esquema</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "De la versión {tag}",
  "dl.releaseText":
    "Los proyectos de KiCad no están en el repositorio: la integración continua (CI) los genera a partir de los archivos de decisiones y los publica como archivos de la versión. Ábrelos con KiCad 10.0.x; los nombres de las carpetas contienen espacios.",
  /* The release's files, as the data names them (matched by the English words). */
  "dl.boardZip": "Esta placa: proyecto de KiCad, archivos de fabricación, boardview, PDF del esquema, fotos",
  "dl.allZip": "Las nueve placas y los cinco pares",
  "dl.siteData":
    "Los datos de este sitio para todas las placas: modelos 3D, dibujos de las capas, geometría, teselas de las fotos",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(aún sin publicar: el enlace funcionará cuando exista la versión {tag})",
  "dl.missing": "(no está en esta versión)",
  "dl.served": "Disponibles en este sitio",
  "dl.schematicPdf": "Esquema (PDF)",
  "dl.brd": "Boardview (.brd): se abre en OpenBoardView, FlexBV y otros visores de boardview",
  "dl.d356": "Lista de redes IPC-D-356 (.d356, exportada por KiCad): cada pad con su red y su posición",
  "dl.glb": "Modelo 3D (GLB, comprimido con meshopt)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Dibujos de las capas (SVG, en mm de KiCad; el viewBox es el encuadre de la foto):",
  "dl.repo": "En el repositorio",
  "dl.decisions": "las decisiones de diseño (YAML) con las que se genera la placa, su README y sus revisiones",
  "dl.photos": "las fotos tal como se publicaron (AVIF, vista superior, con la franja de leyenda)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Licencias</licences>: los archivos de KiCad, {hardware}; las fotos, {photos}.",
} satisfies Translation<"board", "es">;
