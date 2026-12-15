// Collapsible side panels of the viewers (docs/SITE.md section 29): a small « / » button on the panel's inner edge;
// collapsed, the panel is a thin strip with its name, one click opens it again. The state is kept per panel kind on
// this device (localStorage, not the URL). In full screen the panels are drawers over the viewer with a state of their
// own (closed at first). On phones (<= 900 px) the panels stack below the viewer as before: the CSS hides the buttons
// and the strips and shows the panels whatever the state.
// Kinds: layers-left, layers-right, schematic-left, schematic-right, boardview-left, boardview-right.
import { useCallback, useState } from "react";
import { useT } from "../i18n";

const PREFIX = "seek-thermal-pcb-redraw:panel:";

function read(key: string, fallback: boolean): boolean {
  try {
    const v = localStorage.getItem(PREFIX + key);
    return v === "open" ? true : v === "closed" ? false : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, open: boolean) {
  try { localStorage.setItem(PREFIX + key, open ? "open" : "closed"); } catch { /* storage blocked */ }
}

/** [open, toggle] of a panel kind; `fs`: the full-screen drawer's state instead of the page's. */
export function usePanel(kind: string, fs = false): [boolean, () => void] {
  const [st, setSt] = useState(() => ({ page: read(kind, true), fs: read(kind + ":fs", false) }));
  const toggle = useCallback(() => {
    setSt((s) => {
      const n = fs ? { ...s, fs: !s.fs } : { ...s, page: !s.page };
      write(fs ? kind + ":fs" : kind, fs ? n.fs : n.page);
      return n;
    });
  }, [kind, fs]);
  return [fs ? st.fs : st.page, toggle];
}

/** The panel's button: open = « / » on its inner edge; collapsed = the strip with its name. `name`: the panel's name as
 *  its strip shows it; `inSentence`: the same name said inside a sentence, for the tooltips (common:panel.*Title).
 *  Without it the name is lower-cased, which is right for English only: a caller with translated names passes both
 *  (the name's own key and an `…InSentence` key next to it, as German keeps its nouns' capitals). */
export function PanelFold({ side, name, inSentence, open, onToggle }:
  { side: "l" | "r"; name: string; inSentence?: string; open: boolean; onToggle: () => void }) {
  const { t } = useT();
  const hide = side === "l" ? "«" : "»", show = side === "l" ? "»" : "«";
  const lower = inSentence ?? name.toLowerCase();
  return open
    ? (
      <button type="button" className={`fold fold-${side}`} onClick={onToggle} aria-expanded="true"
              aria-label={t("common:panel.hide", { name })} title={t("common:panel.hideTitle", { name: lower })}>{hide}</button>
    )
    : (
      <button type="button" className={`strip strip-${side}`} onClick={onToggle} aria-expanded="false"
              aria-label={t("common:panel.show", { name })} title={t("common:panel.showTitle", { name: lower })}>
        <span aria-hidden="true">{show}</span><span className="strip-name">{name}</span>
      </button>
    );
}
