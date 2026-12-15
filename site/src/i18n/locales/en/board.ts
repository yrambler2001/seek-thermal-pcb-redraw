/**
 * Namespace `board`, English source: a board's page (pages/Board.tsx): its head and tab names, the 3D tab's mode
 * buttons, the Overview (renders, Facts, photos, parts), the schematic as PDF, Downloads. The download list itself is
 * also the pair page's.
 *
 * Owner: phase 1. The viewers inside the tabs (Layers, 3D, Boardview, Schematic) have namespaces of their own
 * (phase 2). Keep as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML,
 * AVIF, README, CI, ENIG, DNP, MPN (or your language's usual abbreviation for a manufacturer part number).
 */

import type { NamespaceMessages } from "../../types";

export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "No board `{board}`. <home>All boards</home>",

  /* The head under the board's id: the board's title (boards namespace) · this · the copper layer count · used with. */
  "head.marking": "marking \"{marking}\"",
  /* <boards/>: the linked ids of the boards it pairs with. */
  "head.usedWith": "used with <boards/>",

  /* The tab row (its screen-reader name, then the tabs). Layers, Boardview, Schematic: the viewers' names. */
  "tabs.label": "Board views",
  "tab.overview": "Overview",
  "tab.3d": "3D",
  "tab.layers": "Layers",
  "tab.boardview": "Boardview",
  "tab.schematic": "Schematic",
  "tab.downloads": "Downloads",

  /* The 3D tab's two modes (a button pair; lower case in English, as a phrase). */
  "mode.label": "3D view",
  "mode.parts": "the board with its parts",
  "mode.stack": "its layers, pulled apart",
  "loading.3d": "Loading the 3D viewer...",
  "loading.layers": "Loading the layers viewer...",
  "loading.boardview": "Loading the boardview...",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Renders",
  "renders.3d": "3D render",
  "renders.kicad": "KiCad render",
  "renders.kicadNote": "KiCad's own render (kicad-cli), in the board's stack-up colours",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "The site's <view>3D view</view> in this board's default look",
  /* The renders' captions. */
  "caption.3d.top": "3D render, top",
  "caption.3d.bottom": "3D render, bottom (seen from below)",
  "caption.3d.iso": "3D render, angled",
  "caption.kicad.top": "KiCad render, top",
  "caption.kicad.bottom": "KiCad render, bottom (seen from below)",
  "caption.kicad.iso": "KiCad render, angled",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "3D render of {board} (the site's 3D view, default look), top view",
  "alt.3d.bottom": "3D render of {board} (the site's 3D view, default look), bottom view",
  "alt.3d.iso": "3D render of {board} (the site's 3D view, default look), angled view",
  "alt.kicad.top": "KiCad 3D render of {board}, top view",
  "alt.kicad.bottom": "KiCad 3D render of {board}, bottom view",
  "alt.kicad.iso": "KiCad 3D render of {board}, angled view",

  /* Overview: the Facts table (the row names, and the values that have words). Numbers arrive written the language's
   * way. */
  "facts.caption": "Facts (from the KiCad project)",
  "facts.size": "Size",
  "facts.sizeValue": "{w} x {h} mm (outline)",
  "facts.copper": "Copper layers",
  "facts.thickness": "Thickness",
  "facts.thicknessValue": "{mm} mm",
  "facts.finish": "Finish",
  "facts.maskSilk": "Solder mask / silkscreen",
  /* The silkscreen's colour as KiCad's stack-up names it. */
  "facts.colourWhite": "White",
  "facts.parts": "Parts",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Nets / vias / tracks / zones",

  /* Overview: the photos of the original board. "Layers", "Photos" and "X-ray" are the Layers tab's own names: use the
   * words that tab uses. {doc}: a document of the repository (docs/SITE.md). */
  "photos.title": "Photos of the original",
  "photos.text":
    "Each photo aligned to the board ({doc} section 7). Click one to open it in Layers (its entry under Photos or X-ray; pick a copper layer there to lay the KiCad drawing over it).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Photo: {layers}",
  "photos.readme": "The board's README (method, measurements, status)",

  /* Overview: the parts table. */
  "parts.title": "Parts",
  "parts.mechanical": "also mechanical footprints (holes, marks)",
  "parts.ref": "Ref",
  "parts.value": "Value",
  "parts.side": "Side",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Manufacturer",
  "parts.replacement": "Replacement",
  "parts.description": "Description",
  "parts.datasheet": "Datasheet",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "pins and nets",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell). */
  "parts.sideTop": "top",
  "parts.sideBottom": "bottom",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "datasheet",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · schematic sheet {sheet}",
  "pins.pin": "Pin",
  "pins.name": "Name",
  "pins.net": "Net",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (schematic: {schNet})",
  "note.untested":
    "Not fabricated or tested: no board has been made from these files yet. Redraws from photos can contain reading errors.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "No schematic PDF in this build.",
  "pdf.text": "The schematic as PDF ({size}), drawn from the netlist with the parts' datasheets.",
  "pdf.open": "Open the PDF",
  "pdf.download": "Download",
  "pdf.label": "Schematic of {board}",
  "pdf.fallback": "This browser shows no PDF here: <open>open the schematic PDF</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "From the release {tag}",
  "dl.releaseText":
    "The KiCad projects are not in the repository: they are built by CI from the decision files and published as release assets. Open them with KiCad 10.0.x; folder names contain spaces.",
  /* The release's files, as the data names them (matched by these English words; another wording shows as it is). */
  "dl.boardZip": "This board: KiCad project, fab files, boardview, schematic PDF, photos",
  "dl.allZip": "All nine boards and the five pairs",
  "dl.siteData": "This site's data for all boards: 3D models, layer drawings, geometry, photo tiles",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(not released yet: the link works once release {tag} exists)",
  "dl.missing": "(not on this release)",
  "dl.served": "Served by this site",
  "dl.schematicPdf": "Schematic (PDF)",
  "dl.brd": "Boardview (.brd): opens in OpenBoardView, FlexBV and other boardview viewers",
  "dl.d356": "IPC-D-356 netlist (.d356, KiCad's export): every pad with its net and position",
  "dl.glb": "3D model (GLB, meshopt-compressed)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Layer drawings (SVG, KiCad mm; the viewBox is the photo frame):",
  "dl.repo": "In the repository",
  "dl.decisions": "the design decisions (YAML) the board is built from, its README and reviews",
  "dl.photos": "the photos as published (AVIF, top view, with caption strip)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Licences</licences>: the KiCad files {hardware}, the photos {photos}.",
} as const satisfies NamespaceMessages;
