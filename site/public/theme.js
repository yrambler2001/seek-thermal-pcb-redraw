// The colour theme, set before the app renders (no flash of the wrong theme; docs/SITE.md section 29): the choice
// stored on this device, else the system's (prefers-color-scheme). A file of its own, not an inline script: the
// page's Content-Security-Policy allows scripts from 'self' only. src/theme.ts keeps it up to date afterwards.
(function () {
  var t = null;
  try { t = localStorage.getItem("seek-thermal-pcb-redraw:theme"); } catch (e) { /* storage blocked */ }
  if (t !== "light" && t !== "dark") t = window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", t);
})();
