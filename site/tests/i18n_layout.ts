// The layout check of the i18n tests (docs/SITE.md section 45; site review 8, S4): what a longer word or a wider font
// breaks on a page, found in the page as it is drawn. Used by i18n_phone.spec.ts (360 / 390 px, every language) and
// i18n_desktop.spec.ts (1440 px, every language). Also: the Linux font on Windows (LINUX_FONTS), the language switch,
// the viewers' ready waits.
import fs from "node:fs";
import path from "node:path";
import type { BrowserContext, Page } from "@playwright/test";

export interface Problem { kind: string; element: string; text: string; widths: string }

/** Runs in the page (self-contained: page.evaluate serialises it): the layout problems of the screen as it is now.
 *  - the page wider than the window; an element past the window's edge (outside the panels);
 *  - a panel that scrolls sideways (a row or a word wider than the panel: the Layers zoom row, site review 8, S1), except
 *    the tables built to scroll (.scroll-x), the schematic's path line, and on a phone the tab row;
 *  - text cut by a box that clips (overflow hidden), or shortened with an ellipsis;
 *  - a button, label, heading, table header, tab or link whose text spills out of its box (in a panel too), and any
 *    box whose own text does (a grid cell's label running over its slider: S2);
 *  - a select whose options are wider than its text area (the shown one and the others; S2), a placeholder wider than
 *    its room (S3; the room as the browser lays it out: Chrome keeps a search field's clear button's place);
 *  - desktop: a tab, a segmented button or a header link on two lines (N1: the 3D tab's mode buttons);
 *  - the header's links and buttons (with the language switch) out of one row. */
export function findLayoutProblems({ vw, desktop }: { vw: number; desktop: boolean }): Problem[] {
  const problems: Problem[] = [];
  const px = (n: number) => `${Math.round(n)}px`;
  const name = (el: Element) => el.tagName.toLowerCase() + (el.id ? `#${el.id}` : "") +
    (typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "");
  const where = (el: Element) => {
    const parts: string[] = [];
    for (let e: Element | null = el; e && e !== document.body && parts.length < 3; e = e.parentElement) parts.unshift(name(e));
    return parts.join(" > ");
  };
  const textOf = (el: Element | Node) => (el.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 80);
  const visible = (el: Element) => {
    if (el.getClientRects().length === 0) return false;
    const st = getComputedStyle(el);
    return st.visibility !== "hidden" && st.opacity !== "0";
  };
  /* built to sit off screen or clip: the skip link (until focused), screen-reader text, the switch's invisible select */
  const exempt = (el: Element) => !!el.closest(".skip, .sr-only, .lang-sw select, noscript, svg");
  /* the viewers' drawings: canvases, the photo stage, the schematic image, clipped by their view on purpose */
  const drawing = (el: Element) => !!el.closest(".lv-stage, .lv-deck, .sch-stage, .sch-over, canvas, .thumb, .ph");
  /* the nearest ancestor that clips or scrolls sideways */
  const clipper = (el: Element): HTMLElement | null => {
    for (let up = el.parentElement; up && up !== document.body && up !== document.documentElement; up = up.parentElement)
      if (getComputedStyle(up).overflowX !== "visible") return up;
    return null;
  };
  const report = (kind: string, el: Element, text: string, widths: string) =>
    problems.push({ kind, element: where(el), text: text.slice(0, 80), widths });

  const doc = document.scrollingElement ?? document.documentElement;
  if (doc.scrollWidth > doc.clientWidth + 1)
    problems.push({ kind: "page overflows sideways", element: "document", text: "", widths: `${px(doc.scrollWidth)} > ${px(doc.clientWidth)}` });
  const all = [...document.body.querySelectorAll("*")].filter((el) => visible(el) && !exempt(el) && !drawing(el));

  /* past the window's edge: elements no panel holds (a panel's content is checked against the panel below) */
  for (const el of all) {
    if (clipper(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width > 0 && (r.right > vw + 1 || r.left < -1))
      report("past the viewport edge", el, textOf(el), `${px(r.left)}..${px(r.right)} (viewport ${px(vw)})`);
  }

  /* a panel that scrolls sideways: what is wider than it, the innermost such element named */
  const scrollsOnPurpose = desktop ? ".scroll-x, .sch-crumbs" : ".scroll-x, .sch-crumbs, .tabs";
  for (const el of all) {
    if (el.matches("input, textarea, select") || el.matches(scrollsOnPurpose)) continue;
    const ov = getComputedStyle(el).overflowX;
    if ((ov !== "auto" && ov !== "scroll") || el.scrollWidth <= el.clientWidth + 1) continue;
    const box = el.getBoundingClientRect();
    const inner = box.left + el.clientLeft + el.clientWidth;
    const wide = [...el.querySelectorAll("*")].filter((c) => visible(c) && c.getBoundingClientRect().right > inner + 1);
    const culprit = wide.filter((c) => !wide.some((d) => d !== c && c.contains(d))).pop() ?? el;
    report("a panel scrolls sideways", el, `${name(culprit)}: ${textOf(culprit)}`, `${px(el.scrollWidth)} in ${px(el.clientWidth)}`);
  }

  /* text cut by a box that clips (not a scroller: those are above) */
  const seen = new Set<string>();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const el = n.parentElement;
    if (!el || !(n.textContent ?? "").trim() || el.closest("script, style, option, select, textarea") || exempt(el) || drawing(el) || !visible(el)) continue;
    /* the text's own element when it clips, else the nearest ancestor that does */
    const box = getComputedStyle(el).overflowX !== "visible" ? el : clipper(el);
    if (!box) continue;
    const ov = getComputedStyle(box).overflowX;
    if (ov === "auto" || ov === "scroll") continue;
    const range = document.createRange();
    range.selectNodeContents(n);
    const rects = [...range.getClientRects()].filter((r) => r.width > 0);
    if (!rects.length) continue;
    const b = box.getBoundingClientRect();
    if (b.width < 4) continue;                       // a collapsed panel's content, moved out of the way
    const left = b.left + box.clientLeft, right = left + box.clientWidth;
    const tl = Math.min(...rects.map((r) => r.left)), tr = Math.max(...rects.map((r) => r.right));
    const key = where(el) + "|" + textOf(n);
    if ((tr > right + 1.5 || tl < left - 1.5) && !seen.has(key)) {
      seen.add(key);
      report("text cut by its box", el, textOf(n), `text ${px(tl)}..${px(tr)}, box ${px(left)}..${px(right)} (${name(box)})`);
    }
  }

  /* text spilling out of its box, or shortened with an ellipsis */
  const CONTROL = "button, h1, h2, h3, th, label, summary, legend, .tag, .badge, .tabs a, .top a, a.btn";
  for (const el of all) {
    if (el.matches("input, textarea, select")) continue;
    const st = getComputedStyle(el);
    if (st.display === "inline" || st.display === "contents" || el.scrollWidth <= el.clientWidth + 1) continue;
    const ownText = [...el.childNodes].some((c) => c.nodeType === Node.TEXT_NODE && (c.textContent ?? "").trim());
    if (!ownText && !el.matches(CONTROL)) continue;
    if (!textOf(el)) continue;
    if (st.overflowX === "visible") report("text spills out of its box", el, textOf(el), `${px(el.scrollWidth)} in ${px(el.clientWidth)}`);
    else if (st.textOverflow === "ellipsis") report("text cut with an ellipsis", el, textOf(el), `${px(el.scrollWidth)} in ${px(el.clientWidth)}`);
  }

  /* selects: each option against the select's text area (its content box less the arrow, ~20 px in Chrome) */
  const canvas = document.createElement("canvas").getContext("2d")!;
  const measure = (st: CSSStyleDeclaration, text: string) => {
    canvas.font = `${st.fontStyle} ${st.fontWeight} ${st.fontSize} ${st.fontFamily}`;
    return canvas.measureText(text).width;
  };
  for (const el of document.querySelectorAll("select")) {
    if (!visible(el) || exempt(el)) continue;
    const st = getComputedStyle(el);
    const room = el.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight) - (st.appearance === "none" ? 0 : 20);
    const shown = el.selectedOptions[0]?.textContent ?? "";
    if (measure(st, shown) > room + 0.5) report("select: the shown option is cut", el, shown, `${px(measure(st, shown))} in ${px(room)}`);
    for (const o of el.options) {
      const w = measure(st, o.textContent ?? "");
      if (o.textContent !== shown && w > room + 0.5) report("select: an option is cut when picked", el, o.textContent ?? "", `${px(w)} in ${px(room)}`);
    }
  }
  /* placeholders: the text in the placeholder's own font against its room (the ::placeholder box, which leaves out a
   * search field's clear button where Chrome keeps its place; else the content box) */
  for (const el of document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[placeholder], textarea[placeholder]")) {
    if (!visible(el) || exempt(el) || el.value) continue;
    const st = getComputedStyle(el), ph = getComputedStyle(el, "::placeholder");
    const box = parseFloat(ph.width);
    const room = ph.width.endsWith("px") && box > 0 ? box : el.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight);
    const w = measure(ph, el.placeholder);
    if (w > room + 0.5) report("placeholder cut", el, el.placeholder, `${px(w)} in ${px(room)}`);
  }

  /* desktop: a tab, a segmented button or a header link on one line */
  if (desktop) {
    for (const el of document.querySelectorAll(".tabs a, .seg button, .seg-row > button, .top-ctl a, .top-ctl button")) {
      if (!visible(el) || exempt(el) || !textOf(el)) continue;
      const range = document.createRange();
      range.selectNodeContents(el);
      const tops = [...range.getClientRects()].filter((r) => r.width > 1).map((r) => r.top);
      const lh = parseFloat(getComputedStyle(el).lineHeight) || parseFloat(getComputedStyle(el).fontSize) * 1.3;
      if (tops.length && Math.max(...tops) - Math.min(...tops) > lh / 2)
        report("wraps to two lines", el, textOf(el), `${px(el.getBoundingClientRect().height)} high`);
    }
  }

  /* the header: the links, the theme button and the language switch in one row */
  const top = document.querySelector(".top");
  if (top) {
    const mid = [...top.querySelectorAll(".top-ctl > *")].filter(visible).map((c) => { const r = c.getBoundingClientRect(); return r.top + r.height / 2; });
    if (mid.length && Math.max(...mid) - Math.min(...mid) > 4)
      problems.push({ kind: "the header's links and buttons wrap", element: ".top-ctl", text: textOf(top), widths: mid.map(px).join(", ") });
  }
  return problems;
}

/** LINUX_FONTS=<a folder with DejaVuSans.ttf, DejaVuSans-Bold.ttf, DejaVuSansMono.ttf>: the pages in the Linux runner's
 *  fonts on another system (the font of GitHub's runner and of the Linux container is wider than Windows' and macOS'),
 *  to see here what CI sees. Needs the context's bypassCSP (the page's CSP allows fonts from 'self' only). */
export const LINUX_FONTS = process.env.LINUX_FONTS || "";

export async function useLinuxFonts(target: Page | BrowserContext) {
  if (!LINUX_FONTS) return;
  const url = (file: string) => `data:font/ttf;base64,${fs.readFileSync(path.join(LINUX_FONTS, file)).toString("base64")}`;
  const css = `@font-face{font-family:"DejaVu Sans";src:url(${url("DejaVuSans.ttf")});font-weight:400}
@font-face{font-family:"DejaVu Sans";src:url(${url("DejaVuSans-Bold.ttf")});font-weight:700}
@font-face{font-family:"DejaVu Sans Mono";src:url(${url("DejaVuSansMono.ttf")})}
html,body,body *{font-family:"DejaVu Sans" !important}
body code,body pre,body kbd,body samp,.lk-col input[type="text"]{font-family:"DejaVu Sans Mono" !important}`;
  await target.addInitScript((text) => {
    document.addEventListener("DOMContentLoaded", () => {
      const style = document.createElement("style");
      style.textContent = text;
      document.head.append(style);
    });
  }, css);
}

/** Hides the 3D views' canvases (their layout stays: visibility): their animation loop, drawn in software in CI,
 *  holds the page's main thread for up to a second a frame, and every call into the page waits behind it. The layout
 *  check leaves canvases out anyway. */
export async function quiet3D(page: Page) {
  await page.addStyleTag({ content: ".m3d-view canvas { visibility: hidden !important; }" });
}

/** Waits for the fonts and one task (the commit and its effects are in; the check's own reads lay the page out).
 *  Not frames: with WebGL drawn in software (CI) a frame of the 3D view takes up to a second. */
export async function settled(page: Page) {
  await page.evaluate(() => document.fonts.ready.then(() => new Promise((r) => setTimeout(r, 0))));
}

/** Switches the page to `code` with the language switch, as a visitor does, and waits until it is rendered (force:
 *  Playwright's "stable" check waits for frames, ~2 s a pick over a 3D view drawn in software). */
export async function pickLanguage(page: Page, code: string) {
  await page.locator("#language-switch").selectOption(code, { force: true });
  await page.waitForFunction((c) => (window as unknown as { __site?: { lang: string } }).__site?.lang === c, code, { polling: 50 });
  await settled(page);
}

/** Waits until the viewer of `path` has its data in and is drawn (as the viewers' own tests wait); a phone's 3D tab
 *  past its tap-to-load gate. */
export async function viewerReady(page: Page, path: string) {
  const board = decodeURIComponent(/#\/b\/([^/?]+)/.exec(path)?.[1] ?? "");
  type W = { __m3d?: { ready: () => boolean }; __stack?: { paints: number; extent?: unknown }; __layers?: { ready: boolean; board: string } };
  const long = { timeout: 120_000 };
  if (path.includes("/3d") && path.includes("stack=1"))
    await page.waitForFunction(() => { const h = (window as W).__stack; return !!h?.extent && h.paints > 0; }, undefined, long);
  else if (path.includes("/3d")) {
    await page.locator(".m3d-gate button, .m3d-view[data-ready='1']").first().waitFor(long);
    const gate = page.locator(".m3d-gate button");
    if (await gate.count()) await gate.click();
    await page.waitForFunction((b) => {
      const h = (window as W).__m3d, v = document.querySelector(".m3d-view") as HTMLElement | null;
      return !!h && h.ready() && v?.dataset.board === b && v.dataset.ready === "1";
    }, board, long);
  } else if (path.includes("/layers"))
    await page.waitForFunction((b) => { const h = (window as W).__layers; return !!h?.ready && h.board === b; }, board, long);
  else if (path.includes("/boardview")) await page.locator(".bv-view[data-ready='1']").waitFor(long);
  else if (path.includes("/schematic")) await page.locator(".sch-view img").waitFor(long);
  else if (path.startsWith("#/pair/")) { await page.locator(".mini canvas").first().waitFor(long); await page.locator(".sch-view img").waitFor(long); }
  else if (path === "#/" || path === "") await page.locator(".tile").first().waitFor(long);
  else await page.locator("main h1").first().waitFor(long);
  await page.waitForLoadState("networkidle");
}
