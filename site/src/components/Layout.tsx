import type { ReactNode } from "react";
import type { SiteIndex } from "../types";
import { github } from "../data";
import { useTheme } from "../theme";

/** width: "text" = the readable column (home, pairs, About); "full" = the whole window (the board pages: the viewer
 *  tabs use all of it, Overview / Downloads keep a readable width inside; docs/SITE.md section 29). */
export default function Layout({ index, width = "text", children }: { index?: SiteIndex; width?: "text" | "full"; children: ReactNode }) {
  return (
    <div className="app">
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>
        Skip to content
      </a>
      <header className="top">
        <a className="brand" href="#/">
          <img src={import.meta.env.BASE_URL + "favicon.svg"} alt="" width={22} height={22} />
          <span>seek-thermal-pcb-redraw</span>
        </a>
        {index && (
          <span className="tag" title={`built from ${index.release.commit.slice(0, 10)} on ${index.release.built}`}>
            {index.release.released ? index.release.tag : `${index.release.tag} (not released)`}
          </span>
        )}
        <nav aria-label="Site">
          <a href="#/">Boards</a>
          <a href="#/about">About</a>
          {index && <a href={github(index)} rel="noopener">GitHub</a>}
        </nav>
        <ThemeToggle />
      </header>
      <main id="main" tabIndex={-1} className={width === "full" ? "main full" : "main"}>
        {children}
      </main>
      <footer className="foot">
        <p>
          <strong>Not affiliated with Seek Thermal.</strong> This project is not affiliated with, endorsed by or sponsored by
          Seek Thermal, Inc. Product names are trademarks of their owners, used only to say which boards these redraws
          describe. The original board designs are Seek Thermal's.
        </p>
        <p>
          Redraws: CERN-OHL-S-2.0. Photos and documentation: CC-BY-SA-4.0. Tools and this site: MIT.
          {index && <> Copyright 2026 {index.owner}.</>} Not fabricated or tested. <a href="#/about">Licences and credits</a>
        </p>
      </footer>
    </div>
  );
}

/** Dark / light: the system's theme by default, the choice kept on this device (src/theme.ts). */
function ThemeToggle() {
  const [theme, set] = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button type="button" className="theme-tgl" onClick={() => set(next)} aria-label={`Switch to the ${next} theme`}
            title={`${next} theme`} data-theme-now={theme}>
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
