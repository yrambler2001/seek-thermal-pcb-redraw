/**
 * Namespace `board`, Lietuvių (lt). Translated from ../../locales/en/board.ts (its comments kept).
 * Kept as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML, AVIF, README,
 * CI, ENIG, DNP, MPN, viewBox.
 */
import type { Translation } from "../../types";

export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "Plokštės `{board}` nėra. <home>Visos plokštės</home>",

  /* The head under the board's id: the board's title (boards namespace) · this · the copper layer count · used with. */
  "head.marking": "žymėjimas „{marking}“",
  /* <boards/>: the linked ids of the boards it pairs with. */
  "head.usedWith": "naudojama su <boards/>",

  /* The tab row (its screen-reader name, then the tabs). Layers, Boardview, Schematic: the viewers' names. */
  "tabs.label": "Plokštės rodiniai",
  "tab.overview": "Apžvalga",
  "tab.3d": "3D",
  "tab.layers": "Sluoksniai",
  "tab.boardview": "Boardview",
  "tab.schematic": "Schema",
  "tab.downloads": "Atsisiuntimai",

  /* The 3D tab's two modes (a button pair; lower case, as a phrase). */
  "mode.label": "3D rodinys",
  "mode.parts": "plokštė su komponentais",
  "mode.stack": "jos sluoksniai, išskleisti",
  "loading.3d": "Įkeliama 3D žiūryklė...",
  "loading.layers": "Įkeliama sluoksnių žiūryklė...",
  "loading.boardview": "Įkeliamas boardview...",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Atvaizdai",
  "renders.3d": "3D atvaizdas",
  "renders.kicad": "KiCad atvaizdas",
  "renders.kicadNote": "Paties KiCad atvaizdas (kicad-cli), plokštės sluoksnių sando spalvomis",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "Svetainės <view>3D rodinys</view> su numatytąja šios plokštės išvaizda",
  /* The renders' captions. */
  "caption.3d.top": "3D atvaizdas, viršutinė pusė",
  "caption.3d.bottom": "3D atvaizdas, apatinė pusė (žiūrint iš apačios)",
  "caption.3d.iso": "3D atvaizdas, vaizdas kampu",
  "caption.kicad.top": "KiCad atvaizdas, viršutinė pusė",
  "caption.kicad.bottom": "KiCad atvaizdas, apatinė pusė (žiūrint iš apačios)",
  "caption.kicad.iso": "KiCad atvaizdas, vaizdas kampu",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "{board} 3D atvaizdas (svetainės 3D rodinys, numatytoji išvaizda), vaizdas iš viršaus",
  "alt.3d.bottom": "{board} 3D atvaizdas (svetainės 3D rodinys, numatytoji išvaizda), vaizdas iš apačios",
  "alt.3d.iso": "{board} 3D atvaizdas (svetainės 3D rodinys, numatytoji išvaizda), vaizdas kampu",
  "alt.kicad.top": "{board} KiCad 3D atvaizdas, vaizdas iš viršaus",
  "alt.kicad.bottom": "{board} KiCad 3D atvaizdas, vaizdas iš apačios",
  "alt.kicad.iso": "{board} KiCad 3D atvaizdas, vaizdas kampu",

  /* Overview: the Facts table (the row names, and the values that have words). Numbers arrive written the language's
   * way. */
  "facts.caption": "Duomenys (iš KiCad projekto)",
  "facts.size": "Dydis",
  "facts.sizeValue": "{w} x {h} mm (kontūras)",
  "facts.copper": "Vario sluoksniai",
  "facts.thickness": "Storis",
  "facts.thicknessValue": "{mm} mm",
  "facts.finish": "Danga",
  "facts.maskSilk": "Litavimo kaukė / šilkografija",
  /* The silkscreen's colour as KiCad's stack-up names it (KiCad lt: "Balta"). */
  "facts.colourWhite": "Balta",
  "facts.parts": "Komponentai",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Grandinės / perkojos / takeliai / zonos",

  /* Overview: the photos of the original board. „Sluoksniai“ is the tab's name (tab.layers); „Nuotraukos“ and
   * „Rentgenas“ are the Layers tab's own group names (round 2 uses the same). {doc}: a document of the repository. */
  "photos.title": "Originalo nuotraukos",
  "photos.text":
    "Kiekviena nuotrauka sulygiuota su plokšte ({doc}, 7 skyrius). Spustelėkite nuotrauką, kad ją atvertumėte skirtuke „Sluoksniai“ (jos įrašas skiltyje „Nuotraukos“ arba „Rentgenas“; ten pasirinkite vario sluoksnį, kad ant jos uždėtumėte KiCad brėžinį).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Nuotrauka: {layers}",
  "photos.readme": "Plokštės README (metodas, matavimai, būsena)",

  /* Overview: the parts table. */
  "parts.title": "Komponentai",
  "parts.mechanical": "taip pat mechaniniai korpusai (skylės, žymės)",
  "parts.ref": "Nuoroda",
  "parts.value": "Nominalas",
  "parts.side": "Pusė",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Gamintojas",
  "parts.replacement": "Pakaitalas",
  "parts.description": "Aprašymas",
  "parts.datasheet": "Duomenų lapas",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "išvadai ir grandinės",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell). */
  "parts.sideTop": "viršus",
  "parts.sideBottom": "apačia",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "duomenų lapas",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · schemos lapas {sheet}",
  "pins.pin": "Išvadas",
  "pins.name": "Pavadinimas",
  "pins.net": "Grandinė",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (schemoje: {schNet})",
  "note.untested":
    "Nepagaminta ir neišbandyta: pagal šiuos failus dar nepagaminta nė viena plokštė. Perbraižymuose iš nuotraukų gali būti skaitymo klaidų.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "Šioje versijoje schemos PDF nėra.",
  "pdf.text": "Schema PDF formatu ({size}), nubraižyta pagal grandinių sąrašą ir komponentų duomenų lapus.",
  "pdf.open": "Atverti PDF",
  "pdf.download": "Atsisiųsti",
  "pdf.label": "{board} schema",
  "pdf.fallback": "Ši naršyklė čia PDF nerodo: <open>atverkite schemos PDF</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "Iš leidimo {tag}",
  "dl.releaseText":
    "KiCad projektų saugykloje nėra: juos iš sprendimų failų sukuria CI ir paskelbia kaip leidimo failus. Atverkite juos su KiCad 10.0.x; aplankų pavadinimuose yra tarpų.",
  /* The release's files, as the data names them (matched by the English words; another wording shows as it is). */
  "dl.boardZip": "Ši plokštė: KiCad projektas, gamybos failai, boardview, schemos PDF, nuotraukos",
  "dl.allZip": "Visos devynios plokštės ir penkios poros",
  "dl.siteData": "Šios svetainės duomenys visoms plokštėms: 3D modeliai, sluoksnių brėžiniai, geometrija, nuotraukų plytelės",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(dar neišleista: nuoroda veiks, kai bus išleistas leidimas {tag})",
  "dl.missing": "(šiame leidime nėra)",
  "dl.served": "Pateikiama šioje svetainėje",
  "dl.schematicPdf": "Schema (PDF)",
  "dl.brd": "Boardview (.brd): atveriamas OpenBoardView, FlexBV ir kitose boardview žiūryklėse",
  "dl.d356": "IPC-D-356 grandinių sąrašas (.d356, KiCad eksportas): kiekviena aikštelė su jos grandine ir padėtimi",
  "dl.glb": "3D modelis (GLB, suglaudintas su meshopt)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Sluoksnių brėžiniai (SVG, KiCad milimetrai; viewBox – nuotraukos kadras):",
  "dl.repo": "Saugykloje",
  "dl.decisions": "projektavimo sprendimai (YAML), pagal kuriuos sukurta plokštė, jos README ir peržiūros",
  "dl.photos": "nuotraukos, kaip paskelbtos (AVIF, vaizdas iš viršaus, su antraštės juosta)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Licencijos</licences>: KiCad failai – {hardware}, nuotraukos – {photos}.",
} satisfies Translation<"board", "lt">;
