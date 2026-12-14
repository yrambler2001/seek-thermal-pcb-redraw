# Site review, checkpoint 2 (commits 158d5f2 phase B + 18d5cd7 checkpoint 1b) - independent reviewer

**Verdict: OK after fixes** (2 must-fix, 9 should-fix). Phase B works: the photo tiles line up with KiCad's layers
from fit to full zoom (camera and sensor boards, top, bottom, an inner layer and the X-ray), picking is right at every
orientation (5 pads checked against KiCad's IPC-D-356), the net shows on the inner layers, search / `show` / swipe /
keys / the no-WebGL2 fallback / 390 px touch work, 32 / 32 smoke tests pass, no console errors, the site is 360 MB.
Every cp1 finding is fixed. Two must-fix: (M1) each render of the board page makes a new WebGL2 context and never frees
it, so one drag of the rotation / opacity slider or the swipe line (or ~85 quick view changes) makes Chrome drop
deck.gl's contexts and the viewer goes blank until a reload; (M2) `tools/ci_checks.py` fails on the commit (SITE.md
links the untracked site_review_cp1.md), so the `checks` workflow goes red on push.

## Plan
1. Read docs/SITE.md 9-10, 21-23, work/site/progress.md, site_review_cp1.md; the diffs of 158d5f2 and 18d5cd7.
2. Scratch build of `git archive 18d5cd7` (site, tools, docs) with a frozen copy of work/site/data, own `npm ci`,
   production build, preview on a free port (not 5178 / 5179).
3. cp1 findings M1, M2, S1-S6 (+ the nice ones the builder says were applied).
4. Phase B Layers: tiles progressive + alignment (camera + sensor board, top / bottom, inner + X-ray, full zoom);
   hover / click pads -> nets (3 pads vs geometry / boardview); net on inner layers; part -> pins; search ref / MPN /
   net; `show` round trip; rot + flip + bottom + picking; swipe; 390 px; no-WebGL2 fallback.
5. Performance: Layers first-load bytes, tile requests while panning, memory / fps; dist size vs 1 GB and section 10.
6. Regressions: every page, console, smoke tests, tools/ci_checks.py, site_data.py --check (1-2 boards if quick).
7. Code: bugs, attribution, leaks (paths / usernames / e-mails).

## Progress (all done)
- Scratch: `git archive 18d5cd7 site tools docs .github` in the scratchpad, work/site/data copied (356 MB, newest file
  05:00, before the commit at 05:07: the data the commit was made with), own `npm ci` (site/node_modules untouched),
  `npm run build` (tsc 0 errors; dist 360 MB, 16,830 files), `vite preview --port 5191` (stopped at the end). For
  ci_checks / site_data a local `git clone` checked out at 18d5cd7 (scratchpad), run with the project's .venv python.
- Browsers: the Browser pane (real GPU) for the context test, fps and network; headless Edge (Playwright, SwiftShader)
  for screenshots, picks, touch, fallback; scripts in the scratchpad (shots3d / shotsL / interact / touch / tap .mjs).
- Evidence: work/site/review_cp2/ (3d_*, cmp_3d_*, L01-L18, I04-I09, M01-M04, F01-F03, R01-R09, P01, smoke.log).

## Findings

### Must-fix

**M1. The Layers viewer goes blank after a slider drag or a few dozen view changes: every render of Board.tsx makes
a new WebGL2 context.** `pages/Board.tsx` calls `hasWebGL2()` in the render (`tab === "layers" && (hasWebGL2() ? ...`),
and `hasWebGL2()` creates a canvas + a WebGL2 context each time and never releases it. Board re-renders on every URL
change (2 contexts per change measured); the rotation slider, the KiCad opacity slider and the swipe line write the URL
on every input / pointermove event (`setQuery(..., true)`), so one drag makes 100+ contexts. Chrome keeps ~16 live
contexts and then drops the OLDEST ones: deck.gl's two canvases. Evidence (Browser pane, real GPU, the committed
build): 120 rotation-slider steps at 16 ms (= a 2 s drag) -> 240 new contexts, `isContextLost() == true` on both deck
canvases, console "WARNING: Too many active WebGL contexts. Oldest context will be lost." x24, the viewer stays white
until a reload (work/site/review_cp2/M1_contexts_lost_after_rotation_slider.jpg); 85 quick camera URL changes -> black
viewer (M1_contexts_lost_after_85_url_changes.jpg). At one change per second (40 changes) the garbage collector keeps
up, so the smoke tests do not see it. Fix: test once per page load and free the probe, e.g.
`const GL2 = (() => { try { const g = document.createElement("canvas").getContext("webgl2"); g?.getExtension("WEBGL_lose_context")?.loseContext(); return !!g; } catch { return false; } })();`
at module level (or `useMemo(..., [])`); same pattern for `hasWebGL()` in Model3D.tsx (once per mount: free it too).
Optional: the sliders / swipe drag write the URL on `pointerup` / debounced (as the camera does) instead of on every
event (fewer whole-page re-renders while dragging). Add a smoke test: 150 `input` events on the rotation slider, then
a pick still returns a pad.

**M2. `tools/ci_checks.py` fails on 18d5cd7: `docs/SITE.md:721: path 'schematic/reviews/site_review_cp1.md' is not a
tracked file or folder`.** The review file is untracked (`?? schematic/reviews/site_review_cp1.md`); checks.yml runs
on every push, so the first push goes red. All other checks pass (yaml 856, python 41, photos 9 / 77, leaks 1746
files, names). Fix: commit site_review_cp1.md (and this file) with the next commit; rerun ci_checks.py.

### Should-fix

**S1. Panning with a net selected re-tessellates that net on every frame (GND = the usual click).** In Layers.tsx
`extra` is a new array on every render, so `drawn` and `drawLayers` are recomputed on every camera change, and for the
not-drawn copper layers `cl.zones.filter(f)` etc. make NEW data arrays each time: deck.gl rebuilds the polygons. With
net=GND (one click anywhere on a pour selects it) on Mosaic: a 40-frame synthetic pan gave 22 long tasks, 1.66 s
blocked, frame p90 63 ms; the same pan with no net: 0 long tasks (frame median 31 ms = the pane's cap). Each URL write
also costs two 56-65 ms tasks with GND selected. Fix: `useMemo` the per-layer net subsets on `[board, selNet]` only,
make `extra` / `drawn` stable (`useMemo` on `query.get("show")`, `layer.id`, `mode`), so camera moves only change
`viewState`.

**S2. The KiCad overlay is blotchy: overlapping copper items stack their alpha.** Every pad, track segment, via ring
and zone is drawn translucent on its own, so a track entering a pad, the round joints between segments and the via
rings over a pour show as darker red / blue spots and arrows at normal zoom (L02_nano_fcu_z120_U7.png: darker arrows
at every pad entry and dots at every joint; L03, L04, L06 the same at full zoom). KiCad shows each layer as one
uniform colour. Fix: draw the items opaque and put the layer's alpha on the canvas once (the drawing is already its own
canvas: CSS `opacity` = the KiCad opacity; the extra `show` layers then cover each other the way KiCad stacks layers),
or one canvas per drawn layer if the per-layer alpha must stay.

**S3. Every pin name carries its pad number: "D+_1", "GND_2", "Pin_1_1", "P3_0_A8", "~{OE}_8".** All 1198 named pins
in the nine parts.json end in `_<pad number>` (kicad-cli's kicadxml `pinfunction`; the schematic says "D+", "OUT":
Nano_PCB5070_REV_8_usb.kicad_sch). Seen in the hover tip ("U7.1 (D+_1)"), the net's pad list ("J3.20 Pin_20_20"), the
part's pin table and the overview's parts table (I05_rot90_fh_U7p1_click.png). Fix (tools/site_data.py `netlist()`):
take the pin names from the schematic symbols (the schematic step already reads them) or strip a trailing
`_<pin>`; show KiCad's `~{X}` overbar markup as X with `text-decoration: overline` (or "/X").

**S4. Phones: the tapped net / part shows ~1000 px below the viewer.** At 390 px the order is viewer, layer list (20+
rows), then the selection panel (`.lv-sel` top at y = 1745 in an 844 px window, tap.mjs); after a tap the visitor only
sees the highlight (M04_mobile_after_tap.png). Fix: on narrow screens put `.lv-sel` right after the viewer (CSS
`order`), or a one-line summary ("U7.1 D+ · USB_DM_CONN") in the viewer's info line with a link down.

**S5. F.Fab / B.Fab draw nothing in the deck viewer.** They are listed (with their SVG, so `canRender` is true) but
art.json has no Fab layers, so the view shows only the board outline (L16_nano_ffab.png); phase A showed KiCad's Fab
drawing. Fix: add the Fab layers to art.json (site_geometry.py), or fall back to the layer SVG as a BitmapLayer, or
leave them out of the list in the deck viewer.

**S6. The selected pin's row is unreadable in the light theme.** `.pins tr.sel td { background: #4b3d10; }` is the
dark theme's colour: dark text on dark brown (I05_rot90_fh_U7p1_click.png, row "1 D+_1 USB_DM_CONN"). Fix: a theme
variable, e.g. `background: color-mix(in srgb, var(--acc) 22%, transparent)`.

**S7. A selected net is hard to find at fit zoom.** The active layer's net copper is drawn as the layer colour mixed
45 % to white, over light photos: on In3.Cu (light photo) SCLK's cyan track is nearly invisible (I07_net_SCLK_on_In3.png);
on F.Cu the net's own copper is a slightly lighter pink among the dimmed pink (I06_net_SCLK_on_FCu.png); the other
layers' parts of the net (alpha 150, true width: 2-3 px at fit) read better than the active one. Fix: one strong
highlight colour for the net on every layer (e.g. the accent or white with a dark 1 px outline), `widthMinPixels: 2`
for its tracks, and dim the photo (e.g. 50 % dark veil) while a net is selected.

**S8. Third-party notices: deck.gl is not credited, and no MIT notices ship with the bundles.** About says "The site
uses React, three.js and Vite (MIT)"; the Layers chunk bundles deck.gl / luma.gl / loaders.gl / math.gl (MIT), whose
licence asks for the copyright and permission notice with copies; the built JS has no licence comments (grep:
none in Layers / Model3D chunks). Fix: add deck.gl to the credits line and ship a generated notices file (e.g.
rollup-plugin-license, or Vite's licence output if this Vite version has it) linked from About.

**S9. The 3D bottom views are half as bright as the top views.** The key light sits above the board; from below only
fill / hemisphere light reach the face: centre median luminance 54 (Nano bottom) and 50 (S304_Nano_27FPS bottom) vs
101 / 112 on top, the photo skin 66 vs 136 (3d_nano_bottom_*.png, 3d_s304n_bottom_measured.png). Readable, but dim
next to the top (the owner's earlier "no light" point). Fix: a second key light mirrored below the board (or key / fill
following the camera).

### Nice
- N1. Layers first load on camera boards ~1.5-1.8 MB gzip (Compact_Pro: geometry 611 kB + art 674 kB + JS 324 kB +
  tiles ~150 kB) vs section 10's "~1 MB"; the photo paints after ~0.5 MB, the drawing after the rest. Load art.json
  only when a mask / silk / paste layer is drawn (the default F.Cu view does not use it).
- N2. Search: no feedback when nothing matches (the previous selection stays); MPN / value only exact; the datalist
  offers refs and nets but no MPNs / values.
- N3. A click on a part's body usually lands on a pour and selects GND, not the part (the part panel is reachable via
  a pad). Consider: a zone hit inside a footprint box on the view's side selects the part too.
- N4. 3D: `cam` is read only at mount, so back / forward (or a pasted link in the same tab) does not move the camera.
- N5. 3D at a ~9 degree grazing angle the measured skin shows little trace contrast (cmp_3d_nano_grazing.png); fine
  at 30 degrees and above.

### Checked and fine

**The cp1 findings (checkpoint 1b):**
- M1 fixed. The skin now has `mask_over_traces` beside `mask_over_pours` (Nano F #659B9B vs #1D606B, B #548F94 vs
  #1B667D; S304_Nano_27FPS B #4B868A vs #225F6F); the colour texture paints the thin copper light
  (skin_nano_F_color_crop.png: the U7 -> U3 / via traces light, the wide finger copper teal, the gaps blue). At 1x the
  traces read lighter than the mask and the pours on Nano top (cmp_3d_nano_top.png), Nano bottom (cmp_3d_nano_bottom.png),
  S304_Nano_27FPS bottom (3d_s304n_bottom_measured.png, cmp_3d_s304n_bottomangled.png) and at ~30 degrees
  (cmp_3d_nano_angled30.png), as on the photo skin. Grazing: N5.
- M2 fixed in both viewers. Layers, Nano, rot=90 (`__layers.screenOf`, viewer 798 x 915): fh mirrors screen x
  (665.5 -> 132.5 = 798 - 665.5; y unchanged), fv mirrors screen y (280.1 -> 634.9 = 915 - 280.1; x unchanged).
  Boardview page at rot=90: two points' screen offsets (dx -721, dy 551) become (+721, 551) with fh and (-721, -551)
  with fv. All nine boardview pages in the data carry the new `lin()`; the smoke test for it passes.
- S1 fixed: no pale highlight patch on the top views (3d_s304n_top_measured.png, 3d_nano_top_measured.png).
- S2 fixed: "Photo: yrambler2001, CC BY-SA 4.0, aligned to the board" over the photo skin (crop_3d_photo_credit.png).
- S3 fixed (code: `makeSkin` awaits `loadAsync` before the material swap, KiCad's mask meanwhile, a request counter
  against races, the unused set disposed); no black board in 16 headless loads.
- S4 fixed: at 390 px the boardview toolbar wraps into three rows, Fit / rotate / flip / slider / reset all on screen
  (M03_mobile_boardview_rot90.png; rot 90 + flip-H puts P1 on the right, as expected).
- S5 fixed: `cam=0,-26,0.00,0,0,0` restores the bottom view with the board's top edge up, as the "bottom" button.
- S6 fixed (both help texts). N1 (key order), N2, N4 (image keys), N5 (SITE.md section 9 has skin / part / rot / fh /
  fv / photo:), N6 (gate label + 0.5 MB, unused skin set freed), N7 (side / rot / flips carried between Layers and
  Boardview, "Open on its own" with the hash): in the code.

**Phase B:**
- Tiles: 512 px AVIF pyramids (Nano 6 levels, top 5749 x 8313 = 8 px/mil; S304_Nano_27FPS 5 levels); a coarse full
  level under the screen's level, so the board shows before the fine tiles; ~10-13 tiles per 840 x 690 view at dpr 1
  (40-210 kB), 21 on a 390 px phone; top level with `nearest` beyond 315 px/mm, no seams seen.
- Alignment at 1x: Nano F.Cu fit / z 120 / z 600 at U7 (L01-L03: the QFN pads' edges on the photo's), via at z 600
  with swipe (L04, ~1 mil), B.Cu bottom z 150 / z 600 at U1 (L05, L06), In2.Cu z 150 (L07: tracks on the photo's
  copper, holes ~2-3 mil off as the help says); S304_Nano_27FPS F.Cu z 150 / z 600 at U3 (L08, L09), B.Cu bottom
  (L10), In1.Cu over the raw X-ray and X-ray 2 (cmp_L13_15_xray.png: the drawn vias on the X-ray's via rings and grid).
- Picks (headless Edge, real mouse at `__layers.screenOf`): Nano U7.1 -> USB_DM_CONN, U3.2 -> /USB/USB_DM_SW, J1.1 ->
  /MCU/TCK_SWCLK (top), U1.3 -> VIN_A (bottom + rot 37, B.Cu), U7.1 at rot 90 + fh -> USB_DM_CONN; all five equal
  KiCad's IPC-D-356 (output/.../boardview/Nano_PCB5070_REV_8.d356) and geometry.json; the hover tip names pad, pin,
  net and layer; the panel lists the net's pads and the part (MPN, description, footprint, pins, links); the part's
  pads outlined (I04, I05).
- Net on inner layers: SCLK -> "copper on F.Cu, In2.Cu, In3.Cu, B.Cu", its In2 / In3 tracks drawn in their colours
  while F.Cu is shown (I06); VIN_A's In4 pour shown under B.Cu (I04).
- Search: "u7" -> U7, "FSUSB42UMX" (MPN) -> U7, "LPC4330" (value) -> U2, "usb_dm" -> USB_DM_CONN, "24MHz" -> X1, each
  zoomed to it. `show`: two eye clicks -> `show=In1.Cu,B.Cu`, reload -> both pressed, unclick -> `show=B.Cu` (I09).
  Keys `]` -> next entry in panel order.
- Swipe (L04, L12), drawing-only layers (F.Paste L18, Edge.Cuts L17), Photos / X-ray groups (smoke tests).
- 390 px touch (Pixel 7 emulation, CDP touch): pinch out -> z 38.4, one-finger pan 120 px -> cx +3.1 mm, tap on U7.1
  -> net + part selected; the panel and its controls reachable below the viewer.
- No-WebGL2 fallback (getContext("webgl2") forced null): the phase-A viewer with photo + SVG at fit, z 120 and on
  S304_Nano_27FPS In1.Cu rot 90 + fh (F01-F03), no errors.
- Network: only the site's own host (24 requests on a Mosaic Layers load); no CDN / worker fetches.
- Performance: Browser pane frame median 31 ms (its cap) while panning with no net; JS heap 40-65 MB; panning 6 x 500
  px at z 80 on Compact_Pro: 8 new tiles; zoom to z 600: 15 tiles; heap 56 MB.

**Sizes:** dist 360 MB (data 335 MB as SITE.md 23), 1 GB Pages limit and the 600 MB check budget far off. JS gzip as
built: index 73.6 kB, Board 8.4, Layers 243.2, Model3D 178.0. JSON gzip: Nano geometry 450 kB / art 596 kB,
S304_Nano_27FPS 86 / 115 kB (N1 for the camera boards' first load).

**Regressions:** home, overview, 3D, boardview, schematic, downloads, pair, About render (R01-R09), no console errors
on any page or Layers view in the headless runs; smoke tests 32 / 32 (desktop + mobile, against this build, Edge;
smoke.log); `site_data.py --boards Nano_PCB5070_REV_8,S304_Nano_27FPS --only files --check` on a copy of the data: 0
problems, IPC-D-356 312 / 105 pads, 0 net mismatches, worst 2.49 / 2.04 um, leak scan 3889 files clean.

**Code / attribution / leaks:** the committed site files, tools/site_*.py, boardview_page.html, workflows and SITE.md
hold no local paths, user names or e-mails (git grep); the built dist neither (grep: only the word "downloads");
the PDFs' /Author is empty (this data predates b689a5c; CI rebuilds it). Photo credit with the owner's name and
CC BY-SA 4.0 on every photo view (Layers info line, 3D photo skin); About keeps CERN-OHL-S-2.0 / CC-BY-SA-4.0 / MIT
and the KiCad library credit (third-party JS: S8). The boardview postMessage handler checks the sender
(`e.source === frame.contentWindow`).

## Notes for the coordinator
- Reviewed the committed state only: `git archive 18d5cd7` built in the scratchpad with its own `npm ci` and a frozen
  copy of the data; served on 5191 (stopped). Nothing in site/, tools/ or .claude/ touched; site/node_modules not
  linked or changed; the builder's dev server on 5178 left alone. The only files written in the project:
  this report and work/site/review_cp2/ (screenshots, smoke.log).
- M1 is the one a visitor hits: a single drag of a slider or the swipe line blanks the viewer.
