import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { followLanguageChoice, initI18n, installExtraLanguages } from "./i18n";
import "./styles.css";

// The first render waits for the language (src/i18n): it is picked and loaded first, so a page opened in another
// language never shows English first. A language that fails to load leaves English; initI18n never rejects. A plain
// async start, not a top-level await: with one, the bundler splits every module the entry shares with the lazy pages
// into chunks of its own (the Layers chunk into seven), for nothing (docs/SITE.md section 45).
async function start() {
  /* The tests' fake languages (window.__siteI18nTest) and, on the dev server, ?i18n=pseudo: never on a visitor's page
   * (src/i18n/extra.ts). */
  await installExtraLanguages();
  await initI18n();
  /* A language picked in another tab of the site applies here too (as the theme does). */
  followLanguageChoice();
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
void start();
