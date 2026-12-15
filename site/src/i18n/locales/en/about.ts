/**
 * Namespace `about`, English source: the About page (pages/About.tsx).
 *
 * Owner: phase 1. Keep as they are: product names ("Seek Thermal", "Compact", "CompactPRO", "Nano", "Mosaic"),
 * program and library names (KiCad, React, three.js, deck.gl, luma.gl, loaders.gl, math.gl, earcut, Vite, GitHub
 * Actions), licence ids (MIT / ISC), YAML, DRC. File names, licence ids of this project, versions and the repository
 * are params or slots, never in the text.
 */

import type { NamespaceMessages } from "../../types";

export default {
  title: "About",

  "what.title": "What this is",
  /* <method/>, <sensors/>, <schematic/>: links to docs/METHOD.md, docs/SENSORS.md, docs/SCHEMATIC.md (their file names
   * are the links' text). */
  "what.text":
    "KiCad 10 redraws of nine printed circuit boards from Seek Thermal thermal cameras: four camera (main) boards and five sensor boards. Each board was redrawn from photographs of the original, layer by layer. The original boards were photographed under a microscope, then ground down layer by layer to expose each inner copper layer; the sensor boards were also X-rayed. AI agents read the photos and wrote every design decision into YAML files with its photo evidence; scripts turn those files into the KiCad projects; independent reviewer agents checked each area; KiCad's DRC is clean; the author reviewed every board in KiCad with the photos underneath. Details: <method/>, <sensors/>, <schematic/>.",
  untested:
    "**Not fabricated or tested.** No board has been made from these files yet. Redraws from photos can contain reading errors: check a detail before relying on it.",

  "affiliation.title": "Not affiliated with Seek Thermal",
  "affiliation.text":
    "This project is not affiliated with, endorsed by or sponsored by Seek Thermal, Inc. \"Seek Thermal\", \"Compact\", \"CompactPRO\", \"Nano\", \"Mosaic\" and other product names are trademarks of their owners and are used here only to say which boards these redraws describe. The original board designs are Seek Thermal's; the redraws are published for documentation, repair and interoperability.",

  "licences.title": "Licences",
  /* {owner}: the copyright holder. */
  "licences.intro": "Copyright 2026 {owner}. The licences cover the author's own work:",
  /* {licence}: the licence's id (CERN-OHL-S-2.0, CC-BY-SA-4.0, MIT). */
  "licences.hardware":
    "Hardware: the KiCad projects and everything this site derives from them (layer drawings, renders, 3D models, geometry, schematics): **{licence}**.",
  /* {path}: the photos' folder in the repository (photo/<board>/). */
  "licences.photos":
    "Photos and documentation: **{licence}**. The photos on this site are aligned to the board (resampled once onto the board's grid), an adaptation of the published photos; the originals, with their caption strip, are in the repository (`{path}`).",
  "licences.code": "Tools and this site's code: **{licence}**.",
  /* <licence/>, <licences/>: links to the LICENSE file and the LICENSES/ folder (their names are the links' text). */
  "licences.full": "Full texts: <licence/> and <licences/>.",

  "credits.title": "Credits",
  "credits.models":
    "Standard part models in the 3D views come from the KiCad library (CC-BY-SA-4.0 with the KiCad libraries' exception for designs and generated files). The sensor dies, the shutter, the connectors, filters and bead arrays are the author's own models, drawn from the parts' datasheets.",
  /* {kicad}: KiCad's version (10.0.8). <notices>…</notices>: the link to the bundled libraries' licence notices. */
  "credits.tools":
    "Made with KiCad {kicad}. The site uses React, three.js, deck.gl (with luma.gl, loaders.gl, math.gl, earcut) and Vite (MIT / ISC): <notices>their licence notices</notices>.",
  "credits.datasheets": "Datasheets are linked to their makers' sites, not hosted here.",

  "site.title": "This site",
  /* {tag}: the release tag; {commit}: the git commit; {built}: the build date. <repo/>: the link to the repository
   * (github.com/<owner>/<repo>, its own text). */
  "site.text":
    "Built by GitHub Actions from release `{tag}` (commit `{commit}`, {built}). No cookies, no analytics, no requests to other sites. Source and issues: <repo/>.",

  "cite.title": "How to cite",
} as const satisfies NamespaceMessages;
