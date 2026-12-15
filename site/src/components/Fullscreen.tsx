// Full screen for a viewer (docs/SITE.md section 29): the Fullscreen API on the viewer's container; where it is missing
// (iPhone Safari) or refused, a fixed full-window mode with the same button as its close button. F toggles it (not
// while typing in a field, not with Ctrl / Alt / Cmd), Esc leaves. The mode is on the container as `data-fs="api"` or
// `data-fs="fallback"` (the CSS lays the viewer out from it); the hook's state tells the viewer the same.
//   One line for any viewer:  <Fullscreen target={hostRef} />   (the button, placed inside the viewer box)
//   With the state as well:   const fs = useFullscreen(hostRef); ... <FullscreenButton fs={fs} />
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { useT } from "../i18n";

export type FsMode = null | "api" | "fallback";
export interface Fs {
  mode: FsMode;
  active: boolean;
  toggle: () => void;
  exit: () => void;
}

type Doc = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void; webkitFullscreenEnabled?: boolean };
type El = HTMLElement & { webkitRequestFullscreen?: () => void };

const fsElement = (): Element | null => (document as Doc).fullscreenElement ?? (document as Doc).webkitFullscreenElement ?? null;
/** The Fullscreen API is there and allowed for this document. */
export function hasFullscreenApi(): boolean {
  const d = document as Doc;
  const proto = HTMLElement.prototype as El;
  return !!(d.fullscreenEnabled ?? d.webkitFullscreenEnabled) && !!(proto.requestFullscreen || proto.webkitRequestFullscreen);
}

/** A key typed into a field (text input, textarea, select, contenteditable): no viewer shortcut. */
export function isTyping(t: EventTarget | null): boolean {
  const el = t as HTMLElement | null;
  if (!el || !el.tagName) return false;
  if (el.isContentEditable || el.tagName === "TEXTAREA" || el.tagName === "SELECT") return true;
  if (el.tagName === "INPUT") return !["checkbox", "radio", "range", "button", "submit", "reset", "color", "file"].includes((el as HTMLInputElement).type);
  return false;
}

export function useFullscreen(ref: RefObject<HTMLElement | null>, opts: { keys?: boolean } = {}): Fs {
  const [mode, setMode] = useState<FsMode>(null);
  const modeRef = useRef<FsMode>(null);
  modeRef.current = mode;

  // the browser's own state (Esc, the browser's UI, the element removed)
  useEffect(() => {
    const on = () => {
      const el = ref.current;
      if (el && fsElement() === el) setMode("api");
      else setMode((m) => (m === "api" ? null : m));
    };
    document.addEventListener("fullscreenchange", on);
    document.addEventListener("webkitfullscreenchange", on);
    return () => {
      document.removeEventListener("fullscreenchange", on);
      document.removeEventListener("webkitfullscreenchange", on);
    };
  }, [ref]);

  const enter = useCallback(() => {
    const el = ref.current as El | null;
    if (!el) return;
    if (!hasFullscreenApi()) { setMode("fallback"); return; }
    try {
      const p = el.requestFullscreen ? el.requestFullscreen({ navigationUI: "hide" }) : el.webkitRequestFullscreen?.();
      if (p && typeof (p as Promise<void>).catch === "function") (p as Promise<void>).catch(() => setMode("fallback"));
    } catch {
      setMode("fallback");
    }
  }, [ref]);
  const exit = useCallback(() => {
    if (ref.current && fsElement() === ref.current) {
      const d = document as Doc;
      if (d.exitFullscreen) d.exitFullscreen().catch(() => undefined);
      else d.webkitExitFullscreen?.();
    }
    setMode(null);
  }, [ref]);
  const toggle = useCallback(() => (modeRef.current ? exit() : enter()), [enter, exit]);
  const toggleRef = useRef(toggle);
  toggleRef.current = toggle;

  // the mode on the element for the CSS; under the fallback full window the page itself does not scroll
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (mode) el.dataset.fs = mode;
    else delete el.dataset.fs;
    if (mode !== "fallback") return;
    const root = document.documentElement, before = root.style.overflow;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = before; };
  }, [mode, ref]);

  // keys: F toggles, Esc leaves the fallback (the browser handles Esc in the API's full screen)
  const keys = opts.keys !== false;
  useEffect(() => {
    if (!keys) return;
    const key = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isTyping(e.target)) return;
      if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        if (!e.repeat) toggleRef.current();
      } else if (e.key === "Escape" && modeRef.current === "fallback") {
        e.preventDefault();
        e.stopPropagation();
        setMode(null);
      }
    };
    window.addEventListener("keydown", key, true);
    return () => window.removeEventListener("keydown", key, true);
  }, [keys]);

  return { mode, active: !!mode, toggle, exit };
}

export function FullscreenButton({ fs, className }: { fs: Fs; className?: string }) {
  const { t } = useT();
  const label = fs.active ? t("common:fullscreen.leave") : t("common:fullscreen.enter");
  return (
    <button type="button" className={`fs-btn${fs.active ? " on" : ""}${className ? " " + className : ""}`} onClick={fs.toggle}
            aria-pressed={fs.active} aria-label={label} title={label}>
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        {fs.mode === "fallback"
          ? <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
          : fs.active
            ? <path d="M6 2v4H2M10 2v4h4M6 14v-4H2M10 14v-4h4" />
            : <path d="M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4" />}
      </svg>
    </button>
  );
}

/** The fullscreen button for a viewer box in one line: <Fullscreen target={hostRef} /> (inside the box). */
export function Fullscreen({ target, className }: { target: RefObject<HTMLElement | null>; className?: string }) {
  const fs = useFullscreen(target);
  return <FullscreenButton fs={fs} className={className} />;
}
