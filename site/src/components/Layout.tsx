import type { ReactNode } from "react";
import type { SiteIndex } from "../types";
import { github } from "../data";

export default function Layout({ index, wide, children }: { index?: SiteIndex; wide?: boolean; children: ReactNode }) {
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
      </header>
      <main id="main" tabIndex={-1} className={wide ? "main wide" : "main"}>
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
