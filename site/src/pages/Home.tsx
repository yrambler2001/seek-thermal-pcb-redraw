import { useState } from "react";
import type { BoardSummary, SiteIndex } from "../types";
import { dataUrl } from "../data";
import { boardHref, href } from "../router";

// The tile's render (the site's own 3D view in the board's default look, docs/SITE.md section 35; KiCad's in data
// without the shots) and its hover photo share one pixel box (the photo resampled onto the render thumb's board box,
// cut to the outline: tools/site_shots.py, site_data.py step thumb), so with the same CSS box the board stays put and
// only its look changes: a crossfade (styles.css .thumb), instant with prefers-reduced-motion.
function Tile({ b }: { b: BoardSummary }) {
  const [photo, setPhoto] = useState(false);
  const show = photo && !!b.photo_thumb;
  return (
    <li className="tile">
      <a href={boardHref(b.id)} onMouseEnter={() => setPhoto(true)} onMouseLeave={() => setPhoto(false)}
         onFocus={() => setPhoto(true)} onBlur={() => setPhoto(false)}>
        <div className="thumb">
          {b.thumb && <img src={dataUrl(b.thumb)} loading="lazy" className={show ? "hide" : ""}
                           alt={b.thumb_kind === "3d" ? `3D render of ${b.id}, top side` : `KiCad render of ${b.id}, top side`} />}
          {b.photo_thumb && <img src={dataUrl(b.photo_thumb)} alt={`Photo of the original ${b.id}, top side`} loading="lazy"
                                 className={show ? "" : "hide"} />}
        </div>
        <div className="tile-text">
          <strong>{b.id}</strong>
          <span>{b.marking}</span>
          <span className="muted">
            {b.copper} copper layers, {b.size_mm[0]} x {b.size_mm[1]} mm, {b.parts} parts
          </span>
          {b.used_with.length > 0 && <span className="muted">used with {b.used_with.join(", ")}</span>}
        </div>
      </a>
    </li>
  );
}

export default function Home({ index }: { index: SiteIndex }) {
  const groups: [string, string, BoardSummary[]][] = [
    ["camera", "Camera boards", index.boards.filter((b) => b.group === "camera")],
    ["sensor", "Sensor boards", index.boards.filter((b) => b.group === "sensor")],
  ];
  return (
    <>
      <section className="intro">
        <h1>KiCad redraws of nine Seek Thermal boards</h1>
        <p>
          Four camera (main) boards and five sensor boards, each redrawn in KiCad 10 from photographs of the original, layer
          by layer: copper, outline, holes, solder mask, silkscreen and netlist. Look at every layer as KiCad draws it and
          as photographed, the 3D model, the boardview and the schematic; the files are on the release.
          Hover a tile to see the photo.
        </p>
      </section>
      {groups.map(([key, title, list]) => (
        <section key={key} aria-labelledby={`h-${key}`}>
          <h2 id={`h-${key}`}>{title}</h2>
          <ul className="tiles">{list.map((b) => <Tile key={b.id} b={b} />)}</ul>
        </section>
      ))}
      <section aria-labelledby="h-pairs">
        <h2 id="h-pairs">Pairs</h2>
        <p className="muted">Each sensor board plugs into a main board; the pair schematics show the two as one circuit.</p>
        <ul className="pairs">
          {index.pairs.map((p) => (
            <li key={p.id}>
              <a href={href(`/pair/${encodeURIComponent(p.id)}`)}>
                {p.sensor} + {p.main}
              </a>
              <span className="muted"> (split variant of {p.complete})</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
