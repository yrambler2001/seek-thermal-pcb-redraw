import { lazy, Suspense, useEffect } from "react";
import { useIndex } from "./data";
import { useLocation } from "./router";
import { offeredLanguages, t, useLanguage, rich } from "./i18n";
import Layout from "./components/Layout";
import { SITE_NAME } from "./site";
import Home from "./pages/Home";
import About from "./pages/About";

const Board = lazy(() => import("./pages/Board"));
const Pair = lazy(() => import("./pages/Pair"));

export default function App() {
  const loc = useLocation();
  const index = useIndex();
  // the language in use: a switch re-renders the whole page, also the parts that call plain t() (src/i18n/README.md)
  const lang = useLanguage();
  const r = loc.route;

  useEffect(() => {
    const site = SITE_NAME;
    document.title =
      r.page === "board" ? t("app:title.board", { board: r.board, site }) : r.page === "pair" ? t("app:title.pair", { pair: r.pair, site })
        : r.page === "about" ? t("app:title.about", { site }) : site;
  }, [r, lang]);

  // the app's state for tests and debugging (docs/SITE.md section 15): the route, the query, the language in use and
  // the languages offered (section 45)
  (window as unknown as { __site: unknown }).__site = {
    route: r, query: Object.fromEntries(loc.query), lang, languages: offeredLanguages().map((l) => l.code),
  };

  let body;
  if (index.error) body = <p className="error">{t("app:error.data", { error: index.error })}</p>;
  else if (!index.data) body = <p className="muted">{t("common:loading")}</p>;
  else if (r.page === "home") body = <Home index={index.data} />;
  else if (r.page === "about") body = <About index={index.data} />;
  else if (r.page === "board") body = <Board index={index.data} board={r.board} tab={r.tab} query={loc.query} />;
  else if (r.page === "pair") body = <Pair index={index.data} pair={r.pair} query={loc.query} />;
  else body = <p>{rich("app:notFound", { params: { path: r.path }, slots: { home: (s) => <a href="#/">{s}</a> } })}</p>;

  return (
    <Layout index={index.data} width={r.page === "board" ? "full" : "text"}>
      <Suspense fallback={<p className="muted">{t("common:loading")}</p>}>{body}</Suspense>
    </Layout>
  );
}
