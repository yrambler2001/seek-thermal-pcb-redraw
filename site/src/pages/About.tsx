import type { SiteIndex } from "../types";
import { github, repoTree } from "../data";

export default function About({ index }: { index: SiteIndex }) {
  const o = index.owner;
  return (
    <article className="about">
      <h1>About</h1>
      <h2>What this is</h2>
      <p>
        KiCad 10 redraws of nine printed circuit boards from Seek Thermal thermal cameras: four camera (main) boards and
        five sensor boards. Each board was redrawn from photographs of the original, layer by layer. The original boards
        were photographed under a microscope, then ground down layer by layer to expose each inner copper layer; the
        sensor boards were also X-rayed. AI agents read the photos and wrote every design decision into YAML files with
        its photo evidence; scripts turn those files into the KiCad projects; independent reviewer agents checked each
        area; KiCad's DRC is clean; the author reviewed every board in KiCad with the photos underneath. Details:{" "}
        <a href={repoTree(index, "docs/METHOD.md")} rel="noopener">docs/METHOD.md</a>,{" "}
        <a href={repoTree(index, "docs/SENSORS.md")} rel="noopener">docs/SENSORS.md</a>,{" "}
        <a href={repoTree(index, "docs/SCHEMATIC.md")} rel="noopener">docs/SCHEMATIC.md</a>.
      </p>
      <p className="note">
        <strong>Not fabricated or tested.</strong> No board has been made from these files yet. Redraws from photos can
        contain reading errors: check a detail before relying on it.
      </p>
      <h2>Not affiliated with Seek Thermal</h2>
      <p>
        This project is not affiliated with, endorsed by or sponsored by Seek Thermal, Inc. "Seek Thermal", "Compact",
        "CompactPRO", "Nano", "Mosaic" and other product names are trademarks of their owners and are used here only to
        say which boards these redraws describe. The original board designs are Seek Thermal's; the redraws are published
        for documentation, repair and interoperability.
      </p>
      <h2>Licences</h2>
      <p>Copyright 2026 {o}. The licences cover the author's own work:</p>
      <ul>
        <li>Hardware: the KiCad projects and everything this site derives from them (layer drawings, renders, 3D models,
          geometry, schematics): <strong>CERN-OHL-S-2.0</strong>.</li>
        <li>Photos and documentation: <strong>CC-BY-SA-4.0</strong>. The photos on this site are aligned to the board
          (resampled once onto the board's grid), an adaptation of the published photos; the originals, with their
          caption strip, are in the repository (<code>photo/&lt;board&gt;/</code>).</li>
        <li>Tools and this site's code: <strong>MIT</strong>.</li>
      </ul>
      <p>
        Full texts: <a href={repoTree(index, "LICENSE")} rel="noopener">LICENSE</a> and{" "}
        <a href={repoTree(index, "LICENSES")} rel="noopener">LICENSES/</a>.
      </p>
      <h2>Credits</h2>
      <ul>
        <li>Standard part models in the 3D views come from the KiCad library (CC-BY-SA-4.0 with the KiCad libraries'
          exception for designs and generated files). The sensor dies, the shutter, the connectors, filters and bead
          arrays are the author's own models, drawn from the parts' datasheets.</li>
        <li>Made with KiCad {index.release.kicad}. The site uses React, three.js, deck.gl (with luma.gl, loaders.gl,
          math.gl, earcut) and Vite (MIT / ISC): <a href={import.meta.env.BASE_URL + "third-party-licences.md"}>their
          licence notices</a>.</li>
        <li>Datasheets are linked to their makers' sites, not hosted here.</li>
      </ul>
      <h2>This site</h2>
      <p>
        Built by GitHub Actions from release <code>{index.release.tag}</code> (commit <code>{index.release.commit.slice(0, 10)}</code>,{" "}
        {index.release.built}). No cookies, no analytics, no requests to other sites. Source and issues:{" "}
        <a href={github(index)} rel="noopener">github.com/{o}/{index.release.repo}</a>.
      </p>
      <h2>How to cite</h2>
      <p><code>{o}, seek-thermal-pcb-redraw ({index.release.tag}), 2026, {github(index)}</code></p>
    </article>
  );
}
