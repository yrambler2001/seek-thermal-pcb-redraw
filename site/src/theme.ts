// The colour theme (docs/SITE.md section 29): `data-theme` on <html>, set before React renders by public/theme.js.
// The default follows the system (prefers-color-scheme); the user's choice is kept on this device (localStorage).
// Choosing the system's own theme stores nothing, so the site follows the system again. The boardview page in the
// Boardview tab (same origin) reads the same key and follows a change through the `storage` event.
import { useEffect, useState } from "react";

export type Theme = "dark" | "light";
export const THEME_KEY = "seek-thermal-pcb-redraw:theme";

const listeners = new Set<(t: Theme) => void>();
const media = () => (typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null);

export function systemTheme(): Theme {
  return media()?.matches ? "light" : "dark";
}
export function storedTheme(): Theme | null {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === "light" || t === "dark" ? t : null;
  } catch {
    return null;
  }
}
export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}
function apply(t: Theme) {
  document.documentElement.dataset.theme = t;
  for (const f of listeners) f(t);
}
export function setTheme(t: Theme) {
  try {
    if (t === systemTheme()) localStorage.removeItem(THEME_KEY);
    else localStorage.setItem(THEME_KEY, t);
  } catch { /* storage blocked: this page only */ }
  apply(t);
}

export function useTheme(): [Theme, (t: Theme) => void] {
  const [t, setT] = useState<Theme>(currentTheme);
  useEffect(() => {
    listeners.add(setT);
    setT(currentTheme());
    const m = media();
    const sys = () => { if (!storedTheme()) apply(systemTheme()); };
    const st = (e: StorageEvent) => { if (e.key === THEME_KEY || e.key === null) apply(storedTheme() ?? systemTheme()); };
    m?.addEventListener("change", sys);
    window.addEventListener("storage", st);
    return () => {
      listeners.delete(setT);
      m?.removeEventListener("change", sys);
      window.removeEventListener("storage", st);
    };
  }, []);
  return [t, setTheme];
}
