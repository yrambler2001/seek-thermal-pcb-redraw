import type { ReactNode } from "react";
import type { SiteIndex } from "../types";
import { github } from "../data";
import { useTheme } from "../theme";
import { useT } from "../i18n";
import LanguageSwitch from "./LanguageSwitch";

/** The project's name: the same in every language. */
export const SITE_NAME = "seek-thermal-pcb-redraw";
/** This project's licences (LICENSE): their ids are the same in every language. */
export const LICENCE = { hardware: "CERN-OHL-S-2.0", docs: "CC-BY-SA-4.0", code: "MIT" } as const;

/** width: "text" = the readable column (home, pairs, About); "full" = the whole window (the board pages: the viewer
 *  tabs use all of it, Overview / Downloads keep a readable width inside; docs/SITE.md section 29). */
export default function Layout({ index, width = "text", children }: { index?: SiteIndex; width?: "text" | "full"; children: ReactNode }) {
  const { t, rich } = useT();
  return (
    <div className="app">
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>
        {t("app:skip")}
      </a>
      <header className="top">
        <a className="brand" href="#/">
          <img src={import.meta.env.BASE_URL + "favicon.svg"} alt="" width={22} height={22} />
          <span>{SITE_NAME}</span>
        </a>
        {index && (
          <span className="tag" title={t("app:tag.built", { commit: index.release.commit.slice(0, 10), date: index.release.built })}>
            {index.release.released ? index.release.tag : t("app:tag.notReleased", { tag: index.release.tag })}
          </span>
        )}
        {/* the links and the two buttons wrap to the second row together, right-aligned (phones; a long language) */}
        <div className="top-ctl">
          <nav aria-label={t("app:nav.label")}>
            <a href="#/">{t("app:nav.boards")}</a>
            <a href="#/about">{t("app:nav.about")}</a>
            {index && <a href={github(index)} rel="noopener">GitHub</a>}
          </nav>
          <ThemeToggle />
          <LanguageSwitch />
        </div>
      </header>
      <main id="main" tabIndex={-1} className={width === "full" ? "main full" : "main"}>
        {children}
      </main>
      <footer className="foot">
        <p>{rich("app:foot.notAffiliated")}</p>
        <p>
          {t("app:foot.licences", LICENCE)}
          {index && <> {t("app:foot.copyright", { owner: index.owner })}</>} {t("app:foot.untested")} <a href="#/about">{t("app:foot.credits")}</a>
        </p>
      </footer>
    </div>
  );
}

/** Dark / light: the system's theme by default, the choice kept on this device (src/theme.ts). */
function ThemeToggle() {
  const { t } = useT();
  const [theme, set] = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button type="button" className="theme-tgl" onClick={() => set(next)}
            aria-label={next === "light" ? t("app:theme.toLight") : t("app:theme.toDark")}
            title={next === "light" ? t("app:theme.lightTitle") : t("app:theme.darkTitle")} data-theme-now={theme}>
      {theme === "dark"
        ? (
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <circle cx="8" cy="8" r="3" />
            <path d="M8 1v1.6M8 13.4V15M1 8h1.6M13.4 8H15M3.05 3.05l1.13 1.13M11.82 11.82l1.13 1.13M3.05 12.95l1.13-1.13M11.82 4.18l1.13-1.13" />
          </svg>
        )
        : (
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
            <path d="M13.5 9.6A5.6 5.6 0 0 1 6.4 2.5a5.6 5.6 0 1 0 7.1 7.1z" />
          </svg>
        )}
    </button>
  );
}
