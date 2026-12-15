/**
 * Namespace `about`, Deutsch. Translated from ../../locales/en/about.ts (keep its comments' meaning; you may translate
 * them). Keep as they are: product names ("Seek Thermal", "Compact", "CompactPRO", "Nano", "Mosaic"), program and
 * library names (KiCad, React, three.js, deck.gl, luma.gl, loaders.gl, math.gl, earcut, Vite, GitHub Actions), licence
 * ids (MIT / ISC), YAML, DRC.
 */
import type { Translation } from "../../types";

export default {
  title: "Über das Projekt",

  "what.title": "Worum es geht",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md (their file names
   * are the links' text). */
  "what.text":
    "KiCad-10-Nachzeichnungen von neun Leiterplatten aus Wärmebildkameras von Seek Thermal: vier Kameraplatinen (Hauptplatinen) und fünf Sensorplatinen. Jede Platine wurde Lage für Lage nach Fotos des Originals nachgezeichnet. Die Originalplatinen wurden unter einem Mikroskop fotografiert und dann Lage für Lage abgeschliffen, um jede innere Kupferlage freizulegen; die Sensorplatinen wurden außerdem geröntgt. KI-Agenten haben die Fotos gelesen und jede Designentscheidung mit ihrem Fotobeleg in YAML-Dateien geschrieben; Skripte machen aus diesen Dateien die KiCad-Projekte; unabhängige Prüf-Agenten haben jeden Bereich kontrolliert; KiCads DRC ist fehlerfrei; der Autor hat jede Platine in KiCad mit den Fotos darunter geprüft. Einzelheiten: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Weder gefertigt noch getestet.** Aus diesen Dateien wurde noch keine Platine hergestellt. Nachzeichnungen nach Fotos können Ablesefehler enthalten: Prüfen Sie ein Detail, bevor Sie sich darauf verlassen.",

  "affiliation.title": "Keine Verbindung zu Seek Thermal",
  "affiliation.text":
    "Dieses Projekt ist nicht mit Seek Thermal, Inc. verbunden und wird von Seek Thermal, Inc. weder unterstützt noch gesponsert. „Seek Thermal“, „Compact“, „CompactPRO“, „Nano“, „Mosaic“ und andere Produktnamen sind Marken ihrer Inhaber und werden hier nur genannt, um zu sagen, welche Platinen diese Nachzeichnungen beschreiben. Die Originaldesigns der Platinen stammen von Seek Thermal; die Nachzeichnungen werden zur Dokumentation, Reparatur und Interoperabilität veröffentlicht.",

  "licences.title": "Lizenzen",
  /* {owner}: the copyright holder. */
  "licences.intro": "Copyright 2026 {owner}. Die Lizenzen gelten für das eigene Werk des Autors:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Hardware: die KiCad-Projekte und alles, was diese Website daraus ableitet (Lagenzeichnungen, Renderings, 3D-Modelle, Geometrie, Schaltpläne): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Fotos und Dokumentation: **{licence}**. Die Fotos auf dieser Website sind an der Platine ausgerichtet (einmal auf das Raster der Platine umgerechnet), eine Bearbeitung der veröffentlichten Fotos; die Originale mit ihrer Beschriftungsleiste liegen im Repository (`{path}`).",
  "licences.code": "Werkzeuge und der Code dieser Website: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder (their names are the links' text). */
  "licences.full": "Volltexte: <licence/> und <licences/>.",

  "credits.title": "Nachweise",
  "credits.models":
    "Die Modelle der Standardbauteile in den 3D-Ansichten stammen aus der KiCad-Bibliothek (CC-BY-SA-4.0 mit der Ausnahmeklausel der KiCad-Bibliotheken für Designs und erzeugte Dateien). Die Sensor-Dies, der Shutter, die Steckverbinder, Filter und Ferrit-Arrays sind eigene Modelle des Autors, nach den Datenblättern der Bauteile gezeichnet.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Erstellt mit KiCad {kicad}. Die Website verwendet React, three.js, deck.gl (mit luma.gl, loaders.gl, math.gl, earcut) und Vite (MIT / ISC): <notices>ihre Lizenzhinweise</notices>.",
  "credits.datasheets": "Datenblätter sind auf die Websites ihrer Hersteller verlinkt und werden hier nicht bereitgestellt.",

  "site.title": "Diese Website",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository
   * (github.com/<owner>/<repo>, its own text). */
  "site.text":
    "Von GitHub Actions aus dem Release `{tag}` gebaut (Commit `{commit}`, {built}). Keine Cookies, keine Analyse, keine Anfragen an andere Websites. Quellcode und Issues: <repo/>.",

  "cite.title": "Zitierweise",
} satisfies Translation<"about", "de">;
