import { lazy, Suspense, useEffect } from "react";
import { useIndex } from "./data";
import { useLocation } from "./router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";

const Board = lazy(() => import("./pages/Board"));
const Pair = lazy(() => import("./pages/Pair"));

export default function App() {
  const loc = useLocation();
  const index = useIndex();
  const r = loc.route;

  useEffect(() => {
    const base = "seek-thermal-pcb-redraw";
    document.title =
      r.page === "board" ? `${r.board} - ${base}` : r.page === "pair" ? `${r.pair} - ${base}` : r.page === "about" ? `About - ${base}` : base;
  }, [r]);

  // the app's state for tests and debugging (docs/SITE.md section 15)
  (window as unknown as { __site: unknown }).__site = { route: r, query: Object.fromEntries(loc.query) };

  let body;
  if (index.error) body = <p className="error">Could not load the site data: {index.error}</p>;
  else if (!index.data) body = <p className="muted">Loading...</p>;
  else if (r.page === "home") body = <Home index={index.data} />;
  else if (r.page === "about") body = <About index={index.data} />;
  else if (r.page === "board") body = <Board index={index.data} board={r.board} tab={r.tab} query={loc.query} />;
  else if (r.page === "pair") body = <Pair index={index.data} pair={r.pair} query={loc.query} />;
  else body = <p>Nothing here: <code>{r.path}</code>. <a href="#/">Home</a></p>;

  return (
    <Layout index={index.data} width={r.page === "board" ? "full" : "text"}>
      <Suspense fallback={<p className="muted">Loading...</p>}>{body}</Suspense>
    </Layout>
  );
}
