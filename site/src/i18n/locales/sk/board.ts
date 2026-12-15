/** Namespace `board`, Slovak (slovenčina). Translated from ../../locales/en/board.ts (keep its comments' meaning; you may translate them). */
import type { Translation } from "../../types";

/* Kept as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML, AVIF, README,
 * CI, ENIG, DNP, MPN. KiCad's sk terms: vrstva, meď, puzdro, plôška, prekov, spoj (a net), zóna, potlač, spájkovacia
 * maska, skladba vrstiev, vývod, Ref. KiCad sk says "spoj" for a track too: "vodivá cesta" here, so nets and tracks
 * differ. */
export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "Doska `{board}` neexistuje. <home>Všetky dosky</home>",

  /* The head under the board's id: the board's title (boards namespace) · this · the copper layer count · used with. */
  "head.marking": "označenie „{marking}“",
  /* <boards/>: the linked ids of the boards it pairs with ("k" fits ids starting with S, M or N alike). */
  "head.usedWith": "pripája sa k <boards/>",

  /* The tab row (its screen-reader name, then the tabs). Layers, Boardview, Schematic: the viewers' names. */
  "tabs.label": "Pohľady na dosku",
  "tab.overview": "Prehľad",
  "tab.3d": "3D",
  "tab.layers": "Vrstvy",
  "tab.boardview": "Boardview",
  "tab.schematic": "Schéma",
  "tab.downloads": "Na stiahnutie",

  /* The 3D tab's two modes (a button pair; lower case, as a phrase). */
  "mode.label": "3D pohľad",
  "mode.parts": "doska so súčiastkami",
  "mode.stack": "jej vrstvy, oddialené od seba",
  "loading.3d": "Načítava sa 3D zobrazovač...",
  "loading.layers": "Načítava sa zobrazovač vrstiev...",
  "loading.boardview": "Načítava sa boardview...",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Vykreslenia",
  "renders.3d": "3D vykreslenie",
  "renders.kicad": "Vykreslenie z KiCadu",
  "renders.kicadNote": "Vlastné vykreslenie KiCadu (kicad-cli) vo farbách skladby vrstiev dosky",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "<view>3D pohľad</view> tohto webu v predvolenom vzhľade tejto dosky",
  /* The renders' captions. */
  "caption.3d.top": "3D vykreslenie, horná strana",
  "caption.3d.bottom": "3D vykreslenie, spodná strana (pri pohľade zdola)",
  "caption.3d.iso": "3D vykreslenie, pod uhlom",
  "caption.kicad.top": "Vykreslenie z KiCadu, horná strana",
  "caption.kicad.bottom": "Vykreslenie z KiCadu, spodná strana (pri pohľade zdola)",
  "caption.kicad.iso": "Vykreslenie z KiCadu, pod uhlom",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "3D vykreslenie dosky {board} (3D pohľad tohto webu, predvolený vzhľad), pohľad zhora",
  "alt.3d.bottom": "3D vykreslenie dosky {board} (3D pohľad tohto webu, predvolený vzhľad), pohľad zdola",
  "alt.3d.iso": "3D vykreslenie dosky {board} (3D pohľad tohto webu, predvolený vzhľad), pohľad pod uhlom",
  "alt.kicad.top": "3D vykreslenie dosky {board} z KiCadu, pohľad zhora",
  "alt.kicad.bottom": "3D vykreslenie dosky {board} z KiCadu, pohľad zdola",
  "alt.kicad.iso": "3D vykreslenie dosky {board} z KiCadu, pohľad pod uhlom",

  /* Overview: the Facts table (the row names, and the values that have words). Numbers arrive written the language's
   * way. */
  "facts.caption": "Údaje (z projektu KiCad)",
  "facts.size": "Rozmery",
  "facts.sizeValue": "{w} x {h} mm (obrys)",
  "facts.copper": "Medené vrstvy",
  "facts.thickness": "Hrúbka",
  "facts.thicknessValue": "{mm} mm",
  "facts.finish": "Povrchová úprava",
  "facts.maskSilk": "Spájkovacia maska / potlač",
  /* The silkscreen's colour as KiCad's stack-up names it. */
  "facts.colourWhite": "Biela",
  "facts.parts": "Súčiastky",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Spoje / prekovy / vodivé cesty / zóny",

  /* Overview: the photos of the original board. "Vrstvy" is the tab's name (board:tab.layers); "Fotografie" and
   * "Röntgen" are the Layers tab's own group names (phase 2: use these words there). {doc}: a document of the
   * repository (docs/SITE.md). */
  "photos.title": "Fotografie originálu",
  "photos.text":
    "Každá fotografia je zarovnaná na dosku ({doc}, oddiel 7). Kliknutím ju otvoríte na karte Vrstvy (jej položka v časti Fotografie alebo Röntgen; vyberte tam medenú vrstvu, aby sa na ňu položil výkres z KiCadu).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Fotografia: {layers}",
  "photos.readme": "README dosky (metóda, merania, stav)",

  /* Overview: the parts table. */
  "parts.title": "Súčiastky",
  "parts.mechanical": "aj mechanické puzdrá (otvory, značky)",
  "parts.ref": "Ref",
  "parts.value": "Hodnota",
  "parts.side": "Strana",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Výrobca",
  "parts.replacement": "Náhrada",
  "parts.description": "Popis",
  "parts.datasheet": "Technický list",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "vývody a spoje",
  /* A part marked "do not populate" (not fitted). KiCad sk keeps "DNP". */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell; "strana" is feminine). */
  "parts.sideTop": "horná",
  "parts.sideBottom": "spodná",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "technický list",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · list schémy {sheet}",
  "pins.pin": "Vývod",
  "pins.name": "Názov",
  "pins.net": "Spoj",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (v schéme: {schNet})",
  "note.untested":
    "Nevyrobené ani neotestované: podľa týchto súborov zatiaľ nebola vyrobená žiadna doska. Prekreslenia podľa fotografií môžu obsahovať chyby čítania.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "V tomto zostavení nie je PDF schémy.",
  "pdf.text": "Schéma ako PDF ({size}), nakreslená podľa netlistu s pomocou technických listov súčiastok.",
  "pdf.open": "Otvoriť PDF",
  "pdf.download": "Stiahnuť",
  "pdf.label": "Schéma dosky {board}",
  "pdf.fallback": "Tento prehliadač tu PDF nezobrazí: <open>otvorte PDF schémy</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "Z vydania {tag}",
  "dl.releaseText":
    "Projekty KiCad nie sú v repozitári: zostavuje ich CI zo súborov s rozhodnutiami a zverejňuje ich ako súbory vydania. Otvorte ich v KiCade 10.0.x; názvy priečinkov obsahujú medzery.",
  /* The release's files, as the data names them (matched by their English words; another wording shows as it is). */
  "dl.boardZip": "Táto doska: projekt KiCad, výrobné súbory, boardview, PDF schémy, fotografie",
  "dl.allZip": "Všetkých deväť dosiek a päť dvojíc",
  "dl.siteData": "Údaje tohto webu pre všetky dosky: 3D modely, výkresy vrstiev, geometria, dlaždice fotografií",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(zatiaľ nevydané: odkaz bude fungovať, keď vydanie {tag} vznikne)",
  "dl.missing": "(v tomto vydaní nie je)",
  "dl.served": "Priamo z tohto webu",
  "dl.schematicPdf": "Schéma (PDF)",
  "dl.brd": "Boardview (.brd): otvorí sa v OpenBoardView, FlexBV a ďalších prehliadačoch boardview",
  "dl.d356": "Netlist IPC-D-356 (.d356, export z KiCadu): každá plôška so svojím spojom a polohou",
  "dl.glb": "3D model (GLB, komprimovaný pomocou meshopt)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Výkresy vrstiev (SVG, v mm KiCadu; viewBox je rámec fotografie):",
  "dl.repo": "V repozitári",
  "dl.decisions": "návrhové rozhodnutia (YAML), z ktorých sa doska zostavuje, jej README a kontroly",
  "dl.photos": "fotografie tak, ako boli zverejnené (AVIF, pohľad zhora, s pruhom popisu)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Licencie</licences>: súbory KiCad {hardware}, fotografie {photos}.",
} satisfies Translation<"board", "sk">;
