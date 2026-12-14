// Hash routing (GitHub Pages has no rewrites) with the view state in the hash's query (docs/SITE.md section 9):
//   #/                      home
//   #/b/<board>[/<tab>]     a board: overview | 3d | layers | boardview | schematic | downloads
//   #/pair/<sensor>+<main>  a pair
//   #/about
// Discrete changes (page, tab, layer, mode) push a history entry; camera moves replace the current one.
import { useCallback, useEffect, useState } from "react";

export const TABS = ["overview", "3d", "layers", "boardview", "schematic", "downloads"] as const;
export type Tab = (typeof TABS)[number];

export type Route =
  | { page: "home" }
  | { page: "board"; board: string; tab: Tab }
  | { page: "pair"; pair: string }
  | { page: "about" }
  | { page: "notfound"; path: string };

export interface Location {
  route: Route;
  path: string;
  query: URLSearchParams;
}

export function parseHash(hash: string): Location {
  const raw = hash.replace(/^#/, "") || "/";
  const qi = raw.indexOf("?");
  const path = qi >= 0 ? raw.slice(0, qi) : raw;
  const query = new URLSearchParams(qi >= 0 ? raw.slice(qi + 1) : "");
  const parts = path.split("/").filter(Boolean).map(decodeURIComponent);
  let route: Route;
  if (parts.length === 0) route = { page: "home" };
  else if (parts[0] === "b" && parts[1]) {
    const tab = (parts[2] ?? "overview") as Tab;
    route = TABS.includes(tab) ? { page: "board", board: parts[1], tab } : { page: "notfound", path };
  } else if (parts[0] === "pair" && parts[1]) route = { page: "pair", pair: parts[1] };
  else if (parts[0] === "about") route = { page: "about" };
  else route = { page: "notfound", path };
  return { route, path, query };
}

export function href(path: string, query?: URLSearchParams | Record<string, string | number | undefined | null>): string {
  let q = "";
  if (query instanceof URLSearchParams) q = query.toString();
  else if (query) {
    const u = new URLSearchParams();
    for (const [k, v] of Object.entries(query)) if (v !== undefined && v !== null && v !== "") u.set(k, String(v));
    q = u.toString();
  }
  return "#" + path + (q ? "?" + q : "");
}

export function boardHref(board: string, tab: Tab = "overview", query?: Record<string, string | number | undefined>) {
  return href(`/b/${encodeURIComponent(board)}${tab === "overview" ? "" : "/" + tab}`, query);
}

export function useLocation(): Location {
  const [loc, setLoc] = useState(() => parseHash(window.location.hash));
  useEffect(() => {
    const on = () => setLoc(parseHash(window.location.hash));
    window.addEventListener("hashchange", on);
    window.addEventListener("popstate", on);
    return () => {
      window.removeEventListener("hashchange", on);
      window.removeEventListener("popstate", on);
    };
  }, []);
  return loc;
}

/** Set some query params of the current hash (null / "" removes one); replace = no new history entry. */
export function setQuery(changes: Record<string, string | number | null | undefined>, replace = false) {
  const loc = parseHash(window.location.hash);
  const q = new URLSearchParams(loc.query);
  for (const [k, v] of Object.entries(changes)) {
    if (v === null || v === undefined || v === "") q.delete(k);
    else q.set(k, String(v));
  }
  const next = href(loc.path, q);
  if (next === window.location.hash) return;
  if (replace) {
    history.replaceState(history.state, "", next);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else window.location.hash = next;
}

/** A query param as state: [value, set(value, replace?)]. */
export function useParam(query: URLSearchParams, key: string, fallback: string): [string, (v: string | null, replace?: boolean) => void] {
  const value = query.get(key) ?? fallback;
  const set = useCallback((v: string | null, replace = false) => setQuery({ [key]: v === fallback ? null : v }, replace), [key, fallback]);
  return [value, set];
}
