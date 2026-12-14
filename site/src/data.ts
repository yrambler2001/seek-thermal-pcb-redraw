// Loading the baked-in data (docs/SITE.md section 5): one cached promise per URL.
import { useEffect, useState } from "react";
import type { SiteIndex } from "./types";

export const DATA = import.meta.env.BASE_URL + "data/";

export function dataUrl(rel: string): string {
  return DATA + rel.split("/").map(encodeURIComponent).join("/");
}

const cache = new Map<string, Promise<unknown>>();

export function loadJson<T>(rel: string): Promise<T> {
  let p = cache.get(rel);
  if (!p) {
    p = fetch(dataUrl(rel)).then((r) => {
      if (!r.ok) throw new Error(`${rel}: HTTP ${r.status}`);
      return r.json();
    });
    p.catch(() => cache.delete(rel));
    cache.set(rel, p);
  }
  return p as Promise<T>;
}

export type Loaded<T> = { data?: T; error?: string };

export function useJson<T>(rel: string | null): Loaded<T> {
  const [state, setState] = useState<Loaded<T>>({});
  useEffect(() => {
    if (!rel) return;
    let live = true;
    setState({});
    loadJson<T>(rel).then(
      (data) => live && setState({ data }),
      (e: Error) => live && setState({ error: e.message }),
    );
    return () => {
      live = false;
    };
  }, [rel]);
  return state;
}

export function useIndex(): Loaded<SiteIndex> {
  return useJson<SiteIndex>("index.json");
}

export function github(index: SiteIndex, path = ""): string {
  return `https://github.com/${index.owner}/${index.release.repo}${path}`;
}

export function releaseAsset(index: SiteIndex, name: string): string {
  return github(index, `/releases/download/${encodeURIComponent(index.release.tag)}/${encodeURIComponent(name)}`);
}

export function repoTree(index: SiteIndex, rel: string): string {
  return github(index, `/tree/${encodeURIComponent(index.release.ref)}/${rel.split("/").map(encodeURIComponent).join("/")}`);
}

export function mb(bytes?: number): string {
  if (bytes == null) return "";
  if (bytes < 1e6) return `${Math.max(1, Math.round(bytes / 1e3))} kB`;
  return `${(bytes / 1e6).toFixed(bytes < 1e7 ? 1 : 0)} MB`;
}
