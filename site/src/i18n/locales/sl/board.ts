/** Namespace `board`, Slovenian (slovenščina). Translated from ../../locales/en/board.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* Kept as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML, AVIF, README,
 * CI, ENIG, DNP, MPN. KiCad's sl translation is small (145 entries); its words where it has them: sloj, baker,
 * podnožje, otoček, skoznja luknja, vozlišče, povezava (a track), območje, obris. Board "plošča", printed circuit board
 * "tiskano vezje", circuit "vezje". */
export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "Plošče `{board}` ni. <home>Vse plošče</home>",

  /* The head under the board's id: the board's title (boards namespace) · this · the copper layer count · used with. */
  "head.marking": "oznaka »{marking}«",
  /* <boards/>: the linked ids of the boards it pairs with ("na" fits ids starting with S, M or N alike). */
  "head.usedWith": "priključuje se na <boards/>",

  /* The tab row (its screen-reader name, then the tabs). Layers, Boardview, Schematic: the viewers' names. */
  "tabs.label": "Pogledi na ploščo",
  "tab.overview": "Pregled",
  "tab.3d": "3D",
  "tab.layers": "Sloji",
  "tab.boardview": "Boardview",
  "tab.schematic": "Shema",
  "tab.downloads": "Prenosi",

  /* The 3D tab's two modes (a button pair; lower case, as a phrase). */
  "mode.label": "3D-pogled",
  "mode.parts": "plošča s komponentami",
  "mode.stack": "njeni sloji, razmaknjeni",
  "loading.3d": "Nalaganje 3D-pregledovalnika...",
  "loading.layers": "Nalaganje pregledovalnika slojev...",
  "loading.boardview": "Nalaganje pregledovalnika Boardview...",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Upodobitve",
  "renders.3d": "3D-upodobitev",
  "renders.kicad": "Upodobitev iz KiCada",
  "renders.kicadNote": "Lastna upodobitev programa KiCad (kicad-cli) v barvah zgradbe slojev plošče",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "<view>3D-pogled</view> tega spletnega mesta v privzetem videzu te plošče",
  /* The renders' captions. */
  "caption.3d.top": "3D-upodobitev, zgornja stran",
  "caption.3d.bottom": "3D-upodobitev, spodnja stran (gledano od spodaj)",
  "caption.3d.iso": "3D-upodobitev, poševno",
  "caption.kicad.top": "Upodobitev iz KiCada, zgornja stran",
  "caption.kicad.bottom": "Upodobitev iz KiCada, spodnja stran (gledano od spodaj)",
  "caption.kicad.iso": "Upodobitev iz KiCada, poševno",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "3D-upodobitev plošče {board} (3D-pogled tega spletnega mesta, privzeti videz), pogled od zgoraj",
  "alt.3d.bottom": "3D-upodobitev plošče {board} (3D-pogled tega spletnega mesta, privzeti videz), pogled od spodaj",
  "alt.3d.iso": "3D-upodobitev plošče {board} (3D-pogled tega spletnega mesta, privzeti videz), poševni pogled",
  "alt.kicad.top": "3D-upodobitev plošče {board} iz KiCada, pogled od zgoraj",
  "alt.kicad.bottom": "3D-upodobitev plošče {board} iz KiCada, pogled od spodaj",
  "alt.kicad.iso": "3D-upodobitev plošče {board} iz KiCada, poševni pogled",

  /* Overview: the Facts table (the row names, and the values that have words). Numbers arrive written the language's
   * way. */
  "facts.caption": "Podatki (iz projekta KiCad)",
  "facts.size": "Mere",
  "facts.sizeValue": "{w} x {h} mm (obris)",
  "facts.copper": "Bakreni sloji",
  "facts.thickness": "Debelina",
  "facts.thicknessValue": "{mm} mm",
  "facts.finish": "Površinska obdelava",
  "facts.maskSilk": "Spajkalna maska / sitotisk",
  /* The silkscreen's colour as KiCad's stack-up names it. */
  "facts.colourWhite": "Bela",
  "facts.parts": "Komponente",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Vozlišča / skoznje luknje / povezave / območja",

  /* Overview: the photos of the original board. "Sloji" is the tab's name (board:tab.layers); "Fotografije" and
   * "Rentgen" are the Layers tab's own group names (phase 2: use these words there). {doc}: a document of the
   * repository (docs/SITE.md). */
  "photos.title": "Fotografije izvirnika",
  "photos.text":
    "Vsaka fotografija je poravnana s ploščo ({doc}, razdelek 7). Kliknite jo, da jo odprete v zavihku Sloji (njen vnos v skupini Fotografije ali Rentgen; tam izberite bakreni sloj, da čeznjo položite risbo iz KiCada).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Fotografija: {layers}",
  "photos.readme": "README plošče (metoda, meritve, stanje)",

  /* Overview: the parts table. */
  "parts.title": "Komponente",
  "parts.mechanical": "tudi mehanska podnožja (luknje, oznake)",
  "parts.ref": "Oznaka",
  "parts.value": "Vrednost",
  "parts.side": "Stran",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Proizvajalec",
  "parts.replacement": "Nadomestek",
  "parts.description": "Opis",
  "parts.datasheet": "Podatkovni list",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "priključki in vozlišča",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell; "stran" is feminine). */
  "parts.sideTop": "zgornja",
  "parts.sideBottom": "spodnja",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "podatkovni list",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · list sheme {sheet}",
  "pins.pin": "Priključek",
  "pins.name": "Ime",
  "pins.net": "Vozlišče",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (v shemi: {schNet})",
  "note.untested":
    "Ni izdelano in ni preizkušeno: po teh datotekah še ni bila izdelana nobena plošča. Prerisbe po fotografijah lahko vsebujejo napake pri branju.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id.
   * "this build" is "ta različica" (izdaja is the release). */
  "pdf.none": "V tej različici ni sheme v obliki PDF.",
  "pdf.text": "Shema v obliki PDF ({size}), narisana po seznamu vozlišč s pomočjo podatkovnih listov komponent.",
  "pdf.open": "Odpri PDF",
  "pdf.download": "Prenesi",
  "pdf.label": "Shema plošče {board}",
  "pdf.fallback": "Ta brskalnik tukaj ne more prikazati datoteke PDF: <open>odprite PDF sheme</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "Iz izdaje {tag}",
  "dl.releaseText":
    "Projektov KiCad ni v repozitoriju: CI jih zgradi iz datotek z odločitvami in objavi kot datoteke izdaje. Odprite jih s KiCadom 10.0.x; imena map vsebujejo presledke.",
  /* The release's files, as the data names them (matched by their English words; another wording shows as it is). */
  "dl.boardZip": "Ta plošča: projekt KiCad, datoteke za izdelavo, boardview, PDF sheme, fotografije",
  "dl.allZip": "Vseh devet plošč in pet parov",
  "dl.siteData": "Podatki tega spletnega mesta za vse plošče: 3D-modeli, risbe slojev, geometrija, ploščice fotografij",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(še ni izdano: povezava bo delovala, ko bo izdaja {tag} obstajala)",
  "dl.missing": "(ni v tej izdaji)",
  "dl.served": "Neposredno s tega spletnega mesta",
  "dl.schematicPdf": "Shema (PDF)",
  "dl.brd": "Boardview (.brd): odpre se v OpenBoardView, FlexBV in drugih pregledovalnikih boardview",
  "dl.d356": "Seznam vozlišč IPC-D-356 (.d356, izvoz iz KiCada): vsak otoček s svojim vozliščem in položajem",
  "dl.glb": "3D-model (GLB, stisnjen z meshopt)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Risbe slojev (SVG, v mm KiCada; viewBox je okvir fotografije):",
  "dl.repo": "V repozitoriju",
  "dl.decisions": "odločitve zasnove (YAML), iz katerih je plošča zgrajena, njen README in pregledi",
  "dl.photos": "fotografije, kot so bile objavljene (AVIF, pogled od zgoraj, s pasom z napisom)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Licence</licences>: datoteke KiCad {hardware}, fotografije {photos}.",
} satisfies Translation<"board", "sl">;
