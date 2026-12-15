import { lazy, Suspense, useMemo, useState } from "react";
import type { BoardMeta, Download, Part, SiteIndex } from "../types";
import { dataUrl, mb, releaseAsset, repoTree, useJson } from "../data";
import { boardHref, href, setQuery, TABS, type Tab } from "../router";
import LayerView from "../components/LayerView";
import { pinName } from "../pinname";
import { dataText, englishText, listNodes, t, useT, type MessageKey } from "../i18n";
import { LICENCE } from "../components/Layout";

const Model3D = lazy(() => import("../components/Model3D"));
const Layers = lazy(() => import("../components/Layers"));
const SchematicView = lazy(() => import("../components/Schematic"));
const Stack3D = lazy(() => import("../components/Stack3D"));
// the Boardview tab: its code and its data load only when the tab opens (docs/SITE.md, "React Boardview")
const BoardviewView = lazy(() => import("../components/Boardview"));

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

const TAB_LABEL = {
  overview: "board:tab.overview", "3d": "board:tab.3d", layers: "board:tab.layers", boardview: "board:tab.boardview",
  schematic: "board:tab.schematic", downloads: "board:tab.downloads",
} as const satisfies Record<Tab, MessageKey>;

/** A board's title / text in the language in use: the boards namespace where its English is still the data's
 *  (site/content/boards.yaml), else the data's English (src/i18n/store.ts dataText). */
export function boardText(id: string, field: "title" | "text", english: string): string {
  return dataText(`boards:${id}.${field}`, english);
}

export default function Board({ index, board, tab, query }: { index: SiteIndex; board: string; tab: Tab; query: URLSearchParams }) {
  const { t, rich } = useT();
  const known = index.boards.find((b) => b.id === board);
  const meta = useJson<BoardMeta>(known ? `boards/${board}/board.json` : null);
  if (!known) return <p>{rich("board:notFound", { params: { board }, slots: { home: (s) => <a href="#/">{s}</a> } })}</p>;
  if (meta.error) return <p className="error">{meta.error}</p>;
  const m = meta.data;
  return (
    <article className="board">
      <header className="board-head">
        <div>
          <h1>{board}</h1>
          <p className="muted">
            {boardText(board, "title", known.title)} &middot; {t("board:head.marking", { marking: known.marking })} &middot;{" "}
            {t("common:count.copperLayers", { count: known.copper })}
            {known.used_with.length > 0 && <> &middot; {rich("board:head.usedWith", {
              slots: { boards: () => listNodes(known.used_with.map((u) => <a key={u} href={boardHref(u)}>{u}</a>)) },
            })}</>}
          </p>
        </div>
        <nav className="tabs" aria-label={t("board:tabs.label")}>
          {TABS.map((tb) => {
            // Layers and Boardview share the view's side / rotation / flips, the selection and the camera (both in
            // board-frame mm, docs/SITE.md section 9)
            const keep = (tb === "layers" || tb === "boardview") && (tab === "layers" || tab === "boardview")
              ? Object.fromEntries(["side", "rot", "fh", "fv", "net", "part", "pin", "z", "cx", "cy"].map((k) => [k, query.get(k) ?? undefined]))
              : undefined;
            return <a key={tb} href={boardHref(board, tb, keep)} aria-current={tb === tab ? "page" : undefined}>{t(TAB_LABEL[tb])}</a>;
          })}
        </nav>
      </header>
      {!m ? <p className="muted">{t("common:loading")}</p> : (
        <>
          {/* the board pages span the window (the viewers use all of it); the text tabs keep a readable width */}
          {tab === "overview" && <div className="readable"><Overview index={index} m={m} query={query} /></div>}
          {tab === "3d" && (
            <>
              <div className="seg tab-mode" role="group" aria-label={t("board:mode.label")}>
                <button className={query.get("stack") !== "1" ? "on" : ""} aria-pressed={query.get("stack") !== "1"} onClick={() => setQuery({ stack: null })}>{t("board:mode.parts")}</button>
                <button className={query.get("stack") === "1" ? "on" : ""} aria-pressed={query.get("stack") === "1"} onClick={() => setQuery({ stack: "1" })}>{t("board:mode.stack")}</button>
              </div>
              <Suspense fallback={<p className="muted">{t("board:loading.3d")}</p>}>
                {query.get("stack") === "1" && hasWebGL2() ? <Stack3D m={m} query={query} /> : <Model3D m={m} query={query} />}
              </Suspense>
            </>
          )}
          {tab === "layers" && (hasWebGL2()
            ? <Suspense fallback={<p className="muted">{t("board:loading.layers")}</p>}><Layers index={index} m={m} query={query} /></Suspense>
            : <LayerView index={index} m={m} query={query} />)}
          {tab === "boardview" && (
            <Suspense fallback={<p className="muted">{t("board:loading.boardview")}</p>}><BoardviewView m={m} query={query} /></Suspense>
          )}
          {tab === "schematic" && (m.files.schematic_json && query.get("pdf") !== "1"
            ? <Suspense fallback={<p className="muted">{t("common:loadingSchematic")}</p>}>
                <SchematicView src={m.files.schematic_json.src} query={query} m={m} pdf={m.files.schematic_pdf?.src} />
              </Suspense>
            : <Schematic m={m} />)}
          {tab === "downloads" && <div className="readable"><Downloads index={index} m={m} /></div>}
        </>
      )}
    </article>
  );
}

type View = "top" | "bottom" | "iso";
const CAPTION = {
  "3d": { top: "board:caption.3d.top", bottom: "board:caption.3d.bottom", iso: "board:caption.3d.iso" },
  kicad: { top: "board:caption.kicad.top", bottom: "board:caption.kicad.bottom", iso: "board:caption.kicad.iso" },
} as const satisfies Record<"3d" | "kicad", Record<View, MessageKey>>;
const ALT = {
  "3d": { top: "board:alt.3d.top", bottom: "board:alt.3d.bottom", iso: "board:alt.3d.iso" },
  kicad: { top: "board:alt.kicad.top", bottom: "board:alt.kicad.bottom", iso: "board:alt.kicad.iso" },
} as const;
/** The silkscreen colours KiCad's stack-up names, translated; another name shows as it is. */
const KICAD_COLOUR: Readonly<Record<string, "board:facts.colourWhite">> = { White: "board:facts.colourWhite" };

function Overview({ index, m, query }: { index: SiteIndex; m: BoardMeta; query: URLSearchParams }) {
  const { t, rich, num } = useT();
  const turn = (((m.turn ?? 0) % 360) + 360) % 360;
  const parts = useJson<{ parts: Part[] }>(`boards/${m.id}/parts.json`);
  const has3d = !!(m.shots?.top && m.shots.bottom && m.shots.iso);
  const kicad = !has3d || query.get("render") === "kicad";
  const imgs = kicad ? m.renders : m.shots!;
  const f = m.facts;
  const silk = KICAD_COLOUR[f.silk] ? t(KICAD_COLOUR[f.silk]) : f.silk;
  const facts: [string, string][] = [
    [t("board:facts.size"), t("board:facts.sizeValue", { w: num(f.size_mm[0]), h: num(f.size_mm[1]) })],
    [t("board:facts.copper"), String(f.copper_layers)],
    [t("board:facts.thickness"), t("board:facts.thicknessValue", { mm: num(f.thickness_mm) })],
    [t("board:facts.finish"), f.finish],
    [t("board:facts.maskSilk"), `${f.mask} / ${silk}`],
    [t("board:facts.parts"), t("board:facts.partsValue", {
      parts: f.parts, footprints: t("common:count.footprints", { count: f.footprints }), pads: t("common:count.pads", { count: f.pads }),
    })],
    [t("board:facts.nets"), `${f.nets} / ${f.vias} / ${f.tracks} / ${f.zones}`],
  ];
  return (
    <div className="overview">
      <p className="lead">{boardText(m.id, "text", m.text)}</p>
      {/* the renders: the site's own 3D view in the board's default look by default (docs/SITE.md section 35), KiCad's
          own with render=kicad (a link can show them); data without the shots: KiCad's, no toggle */}
      <div className="renders-head">
        {has3d && (
          <div className="seg" role="group" aria-label={t("board:renders.label")}>
            <button className={kicad ? "" : "on"} aria-pressed={!kicad} onClick={() => setQuery({ render: null })}>{t("board:renders.3d")}</button>
            <button className={kicad ? "on" : ""} aria-pressed={kicad} onClick={() => setQuery({ render: "kicad" })}>{t("board:renders.kicad")}</button>
          </div>
        )}
        <span className="small muted">
          {kicad ? t("board:renders.kicadNote")
            : rich("board:renders.3dNote", { slots: { view: (s) => <a href={boardHref(m.id, "3d")}>{s}</a> } })}
        </span>
      </div>
      <div className="renders">
        {(["top", "bottom", "iso"] as const).map((k) => imgs[k] && (
          <figure key={`${kicad ? "kicad" : "3d"}-${k}`}>
            <img src={dataUrl(imgs[k]!)} loading="lazy" alt={t(ALT[kicad ? "kicad" : "3d"][k], { board: m.id })} />
            <figcaption>{t(CAPTION[kicad ? "kicad" : "3d"][k])}</figcaption>
          </figure>
        ))}
      </div>
      <div className="two">
        <table className="facts">
          <caption>{t("board:facts.caption")}</caption>
          <tbody>{facts.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody>
        </table>
        <div>
          <h2>{t("board:photos.title")}</h2>
          <p className="muted small">{t("board:photos.text", { doc: "docs/SITE.md" })}</p>
          <ul className="photostrip">
            {m.photos.map((p) => p.previews["1024"] && (
              <li key={p.id}>
                <a href={boardHref(m.id, "layers", { l: "photo:" + p.slug })}>
                  {/* a board the site shows turned (boards.yaml turn, section 39): its photos turned with it (site review 7, N1) */}
                  <span className="ph">
                    <img src={dataUrl(p.previews["1024"].src)} alt={t("board:photos.alt", { layers: p.layers.join(" / ") })} loading="lazy"
                         className={turn % 180 ? "turn swap" : turn ? "turn" : undefined}
                         style={turn ? ({ "--turn": `${-turn}deg` } as React.CSSProperties) : undefined} />
                  </span>
                  <span>{p.layers.join(" / ")}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="small"><a href={repoTree(index, m.source.readme)} rel="noopener">{t("board:photos.readme")}</a></p>
        </div>
      </div>
      <h2>{t("board:parts.title")}</h2>
      {parts.error && <p className="error">{parts.error}</p>}
      {parts.data && <PartsTable parts={parts.data.parts} />}
      <p className="note">{t("board:note.untested")}</p>
    </div>
  );
}

function PartsTable({ parts }: { parts: Part[] }) {
  const { t } = useT();
  const [open, setOpen] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  const shown = useMemo(() => parts.filter((p) => all || (p.bom && p.pins.length > 0)), [parts, all]);
  return (
    <>
      <label className="small"><input type="checkbox" checked={all} onChange={(e) => setAll(e.target.checked)} /> {t("board:parts.mechanical")}</label>
      <div className="scroll-x">
        <table className="parts">
          <thead>
            <tr>
              <th>{t("board:parts.ref")}</th><th>{t("board:parts.value")}</th><th>{t("board:parts.side")}</th><th>{t("board:parts.mpn")}</th>
              <th>{t("board:parts.manufacturer")}</th><th>{t("board:parts.replacement")}</th><th>{t("board:parts.description")}</th>
              <th>{t("board:parts.datasheet")}</th>
            </tr>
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
  const { t } = useT();
  return (
    <>
      <tr className={p.dnp ? "dnp" : undefined}>
        <td>
          <button className="linklike" aria-expanded={open} onClick={toggle} title={t("board:parts.pinsTitle")}>{p.ref}</button>
          {p.dnp && <span className="badge">{t("board:parts.dnp")}</span>}
        </td>
        <td>{p.value}</td>
        <td>{p.side === "B" ? t("board:parts.sideBottom") : t("board:parts.sideTop")}</td>
        <td>{p.mpn ?? ""}</td>
        <td>{p.manufacturer ?? ""}</td>
        <td>{p.replacement_mpn ? `${p.replacement_mpn}${p.replacement_manufacturer ? ` (${p.replacement_manufacturer})` : ""}` : ""}</td>
        {/* the part's description: KiCad's / the maker's words, data in English (src/i18n/README.md) */}
        <td className="desc" lang="en">{p.description ?? ""}</td>
        <td>{p.datasheet && /^https?:/.test(p.datasheet) ? <a href={p.datasheet} rel="noopener noreferrer">{t("board:parts.datasheetLink")}</a> : ""}</td>
      </tr>
      {open && (
        <tr className="pins-row">
          <td colSpan={8}>
            <span className="muted small">{p.sheet ? t("board:parts.fpSheet", { fp: p.fp, sheet: p.sheet }) : p.fp}</span>
            <table className="pins">
              <thead><tr><th>{t("board:pins.pin")}</th><th>{t("board:pins.name")}</th><th>{t("board:pins.net")}</th></tr></thead>
              <tbody>{p.pins.map((q) => (
                <tr key={q.num}><td>{q.num}</td><td>{pinName(q.name)}</td><td>{q.sch_net && q.sch_net !== q.net ? t("board:pins.schNet", { net: q.net, schNet: q.sch_net }) : q.net || <span className="muted">{t("common:noNet")}</span>}</td></tr>
              ))}</tbody>
            </table>
          </td>
        </tr>
      )}
    </>
  );
}

function Schematic({ m }: { m: BoardMeta }) {
  const { t, rich } = useT();
  const f = m.files.schematic_pdf;
  if (!f) return <p>{t("board:pdf.none")}</p>;
  const url = dataUrl(f.src);
  return (
    <div className="embed">
      <p className="small muted">
        {t("board:pdf.text", { size: mb(f.bytes) })}{" "}
        <a href={url} target="_blank" rel="noopener">{t("board:pdf.open")}</a> &middot; <a href={url} download>{t("board:pdf.download")}</a>
      </p>
      <object data={url} type="application/pdf" aria-label={t("board:pdf.label", { board: m.id })}>
        <p>{rich("board:pdf.fallback", { slots: { open: (s) => <a href={url}>{s}</a> } })}</p>
      </object>
    </div>
  );
}

/** The release files' labels as the data gives them (tools/site_data.py), translated where the data still says these
 *  English words; another label shows as it is (src/i18n/README.md, "Data"). */
const DATA_LABEL = ["board:dl.boardZip", "board:dl.allZip", "pair:dl.pairZip"] as const satisfies readonly MessageKey[];
export function downloadLabel(label: string): string {
  const key = DATA_LABEL.find((k) => englishText(k) === label);
  return key ? t(key) : label;
}

export function DownloadList({ index, items }: { index: SiteIndex; items: Download[] }) {
  const { t } = useT();
  return (
    <ul className="downloads">
      {items.map((d) => (
        <li key={d.name}>
          <a href={releaseAsset(index, d.name)} rel="noopener">{d.name}</a>
          {d.bytes ? <span className="muted"> ({mb(d.bytes)})</span> : null}
          <div className="small">{downloadLabel(d.label)}{d.planned && <em className="muted"> {t("board:dl.planned", { tag: index.release.tag })}</em>}
            {d.missing && <em className="error"> {t("board:dl.missing")}</em>}</div>
        </li>
      ))}
    </ul>
  );
}

function Downloads({ index, m }: { index: SiteIndex; m: BoardMeta }) {
  const { t, rich } = useT();
  const here: [string, string, number | undefined][] = [];
  if (m.files.schematic_pdf) here.push([t("board:dl.schematicPdf"), m.files.schematic_pdf.src, m.files.schematic_pdf.bytes]);
  // the raw boardview files only (the owner, 2026-12-14): the Boardview tab views them online
  if (m.files.boardview_brd) here.push([t("board:dl.brd"), m.files.boardview_brd.src, m.files.boardview_brd.bytes]);
  if (m.files.boardview_d356) here.push([t("board:dl.d356"), m.files.boardview_d356.src, m.files.boardview_d356.bytes]);
  if (m.model3d) here.push([t("board:dl.glb"), m.model3d.glb, m.model3d.bytes]);
  return (
    <div className="downloads-page">
      <h2>{t("board:dl.fromRelease", { tag: index.release.tag })}</h2>
      <p className="small muted">{t("board:dl.releaseText")}</p>
      {/* + the site's own data (GLBs, layer drawings, geometry, tiles): pages.yml attaches it to the release before it
          deploys, so it is never "missing" on a deployed site (site review 4, live pass) */}
      <DownloadList index={index} items={[...m.downloads, { ...index.release.site_data_zip, missing: false,
        label: t("board:dl.siteData") }]} />
      <h2>{t("board:dl.served")}</h2>
      <ul className="downloads">
        {here.map(([label, src, bytes]) => (
          <li key={src}><a href={dataUrl(src)} download>{src.split("/").pop()}</a> <span className="muted">({mb(bytes)})</span><div className="small">{label}</div></li>
        ))}
        <li>
          {t("board:dl.layers")}{" "}
          {listNodes(m.layers.filter((l) => l.svg).map((l) => <a key={l.id} href={dataUrl(l.svg!)} download>{l.id}</a>))}
        </li>
      </ul>
      <h2>{t("board:dl.repo")}</h2>
      <ul className="downloads">
        <li><a href={repoTree(index, m.source.decisions)} rel="noopener">pcb/{m.id}/</a> <div className="small">{t("board:dl.decisions")}</div></li>
        <li><a href={repoTree(index, m.source.photos)} rel="noopener">photo/{m.id}/</a> <div className="small">{t("board:dl.photos")}</div></li>
      </ul>
      <p className="small">{rich("board:dl.licences", {
        params: { hardware: LICENCE.hardware, photos: LICENCE.docs },
        slots: { licences: (s) => <a href={href("/about")}>{s}</a> },
      })}</p>
    </div>
  );
}
