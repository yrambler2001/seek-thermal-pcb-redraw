/**
 * Namespace `board`, Italiano (it). Translated from ../../locales/en/board.ts (keep its comments' meaning; you may
 * translate them). Kept as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML,
 * AVIF, README, CI, ENIG, DNP, MPN, viewBox.
 */
import type { Translation } from "../../types";

export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "Nessuna scheda `{board}`. <home>Tutte le schede</home>",

  /* The head under the board's id: the board's title · this · the copper layer count · used with. */
  "head.marking": "marcatura «{marking}»",
  /* <boards/>: the linked ids of the boards it pairs with. Said of the board (feminine). */
  "head.usedWith": "usata con <boards/>",

  /* The tab row (its screen-reader name, then the tabs). */
  "tabs.label": "Viste della scheda",
  "tab.overview": "Panoramica",
  "tab.3d": "3D",
  "tab.layers": "Strati",
  "tab.boardview": "Boardview",
  "tab.schematic": "Schema",
  "tab.downloads": "Download",

  /* The 3D tab's two modes (a button pair; lower case, as a phrase). */
  "mode.label": "Vista 3D",
  "mode.parts": "la scheda con i componenti",
  "mode.stack": "i suoi strati, separati",
  "loading.3d": "Caricamento del visualizzatore 3D...",
  "loading.layers": "Caricamento del visualizzatore degli strati...",
  "loading.boardview": "Caricamento del Boardview...",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Rendering",
  "renders.3d": "Rendering 3D",
  "renders.kicad": "Rendering di KiCad",
  "renders.kicadNote": "Il rendering di KiCad stesso (kicad-cli), con i colori dello stackup della scheda",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "La <view>vista 3D</view> del sito, con l’aspetto predefinito di questa scheda",
  /* The renders' captions. */
  "caption.3d.top": "Rendering 3D, lato superiore",
  "caption.3d.bottom": "Rendering 3D, lato inferiore (visto da sotto)",
  "caption.3d.iso": "Rendering 3D, vista obliqua",
  "caption.kicad.top": "Rendering di KiCad, lato superiore",
  "caption.kicad.bottom": "Rendering di KiCad, lato inferiore (visto da sotto)",
  "caption.kicad.iso": "Rendering di KiCad, vista obliqua",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "Rendering 3D di {board} (la vista 3D del sito, aspetto predefinito), vista dall’alto",
  "alt.3d.bottom": "Rendering 3D di {board} (la vista 3D del sito, aspetto predefinito), vista dal basso",
  "alt.3d.iso": "Rendering 3D di {board} (la vista 3D del sito, aspetto predefinito), vista obliqua",
  "alt.kicad.top": "Rendering 3D di KiCad di {board}, vista dall’alto",
  "alt.kicad.bottom": "Rendering 3D di KiCad di {board}, vista dal basso",
  "alt.kicad.iso": "Rendering 3D di KiCad di {board}, vista obliqua",

  /* Overview: the Facts table (the row names, and the values that have words). */
  "facts.caption": "Caratteristiche (dal progetto KiCad)",
  "facts.size": "Dimensioni",
  "facts.sizeValue": "{w} x {h} mm (contorno)",
  "facts.copper": "Strati di rame",
  "facts.thickness": "Spessore",
  "facts.thicknessValue": "{mm} mm",
  "facts.finish": "Finitura",
  "facts.maskSilk": "Maschera di saldatura / serigrafia",
  /* The silkscreen's colour as KiCad's stack-up names it. */
  "facts.colourWhite": "Bianco",
  "facts.parts": "Componenti",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Collegamenti / via / piste / zone",

  /* Overview: the photos of the original board. "Strati" is the Layers tab (said "vista Strati": "scheda" is the
   * board here); "Foto" and "Raggi X" the Layers tab's own group names (phase 2 must use the same). {doc}: a document
   * of the repository (docs/SITE.md). */
  "photos.title": "Foto dell’originale",
  "photos.text":
    "Ogni foto è allineata alla scheda ({doc}, sezione 7). Fai clic su una foto per aprirla nella vista Strati (la sua voce in Foto o in Raggi X; lì scegli uno strato di rame per sovrapporle il disegno di KiCad).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Foto: {layers}",
  "photos.readme": "Il README della scheda (metodo, misure, stato)",

  /* Overview: the parts table. */
  "parts.title": "Componenti",
  "parts.mechanical": "anche le impronte meccaniche (fori, contrassegni)",
  "parts.ref": "Rif.",
  "parts.value": "Valore",
  "parts.side": "Lato",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Produttore",
  "parts.replacement": "Sostituto",
  "parts.description": "Descrizione",
  "parts.datasheet": "Datasheet",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "pin e collegamenti",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell). */
  "parts.sideTop": "superiore",
  "parts.sideBottom": "inferiore",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "datasheet",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · foglio dello schema {sheet}",
  "pins.pin": "Pin",
  "pins.name": "Nome",
  "pins.net": "Collegamento",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (schema: {schNet})",
  "note.untested":
    "Non fabbricato né collaudato: da questi file non è ancora stata prodotta nessuna scheda. I ridisegni da foto possono contenere errori di lettura.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "Nessun PDF dello schema in questa build.",
  "pdf.text": "Lo schema in PDF ({size}), disegnato dalla netlist con i datasheet dei componenti.",
  "pdf.open": "Apri il PDF",
  "pdf.download": "Scarica",
  "pdf.label": "Schema di {board}",
  "pdf.fallback": "Questo browser non mostra il PDF qui: <open>apri il PDF dello schema</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "Dalla versione {tag}",
  "dl.releaseText":
    "I progetti KiCad non sono nel repository: l’integrazione continua (CI) li genera dai file delle decisioni e li pubblica come file della versione. Aprili con KiCad 10.0.x; i nomi delle cartelle contengono spazi.",
  /* The release's files, as the data names them (matched by the English words). */
  "dl.boardZip": "Questa scheda: progetto KiCad, file di fabbricazione, boardview, PDF dello schema, foto",
  "dl.allZip": "Tutte e nove le schede e le cinque coppie",
  "dl.siteData":
    "I dati di questo sito per tutte le schede: modelli 3D, disegni degli strati, geometria, tile delle foto",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(non ancora pubblicato: il link funzionerà quando esisterà la versione {tag})",
  "dl.missing": "(non presente in questa versione)",
  "dl.served": "Disponibili su questo sito",
  "dl.schematicPdf": "Schema (PDF)",
  "dl.brd": "Boardview (.brd): si apre in OpenBoardView, FlexBV e altri visualizzatori boardview",
  "dl.d356":
    "Netlist IPC-D-356 (.d356, esportata da KiCad): ogni piazzola con il suo collegamento e la sua posizione",
  "dl.glb": "Modello 3D (GLB, compresso con meshopt)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Disegni degli strati (SVG, mm di KiCad; il viewBox è l’inquadratura della foto):",
  "dl.repo": "Nel repository",
  "dl.decisions": "le decisioni di progetto (YAML) da cui è costruita la scheda, il suo README e le revisioni",
  "dl.photos": "le foto come sono state pubblicate (AVIF, vista dall’alto, con la striscia della didascalia)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Licenze</licences>: i file KiCad con licenza {hardware}, le foto con licenza {photos}.",
} satisfies Translation<"board", "it">;
