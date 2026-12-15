/**
 * Namespace `board`, Deutsch. Translated from ../../locales/en/board.ts (keep its comments' meaning; you may translate
 * them). Keep as they are: KiCad, kicad-cli, OpenBoardView, FlexBV, IPC-D-356, GLB, meshopt, SVG, PDF, YAML, AVIF,
 * README, CI, ENIG, DNP, MPN.
 */
import type { Translation } from "../../types";

export default {
  /* {board}: what the URL asked for, no board of the site. */
  notFound: "Keine Platine `{board}`. <home>Alle Platinen</home>",

  /* The head under the board's id: the board's title (boards namespace) · this · the copper layer count · used with. */
  "head.marking": "Aufdruck „{marking}“",
  /* <boards/>: the linked ids of the boards it pairs with. */
  "head.usedWith": "verwendet mit <boards/>",

  /* The tab row (its screen-reader name, then the tabs). Layers, Boardview, Schematic: the viewers' names. */
  "tabs.label": "Ansichten der Platine",
  "tab.overview": "Übersicht",
  "tab.3d": "3D",
  "tab.layers": "Lagen",
  "tab.boardview": "Boardview",
  "tab.schematic": "Schaltplan",
  "tab.downloads": "Downloads",

  /* The 3D tab's two modes (a button pair; lower case in English, as a phrase). */
  "mode.label": "3D-Ansicht",
  "mode.parts": "die Platine mit ihren Bauteilen",
  "mode.stack": "ihre Lagen, auseinandergezogen",
  "loading.3d": "3D-Betrachter wird geladen...",
  "loading.layers": "Lagen-Betrachter wird geladen...",
  "loading.boardview": "Boardview wird geladen...",

  /* Overview: the renders. The buttons pick the site's own 3D render or KiCad's. */
  "renders.label": "Renderings",
  "renders.3d": "3D-Rendering",
  "renders.kicad": "KiCad-Rendering",
  "renders.kicadNote": "KiCads eigenes Rendering (kicad-cli), in den Farben des Lagenaufbaus der Platine",
  /* <view>…</view>: the link to the board's 3D tab. */
  "renders.3dNote": "Die <view>3D-Ansicht</view> der Website in der Standarddarstellung dieser Platine",
  /* The renders' captions. */
  "caption.3d.top": "3D-Rendering, Oberseite",
  "caption.3d.bottom": "3D-Rendering, Unterseite (von unten gesehen)",
  "caption.3d.iso": "3D-Rendering, schräg",
  "caption.kicad.top": "KiCad-Rendering, Oberseite",
  "caption.kicad.bottom": "KiCad-Rendering, Unterseite (von unten gesehen)",
  "caption.kicad.iso": "KiCad-Rendering, schräg",
  /* The renders' alt texts; {board}: the board's id. */
  "alt.3d.top": "3D-Rendering von {board} (3D-Ansicht der Website, Standarddarstellung), Ansicht von oben",
  "alt.3d.bottom": "3D-Rendering von {board} (3D-Ansicht der Website, Standarddarstellung), Ansicht von unten",
  "alt.3d.iso": "3D-Rendering von {board} (3D-Ansicht der Website, Standarddarstellung), Schrägansicht",
  "alt.kicad.top": "KiCad-3D-Rendering von {board}, Ansicht von oben",
  "alt.kicad.bottom": "KiCad-3D-Rendering von {board}, Ansicht von unten",
  "alt.kicad.iso": "KiCad-3D-Rendering von {board}, Schrägansicht",

  /* Overview: the Facts table (the row names, and the values that have words). Numbers arrive written the language's
   * way. */
  "facts.caption": "Eckdaten (aus dem KiCad-Projekt)",
  "facts.size": "Größe",
  "facts.sizeValue": "{w} x {h} mm (Umriss)",
  "facts.copper": "Kupferlagen",
  "facts.thickness": "Dicke",
  "facts.thicknessValue": "{mm} mm",
  "facts.finish": "Oberfläche",
  "facts.maskSilk": "Lötstopplack / Bestückungsdruck",
  /* The silkscreen's colour as KiCad's stack-up names it. */
  "facts.colourWhite": "Weiß",
  "facts.parts": "Bauteile",
  /* {parts}: the number of parts; {footprints}: common:count.footprints; {pads}: common:count.pads. */
  "facts.partsValue": "{parts} ({footprints}, {pads})",
  "facts.nets": "Netze / Vias / Leiterbahnen / Zonen",

  /* Overview: the photos of the original board. "Lagen", "Fotos" and "Röntgen" are the Layers tab's own names: use the
   * words that tab uses. {doc}: a document of the repository (docs/SITE.md). */
  "photos.title": "Fotos des Originals",
  "photos.text":
    "Jedes Foto ist an der Platine ausgerichtet ({doc}, Abschnitt 7). Klicken Sie auf ein Foto, um es unter „Lagen“ zu öffnen (sein Eintrag unter „Fotos“ oder „Röntgen“; wählen Sie dort eine Kupferlage, um die KiCad-Zeichnung darüberzulegen).",
  /* {layers}: the layer names the photo shows (F.Cu / F.Mask, X-ray 2 global): they stay as they are. */
  "photos.alt": "Foto: {layers}",
  "photos.readme": "Das README der Platine (Methode, Messungen, Stand)",

  /* Overview: the parts table. */
  "parts.title": "Bauteile",
  "parts.mechanical": "auch mechanische Footprints (Bohrungen, Markierungen)",
  "parts.ref": "Ref.",
  "parts.value": "Wert",
  "parts.side": "Seite",
  "parts.mpn": "MPN",
  "parts.manufacturer": "Hersteller",
  "parts.replacement": "Ersatz",
  "parts.description": "Beschreibung",
  "parts.datasheet": "Datenblatt",
  /* The tooltip of a part's reference, which opens the part's pins. */
  "parts.pinsTitle": "Pins und Netze",
  /* A part marked "do not populate" (not fitted). */
  "parts.dnp": "DNP",
  /* The side a part sits on (a table cell). */
  "parts.sideTop": "oben",
  "parts.sideBottom": "unten",
  /* The link text in the Datasheet column. */
  "parts.datasheetLink": "Datenblatt",
  /* Under an opened part: {fp} is its footprint's name, {sheet} the schematic sheet it is drawn on. */
  "parts.fpSheet": "{fp} · Schaltplanblatt {sheet}",
  "pins.pin": "Pin",
  "pins.name": "Name",
  "pins.net": "Netz",
  /* A pin whose net the schematic names differently: {net} the board's net, {schNet} the schematic's. */
  "pins.schNet": "{net} (Schaltplan: {schNet})",
  "note.untested":
    "Weder gefertigt noch getestet: Aus diesen Dateien wurde noch keine Platine hergestellt. Nachzeichnungen nach Fotos können Ablesefehler enthalten.",

  /* The Schematic tab without its interactive view: the PDF. {size}: common:size.*; {board}: the board's id. */
  "pdf.none": "In diesem Build gibt es kein Schaltplan-PDF.",
  "pdf.text": "Der Schaltplan als PDF ({size}), nach der Netzliste und den Datenblättern der Bauteile gezeichnet.",
  "pdf.open": "PDF öffnen",
  "pdf.download": "Herunterladen",
  "pdf.label": "Schaltplan von {board}",
  "pdf.fallback": "Dieser Browser zeigt hier kein PDF an: <open>Schaltplan-PDF öffnen</open>.",

  /* Downloads. {tag}: the release tag. */
  "dl.fromRelease": "Aus dem Release {tag}",
  "dl.releaseText":
    "Die KiCad-Projekte liegen nicht im Repository: CI baut sie aus den Entscheidungsdateien und veröffentlicht sie als Dateien des Releases. Öffnen Sie sie mit KiCad 10.0.x; Ordnernamen enthalten Leerzeichen.",
  /* The release's files, as the data names them (matched by the English words; another wording shows as it is). */
  "dl.boardZip": "Diese Platine: KiCad-Projekt, Fertigungsdateien, Boardview, Schaltplan-PDF, Fotos",
  "dl.allZip": "Alle neun Platinen und die fünf Paare",
  "dl.siteData": "Die Daten dieser Website für alle Platinen: 3D-Modelle, Lagenzeichnungen, Geometrie, Foto-Kacheln",
  /* After a file of a release not published yet, or missing from it. */
  "dl.planned": "(noch nicht veröffentlicht: Der Link funktioniert, sobald das Release {tag} existiert)",
  "dl.missing": "(nicht in diesem Release)",
  "dl.served": "Von dieser Website bereitgestellt",
  "dl.schematicPdf": "Schaltplan (PDF)",
  "dl.brd": "Boardview (.brd): öffnet sich in OpenBoardView, FlexBV und anderen Boardview-Programmen",
  "dl.d356": "IPC-D-356-Netzliste (.d356, KiCads Export): jedes Pad mit seinem Netz und seiner Position",
  "dl.glb": "3D-Modell (GLB, mit meshopt komprimiert)",
  /* Followed by the layer names (F.Cu, B.Mask, …), each a link to its SVG. */
  "dl.layers": "Lagenzeichnungen (SVG, in KiCad-Millimetern; die viewBox ist der Fotorahmen):",
  "dl.repo": "Im Repository",
  "dl.decisions": "die Designentscheidungen (YAML), aus denen die Platine gebaut wird, ihr README und die Prüfberichte",
  "dl.photos": "die Fotos wie veröffentlicht (AVIF, Ansicht von oben, mit Beschriftungsleiste)",
  /* <licences>…</licences>: the link to About. {hardware}, {photos}: licence ids. */
  "dl.licences": "<licences>Lizenzen</licences>: die KiCad-Dateien {hardware}, die Fotos {photos}.",
} satisfies Translation<"board", "de">;
