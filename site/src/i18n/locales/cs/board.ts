/** Namespace `board`, Czech (čeština). Translated from ../../locales/en/board.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* Kept as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML, AVIF, README,
 * CI, ENIG, DNP, MPN. KiCad's cs terms: vrstva, měď, pouzdro, ploška, prokov, síť, spoj, zóna, potisk, nepájivá maska,
 * skladba vrstev, vývod, Ref. */
export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "Deska `{board}` neexistuje. <home>Všechny desky</home>",

  /* The head under the board's id: the board's title (boards namespace) · this · the copper layer count · used with. */
  "head.marking": "označení „{marking}“",
  /* <boards/>: the linked ids of the boards it pairs with ("k" fits ids starting with S, M or N alike). */
  "head.usedWith": "připojuje se k <boards/>",

  /* The tab row (its screen-reader name, then the tabs). Layers, Boardview, Schematic: the viewers' names. */
  "tabs.label": "Pohledy na desku",
  "tab.overview": "Přehled",
  "tab.3d": "3D",
  "tab.layers": "Vrstvy",
  "tab.boardview": "Boardview",
  "tab.schematic": "Schéma",
  "tab.downloads": "Ke stažení",

  /* The 3D tab's two modes (a button pair; lower case, as a phrase). */
  "mode.label": "3D pohled",
  "mode.parts": "deska se součástkami",
  "mode.stack": "její vrstvy, oddálené od sebe",
  "loading.3d": "Načítání 3D prohlížeče...",
  "loading.layers": "Načítání prohlížeče vrstev...",
  "loading.boardview": "Načítání boardview...",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Vykreslení",
  "renders.3d": "3D vykreslení",
  "renders.kicad": "Vykreslení z KiCadu",
  "renders.kicadNote": "Vlastní vykreslení KiCadu (kicad-cli) v barvách skladby vrstev desky",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "<view>3D pohled</view> tohoto webu ve výchozím vzhledu této desky",
  /* The renders' captions. */
  "caption.3d.top": "3D vykreslení, horní strana",
  "caption.3d.bottom": "3D vykreslení, spodní strana (při pohledu zespodu)",
  "caption.3d.iso": "3D vykreslení, pod úhlem",
  "caption.kicad.top": "Vykreslení z KiCadu, horní strana",
  "caption.kicad.bottom": "Vykreslení z KiCadu, spodní strana (při pohledu zespodu)",
  "caption.kicad.iso": "Vykreslení z KiCadu, pod úhlem",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "3D vykreslení desky {board} (3D pohled tohoto webu, výchozí vzhled), pohled shora",
  "alt.3d.bottom": "3D vykreslení desky {board} (3D pohled tohoto webu, výchozí vzhled), pohled zespodu",
  "alt.3d.iso": "3D vykreslení desky {board} (3D pohled tohoto webu, výchozí vzhled), pohled pod úhlem",
  "alt.kicad.top": "3D vykreslení desky {board} z KiCadu, pohled shora",
  "alt.kicad.bottom": "3D vykreslení desky {board} z KiCadu, pohled zespodu",
  "alt.kicad.iso": "3D vykreslení desky {board} z KiCadu, pohled pod úhlem",

  /* Overview: the Facts table (the row names, and the values that have words). Numbers arrive written the language's
   * way. */
  "facts.caption": "Údaje (z projektu KiCad)",
  "facts.size": "Rozměry",
  "facts.sizeValue": "{w} x {h} mm (obrys)",
  "facts.copper": "Vrstvy mědi",
  "facts.thickness": "Tloušťka",
  "facts.thicknessValue": "{mm} mm",
  "facts.finish": "Povrchová úprava",
  "facts.maskSilk": "Nepájivá maska / potisk",
  /* The silkscreen's colour as KiCad's stack-up names it. */
  "facts.colourWhite": "Bílá",
  "facts.parts": "Součástky",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Sítě / prokovy / spoje / zóny",

  /* Overview: the photos of the original board. "Vrstvy" is the tab's name (board:tab.layers); "Fotografie" and
   * "Rentgen" are the Layers tab's own group names (phase 2: use these words there). {doc}: a document of the
   * repository (docs/SITE.md). */
  "photos.title": "Fotografie originálu",
  "photos.text":
    "Každá fotografie je zarovnaná na desku ({doc}, oddíl 7). Kliknutím ji otevřete na kartě Vrstvy (její položka v části Fotografie nebo Rentgen; vyberte tam vrstvu mědi, aby se přes ni položil výkres z KiCadu).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Fotografie: {layers}",
  "photos.readme": "README desky (metoda, měření, stav)",

  /* Overview: the parts table. */
  "parts.title": "Součástky",
  "parts.mechanical": "i mechanická pouzdra (díry, značky)",
  "parts.ref": "Ref",
  "parts.value": "Hodnota",
  "parts.side": "Strana",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Výrobce",
  "parts.replacement": "Náhrada",
  "parts.description": "Popis",
  "parts.datasheet": "Katalogový list",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "vývody a sítě",
  /* A part marked "do not populate" (not fitted). KiCad cs keeps "DNP". */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell; "strana" is feminine). */
  "parts.sideTop": "horní",
  "parts.sideBottom": "spodní",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "katalogový list",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · list schématu {sheet}",
  "pins.pin": "Vývod",
  "pins.name": "Název",
  "pins.net": "Síť",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (ve schématu: {schNet})",
  "note.untested":
    "Nevyrobeno ani neotestováno: podle těchto souborů zatím nebyla vyrobena žádná deska. Překreslení podle fotografií může obsahovat chyby čtení.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "V tomto sestavení není PDF schématu.",
  "pdf.text": "Schéma jako PDF ({size}), nakreslené podle netlistu s pomocí katalogových listů součástek.",
  "pdf.open": "Otevřít PDF",
  "pdf.download": "Stáhnout",
  "pdf.label": "Schéma desky {board}",
  "pdf.fallback": "Tento prohlížeč zde PDF nezobrazí: <open>otevřete PDF schématu</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "Z vydání {tag}",
  "dl.releaseText":
    "Projekty KiCad nejsou v repozitáři: sestavuje je CI ze souborů s rozhodnutími a zveřejňuje je jako soubory vydání. Otevřete je v KiCadu 10.0.x; názvy složek obsahují mezery.",
  /* The release's files, as the data names them (matched by their English words; another wording shows as it is). */
  "dl.boardZip": "Tato deska: projekt KiCad, výrobní soubory, boardview, PDF schématu, fotografie",
  "dl.allZip": "Všech devět desek a pět dvojic",
  "dl.siteData": "Data tohoto webu pro všechny desky: 3D modely, výkresy vrstev, geometrie, dlaždice fotografií",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(zatím nevydáno: odkaz bude fungovat, až vydání {tag} vznikne)",
  "dl.missing": "(v tomto vydání není)",
  "dl.served": "Přímo z tohoto webu",
  "dl.schematicPdf": "Schéma (PDF)",
  "dl.brd": "Boardview (.brd): otevře se v OpenBoardView, FlexBV a dalších prohlížečích boardview",
  "dl.d356": "Netlist IPC-D-356 (.d356, export z KiCadu): každá ploška se svou sítí a polohou",
  "dl.glb": "3D model (GLB, komprimovaný pomocí meshopt)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Výkresy vrstev (SVG, v mm KiCadu; viewBox je rámec fotografie):",
  "dl.repo": "V repozitáři",
  "dl.decisions": "návrhová rozhodnutí (YAML), ze kterých se deska sestavuje, její README a kontroly",
  "dl.photos": "fotografie tak, jak byly zveřejněny (AVIF, pohled shora, s popiskovým pruhem)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Licence</licences>: soubory KiCad {hardware}, fotografie {photos}.",
} satisfies Translation<"board", "cs">;
