// The 3D views' height on desktop (docs/SITE.md section 35, the v1.2.0 Pages run). `.m3d-view` is 100vh - 260 px: a
// guess at what stands above it (header, board head, toolbar). With a wider font (Linux's default DejaVu Sans, as on
// GitHub's runner; Verdana) Mosaic's board line wraps and the view ran 34 px below a 1440 x 900 window, its axis legend
// and full-screen button partly off screen (a CI test clicked the legend's lower ball beside the window). Here the view
// ends where it ends when the guess is right (19 px above the window's bottom): --m3d-top = max(260 px, its own top +
// 19 px), followed on every layout change. Phones keep 100vh - 260 px: the page scrolls there (section 32's sheet).
import { useEffect, type RefObject } from "react";

export const FIT_GAP = 19;

export function useFitView(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(max-width: 700px), (pointer: coarse)").matches) return;
    const fit = () => {
      if (el.dataset.fs) return;                       // full screen sizes the view itself
      const top = el.getBoundingClientRect().top + window.scrollY;
      const v = `${Math.max(260, Math.round(top + FIT_GAP))}px`;
      if (el.style.getPropertyValue("--m3d-top") !== v) el.style.setProperty("--m3d-top", v);
    };
    fit();
    const ro = new ResizeObserver(fit);                // the head above wraps / unwraps (width, fonts, a panel)
    ro.observe(document.body);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
      el.style.removeProperty("--m3d-top");
    };
  }, [ref]);
}
