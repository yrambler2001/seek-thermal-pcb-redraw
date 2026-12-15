import { useEffect, useState } from "react";
import type { BoardSummary, SiteIndex } from "../types";
import { dataUrl } from "../data";
import { boardHref, href } from "../router";

// The tile's picture has four INVISIBLE hover zones (the owner, 2026-12-14; docs/SITE.md section 40): top left = our
// render of the front (the top face), top right = our render of the back (the bottom face seen from below, mirrored
// as the Overview's bottom image), bottom left = the photo of the front, bottom right = the photo of the back. No
// hover (and keyboard focus) = the front render. All four images share one pixel box (the photos resampled onto the
// render thumb's board box and cut to the outline, the back render resampled so its board box is the front's:
// tools/site_shots.py), so with one CSS box the board stays put and only its look changes: a 200 ms crossfade
// (styles.css .thumb), instant with prefers-reduced-motion. Touch: no zones (a tap opens the board, as before).
// The first load fetches the front render only; a tile's three other images load on its first pointer enter, or for
// every tile when the page is idle after its load, on devices that can hover (none on touch screens).
// While the pointer is over the picture, a small dot (the accent colour) sits in the hovered zone's corner, in the
// picture's margin, so it never covers the board (the owner, 2026-12-15; section 43): which of the four you asked for.
type Zone = "rf" | "rb" | "pf" | "pb";       // render / photo, front / back
const ZONES: { z: Zone; at: string }[] = [{ z: "rf", at: "tl" }, { z: "rb", at: "tr" }, { z: "pf", at: "bl" }, { z: "pb", at: "br" }];
const canHover = () => typeof window !== "undefined" && !!window.matchMedia?.("(hover: hover)").matches;

function Tile({ b, idle }: { b: BoardSummary; idle: boolean }) {
  const [zone, setZone] = useState<Zone>("rf");
  const [over, setOver] = useState(false);                // a mouse / pen over the picture: the corner dot
  const [asked, setAsked] = useState(false);              // the three other images asked for (first pointer enter)
  const [loaded, setLoaded] = useState<Partial<Record<Zone, boolean>>>({});
  const src: Record<Zone, string | undefined> = { rf: b.thumb, rb: b.thumb_bottom, pf: b.photo_thumb, pb: b.photo_thumb_bottom };
  // a zone shows its image once loaded (the front stays until then: never an empty tile); else the front render
  const show: Zone = zone !== "rf" && src[zone] && loaded[zone] ? zone : "rf";
  const extras = asked || idle;
  const hover = (z: Zone) => (e: React.PointerEvent) => { if (e.pointerType !== "touch") { setZone(z); setOver(true); } };
  return (
    <li className="tile" data-zone={show}>
      <a href={boardHref(b.id)} onPointerEnter={(e) => { if (e.pointerType !== "touch") setAsked(true); }}>
        <div className="thumb" onPointerLeave={() => { setZone("rf"); setOver(false); }}>
          {b.thumb && <img src={dataUrl(b.thumb)} loading="lazy" className={show === "rf" ? "" : "hide"} data-z="rf"
                           alt={b.thumb_kind === "3d" ? `3D render of ${b.id}, top side` : `KiCad render of ${b.id}, top side`} />}
          {extras && ZONES.slice(1).map(({ z }) => src[z] && (
            <img key={z} src={dataUrl(src[z]!)} loading="lazy" alt="" aria-hidden="true" data-z={z}
                 className={show === z ? "" : "hide"} onLoad={() => setLoaded((l) => ({ ...l, [z]: true }))} />
          ))}
          {ZONES.map(({ z, at }) => <span key={z} className={`zone ${at}`} aria-hidden="true" onPointerEnter={hover(z)} onPointerMove={hover(z)} />)}
          {over && <span className={`zone-dot ${ZONES.find((x) => x.z === zone)!.at}`} aria-hidden="true" data-dot={zone} />}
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
  // the tiles' other images when the page is idle after its load and the front renders (at most 4 s for those), on
  // devices that can hover (not on touch screens): they never compete with the first view
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    if (!canHover()) return;
    let t = 0, h = 0, dead = false;
    const W = window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (h: number) => void };
    const later = () => {
      if (dead) return;
      if (W.requestIdleCallback) h = W.requestIdleCallback(() => setIdle(true), { timeout: 4000 });
      else t = window.setTimeout(() => setIdle(true), 1000);
    };
    const go = () => {
      const fronts = [...document.querySelectorAll<HTMLImageElement>('.tile img[data-z="rf"]')];
      Promise.race([Promise.allSettled(fronts.map((i) => i.decode())), new Promise((r) => window.setTimeout(r, 4000))]).then(later);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      dead = true;
      window.removeEventListener("load", go);
      window.clearTimeout(t);
      W.cancelIdleCallback?.(h);
    };
  }, []);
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
          {/* touch screens have no hover zones (a tap opens the board): the sentence only where a pointer hovers (site review 7, N2) */}
          {canHover() && " Point at a tile's picture: its upper half shows the redraw, its lower half the photo of the original; the left half the top side, the right half the bottom side (seen from below)."}
        </p>
      </section>
      {groups.map(([key, title, list]) => (
        <section key={key} aria-labelledby={`h-${key}`}>
          <h2 id={`h-${key}`}>{title}</h2>
          <ul className="tiles">{list.map((b) => <Tile key={b.id} b={b} idle={idle} />)}</ul>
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
