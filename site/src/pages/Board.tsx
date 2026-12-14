import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { BoardMeta, Download, Part, SiteIndex } from "../types";
import { dataUrl, mb, releaseAsset, repoTree, useJson } from "../data";
import { boardHref, href, setQuery, TABS, type Tab } from "../router";
import LayerView from "../components/LayerView";
import { useFullscreen } from "../components/Fullscreen";
import { pinName } from "../pinname";

const Model3D = lazy(() => import("../components/Model3D"));
const Layers = lazy(() => import("../components/Layers"));
const SchematicView = lazy(() => import("../components/Schematic"));
const Stack3D = lazy(() => import("../components/Stack3D"));

// WebGL2, probed ONCE per page load and the probe's context released at once: a probe per render made a new context
// on every URL change (a slider drag: 100+), and the browser then dropped the viewers' own contexts (site review 2, M1)
let gl2: boolean | null = null;
function hasWebGL2(): boolean {
  if (gl2 === null) {
    try {
      const g = document.createElement("canvas").getContext("webgl2");
      g?.getExtension("WEBGL_lose_context")?.loseContext();
      gl2 = !!g;
    } catch {
      gl2 = false;
    }
  }
  return gl2;
}

const TAB_LABEL: Record<Tab, string> = {
  overview: "Overview", "3d": "3D", layers: "Layers", boardview: "Boardview", schematic: "Schematic", downloads: "Downloads",
};

export default function Board({ index, board, tab, query }: { index: SiteIndex; board: string; tab: Tab; query: URLSearchParams }) {
  const known = index.boards.find((b) => b.id === board);
  const meta = useJson<BoardMeta>(known ? `boards/${board}/board.json` : null);
  if (!known) return <p>No board <code>{board}</code>. <a href="#/">All boards</a></p>;
  if (meta.error) return <p className="error">{meta.error}</p>;
  const m = meta.data;
  return (
    <article className="board">
      <header className="board-head">
        <div>
          <h1>{board}</h1>
          <p className="muted">
            {known.title} &middot; marking "{known.marking}" &middot; {known.copper} copper layers
            {known.used_with.length > 0 && <> &middot; used with {known.used_with.map((u, i) => (
              <span key={u}>{i > 0 && ", "}<a href={boardHref(u)}>{u}</a></span>))}</>}
          </p>
        </div>
        <nav className="tabs" aria-label="Board views">
          {TABS.map((t) => {
            // Layers and Boardview share the view's side / rotation / flips
            const keep = (t === "layers" || t === "boardview") && (tab === "layers" || tab === "boardview")
              ? Object.fromEntries(["side", "rot", "fh", "fv"].map((k) => [k, query.get(k) ?? undefined])) : undefined;
            return <a key={t} href={boardHref(board, t, keep)} aria-current={t === tab ? "page" : undefined}>{TAB_LABEL[t]}</a>;
          })}
        </nav>
      </header>
      {!m ? <p className="muted">Loading...</p> : (
        <>
          {/* the board pages span the window (the viewers use all of it); the text tabs keep a readable width */}
          {tab === "overview" && <div className="readable"><Overview index={index} m={m} query={query} /></div>}
          {tab === "3d" && (
            <>
              <div className="seg tab-mode" role="group" aria-label="3D view">
                <button className={query.get("stack") !== "1" ? "on" : ""} aria-pressed={query.get("stack") !== "1"} onClick={() => setQuery({ stack: null })}>the board with its parts</button>
                <button className={query.get("stack") === "1" ? "on" : ""} aria-pressed={query.get("stack") === "1"} onClick={() => setQuery({ stack: "1" })}>its layers, pulled apart</button>
              </div>
              <Suspense fallback={<p className="muted">Loading the 3D viewer...</p>}>
                {query.get("stack") === "1" && hasWebGL2() ? <Stack3D m={m} query={query} /> : <Model3D m={m} query={query} />}
              </Suspense>
            </>
          )}
          {tab === "layers" && (hasWebGL2()
            ? <Suspense fallback={<p className="muted">Loading the layers viewer...</p>}><Layers index={index} m={m} query={query} /></Suspense>
            : <LayerView index={index} m={m} query={query} />)}
          {tab === "boardview" && <Boardview m={m} query={query} />}
          {tab === "schematic" && (m.files.schematic_json && query.get("pdf") !== "1"
            ? <Suspense fallback={<p className="muted">Loading the schematic...</p>}>
                <SchematicView src={m.files.schematic_json.src} query={query} m={m} pdf={m.files.schematic_pdf?.src} />
              </Suspense>
            : <Schematic m={m} />)}
          {tab === "downloads" && <div className="readable"><Downloads index={index} m={m} /></div>}
        </>
      )}
    </article>
  );
}

const VIEW_NAME = { top: "top", bottom: "bottom (seen from below)", iso: "angled" } as const;

function Overview({ index, m, query }: { index: SiteIndex; m: BoardMeta; query: URLSearchParams }) {
  const parts = useJson<{ parts: Part[] }>(`boards/${m.id}/parts.json`);
  const has3d = !!(m.shots?.top && m.shots.bottom && m.shots.iso);
  const kicad = !has3d || query.get("render") === "kicad";
  const imgs = kicad ? m.renders : m.shots!;
  const f = m.facts;
  const facts: [string, string][] = [
    ["Size", `${f.size_mm[0]} x ${f.size_mm[1]} mm (outline)`],
    ["Copper layers", String(f.copper_layers)],
    ["Thickness", `${f.thickness_mm} mm`],
    ["Finish", f.finish],
    ["Solder mask / silkscreen", `${f.mask} / ${f.silk}`],
    ["Parts", `${f.parts} (${f.footprints} footprints, ${f.pads} pads)`],
    ["Nets / vias / tracks / zones", `${f.nets} / ${f.vias} / ${f.tracks} / ${f.zones}`],
  ];
  return (
    <div className="overview">
      <p className="lead">{m.text}</p>
      {/* the renders: the site's own 3D view in the board's default look by default (docs/SITE.md section 35), KiCad's
          own with render=kicad (a link can show them); data without the shots: KiCad's, no toggle */}
      <div className="renders-head">
        {has3d && (
          <div className="seg" role="group" aria-label="Renders">
            <button className={kicad ? "" : "on"} aria-pressed={!kicad} onClick={() => setQuery({ render: null })}>3D render</button>
            <button className={kicad ? "on" : ""} aria-pressed={kicad} onClick={() => setQuery({ render: "kicad" })}>KiCad render</button>
          </div>
        )}
        <span className="small muted">
          {kicad ? "KiCad's own render (kicad-cli), in the board's stack-up colours"
            : <>The site's <a href={boardHref(m.id, "3d")}>3D view</a> in this board's default look</>}
        </span>
      </div>
      <div className="renders">
        {(["top", "bottom", "iso"] as const).map((k) => imgs[k] && (
          <figure key={`${kicad ? "kicad" : "3d"}-${k}`}>
            <img src={dataUrl(imgs[k]!)} loading="lazy" alt={kicad
              ? `KiCad 3D render of ${m.id}, ${k === "iso" ? "angled" : k} view`
              : `3D render of ${m.id} (the site's 3D view, default look), ${k === "iso" ? "angled" : k} view`} />
            <figcaption>{kicad ? "KiCad render" : "3D render"}, {VIEW_NAME[k]}</figcaption>
          </figure>
        ))}
      </div>
      <div className="two">
        <table className="facts">
          <caption>Facts (from the KiCad project)</caption>
          <tbody>{facts.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
        </table>
        <div>
          <h2>Photos of the original</h2>
          <p className="muted small">Each photo aligned to the board (docs/SITE.md section 7). Click one to open it in Layers (its entry under Photos or X-ray; pick a copper layer there to lay the KiCad drawing over it).</p>
          <ul className="photostrip">
            {m.photos.map((p) => p.previews["1024"] && (
              <li key={p.id}>
                <a href={boardHref(m.id, "layers", { l: "photo:" + p.slug })}>
                  <img src={dataUrl(p.previews["1024"].src)} alt={`Photo: ${p.layers.join(" / ")}`} loading="lazy" />
                  <span>{p.layers.join(" / ")}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="small"><a href={repoTree(index, m.source.readme)} rel="noopener">The board's README (method, measurements, status)</a></p>
        </div>
      </div>
      <h2>Parts</h2>
      {parts.error && <p className="error">{parts.error}</p>}
      {parts.data && <PartsTable parts={parts.data.parts} />}
      <p className="note">Not fabricated or tested: no board has been made from these files yet. Redraws from photos can contain reading errors.</p>
    </div>
  );
}

function PartsTable({ parts }: { parts: Part[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  const shown = useMemo(() => parts.filter((p) => all || (p.bom && p.pins.length > 0)), [parts, all]);
  return (
    <>
      <label className="small"><input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} /> also mechanical footprints (holes, marks)</label>
      <div className="scroll-x">
        <table className="parts">
          <thead>
            <tr><th>Ref</th><th>Value</th><th>Side</th><th>MPN</th><th>Manufacturer</th><th>Replacement</th><th>Description</th><th>Datasheet</th></tr>
          </thead>
          <tbody>
            {shown.map((p) => (
              <PartRow key={p.ref} p={p} open={open === p.ref} toggle={() => setOpen(open === p.ref ? null : p.ref)} />
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function PartRow({ p, open, toggle }: { p: Part; open: boolean; toggle: () => void }) {
  return (
    <>
      <tr className={p.dnp ? "dnp" : undefined}>
        <td>
          <button className="linklike" aria-expanded={open} onClick={toggle} title="pins and nets">{p.ref}</button>
          {p.dnp && <span className="badge">DNP</span>}
        </td>
        <td>{p.value}</td>
        <td>{p.side === "B" ? "bottom" : "top"}</td>
        <td>{p.mpn ?? ""}</td>
        <td>{p.manufacturer ?? ""}</td>
        <td>{p.replacement_mpn ? `${p.replacement_mpn}${p.replacement_manufacturer ? ` (${p.replacement_manufacturer})` : ""}` : ""}</td>
        <td className="desc">{p.description ?? ""}</td>
        <td>{p.datasheet && /^https?:/.test(p.datasheet) ? <a href={p.datasheet} rel="noopener noreferrer">datasheet</a> : ""}</td>
      </tr>
      {open && (
        <tr className="pins-row">
          <td colSpan={8}>
            <span className="muted small">{p.fp}{p.sheet ? ` · schematic sheet ${p.sheet}` : ""}</span>
            <table className="pins">
              <thead><tr><th>Pin</th><th>Name</th><th>Net</th></tr></thead>
              <tbody>{p.pins.map((q) => (
                <tr key={q.num}><td>{q.num}</td><td>{pinName(q.name)}</td><td>{q.sch_net && q.sch_net !== q.net ? `${q.net} (schematic: ${q.sch_net})` : q.net || <span className="muted">no net</span>}</td></tr>
              ))}</tbody>
            </table>
          </td>
        </tr>
      )}
    </>
  );
}

function Boardview({ m, query }: { m: BoardMeta; query: URLSearchParams }) {
  const f = m.files.boardview_html;
  // the page's view state (side, rotation, flips) goes in through its own hash once, and comes back by postMessage
  const first = useRef(query);
  const frame = useRef<HTMLIFrameElement>(null);
  // full screen: the box around the iframe. The page's own button (and F / Esc typed inside it) asks for it by
  // postMessage; F typed outside the iframe is the hook's own key. The page is told the state (its panel becomes a
  // drawer, its button a close button).
  const box = useRef<HTMLDivElement>(null);
  const fs = useFullscreen(box);
  const fsRef = useRef(fs);
  fsRef.current = fs;
  const tell = useCallback(() => frame.current?.contentWindow?.postMessage({ boardviewHost: { fs: fsRef.current.mode } }, "*"), []);
  useEffect(() => { tell(); }, [fs.mode, tell]);
  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow) return;
      if (e.data?.boardviewFs === "toggle") fsRef.current.toggle();
      else if (e.data?.boardviewFs === "exit") fsRef.current.exit();
      if (!e.data?.boardview) return;
      const b = e.data.boardview as { side: string; rot: number; fh: boolean; fv: boolean };
      setQuery({ side: b.side === "B" ? "bottom" : null, rot: b.rot || null, fh: b.fh ? "1" : null, fv: b.fv ? "1" : null }, true);
    };
    window.addEventListener("message", on);
    return () => window.removeEventListener("message", on);
  }, []);
  if (!f) return <p>No boardview page in this build.</p>;
  const q0 = first.current, h = new URLSearchParams();
  if (q0.get("side") === "bottom") h.set("side", "B");
  if (q0.get("rot")) h.set("rot", q0.get("rot")!);
  if (q0.get("fh") === "1") h.set("fh", "1");
  if (q0.get("fv") === "1") h.set("fv", "1");
  const url = dataUrl(f.src);
  return (
    <div className="embed">
      <p className="small muted">
        The boardview page of the release (click a pad: its net on both sides; click a part: value, order code, pins;
        rotate and flip the view with the buttons or r / R / h / v; full screen: F). The <code>.brd</code> file for
        OpenBoardView / FlexBV is in the <a href={boardHref(m.id, "downloads")}>downloads</a>.{" "}
        <a href={url + (h.toString() ? "#" + h.toString() : "")} target="_blank" rel="noopener">Open on its own</a>
      </p>
      <div className="bv-box" ref={box}>
        <iframe ref={frame} title={`Boardview of ${m.id}`} src={url + (h.toString() ? "#" + h.toString() : "")} onLoad={tell} />
      </div>
    </div>
  );
}

function Schematic({ m }: { m: BoardMeta }) {
  const f = m.files.schematic_pdf;
  if (!f) return <p>No schematic PDF in this build.</p>;
  const url = dataUrl(f.src);
  return (
    <div className="embed">
      <p className="small muted">
        The schematic as PDF ({mb(f.bytes)}), drawn from the netlist with the parts' datasheets.{" "}
        <a href={url} target="_blank" rel="noopener">Open the PDF</a> &middot; <a href={url} download>Download</a>
      </p>
      <object data={url} type="application/pdf" aria-label={`Schematic of ${m.id}`}>
        <p>This browser shows no PDF here: <a href={url}>open the schematic PDF</a>.</p>
      </object>
    </div>
  );
}

export function DownloadList({ index, items }: { index: SiteIndex; items: Download[] }) {
  return (
    <ul className="downloads">
      {items.map((d) => (
        <li key={d.name}>
          <a href={releaseAsset(index, d.name)} rel="noopener">{d.name}</a>
          {d.bytes ? <span className="muted"> ({mb(d.bytes)})</span> : null}
          <div className="small">{d.label}{d.planned && <em className="muted"> (not released yet: the link works once release {index.release.tag} exists)</em>}
            {d.missing && <em className="error"> (not on this release)</em>}</div>
        </li>
      ))}
    </ul>
  );
}

function Downloads({ index, m }: { index: SiteIndex; m: BoardMeta }) {
  const here: [string, string, number | undefined][] = [];
  if (m.files.schematic_pdf) here.push(["Schematic (PDF)", m.files.schematic_pdf.src, m.files.schematic_pdf.bytes]);
  if (m.files.boardview_html) here.push(["Boardview page (HTML, works offline)", m.files.boardview_html.src, m.files.boardview_html.bytes]);
  if (m.model3d) here.push(["3D model (GLB, meshopt-compressed)", m.model3d.glb, m.model3d.bytes]);
  return (
    <div className="downloads-page">
      <h2>From the release {index.release.tag}</h2>
      <p className="small muted">
        The KiCad projects are not in the repository: they are built by CI from the decision files and published as
        release assets. Open them with KiCad 10.0.x; folder names contain spaces.
      </p>
      {/* + the site's own data (GLBs, layer drawings, geometry, tiles): pages.yml attaches it to the release before it
          deploys, so it is never "missing" on a deployed site (site review 4, live pass) */}
      <DownloadList index={index} items={[...m.downloads, { ...index.release.site_data_zip, missing: false,
        label: "This site's data for all boards: 3D models, layer drawings, geometry, photo tiles" }]} />
      <h2>Served by this site</h2>
      <ul className="downloads">
        {here.map(([label, src, bytes]) => (
          <li key={src}><a href={dataUrl(src)} download>{src.split("/").pop()}</a> <span className="muted">({mb(bytes)})</span><div className="small">{label}</div></li>
        ))}
        <li>
          Layer drawings (SVG, KiCad mm; the viewBox is the photo frame):{" "}
          {m.layers.filter((l) => l.svg).map((l, i) => (
            <span key={l.id}>{i > 0 && ", "}<a href={dataUrl(l.svg!)} download>{l.id}</a></span>
          ))}
        </li>
      </ul>
      <h2>In the repository</h2>
      <ul className="downloads">
        <li><a href={repoTree(index, m.source.decisions)} rel="noopener">pcb/{m.id}/</a> <div className="small">the design decisions (YAML) the board is built from, its README and reviews</div></li>
        <li><a href={repoTree(index, m.source.photos)} rel="noopener">photo/{m.id}/</a> <div className="small">the photos as published (AVIF, top view, with caption strip)</div></li>
      </ul>
      <p className="small"><a href={href("/about")}>Licences</a>: the KiCad files CERN-OHL-S-2.0, the photos CC-BY-SA-4.0.</p>
    </div>
  );
}
