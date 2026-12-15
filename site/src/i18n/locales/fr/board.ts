/**
 * Namespace `board`, Français (fr). Translated from ../../locales/en/board.ts (keep its comments' meaning; you may
 * translate them). Kept as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML,
 * AVIF, README, CI, ENIG, DNP, MPN, viewBox.
 */
import type { Translation } from "../../types";

export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "Aucune carte `{board}`. <home>Toutes les cartes</home>",

  /* The head under the board's id: the board's title · this · the copper layer count · used with. */
  "head.marking": "marquage « {marking} »",
  /* <boards/>: the linked ids of the boards it pairs with. Said of the board (feminine). */
  "head.usedWith": "utilisée avec <boards/>",

  /* The tab row (its screen-reader name, then the tabs). */
  "tabs.label": "Vues de la carte",
  "tab.overview": "Aperçu",
  "tab.3d": "3D",
  "tab.layers": "Couches",
  "tab.boardview": "Boardview",
  "tab.schematic": "Schéma",
  "tab.downloads": "Téléchargements",

  /* The 3D tab's two modes (a button pair; lower case, as a phrase). */
  "mode.label": "Vue 3D",
  "mode.parts": "la carte avec ses composants",
  "mode.stack": "ses couches, écartées",
  "loading.3d": "Chargement de la visionneuse 3D...",
  "loading.layers": "Chargement de la visionneuse des couches...",
  "loading.boardview": "Chargement du Boardview...",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Rendus",
  "renders.3d": "Rendu 3D",
  "renders.kicad": "Rendu KiCad",
  "renders.kicadNote": "Le rendu de KiCad lui-même (kicad-cli), aux couleurs de l’empilement de la carte",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "La <view>vue 3D</view> du site, avec l’apparence par défaut de cette carte",
  /* The renders' captions. */
  "caption.3d.top": "Rendu 3D, dessus",
  "caption.3d.bottom": "Rendu 3D, dessous (vu d’en bas)",
  "caption.3d.iso": "Rendu 3D, vue oblique",
  "caption.kicad.top": "Rendu KiCad, dessus",
  "caption.kicad.bottom": "Rendu KiCad, dessous (vu d’en bas)",
  "caption.kicad.iso": "Rendu KiCad, vue oblique",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "Rendu 3D de {board} (vue 3D du site, apparence par défaut), vue de dessus",
  "alt.3d.bottom": "Rendu 3D de {board} (vue 3D du site, apparence par défaut), vue de dessous",
  "alt.3d.iso": "Rendu 3D de {board} (vue 3D du site, apparence par défaut), vue oblique",
  "alt.kicad.top": "Rendu 3D KiCad de {board}, vue de dessus",
  "alt.kicad.bottom": "Rendu 3D KiCad de {board}, vue de dessous",
  "alt.kicad.iso": "Rendu 3D KiCad de {board}, vue oblique",

  /* Overview: the Facts table (the row names, and the values that have words). */
  "facts.caption": "Caractéristiques (d’après le projet KiCad)",
  "facts.size": "Dimensions",
  "facts.sizeValue": "{w} x {h} mm (contour)",
  "facts.copper": "Couches de cuivre",
  "facts.thickness": "Épaisseur",
  "facts.thicknessValue": "{mm} mm",
  "facts.finish": "Finition",
  "facts.maskSilk": "Masque de soudure / sérigraphie",
  /* The silkscreen's colour as KiCad's stack-up names it. */
  "facts.colourWhite": "Blanc",
  "facts.parts": "Composants",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Nets / vias / pistes / zones",

  /* Overview: the photos of the original board. "Couches" is the Layers tab; "Photos" and "Rayons X" the Layers tab's
   * own group names (phase 2 must use the same). {doc}: a document of the repository (docs/SITE.md). */
  "photos.title": "Photos de l’original",
  "photos.text":
    "Chaque photo est alignée sur la carte ({doc}, section 7). Cliquez sur l’une d’elles pour l’ouvrir dans l’onglet Couches (son entrée sous Photos ou Rayons X ; choisissez-y une couche de cuivre pour y superposer le dessin KiCad).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Photo : {layers}",
  "photos.readme": "Le README de la carte (méthode, mesures, état)",

  /* Overview: the parts table. */
  "parts.title": "Composants",
  "parts.mechanical": "aussi les empreintes mécaniques (trous, repères)",
  "parts.ref": "Réf.",
  "parts.value": "Valeur",
  "parts.side": "Face",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Fabricant",
  "parts.replacement": "Remplacement",
  "parts.description": "Description",
  "parts.datasheet": "Fiche technique",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "broches et nets",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell; KiCad: Dessus / Dessous). */
  "parts.sideTop": "dessus",
  "parts.sideBottom": "dessous",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "fiche technique",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · feuille de schéma {sheet}",
  "pins.pin": "Broche",
  "pins.name": "Nom",
  "pins.net": "Net",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (schéma : {schNet})",
  "note.untested":
    "Ni fabriqué ni testé : aucune carte n’a encore été fabriquée à partir de ces fichiers. Un redessin fait d’après des photos peut contenir des erreurs de lecture.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "Aucun PDF de schéma dans ce build.",
  "pdf.text":
    "Le schéma en PDF ({size}), dessiné à partir de la netliste avec les fiches techniques des composants.",
  "pdf.open": "Ouvrir le PDF",
  "pdf.download": "Télécharger",
  "pdf.label": "Schéma de {board}",
  "pdf.fallback": "Ce navigateur n’affiche pas de PDF ici : <open>ouvrez le PDF du schéma</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "De la version {tag}",
  "dl.releaseText":
    "Les projets KiCad ne sont pas dans le dépôt : l’intégration continue (CI) les génère à partir des fichiers de décisions et les publie comme fichiers de la version. Ouvrez-les avec KiCad 10.0.x ; les noms de dossier contiennent des espaces.",
  /* The release's files, as the data names them (matched by the English words). */
  "dl.boardZip": "Cette carte : projet KiCad, fichiers de fabrication, boardview, PDF du schéma, photos",
  "dl.allZip": "Les neuf cartes et les cinq paires",
  "dl.siteData":
    "Les données de ce site pour toutes les cartes : modèles 3D, dessins des couches, géométrie, tuiles des photos",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(pas encore publié : le lien fonctionnera dès que la version {tag} existera)",
  "dl.missing": "(absent de cette version)",
  "dl.served": "Disponibles sur ce site",
  "dl.schematicPdf": "Schéma (PDF)",
  "dl.brd": "Boardview (.brd) : s’ouvre dans OpenBoardView, FlexBV et d’autres visionneuses boardview",
  "dl.d356": "Netliste IPC-D-356 (.d356, export de KiCad) : chaque pad avec son net et sa position",
  "dl.glb": "Modèle 3D (GLB, compressé avec meshopt)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Dessins des couches (SVG, en mm KiCad ; le viewBox est le cadre de la photo) :",
  "dl.repo": "Dans le dépôt",
  "dl.decisions":
    "les décisions de conception (YAML) à partir desquelles la carte est construite, son README et ses revues",
  "dl.photos": "les photos telles que publiées (AVIF, vue de dessus, avec le bandeau de légende)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Licences</licences> : les fichiers KiCad sous {hardware}, les photos sous {photos}.",
} satisfies Translation<"board", "fr">;
