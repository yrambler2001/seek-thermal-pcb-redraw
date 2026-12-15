/**
 * Namespace `board`, eesti. Translated from ../../locales/en/board.ts (keep its comments' meaning; you may translate
 * them). Keep as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML, AVIF,
 * README, CI, ENIG, DNP, MPN. A name takes no case ending where a noun before it can take it ("plaadi {board}",
 * "programmiga KiCad").
 */
import type { Translation } from "../../types";

export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "Plaati `{board}` pole. <home>Kõik plaadid</home>",

  /* The head under the board's id: the board's title (boards namespace) · this · the copper layer count · used with. */
  "head.marking": "märgistus „{marking}“",
  /* <boards/>: the linked ids of the boards it pairs with. */
  "head.usedWith": "kasutatakse koos: <boards/>",

  /* The tab row (its screen-reader name, then the tabs). Layers, Boardview, Schematic: the viewers' names. */
  "tabs.label": "Plaadi vaated",
  "tab.overview": "Ülevaade",
  "tab.3d": "3D",
  "tab.layers": "Kihid",
  "tab.boardview": "Boardview",
  "tab.schematic": "Skeem",
  "tab.downloads": "Allalaadimised",

  /* The 3D tab's two modes (a button pair; lower case, as a phrase). */
  "mode.label": "3D-vaade",
  "mode.parts": "plaat koos komponentidega",
  "mode.stack": "selle kihid lahku tõmmatuna",
  "loading.3d": "3D-vaaturi laadimine...",
  "loading.layers": "Kihivaaturi laadimine...",
  "loading.boardview": "Boardview-vaate laadimine...",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Renderdused",
  "renders.3d": "3D-renderdus",
  "renders.kicad": "KiCadi renderdus",
  "renders.kicadNote": "KiCadi enda renderdus (kicad-cli), plaadi kihiülesehituse värvides",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "Saidi <view>3D-vaade</view> selle plaadi vaikimisi välimuses",
  /* The renders' captions. */
  "caption.3d.top": "3D-renderdus, pealmine külg",
  "caption.3d.bottom": "3D-renderdus, alumine külg (altpoolt vaadatuna)",
  "caption.3d.iso": "3D-renderdus, nurga alt",
  "caption.kicad.top": "KiCadi renderdus, pealmine külg",
  "caption.kicad.bottom": "KiCadi renderdus, alumine külg (altpoolt vaadatuna)",
  "caption.kicad.iso": "KiCadi renderdus, nurga alt",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "Plaadi {board} 3D-renderdus (saidi 3D-vaade, vaikimisi välimus), vaade ülalt",
  "alt.3d.bottom": "Plaadi {board} 3D-renderdus (saidi 3D-vaade, vaikimisi välimus), vaade alt",
  "alt.3d.iso": "Plaadi {board} 3D-renderdus (saidi 3D-vaade, vaikimisi välimus), vaade nurga alt",
  "alt.kicad.top": "Plaadi {board} KiCadi 3D-renderdus, vaade ülalt",
  "alt.kicad.bottom": "Plaadi {board} KiCadi 3D-renderdus, vaade alt",
  "alt.kicad.iso": "Plaadi {board} KiCadi 3D-renderdus, vaade nurga alt",

  /* Overview: the Facts table (the row names, and the values that have words). Numbers arrive written the language's
   * way. */
  "facts.caption": "Andmed (KiCadi projektist)",
  "facts.size": "Mõõtmed",
  "facts.sizeValue": "{w} x {h} mm (kontuur)",
  "facts.copper": "Vasekihid",
  "facts.thickness": "Paksus",
  "facts.thicknessValue": "{mm} mm",
  "facts.finish": "Pinnaviimistlus",
  "facts.maskSilk": "Jootemask / siiditrükk",
  /* The silkscreen's colour as KiCad's stack-up names it. */
  "facts.colourWhite": "Valge",
  "facts.parts": "Komponendid",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Võrgud / läbiviigud / rajad / tsoonid",

  /* Overview: the photos of the original board. "Kihid", "Fotod" and "Röntgen" are the Layers tab's own names: use
   * the words that tab uses. {doc}: a document of the repository (docs/SITE.md). */
  "photos.title": "Originaali fotod",
  "photos.text":
    "Iga foto on plaadiga joondatud ({doc}, jaotis 7). Klõpsake fotol, et avada see vahekaardil „Kihid“ (selle kirje on rühmas „Fotod“ või „Röntgen“; valige seal vasekiht, et panna KiCadi joonis foto peale).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Foto: {layers}",
  "photos.readme": "Plaadi README (meetod, mõõtmised, olek)",

  /* Overview: the parts table. */
  "parts.title": "Komponendid",
  "parts.mechanical": "ka mehaanilised jalajäljed (augud, märgid)",
  "parts.ref": "Tähis",
  "parts.value": "Väärtus",
  "parts.side": "Pool",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Tootja",
  "parts.replacement": "Asendus",
  "parts.description": "Kirjeldus",
  "parts.datasheet": "Andmeleht",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "viigud ja võrgud",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell). */
  "parts.sideTop": "pealmine",
  "parts.sideBottom": "alumine",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "andmeleht",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · skeemileht {sheet}",
  "pins.pin": "Viik",
  "pins.name": "Nimi",
  "pins.net": "Võrk",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (skeemil: {schNet})",
  "note.untested":
    "Pole valmistatud ega testitud: nende failide järgi pole veel ühtegi plaati tehtud. Fotode järgi tehtud ümberjoonestustes võib olla lugemisvigu.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "Selles järgus pole skeemi PDF-i.",
  "pdf.text": "Skeem PDF-ina ({size}), joonestatud võrguloendi järgi komponentide andmelehtede abil.",
  "pdf.open": "Ava PDF",
  "pdf.download": "Laadi alla",
  "pdf.label": "Plaadi {board} skeem",
  "pdf.fallback": "See brauser ei näita siin PDF-i: <open>avage skeemi PDF</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "Väljalaskest {tag}",
  "dl.releaseText":
    "KiCadi projekte hoidlas ei ole: CI ehitab need otsusefailidest ja avaldab väljalaske failidena. Avage need programmiga KiCad 10.0.x; kaustade nimedes on tühikuid.",
  /* The release's files, as the data names them (matched by the English words; another wording shows as it is). */
  "dl.boardZip": "See plaat: KiCadi projekt, tootmisfailid, Boardview, skeemi PDF, fotod",
  "dl.allZip": "Kõik üheksa plaati ja viis paari",
  "dl.siteData": "Selle saidi andmed kõigi plaatide kohta: 3D-mudelid, kihijoonised, geomeetria, fotopaanid",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(pole veel välja antud: link hakkab tööle, kui väljalase {tag} on olemas)",
  "dl.missing": "(selles väljalaskes puudub)",
  "dl.served": "Saadaval sellel saidil",
  "dl.schematicPdf": "Skeem (PDF)",
  "dl.brd": "Boardview (.brd): avaneb programmides OpenBoardView, FlexBV ja teistes Boardview-vaaturites",
  "dl.d356": "IPC-D-356 võrguloend (.d356, KiCadi eksport): iga kontaktpadi koos võrgu ja asukohaga",
  "dl.glb": "3D-mudel (GLB, meshopt-tihendusega)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Kihijoonised (SVG, KiCadi millimeetrites; viewBox on foto raam):",
  "dl.repo": "Hoidlas",
  "dl.decisions": "kujundusotsused (YAML), millest plaat ehitatakse, selle README ja ülevaatused",
  "dl.photos": "fotod avaldatud kujul (AVIF, pealtvaade, allkirjaribaga)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Litsentsid</licences>: KiCadi failid {hardware}, fotod {photos}.",
} satisfies Translation<"board", "et">;
