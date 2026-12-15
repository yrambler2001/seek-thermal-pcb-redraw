import type { SiteIndex } from "../types";
import { github, repoTree } from "../data";
import { useT } from "../i18n";
import { LICENCE, SITE_NAME } from "../components/Layout";

export default function About({ index }: { index: SiteIndex }) {
  const { t, rich } = useT();
  const o = index.owner;
  const doc = (path: string) => () => <a href={repoTree(index, path)} rel="noopener">{path}</a>;
  return (
    <article className="about">
      <h1>{t("about:title")}</h1>
      <h2>{t("about:what.title")}</h2>
      <p>{rich("about:what.text", { slots: { method: doc("docs/METHOD.md"), sensors: doc("docs/SENSORS.md"), schematic: doc("docs/SCHEMATIC.md") } })}</p>
      <p className="note">{rich("about:untested")}</p>
      <h2>{t("about:affiliation.title")}</h2>
      <p>{t("about:affiliation.text")}</p>
      <h2>{t("about:licences.title")}</h2>
      <p>{t("about:licences.intro", { owner: o })}</p>
      <ul>
        <li>{rich("about:licences.hardware", { params: { licence: LICENCE.hardware } })}</li>
        <li>{rich("about:licences.photos", { params: { licence: LICENCE.docs, path: "photo/<board>/" } })}</li>
        <li>{rich("about:licences.code", { params: { licence: LICENCE.code } })}</li>
      </ul>
      <p>
        {rich("about:licences.full", {
          slots: {
            licence: () => <a href={repoTree(index, "LICENSE")} rel="noopener">LICENSE</a>,
            licences: () => <a href={repoTree(index, "LICENSES")} rel="noopener">LICENSES/</a>,
          },
        })}
      </p>
      <h2>{t("about:credits.title")}</h2>
      <ul>
        <li>{t("about:credits.models")}</li>
        <li>{rich("about:credits.tools", {
          params: { kicad: index.release.kicad },
          slots: { notices: (s) => <a href={import.meta.env.BASE_URL + "third-party-licences.md"}>{s}</a> },
        })}</li>
        <li>{t("about:credits.datasheets")}</li>
      </ul>
      <h2>{t("about:site.title")}</h2>
      <p>
        {rich("about:site.text", {
          params: { tag: index.release.tag, commit: index.release.commit.slice(0, 10), built: index.release.built },
          slots: { repo: () => <a href={github(index)} rel="noopener">github.com/{o}/{index.release.repo}</a> },
        })}
      </p>
      <h2>{t("about:cite.title")}</h2>
      <p><code>{o}, {SITE_NAME} ({index.release.tag}), 2026, {github(index)}</code></p>
    </article>
  );
}
