/**
 * Namespace `board`, Português europeu (pt). Translated from ../../locales/en/board.ts (keep its comments' meaning;
 * you may translate them). Kept as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG,
 * PDF, YAML, AVIF, README, CI, ENIG, DNP, MPN, viewBox.
 */
import type { Translation } from "../../types";

export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "Não existe a placa `{board}`. <home>Todas as placas</home>",

  /* The head under the board's id: the board's title · this · the copper layer count · used with. */
  "head.marking": "marcação «{marking}»",
  /* <boards/>: the linked ids of the boards it pairs with. Said of the board (feminine). */
  "head.usedWith": "usada com <boards/>",

  /* The tab row (its screen-reader name, then the tabs). */
  "tabs.label": "Vistas da placa",
  "tab.overview": "Visão geral",
  "tab.3d": "3D",
  "tab.layers": "Camadas",
  "tab.boardview": "Boardview",
  "tab.schematic": "Esquema",
  "tab.downloads": "Transferências",

  /* The 3D tab's two modes (a button pair; lower case, as a phrase). */
  "mode.label": "Vista 3D",
  "mode.parts": "a placa com os componentes",
  "mode.stack": "as suas camadas, separadas",
  "loading.3d": "A carregar o visualizador 3D...",
  "loading.layers": "A carregar o visualizador de camadas...",
  "loading.boardview": "A carregar o Boardview...",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Renderizações",
  "renders.3d": "Renderização 3D",
  "renders.kicad": "Renderização do KiCad",
  "renders.kicadNote": "A renderização do próprio KiCad (kicad-cli), com as cores do empilhamento da placa",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "A <view>vista 3D</view> do site, com o aspeto predefinido desta placa",
  /* The renders' captions. */
  "caption.3d.top": "Renderização 3D, face superior",
  "caption.3d.bottom": "Renderização 3D, face inferior (vista de baixo)",
  "caption.3d.iso": "Renderização 3D, vista oblíqua",
  "caption.kicad.top": "Renderização do KiCad, face superior",
  "caption.kicad.bottom": "Renderização do KiCad, face inferior (vista de baixo)",
  "caption.kicad.iso": "Renderização do KiCad, vista oblíqua",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "Renderização 3D de {board} (a vista 3D do site, aspeto predefinido), vista superior",
  "alt.3d.bottom": "Renderização 3D de {board} (a vista 3D do site, aspeto predefinido), vista inferior",
  "alt.3d.iso": "Renderização 3D de {board} (a vista 3D do site, aspeto predefinido), vista oblíqua",
  "alt.kicad.top": "Renderização 3D do KiCad de {board}, vista superior",
  "alt.kicad.bottom": "Renderização 3D do KiCad de {board}, vista inferior",
  "alt.kicad.iso": "Renderização 3D do KiCad de {board}, vista oblíqua",

  /* Overview: the Facts table (the row names, and the values that have words). */
  "facts.caption": "Características (do projeto KiCad)",
  "facts.size": "Dimensões",
  "facts.sizeValue": "{w} x {h} mm (contorno)",
  "facts.copper": "Camadas de cobre",
  "facts.thickness": "Espessura",
  "facts.thicknessValue": "{mm} mm",
  "facts.finish": "Acabamento",
  "facts.maskSilk": "Máscara de solda / serigrafia",
  /* The silkscreen's colour as KiCad's stack-up names it. */
  "facts.colourWhite": "Branco",
  "facts.parts": "Componentes",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Redes / vias / pistas / zonas",

  /* Overview: the photos of the original board. "Camadas" is the Layers tab; "Fotografias" and "Raios X" the Layers
   * tab's own group names (phase 2 must use the same). {doc}: a document of the repository (docs/SITE.md). */
  "photos.title": "Fotografias do original",
  "photos.text":
    "Cada fotografia está alinhada com a placa ({doc}, secção 7). Clique numa para a abrir no separador Camadas (a sua entrada em Fotografias ou em Raios X; escolha aí uma camada de cobre para lhe sobrepor o desenho do KiCad).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Fotografia: {layers}",
  "photos.readme": "O README da placa (método, medições, estado)",

  /* Overview: the parts table. */
  "parts.title": "Componentes",
  "parts.mechanical": "também os footprints mecânicos (furos, marcas)",
  "parts.ref": "Ref.",
  "parts.value": "Valor",
  "parts.side": "Face",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Fabricante",
  "parts.replacement": "Substituto",
  "parts.description": "Descrição",
  "parts.datasheet": "Ficha técnica",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "pinos e redes",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell; KiCad pt: Superior / Inferior). */
  "parts.sideTop": "superior",
  "parts.sideBottom": "inferior",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "ficha técnica",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · folha do esquema {sheet}",
  "pins.pin": "Pino",
  "pins.name": "Nome",
  "pins.net": "Rede",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (esquema: {schNet})",
  "note.untested":
    "Não fabricado nem testado: ainda não foi fabricada nenhuma placa a partir destes ficheiros. Os redesenhos a partir de fotografias podem conter erros de leitura.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "Não há PDF do esquema nesta compilação.",
  "pdf.text": "O esquema em PDF ({size}), desenhado a partir da netlist com as fichas técnicas dos componentes.",
  "pdf.open": "Abrir o PDF",
  "pdf.download": "Transferir",
  "pdf.label": "Esquema de {board}",
  "pdf.fallback": "Este browser não mostra o PDF aqui: <open>abra o PDF do esquema</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "Da versão {tag}",
  "dl.releaseText":
    "Os projetos KiCad não estão no repositório: a integração contínua (CI) gera-os a partir dos ficheiros de decisões e publica-os como ficheiros da versão. Abra-os com o KiCad 10.0.x; os nomes das pastas contêm espaços.",
  /* The release's files, as the data names them (matched by the English words). */
  "dl.boardZip": "Esta placa: projeto KiCad, ficheiros de fabrico, boardview, PDF do esquema, fotografias",
  "dl.allZip": "As nove placas e os cinco pares",
  "dl.siteData":
    "Os dados deste site para todas as placas: modelos 3D, desenhos das camadas, geometria, blocos das fotografias",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(ainda não publicado: a ligação funcionará quando existir a versão {tag})",
  "dl.missing": "(não está nesta versão)",
  "dl.served": "Disponíveis neste site",
  "dl.schematicPdf": "Esquema (PDF)",
  "dl.brd": "Boardview (.brd): abre no OpenBoardView, no FlexBV e noutros visualizadores de boardview",
  "dl.d356": "Netlist IPC-D-356 (.d356, exportada pelo KiCad): cada ilha com a sua rede e posição",
  "dl.glb": "Modelo 3D (GLB, comprimido com meshopt)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Desenhos das camadas (SVG, mm do KiCad; o viewBox é o enquadramento da fotografia):",
  "dl.repo": "No repositório",
  "dl.decisions": "as decisões de projeto (YAML) a partir das quais a placa é gerada, o seu README e as revisões",
  "dl.photos": "as fotografias tal como publicadas (AVIF, vista superior, com a faixa de legenda)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Licenças</licences>: os ficheiros KiCad sob {hardware}, as fotografias sob {photos}.",
} satisfies Translation<"board", "pt">;
