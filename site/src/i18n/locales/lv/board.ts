/**
 * Namespace `board`, Latviešu (lv). Translated from ../../locales/en/board.ts (its comments kept).
 * Kept as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML, AVIF, README,
 * CI, ENIG, DNP, MPN, viewBox.
 */
import type { Translation } from "../../types";

export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "Plates `{board}` nav. <home>Visas plates</home>",

  /* The head under the board's id: the board's title (boards namespace) · this · the copper layer count · used with. */
  "head.marking": "marķējums „{marking}“",
  /* <boards/>: the linked ids of the boards it pairs with. */
  "head.usedWith": "izmantota kopā ar <boards/>",

  /* The tab row (its screen-reader name, then the tabs). Layers, Boardview, Schematic: the viewers' names. */
  "tabs.label": "Plates skati",
  "tab.overview": "Pārskats",
  "tab.3d": "3D",
  "tab.layers": "Slāņi",
  "tab.boardview": "Boardview",
  "tab.schematic": "Shēma",
  "tab.downloads": "Lejupielādes",

  /* The 3D tab's two modes (a button pair; lower case, as a phrase). */
  "mode.label": "3D skats",
  "mode.parts": "plate ar komponentiem",
  "mode.stack": "tās slāņi, izvērsti",
  "loading.3d": "Ielādē 3D skatītāju...",
  "loading.layers": "Ielādē slāņu skatītāju...",
  "loading.boardview": "Ielādē boardview...",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Renderējumi",
  "renders.3d": "3D renderējums",
  "renders.kicad": "KiCad renderējums",
  "renders.kicadNote": "Paša KiCad renderējums (kicad-cli) plates slāņu struktūras krāsās",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "Vietnes <view>3D skats</view> šīs plates noklusējuma izskatā",
  /* The renders' captions. */
  "caption.3d.top": "3D renderējums, augšpuse",
  "caption.3d.bottom": "3D renderējums, apakšpuse (skatā no apakšas)",
  "caption.3d.iso": "3D renderējums, slīpā skatā",
  "caption.kicad.top": "KiCad renderējums, augšpuse",
  "caption.kicad.bottom": "KiCad renderējums, apakšpuse (skatā no apakšas)",
  "caption.kicad.iso": "KiCad renderējums, slīpā skatā",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "{board} 3D renderējums (vietnes 3D skats, noklusējuma izskats), skats no augšas",
  "alt.3d.bottom": "{board} 3D renderējums (vietnes 3D skats, noklusējuma izskats), skats no apakšas",
  "alt.3d.iso": "{board} 3D renderējums (vietnes 3D skats, noklusējuma izskats), slīps skats",
  "alt.kicad.top": "{board} KiCad 3D renderējums, skats no augšas",
  "alt.kicad.bottom": "{board} KiCad 3D renderējums, skats no apakšas",
  "alt.kicad.iso": "{board} KiCad 3D renderējums, slīps skats",

  /* Overview: the Facts table (the row names, and the values that have words). Numbers arrive written the language's
   * way. */
  "facts.caption": "Dati (no KiCad projekta)",
  "facts.size": "Izmērs",
  "facts.sizeValue": "{w} x {h} mm (kontūra)",
  "facts.copper": "Vara slāņi",
  "facts.thickness": "Biezums",
  "facts.thicknessValue": "{mm} mm",
  "facts.finish": "Pārklājums",
  "facts.maskSilk": "Lodēšanas maska / zīdspiedums",
  /* The silkscreen's colour as KiCad's stack-up names it (KiCad lv: "Balts"). */
  "facts.colourWhite": "Balts",
  "facts.parts": "Komponenti",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Tīkli / pārejas / celiņi / zonas",

  /* Overview: the photos of the original board. „Slāņi“ is the tab's name (tab.layers); „Fotogrāfijas“ and „Rentgens“
   * are the Layers tab's own group names (round 2 uses the same). {doc}: a document of the repository. */
  "photos.title": "Oriģināla fotogrāfijas",
  "photos.text":
    "Katra fotogrāfija salāgota ar plati ({doc}, 7. sadaļa). Noklikšķiniet uz fotogrāfijas, lai to atvērtu cilnē „Slāņi“ (tās ieraksts grupā „Fotogrāfijas“ vai „Rentgens“; tur izvēlieties vara slāni, lai uzliktu tai virsū KiCad zīmējumu).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Fotogrāfija: {layers}",
  "photos.readme": "Plates README (metode, mērījumi, statuss)",

  /* Overview: the parts table. */
  "parts.title": "Komponenti",
  "parts.mechanical": "arī mehāniskie korpusi (caurumi, atzīmes)",
  "parts.ref": "Atsauce",
  "parts.value": "Vērtība",
  "parts.side": "Puse",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Ražotājs",
  "parts.replacement": "Aizstājējs",
  "parts.description": "Apraksts",
  "parts.datasheet": "Datu lapa",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "izvadi un tīkli",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell). */
  "parts.sideTop": "augša",
  "parts.sideBottom": "apakša",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "datu lapa",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · shēmas lapa {sheet}",
  "pins.pin": "Izvads",
  "pins.name": "Nosaukums",
  "pins.net": "Tīkls",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (shēmā: {schNet})",
  "note.untested":
    "Nav izgatavots un nav pārbaudīts: pēc šiem failiem vēl nav izgatavota neviena plate. Pārzīmējumos pēc fotogrāfijām var būt nolasīšanas kļūdas.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "Šajā būvējumā nav shēmas PDF.",
  "pdf.text": "Shēma PDF formātā ({size}), zīmēta pēc tīklu saraksta un komponentu datu lapām.",
  "pdf.open": "Atvērt PDF",
  "pdf.download": "Lejupielādēt",
  "pdf.label": "{board} shēma",
  "pdf.fallback": "Šī pārlūkprogramma šeit nerāda PDF: <open>atveriet shēmas PDF</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "No laidiena {tag}",
  "dl.releaseText":
    "KiCad projekti nav repozitorijā: tos no lēmumu failiem būvē CI un publicē kā laidiena failus. Atveriet tos ar KiCad 10.0.x; mapju nosaukumos ir atstarpes.",
  /* The release's files, as the data names them (matched by the English words; another wording shows as it is). */
  "dl.boardZip": "Šī plate: KiCad projekts, izgatavošanas faili, boardview, shēmas PDF, fotogrāfijas",
  "dl.allZip": "Visas deviņas plates un pieci pāri",
  "dl.siteData": "Šīs vietnes dati visām platēm: 3D modeļi, slāņu zīmējumi, ģeometrija, fotogrāfiju fragmenti",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(vēl nav izlaists: saite darbosies, kad būs laidiens {tag})",
  "dl.missing": "(šajā laidienā nav)",
  "dl.served": "Pieejams šajā vietnē",
  "dl.schematicPdf": "Shēma (PDF)",
  "dl.brd": "Boardview (.brd): atveras OpenBoardView, FlexBV un citos boardview skatītājos",
  "dl.d356": "IPC-D-356 tīklu saraksts (.d356, KiCad eksports): katrs kontaktlaukums ar tā tīklu un novietojumu",
  "dl.glb": "3D modelis (GLB, saspiests ar meshopt)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Slāņu zīmējumi (SVG, KiCad milimetri; viewBox ir fotogrāfijas kadrs):",
  "dl.repo": "Repozitorijā",
  "dl.decisions": "projektēšanas lēmumi (YAML), no kuriem būvēta plate, tās README un pārbaudes",
  "dl.photos": "fotogrāfijas publicētajā veidā (AVIF, skats no augšas, ar paraksta joslu)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Licences</licences>: KiCad faili – {hardware}, fotogrāfijas – {photos}.",
} satisfies Translation<"board", "lv">;
