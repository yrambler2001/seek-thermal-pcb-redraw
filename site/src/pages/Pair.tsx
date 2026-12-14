import type { PairData, SiteIndex } from "../types";
import { dataUrl, mb, useJson } from "../data";
import { boardHref } from "../router";
import { DownloadList } from "./Board";

export default function Pair({ index, pair }: { index: SiteIndex; pair: string }) {
  const known = index.pairs.find((p) => p.id === pair);
  const d = useJson<PairData>(known ? `pairs/${known.slug}/pair.json` : null);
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
  return (
    <article className="pair">
      <h1>{p.sensor} + {p.main}</h1>
      <p>{p.split}</p>
      {p.notes.length > 0 && <ul>{p.notes.map((n) => <li key={n}>{n}</li>)}</ul>}
      <div className="pair-cards">{card(p.sensor, "sensor board")}{card(p.main, "main board")}</div>
      {p.mate.map((mt) => (
        <section key={`${mt.a.ref}-${mt.b.ref}`}>
          <h2>Connector join: {mt.a.board} {mt.a.ref} &harr; {mt.b.board} {mt.b.ref}</h2>
          <div className="scroll-x">
            <table className="join">
              <thead><tr><th>{mt.a.ref} pin</th><th>{mt.a.board} net</th><th>{mt.b.ref} pin</th><th>{mt.b.board} net</th></tr></thead>
              <tbody>{mt.pins.map((r) => (
                <tr key={r.a_pin}><td>{r.a_pin}</td><td>{r.a_net || <span className="muted">no net</span>}</td><td>{r.b_pin}</td>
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
      {pdf ? (
        <div className="embed">
          <p className="small muted">Both boards as one circuit ({mb(pdf.bytes)}). <a href={dataUrl(pdf.src)} target="_blank" rel="noopener">Open the PDF</a></p>
          <object data={dataUrl(pdf.src)} type="application/pdf" aria-label="Pair schematic">
            <p><a href={dataUrl(pdf.src)}>Open the pair schematic PDF</a></p>
          </object>
        </div>
      ) : <p>No pair schematic PDF in this build.</p>}
      <h2>Download</h2>
      <DownloadList index={index} items={p.downloads} />
    </article>
  );
}
