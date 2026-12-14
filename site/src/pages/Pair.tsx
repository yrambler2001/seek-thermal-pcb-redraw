import { lazy, Suspense } from "react";
import type { BoardMeta, PairData, SiteIndex } from "../types";
import { dataUrl, mb, useJson } from "../data";
import { boardHref, setQuery } from "../router";
import { DownloadList } from "./Board";
import type { SchData } from "../components/Schematic";

const BoardMini = lazy(() => import("../components/BoardMini"));
const Schematic = lazy(() => import("../components/Schematic"));

// Phase C: both boards side by side at their connectors, the join map clickable (a row -> the pin on both boards and
// its net in the pair schematic), the pair schematic interactive. URL: j (the join's index), jp (the joined pin, on
// board a), + the schematic's sheet / part / net / z / cx / cy.
export default function Pair({ index, pair, query }: { index: SiteIndex; pair: string; query: URLSearchParams }) {
  const known = index.pairs.find((p) => p.id === pair);
  const d = useJson<PairData>(known ? `pairs/${known.slug}/pair.json` : null);
  const sch = useJson<SchData>(d.data?.files.schematic_json ? d.data.files.schematic_json.src : null);
  const metaA = useJson<BoardMeta>(d.data?.mate[0] ? `boards/${d.data.mate[Number(query.get("j") ?? 0)]?.a.board ?? d.data.mate[0].a.board}/board.json` : null);
  const metaB = useJson<BoardMeta>(d.data?.mate[0] ? `boards/${d.data.mate[Number(query.get("j") ?? 0)]?.b.board ?? d.data.mate[0].b.board}/board.json` : null);
  if (!known) return <p>No pair <code>{pair}</code>. <a href="#/">Home</a></p>;
  if (d.error) return <p className="error">{d.error}</p>;
  if (!d.data) return <p className="muted">Loading...</p>;
  const p = d.data;
  const card = (id: string, role: string) => {
    const b = index.boards.find((x) => x.id === id);
    return (
      <a className="pair-card" href={boardHref(id)}>
        {b?.thumb && <img src={dataUrl(b.thumb)} alt={`KiCad render of ${id}`} loading="lazy" />}
        <span><strong>{id}</strong><br /><span className="muted small">{role}{b ? `, ${b.marking}` : ""}</span></span>
      </a>
    );
  };
  const pdf = p.files.schematic_pdf;
  const j = Math.min(p.mate.length - 1, Math.max(0, Number(query.get("j") ?? 0)));
  const jp = query.get("jp");
  const mt = p.mate[j];
  const row = mt?.pins.find((r) => r.a_pin === jp);
  const pre = (b: string) => p.prefixes?.[b] ?? "";
  // the joined pin's net in the pair schematic (board a's connector symbol)
  const schNet = (b: string, ref: string, pin: string) =>
    sch.data?.symbols.find((s) => s.ref === pre(b) + ref)?.pins.find((q) => q.num === pin)?.net ?? null;
  const pick = (k: number, aPin: string) => {
    const m2 = p.mate[k];
    // pin = the sensor connector's pin: the pair schematic opens the unit / sheet holding it
    setQuery({ j: k || null, jp: aPin, part: pre(m2.a.board) + m2.a.ref, net: schNet(m2.a.board, m2.a.ref, aPin), pin: aPin, sheet: null, z: null, cx: null, cy: null });
  };
  const openNote = (a: string, b: string) =>
    p.contacts.find((c) => !c.join && (c.pins.includes(a) || c.pins.includes(b)))?.note ?? "";
  const refBoard = (ref: string) => {
    const hit = Object.entries(p.prefixes ?? {}).filter(([, x]) => x && ref.startsWith(x)).sort((a, b) => b[1].length - a[1].length)[0];
    return hit ? { board: hit[0], ref: ref.slice(hit[1].length) } : null;
  };
  return (
    <article className="pair">
      <h1>{p.sensor} + {p.main}</h1>
      <p>{p.split}</p>
      {p.notes.length > 0 && <ul>{p.notes.map((n) => <li key={n}>{n}</li>)}</ul>}
      <div className="pair-cards">{card(p.sensor, "sensor board")}{card(p.main, "main board")}</div>
      {mt && metaA.data && metaB.data && (
        <section className="pair-join">
          <h2>Where they join</h2>
          <p className="small muted">Click a row of the join map or a connector pad: the pin on both boards, its net on each, and the
            net in the pair schematic below.</p>
          <div className="pair-minis">
            <Suspense fallback={<p className="muted">Loading...</p>}>
              <BoardMini m={metaA.data} conn={mt.a.ref} pin={row?.a_pin ?? null} onPick={(x) => pick(j, x)} />
              <BoardMini m={metaB.data} conn={mt.b.ref} pin={row?.b_pin ?? null}
                         onPick={(x) => { const r2 = mt.pins.find((r) => r.b_pin === x); if (r2) pick(j, r2.a_pin); }} />
            </Suspense>
          </div>
        </section>
      )}
      {p.mate.map((m2, k) => (
        <section key={`${m2.a.ref}-${m2.b.ref}`}>
          <h2>Connector join: {m2.a.board} {m2.a.ref} &harr; {m2.b.board} {m2.b.ref}</h2>
          <div className="scroll-x">
            <table className="join">
              <thead><tr><th>{m2.a.ref} pin</th><th>{m2.a.board} net</th><th>{m2.b.ref} pin</th><th>{m2.b.board} net</th></tr></thead>
              <tbody>{m2.pins.map((r) => (
                <tr key={r.a_pin} className={k === j && r.a_pin === jp ? "sel" : undefined} onClick={() => pick(k, r.a_pin)}
                    tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(k, r.a_pin); } }}
                    aria-selected={k === j && r.a_pin === jp}>
                  <td>{r.a_pin}{openNote(`${m2.a.ref}.${r.a_pin}`, `${m2.b.ref}.${r.b_pin}`) &&
                    <span className="tag" title={openNote(`${m2.a.ref}.${r.a_pin}`, `${m2.b.ref}.${r.b_pin}`)}> open</span>}</td>
                  <td>{r.a_net || <span className="muted">no net</span>}</td><td>{r.b_pin}</td>
                  <td>{r.b_net || <span className="muted">no net</span>}</td></tr>
              ))}</tbody>
            </table>
          </div>
        </section>
      ))}
      {p.contacts.length > 0 && (
        <>
          <h3>Contacts that do not join</h3>
          <ul>{p.contacts.map((c) => <li key={c.pins.join()}>{c.pins.join(" / ")}: {c.note}</li>)}</ul>
        </>
      )}
      <h2>Pair schematic</h2>
      {p.files.schematic_json ? (
        <Suspense fallback={<p className="muted">Loading the schematic...</p>}>
          <p className="small muted">Both boards as one circuit; the references carry the board's prefix
            ({Object.entries(p.prefixes ?? {}).map(([b, x]) => `${x} = ${b}`).join(", ")}).{pdf && <> The PDF ({mb(pdf.bytes)}): <a href={dataUrl(pdf.src)} target="_blank" rel="noopener">open</a>.</>}</p>
          <Schematic src={p.files.schematic_json.src} query={query} refBoard={refBoard} pdf={pdf?.src} />
        </Suspense>
      ) : pdf ? (
        <div className="embed">
          <p className="small muted">Both boards as one circuit ({mb(pdf.bytes)}). <a href={dataUrl(pdf.src)} target="_blank" rel="noopener">Open the PDF</a></p>
          <object data={dataUrl(pdf.src)} type="application/pdf" aria-label="Pair schematic">
            <p><a href={dataUrl(pdf.src)}>Open the pair schematic PDF</a></p>
          </object>
        </div>
      ) : <p>No pair schematic in this build.</p>}
      <h2>Download</h2>
      <DownloadList index={index} items={p.downloads} />
    </article>
  );
}
