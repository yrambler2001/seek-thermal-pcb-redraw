/**
 * Namespace `board`, magyar. Translated from ../../locales/en/board.ts (keep its comments' meaning; you may translate
 * them). Keep as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML, AVIF,
 * README, CI, ENIG, DNP, MPN. No "a" / "az" before a param, except before {tag} (always v… or "dev": "a").
 */
import type { Translation } from "../../types";

export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "Nincs `{board}` nevű panel. <home>Összes panel</home>",

  /* The head under the board's id: the board's title (boards namespace) · this · the copper layer count · used with. */
  "head.marking": "„{marking}” felirat",
  /* <boards/>: the linked ids of the boards it pairs with. */
  "head.usedWith": "ezekkel használatos: <boards/>",

  /* The tab row (its screen-reader name, then the tabs). Layers, Boardview, Schematic: the viewers' names. */
  "tabs.label": "Panelnézetek",
  "tab.overview": "Áttekintés",
  "tab.3d": "3D",
  "tab.layers": "Rétegek",
  "tab.boardview": "Boardview",
  "tab.schematic": "Kapcsolási rajz",
  "tab.downloads": "Letöltések",

  /* The 3D tab's two modes (a button pair; lower case, as a phrase). */
  "mode.label": "3D-nézet",
  "mode.parts": "a panel az alkatrészeivel",
  "mode.stack": "a rétegei széthúzva",
  "loading.3d": "A 3D-megjelenítő betöltése...",
  "loading.layers": "A rétegmegjelenítő betöltése...",
  "loading.boardview": "A Boardview betöltése...",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Renderképek",
  "renders.3d": "3D-renderkép",
  "renders.kicad": "KiCad-renderkép",
  "renders.kicadNote": "A KiCad saját renderképe (kicad-cli), a panel rétegfelépítésének színeiben",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "A webhely <view>3D-nézete</view> a panel alapértelmezett megjelenésében",
  /* The renders' captions. */
  "caption.3d.top": "3D-renderkép, felső oldal",
  "caption.3d.bottom": "3D-renderkép, alsó oldal (alulról nézve)",
  "caption.3d.iso": "3D-renderkép, ferde nézet",
  "caption.kicad.top": "KiCad-renderkép, felső oldal",
  "caption.kicad.bottom": "KiCad-renderkép, alsó oldal (alulról nézve)",
  "caption.kicad.iso": "KiCad-renderkép, ferde nézet",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "3D-renderkép: {board} (a webhely 3D-nézete, alapértelmezett megjelenés), felülnézet",
  "alt.3d.bottom": "3D-renderkép: {board} (a webhely 3D-nézete, alapértelmezett megjelenés), alulnézet",
  "alt.3d.iso": "3D-renderkép: {board} (a webhely 3D-nézete, alapértelmezett megjelenés), ferde nézet",
  "alt.kicad.top": "KiCad 3D-renderkép: {board}, felülnézet",
  "alt.kicad.bottom": "KiCad 3D-renderkép: {board}, alulnézet",
  "alt.kicad.iso": "KiCad 3D-renderkép: {board}, ferde nézet",

  /* Overview: the Facts table (the row names, and the values that have words). Numbers arrive written the language's
   * way. */
  "facts.caption": "Adatok (a KiCad-projektből)",
  "facts.size": "Méret",
  "facts.sizeValue": "{w} x {h} mm (körvonal)",
  "facts.copper": "Rézrétegek",
  "facts.thickness": "Vastagság",
  "facts.thicknessValue": "{mm} mm",
  "facts.finish": "Felületkezelés",
  "facts.maskSilk": "Forrasztásgátló maszk / szitanyomat",
  /* The silkscreen's colour as KiCad's stack-up names it. */
  "facts.colourWhite": "Fehér",
  "facts.parts": "Alkatrészek",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Hálózatok / viák / vezetősávok / zónák",

  /* Overview: the photos of the original board. "Rétegek", "Fényképek" and "Röntgen" are the Layers tab's own names:
   * use the words that tab uses. {doc}: a document of the repository (docs/SITE.md). */
  "photos.title": "Az eredeti fényképei",
  "photos.text":
    "Minden fénykép a panelhez van igazítva ({doc}, 7. szakasz). Kattintson egy fényképre, hogy megnyissa a „Rétegek” fülön (a bejegyzése a „Fényképek” vagy a „Röntgen” csoportban van; ott válasszon egy rézréteget, hogy a KiCad-rajz rákerüljön).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Fénykép: {layers}",
  "photos.readme": "A panel README fájlja (módszer, mérések, állapot)",

  /* Overview: the parts table. */
  "parts.title": "Alkatrészek",
  "parts.mechanical": "a mechanikus footprintek is (furatok, jelölések)",
  "parts.ref": "Jelölés",
  "parts.value": "Érték",
  "parts.side": "Oldal",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Gyártó",
  "parts.replacement": "Helyettesítő",
  "parts.description": "Leírás",
  "parts.datasheet": "Adatlap",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "lábak és hálózatok",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell). */
  "parts.sideTop": "felső",
  "parts.sideBottom": "alsó",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "adatlap",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · a kapcsolási rajz lapja: {sheet}",
  "pins.pin": "Láb",
  "pins.name": "Név",
  "pins.net": "Hálózat",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (a kapcsolási rajzon: {schNet})",
  "note.untested":
    "Nem gyártották le és nem tesztelték: ezekből a fájlokból még egyetlen panel sem készült. A fényképek alapján készült újrarajzolások leolvasási hibákat tartalmazhatnak.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "Ebben a változatban nincs PDF kapcsolási rajz.",
  "pdf.text": "A kapcsolási rajz PDF-ben ({size}), a hálózatlistából, az alkatrészek adatlapjai alapján rajzolva.",
  "pdf.open": "PDF megnyitása",
  "pdf.download": "Letöltés",
  "pdf.label": "Kapcsolási rajz: {board}",
  "pdf.fallback": "Ez a böngésző itt nem jeleníti meg a PDF-et: <open>nyissa meg a kapcsolási rajzot PDF-ben</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "A {tag} kiadásból",
  "dl.releaseText":
    "A KiCad-projektek nincsenek a tárolóban: a CI építi fel őket a döntési fájlokból, és a kiadás fájljaiként teszi közzé. A KiCad 10.0.x verziójával nyissa meg őket; a mappanevek szóközöket tartalmaznak.",
  /* The release's files, as the data names them (matched by the English words; another wording shows as it is). */
  "dl.boardZip": "Ez a panel: KiCad-projekt, gyártási fájlok, Boardview, kapcsolási rajz PDF-ben, fényképek",
  "dl.allZip": "Mind a kilenc panel és az öt pár",
  "dl.siteData": "A webhely adatai minden panelhez: 3D-modellek, rétegrajzok, geometria, fényképcsempék",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(még nincs kiadva: a hivatkozás akkor működik, amikor a {tag} kiadás már létezik)",
  "dl.missing": "(nincs ebben a kiadásban)",
  "dl.served": "A webhely által kiszolgált fájlok",
  "dl.schematicPdf": "Kapcsolási rajz (PDF)",
  "dl.brd": "Boardview (.brd): megnyitható OpenBoardView-ban, FlexBV-ben és más Boardview-megjelenítőkben",
  "dl.d356": "IPC-D-356 hálózatlista (.d356, KiCad-export): minden forrszem a hálózatával és a helyzetével",
  "dl.glb": "3D-modell (GLB, meshopt tömörítéssel)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Rétegrajzok (SVG, KiCad-milliméterben; a viewBox a fénykép kerete):",
  "dl.repo": "A tárolóban",
  "dl.decisions": "a tervezési döntések (YAML), amelyekből a panel készül, a README fájlja és az ellenőrzései",
  "dl.photos": "a fényképek a közzétett formájukban (AVIF, felülnézet, feliratsávval)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Licencek</licences>: a KiCad-fájlok {hardware}, a fényképek {photos}.",
} satisfies Translation<"board", "hu">;
