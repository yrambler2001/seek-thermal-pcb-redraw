import { lazy, Suspense } from "react";
import type { BoardMeta, PairData, SiteIndex } from "../types";
import { dataUrl, mb, useJson } from "../data";
import { boardHref, setQuery } from "../router";
import { DownloadList } from "./Board";
import { dataText, listComma, useT } from "../i18n";
import type { SchData } from "../components/Schematic";

const BoardMini = lazy(() => import("../components/BoardMini"));
const Schematic = lazy(() => import("../components/Schematic"));

// Phase C: both boards side by side at their connectors, the join map clickable (a row -> the pin on both boards and
// its net in the pair schematic), the pair schematic interactive. URL: j (the join's index), jp (the joined pin, on
// board a), + the schematic's sheet / part / net / z / cx / cy.

/** A pair map's sentence (pair.json: `split`, `notes[i]`, `contacts[i].note`) in the language in use: the pairs
 *  namespace (`pairs:<id>.split`, `.note1` …, `.contact1` …) where its English is still the data's
 *  (schematic_common/pairs/, through tools/site_data.py), else the data's English (src/i18n/store.ts dataText). */
function pairText(id: string, field: string, english: string): string {
  return dataText(`pairs:${id}.${field}`, english);
}
/** `lang="en"` on a pair map's sentence shown in the data's English (screen readers), none on a translated one. */
const enIf = (shown: string, english: string) => (shown === english ? "en" : undefined);
export default function Pair({ index, pair, query }: { index: SiteIndex; pair: string; query: URLSearchParams }) {
  const { t, rich } = useT();
  const known = index.pairs.find((p) => p.id === pair);
  const d = useJson<PairData>(known ? `pairs/${known.slug}/pair.json` : null);
  const sch = useJson<SchData>(d.data?.files.schematic_json ? d.data.files.schematic_json.src : null);
  const metaA = useJson<BoardMeta>(d.data?.mate[0] ? `boards/${d.data.mate[Number(query.get("j") ?? 0)]?.a.board ?? d.data.mate[0].a.board}/board.json` : null);
  const metaB = useJson<BoardMeta>(d.data?.mate[0] ? `boards/${d.data.mate[Number(query.get("j") ?? 0)]?.b.board ?? d.data.mate[0].b.board}/board.json` : null);
  if (!known) return <p>{rich("pair:notFound", { params: { pair }, slots: { home: (s) => <a href="#/">{s}</a> } })}</p>;
  if (d.error) return <p className="error">{d.error}</p>;
  if (!d.data) return <p className="muted">{t("common:loading")}</p>;
  const p = d.data;
  const card = (id: string, role: string) => {
    const b = index.boards.find((x) => x.id === id);
    return (
      <a className="pair-card" href={boardHref(id)}>
        {b?.thumb && <img src={dataUrl(b.thumb)} alt={t("pair:card.alt", { board: id })} loading="lazy" />}
        <span><strong>{id}</strong><br /><span className="muted small">{b ? t("pair:card.roleMarking", { role, marking: b.marking }) : role}</span></span>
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
  const contactNote = (c: PairData["contacts"][number]) => pairText(p.id, `contact${p.contacts.indexOf(c) + 1}`, c.note);
  const openNote = (a: string, b: string) => {
    const c = p.contacts.find((x) => !x.join && (x.pins.includes(a) || x.pins.includes(b)));
    return c ? contactNote(c) : "";
  };
  const split = pairText(p.id, "split", p.split);
  const refBoard = (ref: string) => {
    const hit = Object.entries(p.prefixes ?? {}).filter(([, x]) => x && ref.startsWith(x)).sort((a, b) => b[1].length - a[1].length)[0];
    return hit ? { board: hit[0], ref: ref.slice(hit[1].length) } : null;
  };
  return (
    <article className="pair">
      <h1>{p.sensor} + {p.main}</h1>
      {/* the pair map's own prose (schematic_common/pairs): the pairs namespace, else the data's English (pairText) */}
      <p lang={enIf(split, p.split)}>{split}</p>
      {p.notes.length > 0 && <ul>{p.notes.map((n, i) => {
        const shown = pairText(p.id, `note${i + 1}`, n);
        return <li key={n} lang={enIf(shown, n)}>{shown}</li>;
      })}</ul>}
      <div className="pair-cards">{card(p.sensor, t("pair:card.sensor"))}{card(p.main, t("pair:card.main"))}</div>
      {mt && metaA.data && metaB.data && (
        <section className="pair-join">
          <h2>{t("pair:join.title")}</h2>
          <p className="small muted">{t("pair:join.text")}</p>
          <div className="pair-minis">
            <Suspense fallback={<p className="muted">{t("common:loading")}</p>}>
              <BoardMini m={metaA.data} conn={mt.a.ref} pin={row?.a_pin ?? null} onPick={(x) => pick(j, x)} />
              <BoardMini m={metaB.data} conn={mt.b.ref} pin={row?.b_pin ?? null}
                         onPick={(x) => { const r2 = mt.pins.find((r) => r.b_pin === x); if (r2) pick(j, r2.a_pin); }} />
            </Suspense>
          </div>
        </section>
      )}
      {p.mate.map((m2, k) => (
        <section key={`${m2.a.ref}-${m2.b.ref}`}>
          <h2>{t("pair:connector.title", { aBoard: m2.a.board, aRef: m2.a.ref, bBoard: m2.b.board, bRef: m2.b.ref })}</h2>
          <div className="scroll-x">
            <table className="join">
              <thead><tr><th>{t("pair:connector.pin", { ref: m2.a.ref })}</th><th>{t("pair:connector.net", { board: m2.a.board })}</th>
                <th>{t("pair:connector.pin", { ref: m2.b.ref })}</th><th>{t("pair:connector.net", { board: m2.b.board })}</th></tr></thead>
              <tbody>{m2.pins.map((r) => (
                <tr key={r.a_pin} className={k === j && r.a_pin === jp ? "sel" : undefined} onClick={() => pick(k, r.a_pin)}
                    tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(k, r.a_pin); } }}
                    aria-selected={k === j && r.a_pin === jp}>
                  <td>{r.a_pin}{openNote(`${m2.a.ref}.${r.a_pin}`, `${m2.b.ref}.${r.b_pin}`) &&
                    <span className="tag" title={openNote(`${m2.a.ref}.${r.a_pin}`, `${m2.b.ref}.${r.b_pin}`)}> {t("pair:connector.open")}</span>}</td>
                  <td>{r.a_net || <span className="muted">{t("common:noNet")}</span>}</td><td>{r.b_pin}</td>
                  <td>{r.b_net || <span className="muted">{t("common:noNet")}</span>}</td></tr>
              ))}</tbody>
            </table>
          </div>
        </section>
      ))}
      {p.contacts.length > 0 && (
        <>
          <h3>{t("pair:contacts.title")}</h3>
          <ul>{p.contacts.map((c) => {
            const shown = contactNote(c);
            return <li key={c.pins.join()} lang={enIf(shown, c.note)}>{c.pins.join(" / ")}: {shown}</li>;
          })}</ul>
        </>
      )}
      <h2>{t("pair:schematic.title")}</h2>
      {p.files.schematic_json ? (
        <Suspense fallback={<p className="muted">{t("common:loadingSchematic")}</p>}>
          <p className="small muted">
            {t("pair:schematic.text", { prefixes: listComma(Object.entries(p.prefixes ?? {}).map(([b, x]) => `${x} = ${b}`)) })}
            {pdf && <> {rich("pair:schematic.pdf", {
              params: { size: mb(pdf.bytes) },
              slots: { open: (s) => <a href={dataUrl(pdf.src)} target="_blank" rel="noopener">{s}</a> },
            })}</>}
          </p>
          <Schematic src={p.files.schematic_json.src} query={query} refBoard={refBoard} pdf={pdf?.src} />
        </Suspense>
      ) : pdf ? (
        <div className="embed">
          <p className="small muted">{rich("pair:schematic.pdfOnly", {
            params: { size: mb(pdf.bytes) },
            slots: { open: (s) => <a href={dataUrl(pdf.src)} target="_blank" rel="noopener">{s}</a> },
          })}</p>
          <object data={dataUrl(pdf.src)} type="application/pdf" aria-label={t("pair:schematic.title")}>
            <p><a href={dataUrl(pdf.src)}>{t("pair:schematic.pdfFallback")}</a></p>
          </object>
        </div>
      ) : <p>{t("pair:schematic.none")}</p>}
      <h2>{t("pair:download.title")}</h2>
      <DownloadList index={index} items={p.downloads} />
    </article>
  );
}
