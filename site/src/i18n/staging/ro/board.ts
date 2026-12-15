/**
 * Namespace `board`, Romanian (ro). Translated from ../../locales/en/board.ts (its comments kept). Kept as they are:
 * KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML, AVIF, README, CI, DNP, MPN.
 * The Layers tab's names used here: Straturi (Layers), Fotografii (Photos), Raze X (X-ray).
 */
import type { Translation } from "../../types";

export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "Nu există placa `{board}`. <home>Toate plăcile</home>",

  /* The head under the board's id: the board's title (boards namespace) · this · the copper layer count · used with. */
  "head.marking": "marcaj „{marking}”",
  /* <boards/>: the linked ids of the boards it pairs with. */
  "head.usedWith": "folosită cu <boards/>",

  /* The tab row (its screen-reader name, then the tabs). Layers, Boardview, Schematic: the viewers' names. */
  "tabs.label": "Vederi ale plăcii",
  "tab.overview": "Prezentare",
  "tab.3d": "3D",
  "tab.layers": "Straturi",
  "tab.boardview": "Boardview",
  "tab.schematic": "Schemă",
  "tab.downloads": "Descărcări",

  /* The 3D tab's two modes (a button pair; lower case, as a phrase). */
  "mode.label": "Vedere 3D",
  "mode.parts": "placa cu componentele ei",
  "mode.stack": "straturile ei, depărtate",
  "loading.3d": "Se încarcă vizualizatorul 3D...",
  "loading.layers": "Se încarcă vizualizatorul de straturi...",
  "loading.boardview": "Se încarcă Boardview...",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Randări",
  "renders.3d": "Randare 3D",
  "renders.kicad": "Randare KiCad",
  "renders.kicadNote": "Randarea proprie a KiCad (kicad-cli), în culorile din structura straturilor plăcii",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "<view>Vederea 3D</view> a site-ului, în aspectul implicit al acestei plăci",
  /* The renders' captions. */
  "caption.3d.top": "Randare 3D, fața superioară",
  "caption.3d.bottom": "Randare 3D, fața inferioară (văzută de dedesubt)",
  "caption.3d.iso": "Randare 3D, în perspectivă",
  "caption.kicad.top": "Randare KiCad, fața superioară",
  "caption.kicad.bottom": "Randare KiCad, fața inferioară (văzută de dedesubt)",
  "caption.kicad.iso": "Randare KiCad, în perspectivă",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "Randare 3D a plăcii {board} (vederea 3D a site-ului, aspect implicit), vedere de sus",
  "alt.3d.bottom": "Randare 3D a plăcii {board} (vederea 3D a site-ului, aspect implicit), vedere de jos",
  "alt.3d.iso": "Randare 3D a plăcii {board} (vederea 3D a site-ului, aspect implicit), vedere în perspectivă",
  "alt.kicad.top": "Randare 3D KiCad a plăcii {board}, vedere de sus",
  "alt.kicad.bottom": "Randare 3D KiCad a plăcii {board}, vedere de jos",
  "alt.kicad.iso": "Randare 3D KiCad a plăcii {board}, vedere în perspectivă",

  /* Overview: the Facts table (the row names, and the values that have words). Numbers arrive written the language's
   * way. */
  "facts.caption": "Date tehnice (din proiectul KiCad)",
  "facts.size": "Dimensiuni",
  "facts.sizeValue": "{w} x {h} mm (contur)",
  "facts.copper": "Straturi de cupru",
  "facts.thickness": "Grosime",
  "facts.thicknessValue": "{mm} mm",
  "facts.finish": "Finisaj",
  "facts.maskSilk": "Mască de lipire / serigrafie",
  /* The silkscreen's colour as KiCad's stack-up names it. */
  "facts.colourWhite": "Alb",
  "facts.parts": "Componente",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Rețele / via-uri / trasee / zone",

  /* Overview: the photos of the original board. "Layers", "Photos" and "X-ray" are the Layers tab's own names: use the
   * words that tab uses. {doc}: a document of the repository (docs/SITE.md). */
  "photos.title": "Fotografii ale originalului",
  "photos.text":
    "Fiecare fotografie este aliniată la placă ({doc}, secțiunea 7). Faceți clic pe una pentru a o deschide în Straturi (intrarea ei din Fotografii sau Raze X; alegeți acolo un strat de cupru pentru a suprapune desenul KiCad peste ea).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Fotografie: {layers}",
  "photos.readme": "README-ul plăcii (metodă, măsurători, stare)",

  /* Overview: the parts table. */
  "parts.title": "Componente",
  "parts.mechanical": "și amprentele mecanice (găuri, marcaje)",
  "parts.ref": "Ref.",
  "parts.value": "Valoare",
  "parts.side": "Față",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Producător",
  "parts.replacement": "Înlocuitor",
  "parts.description": "Descriere",
  "parts.datasheet": "Fișă tehnică",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "pini și rețele",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell). */
  "parts.sideTop": "sus",
  "parts.sideBottom": "jos",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "fișă tehnică",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · foaia de schemă {sheet}",
  "pins.pin": "Pin",
  "pins.name": "Nume",
  "pins.net": "Rețea",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (în schemă: {schNet})",
  "note.untested":
    "Nefabricate și netestate: încă nu s-a realizat nicio placă după aceste fișiere. Redesenările după fotografii pot conține erori de citire.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "Acest build nu conține PDF-ul schemei.",
  "pdf.text": "Schema în format PDF ({size}), desenată după lista de rețele, cu fișele tehnice ale componentelor.",
  "pdf.open": "Deschideți PDF-ul",
  "pdf.download": "Descărcați",
  "pdf.label": "Schema plăcii {board}",
  "pdf.fallback": "Acest browser nu afișează PDF-ul aici: <open>deschideți PDF-ul schemei</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "Din versiunea {tag}",
  "dl.releaseText":
    "Proiectele KiCad nu se află în depozit: sunt generate de CI din fișierele de decizii și publicate ca fișiere ale versiunii. Deschideți-le cu KiCad 10.0.x; numele dosarelor conțin spații.",
  /* The release's files, as the data names them (matched by their English words; another wording shows as it is). */
  "dl.boardZip": "Această placă: proiect KiCad, fișiere de fabricație, Boardview, schemă PDF, fotografii",
  "dl.allZip": "Toate cele nouă plăci și cele cinci perechi",
  "dl.siteData": "Datele acestui site pentru toate plăcile: modele 3D, desene ale straturilor, geometrie, dale de fotografii",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(încă nepublicat: linkul funcționează după ce apare versiunea {tag})",
  "dl.missing": "(nu există în această versiune)",
  "dl.served": "Oferite de acest site",
  "dl.schematicPdf": "Schemă (PDF)",
  "dl.brd": "Boardview (.brd): se deschide în OpenBoardView, FlexBV și alte programe Boardview",
  "dl.d356": "Listă de rețele IPC-D-356 (.d356, exportul KiCad): fiecare pad cu rețeaua și poziția lui",
  "dl.glb": "Model 3D (GLB, comprimat cu meshopt)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Desene ale straturilor (SVG, mm KiCad; viewBox-ul este cadrul fotografiei):",
  "dl.repo": "În depozit",
  "dl.decisions": "deciziile de proiectare (YAML) după care este construită placa, README-ul ei și verificările",
  "dl.photos": "fotografiile așa cum au fost publicate (AVIF, vedere de sus, cu banda de legendă)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Licențe</licences>: fișierele KiCad {hardware}, fotografiile {photos}.",
} satisfies Translation<"board", "ro">;
