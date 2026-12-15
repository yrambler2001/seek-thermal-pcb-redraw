/**
 * Namespace `board`, Serbian, Latin script, ekavian (sr). Translated from ../../locales/en/board.ts (its comments
 * kept). Kept as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML, AVIF,
 * README, CI, DNP, MPN. The Layers tab's names used here: Slojevi (Layers), Fotografije (Photos), Rendgen (X-ray).
 */
import type { Translation } from "../../types";

export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "Nema ploče `{board}`. <home>Sve ploče</home>",

  /* The head under the board's id: the board's title (boards namespace) · this · the copper layer count · used with. */
  "head.marking": "oznaka „{marking}“",
  /* <boards/>: the linked ids of the boards it pairs with. */
  "head.usedWith": "koristi se uz <boards/>",

  /* The tab row (its screen-reader name, then the tabs). Layers, Boardview, Schematic: the viewers' names. */
  "tabs.label": "Prikazi ploče",
  "tab.overview": "Pregled",
  "tab.3d": "3D",
  "tab.layers": "Slojevi",
  "tab.boardview": "Boardview",
  "tab.schematic": "Šema",
  "tab.downloads": "Preuzimanja",

  /* The 3D tab's two modes (a button pair; lower case, as a phrase). */
  "mode.label": "3D prikaz",
  "mode.parts": "ploča sa komponentama",
  "mode.stack": "njeni slojevi, razmaknuti",
  "loading.3d": "Učitavanje 3D prikaza...",
  "loading.layers": "Učitavanje prikaza slojeva...",
  "loading.boardview": "Učitavanje prikaza Boardview...",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Renderi",
  "renders.3d": "3D render",
  "renders.kicad": "KiCad render",
  "renders.kicadNote": "Sopstveni render KiCada (kicad-cli), u bojama iz strukture slojeva ploče",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "<view>3D prikaz</view> sajta u podrazumevanom izgledu ove ploče",
  /* The renders' captions. */
  "caption.3d.top": "3D render, gornja strana",
  "caption.3d.bottom": "3D render, donja strana (gledano odozdo)",
  "caption.3d.iso": "3D render, pod uglom",
  "caption.kicad.top": "KiCad render, gornja strana",
  "caption.kicad.bottom": "KiCad render, donja strana (gledano odozdo)",
  "caption.kicad.iso": "KiCad render, pod uglom",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "3D render ploče {board} (3D prikaz sajta, podrazumevani izgled), pogled odozgo",
  "alt.3d.bottom": "3D render ploče {board} (3D prikaz sajta, podrazumevani izgled), pogled odozdo",
  "alt.3d.iso": "3D render ploče {board} (3D prikaz sajta, podrazumevani izgled), pogled pod uglom",
  "alt.kicad.top": "KiCad 3D render ploče {board}, pogled odozgo",
  "alt.kicad.bottom": "KiCad 3D render ploče {board}, pogled odozdo",
  "alt.kicad.iso": "KiCad 3D render ploče {board}, pogled pod uglom",

  /* Overview: the Facts table (the row names, and the values that have words). Numbers arrive written the language's
   * way. */
  "facts.caption": "Podaci (iz KiCad projekta)",
  "facts.size": "Dimenzije",
  "facts.sizeValue": "{w} x {h} mm (kontura)",
  "facts.copper": "Bakarni slojevi",
  "facts.thickness": "Debljina",
  "facts.thicknessValue": "{mm} mm",
  "facts.finish": "Završna obrada",
  "facts.maskSilk": "Lemna maska / sitoštampa",
  /* The silkscreen's colour as KiCad's stack-up names it. */
  "facts.colourWhite": "Bela",
  "facts.parts": "Komponente",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Mreže / vije / vodovi / zone",

  /* Overview: the photos of the original board. "Layers", "Photos" and "X-ray" are the Layers tab's own names: use the
   * words that tab uses. {doc}: a document of the repository (docs/SITE.md). */
  "photos.title": "Fotografije originala",
  "photos.text":
    "Svaka fotografija je poravnata sa pločom ({doc}, odeljak 7). Kliknite na jednu da biste je otvorili u kartici „Slojevi“ (njena stavka u grupi „Fotografije“ ili „Rendgen“; tamo izaberite bakarni sloj da biste preko nje postavili KiCad crtež).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Fotografija: {layers}",
  "photos.readme": "README ploče (metod, merenja, status)",

  /* Overview: the parts table. */
  "parts.title": "Komponente",
  "parts.mechanical": "i mehanički otisci (rupe, oznake)",
  "parts.ref": "Oznaka",
  "parts.value": "Vrednost",
  "parts.side": "Strana",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Proizvođač",
  "parts.replacement": "Zamena",
  "parts.description": "Opis",
  "parts.datasheet": "Tehnički list",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "pinovi i mreže",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell). */
  "parts.sideTop": "gore",
  "parts.sideBottom": "dole",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "tehnički list",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · list šeme {sheet}",
  "pins.pin": "Pin",
  "pins.name": "Naziv",
  "pins.net": "Mreža",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (u šemi: {schNet})",
  "note.untested":
    "Nije proizvedeno niti testirano: nijedna ploča još nije napravljena po ovim datotekama. Ponovni crteži prema fotografijama mogu sadržati greške u očitavanju.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "U ovoj verziji sajta nema PDF-a šeme.",
  "pdf.text": "Šema u PDF formatu ({size}), nacrtana iz liste mreža, uz tehničke listove komponenata.",
  "pdf.open": "Otvori PDF",
  "pdf.download": "Preuzmi",
  "pdf.label": "Šema ploče {board}",
  "pdf.fallback": "Ovaj pregledač ovde ne prikazuje PDF: <open>otvorite PDF šeme</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "Iz izdanja {tag}",
  "dl.releaseText":
    "KiCad projekti nisu u repozitorijumu: CI ih pravi iz datoteka sa odlukama i objavljuje kao priloge izdanja. Otvorite ih u KiCadu 10.0.x; nazivi fascikli sadrže razmake.",
  /* The release's files, as the data names them (matched by their English words; another wording shows as it is). */
  "dl.boardZip": "Ova ploča: KiCad projekat, datoteke za proizvodnju, Boardview, PDF šeme, fotografije",
  "dl.allZip": "Svih devet ploča i pet parova",
  "dl.siteData": "Podaci ovog sajta za sve ploče: 3D modeli, crteži slojeva, geometrija, delovi fotografija",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(još nije objavljeno: link radi kada izdanje {tag} bude postojalo)",
  "dl.missing": "(nije u ovom izdanju)",
  "dl.served": "Sa ovog sajta",
  "dl.schematicPdf": "Šema (PDF)",
  "dl.brd": "Boardview (.brd): otvara se u programima OpenBoardView, FlexBV i drugim Boardview prikazivačima",
  "dl.d356": "IPC-D-356 lista mreža (.d356, izvoz iz KiCada): svaki pad sa svojom mrežom i položajem",
  "dl.glb": "3D model (GLB, kompresovan pomoću meshopt)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Crteži slojeva (SVG, KiCad mm; viewBox je okvir fotografije):",
  "dl.repo": "U repozitorijumu",
  "dl.decisions": "projektne odluke (YAML) po kojima je ploča napravljena, njen README i provere",
  "dl.photos": "fotografije kako su objavljene (AVIF, pogled odozgo, sa trakom natpisa)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Licence</licences>: KiCad datoteke {hardware}, fotografije {photos}.",
} satisfies Translation<"board", "sr">;
