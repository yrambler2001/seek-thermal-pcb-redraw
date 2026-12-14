# Site review, checkpoint 3 (a9a916a phase C + 0d5b62a checkpoint 2b + f6ee272 checkpoint 3) - independent reviewer

**Verdict: OK after fixes** (2 must-fix, 6 should-fix; f6ee272 is the commit to deploy once they are in). Every
cp2 finding is fixed: no context loss after hard slider / swipe drags, even layer colours, a visible net at fit
zoom, smooth pan with GND, pin names, phone panel, Fab, licences file, bottom lighting; ci_checks OK; 46 / 46
(0d5b62a) and 48 / 48 (f6ee272) smoke tests pass; no console errors on any page; 360 MB built. Phase C works and its
data is right: schematic pins = kicad-cli's netlist (298 / 298), four clicked pins = KiCad's IPC-D-356, 5 x 24 join
rows = the pair netlists (the one open contact documented). The two must-fix:
(M1) every step of the stack's "pull apart" slider repaints all ten 2048 px planes: 0.56 s per step on a real GPU;
(M2) a click in the schematic can throw the view to another sheet (multi-unit parts, net clicks without `sheet`).
Both are small code changes.

## Plan
1. Read docs/SITE.md 4 (phase C), 9-10, 21-26, work/site/progress.md, site_review_cp1.md / cp2.md.
2. Scratch build of `git archive 0d5b62a` with a frozen copy of work/site/data (newest file 05:47:08, commit 05:47:38),
   own `npm ci`, production build, preview on a free port (not 5178 / 5179).
3. cp2 findings M1, M2, S1-S9, N2, N3: really fixed (M1: hard slider drags, many tab / board switches, contexts).
4. Phase C: schematic (crisp, pan / zoom / search, sheets, cross-probe symbol / pin / wire -> Layers / 3D and back,
   3 nets vs the netlist / boardview); exploded 3D stack (order, textures, default view, fps); pair pages (both
   connectors, join rows -> both boards, the open contact S304_Nano_27FPS + Nano P3.12 / J3.14); 390 px.
5. Regressions: every page, console, smoke tests, tools/ci_checks.py, dist size vs 1 GB / budgets, first-load bytes.
6. Code / legal: bugs, attribution, third-party licences file, leaks.
7. (Coordinator's addition) f6ee272: the diff, its two features.

## Progress (all done)
- Scratch: `git archive 0d5b62a site tools docs .github schematic/reviews` in the scratchpad, work/site/data copied
  (357 MB, newest file 05:47:08 < commit 05:47:38: the data the commit was made with), own `npm ci` (site/node_modules
  untouched), `npm run build` (tsc 0 errors, dist 360 MB, 16,836 files), `vite preview --port 5193`. f6ee272 the same
  way in a second scratch folder (same lockfile, same frozen data; site_data.py unchanged by it), port 5194. The
  builder's 5178 / 5179 left alone. Smoke tests through a scratch copy of playwright.config.ts pointed at the scratch
  port (Edge): **46 / 46** on 0d5b62a (work/site/review_cp3/smoke.log), **48 / 48** on f6ee272 (smoke_f6ee272.log).
  `git clone` checked out at 0d5b62a and at f6ee272: `tools/ci_checks.py` **OK** both (yaml 856, python 41, links 22
  files, photos 9 / 77, leaks 1752 files, names).
- Browsers: headless Edge (Playwright, scripts in the scratchpad) for screenshots, real-mouse drags, touch, clicks at
  computed positions; the Browser pane (real GPU) for contexts and timing. Evidence: work/site/review_cp3/.
- cp2 must-fix: M1 (real mouse, Nano Layers): rotation slider 6 full sweeps (480 moves), opacity slider 6 sweeps,
  swipe line 6 sweeps (370 moves): 0 context warnings, all three deck canvases alive, a pick still works
  (M1_after_slider_drags_layers.png). M2: ci_checks OK, the review files are tracked.
- cp2 should-fix: S1 a 40-move pan on Mosaic with GND selected: 0 long tasks (as with no net); S2 one even red per layer,
  no darker joints / arrows (S2_nano_fcu_render_z120_U7.png, S2_nano_fcu_both_z120_U7.png); S3 "D+" (no `_1`), `~{OE}`
  shown with an overline (S6 / S7 shots; data: no `_<pad>` suffix left except the connectors' real "Pin_n" names); S4
  phone: the panel right after the viewer (top 776 px in an 844 px window, S4_mobile_after_tap*.png); S5 F.Fab draws
  KiCad's F.Fab (only "J1" + outline on Nano: S5_nano_ffab.png); S6 the selected pin row light yellow and readable
  (S6_U7_pin1_light.png); S7 SCLK on In3.Cu at fit: white with a dark edge over the dimmed photo
  (S7_nano_SCLK_in3_fit.png), GND readable (S7_nano_GND_fcu_fit.png); S8 third-party-licences.md built (21.6 kB),
  served (200, text/markdown), linked from About, deck.gl family credited (gaps: S6 below); S9 centre luminance top /
  bottom: Nano 104 / 71 (cp2 101 / 54), photo skin 126 / 79, S304_Nano_27FPS 46 / 66 (S9_*.png). N2 (Layers search
  says "Nothing ... matches") and N3 (a click on U7's body selects U7) done.
- Schematic (Nano, 5 sheets): schematic.json's 302 pins vs `kicad-cli sch export netlist` of a scratch copy of the
  project: 298 equal, 4 unconnected, 0 mismatches. Clicks at the pins' computed screen positions: U7.1 -> USB_DM_CONN,
  U2.E4 -> VDD, R1.1 -> GND, U2.E3 -> VBUS: all four equal KiCad's IPC-D-356 (boardview/Nano_PCB5070_REV_8.d356); the
  net's wires / pins / labels marked on the sheet (17 pin marks for VDD on Power). Crisp at fit / z 12 / z 30 (C05-C07);
  pan at the pane's frame cap (31 ms) at fit, z 8 and z 30 (real GPU); phone: tap a pin -> part + net, pinch zooms
  (C08, C09); search "SWCLK" -> 3 hits, a hit opens its sheet zoomed in (C04); sheet buttons; schematic net -> "in
  Layers" (X01) and part -> "in 3D" (X02) work; 3D -> schematic / Layers (f6ee272) work, a bottom part opens Layers in
  the bottom view (X03).
- Stack (f6ee272): planes top -> bottom F.SilkS, F.Mask, F.Cu, In1-In4, B.Cu, B.Mask, B.SilkS (Nano, Mosaic;
  S304_Nano_27FPS has no F.SilkS art), vias as columns between their span's planes, KiCad colours or photos
  (T_*_stack*.png), per-layer photo buttons: `sp=In1.Cu,B.Cu`, all -> `sp=1`, all minus one -> a list, kept on reload
  (T3_s304n_stack_photo_In1_BCu.png); a click on copper -> its net white on the planes (T_Nano_stack_net_click.png).
  Orbit renders at the pane's cap. Slider and framing: M1, S3.
- Pairs: all five load, 24 rows each; every row's two pins are on one net of the pair's netlist
  (output/pairs/*/check/netlist.xml) except S304_Nano_27FPS P3.12 / J3.14 (FPA_EN / unconnected), which the page lists
  under "Contacts that do not join" with its note. A row click selects the pin on both minis with its net on each, the
  connector part and the net in the pair schematic (P02, P03); row 12 shows "J3.14: no net"; 390 px fine (P02_*_390).
- Regressions (f6ee272, desktop 1440 x 900 and 390 x 844): home, overview, 3D, stack, Layers, Boardview, schematic,
  downloads, pair, About, sensor schematic / Layers: no console error or warning on any (R_*.png); only the stack page
  is wider than the phone (S4).
- Sizes: dist 360 MB (1 GB Pages limit, 600 MB check budget). First load, gzip estimate (text gzipped, AVIF / GLB as
  is): home 0.77 MB, overview 0.85, 3D (Nano) 2.24, stack 1.30 (with photos 3.42), Layers (Compact_Pro) 1.66,
  schematic 0.25-0.34, pair 1.69-1.75 MB. JS gzip: index 73.6 kB, Layers 244, OrbitControls (three) 154, Model3D 26,
  Board 8.8, Schematic 4.0, Stack3D 3.6, Pair 2.0, BoardMini 1.9.
- Leaks: `git grep` over site/, tools/site_*.py, boardview_page.html, docs/SITE.md, schematic/reviews, .github at
  f6ee272: no local path, user folder or e-mail (one hit: ci_setup.md's rule text with `<name>` placeholders); the
  built dist neither (no "Users", "AppData", e-mail; the licences file has no e-mail). About: photo credit with the
  owner's name and CC-BY-SA-4.0 (also on every photo view), the KiCad library credit with its exception, CERN-OHL-S-2.0
  / CC-BY-SA-4.0 / MIT, the licences link.

## Findings

### Must-fix

**M1. The stack's "pull apart" slider repaints every plane on every step: ~0.56 s per step on a real GPU.**
`Stack3D.tsx`: `useEffect(() => api.current?.update(ex, net, photosKey), [ex, net, photosKey, board])` and `update`
runs `place(ex)` AND `paint(net, photos)`; `paint` draws each plane anew on a 2048 px canvas (every zone, pad, track,
via of the layer) and uploads a new texture. Measured in the Browser pane (real GPU, Nano, 30 slider input events):
559 ms median per step, p90 614 ms, max 625 ms (idle frame 31 ms = the pane's cap); headless: 60 real-mouse moves took
25 s. Dragging the slider - the stack's main control - is a ~2 fps slide show on a laptop, worse on phones, and every
step allocates ten new 5-15 MB canvases (iOS Safari has a total canvas-memory cap). SITE.md 4 asks >= 30 fps for the
stack. Fix: split the effect: `[ex]` -> `place(ex)` only (move the planes and via columns); `[net, photosKey, board]`
-> `paint(...)`. Optional: a 1024 px plane texture on phones.

**M2. A click in the schematic can jump to another sheet.** `Schematic.tsx` shows `sheet` from the URL, else
`sheetOf()` = the sheet of the FIRST unit of the selected part, else the sheet with the most items of the selected
net. The clicks (pin / wire / label / symbol) set `part` / `net` but not `sheet`, so whenever the URL has no `sheet`
(arrival from Layers or 3D "in the schematic", a part deep link, a pair row: `pick()` even sets `sheet: null`) the
view moves away from the sheet the visitor clicked on, with the old camera:
- Nano, `schematic?part=U7` (USB sheet), click U2's pin E3 (unit 4, on the USB sheet) -> the Power sheet (U2's unit 1),
  "1 wires and 1 pins on this sheet", the pin table of unit 1 without E3 (C02_sch_click_U2_pin_on_usb_sheet.png). U2
  (the MCU, the largest symbol) has 7 units on 4 sheets.
- Pair S304_Nano_27FPS + Nano, click join row 2, then a GND wire on the connector sheet (2) -> sheet 6.
Fix: every click handler writes the sheet it was made on: `setQuery({ sheet: sheet.n, part, net, pin })` (and the
wire / label / symbol branches the same); `sheetOf()` for a part with several units: prefer the unit that has the
URL's `pin` (or the current sheet if the part has a unit there). Then the Layers / 3D links can also pass the pin
(S2).

### Should-fix

**S1. Leaving a viewer does not release its WebGL context: tab / board switches still print "Too many active WebGL
contexts".** cp2 M1 (contexts per render) is fixed, but each Layers mount creates three deck.gl contexts and each 3D /
stack mount one, and none is released on unmount: luma.gl's `destroy()` (called by `Deck.finalize()`) documents that it
cannot free the context, and `renderer.dispose()` in Model3D / Stack3D does not lose it either. Measured: headless,
14 Layers mounts -> 29 warnings, 14 3D mounts -> 5; 72 mixed switches -> 70; real GPU (Browser pane) 48 viewer
mounts -> 42 warnings. The viewer on screen stayed alive in every run (the browser drops the oldest, dead contexts),
so a visitor sees nothing broken, but the console fills after ~5 Layers visits and the dead contexts' drawing buffers
stay allocated until dropped. Fix: Layers unmount: take `deck.device?.handle` (the WebGL2 context) before `finalize()`,
then `gl.getExtension("WEBGL_lose_context")?.loseContext()`; Model3D / Stack3D: `renderer.forceContextLoss()` after
`renderer.dispose()`. Extend the 150-step smoke test: 10 Layers <-> overview switches, no "Too many active" message.

**S2. Cross-probing back to the schematic is incomplete.** (a) The Layers net panel has no "in the schematic" link
(only the text "in the schematic: <names>"), though the schematic takes `net=` (its smoke test uses it) and SITE.md 4
says every named net cross-probes both ways; the schematic net panel likewise has "in Layers" but no "in 3D"
(`3d?stack=1&net=`). (b) The Layers part link drops the selected pin: `layers?part=U2&pin=A8&net=SCLK` -> "in the
schematic" = `schematic?part=U2` -> the Power sheet (U2's unit 1), not the MCU unit with A8 / SCLK (X04). Fix: net
block `<a href={boardHref(m.id, "schematic", { net: netName })}>in the schematic</a>`; the part link adds `pin` and
`net` when a pin is selected, and the schematic opens the unit holding that pin (M2's fix).

**S3. The stack's default camera does not fit the stack.** The camera sits at a fixed `size * (0.55, 0.85, 1.05)`
whatever the stack's height and the viewer's aspect: at 1440 x 900 the lower planes of Nano run off the bottom
(T2_Nano_stack_1440x900_full.png: B.Mask / B.SilkS cut), at 1280 x 720 S304_Nano_27FPS's B.SilkS is cut
(T2_S304_stack_1280x720_full.png), on a 390 px phone only the middle of Nano's stack shows, cut on all four sides
(T2_Nano_stack_390_full.png, R_stack_390.png). Fix: fit the camera distance to the bounding sphere of the planes
(bw, bh, total stack height at the current `ex`), with the horizontal fov when the viewer is portrait.

**S4. Phones: the stack's new per-layer photo buttons make the page 570 px wide (f6ee272).** At 390 x 844 the row
of 10 buttons (F.SilkS ... B.SilkS) does not wrap; the document scrolls sideways (scrollWidth 570 on Compact_Pro and
Nano; every other page 390) (R_stack_390.png). Fix: `flex-wrap: wrap` on that `.seg` (or a scrolling row), as the
other toolbars.

**S5. The pair page does not link to the two boards at the joined pin.** A row selects the pin on both minis and in
the pair schematic, but neither mini links to its board: the only way out is the pair schematic's panel, which links
the sensor's connector ("P3 in Layers (S304_Nano_27FPS)", without pin / net) and never the main board's J3. Fix: in
each mini's bar an "in Layers" link: `boardHref(board, "layers", { part: conn, pin, net, side: "bottom" if B })` (and
"in the schematic").

**S6. third-party-licences.md is incomplete for what the bundles hold.** (a) The eight `@loaders.gl/*` and
`@math.gl/*` packages are listed with "(MIT)" and no text: their npm packages ship no licence file, so Vite had
nothing to copy, and MIT asks for the copyright and permission notice. (b) Model3D bundles three's
`examples/jsm/libs/meshopt_decoder.module.js` (meshoptimizer, MIT, its own copyright line: Arseny Kapoulkine); the
minifier dropped the header and the file lists only three.js's licence. Fix: a small hand-kept appendix (e.g.
site/content/third-party-extra.md, appended by the build) with the vis.gl MIT text for loaders.gl / math.gl and
meshoptimizer's MIT notice (without the e-mail, the copyright line suffices).

### Nice
- N1. "part outlines" draws nothing on 8 of 9 boards: geometry.json has courtyards only on Mosaic_PCB604_REV_B (48 of
  49 footprints; 0 on the others; pre-existing). Draw the footprint bbox when there is no courtyard, or hide the
  checkbox.
- N2. The open contact is listed under the table; row 12 itself only shows "no net". A small "open" tag on that row
  (title = the note) would tie them together.
- N3. Schematic search with no match says nothing (Layers does since cp2 N2).
- N4. The root sheet's hierarchical sheet boxes are not clickable (KiCad opens the sheet); the sheet list does it.
- N5. "1 wires and 1 pins" (plural); `IO_{2}` subscript markup shown raw in pin names (`~{WP}/IO_{2}`, pinName handles
  only `~{}`); the stack's help line names F.SilkS on boards without it.
- N6. The pair page loads both boards' art.json (~0.7 MB gzip of its 1.7 MB) though the minis draw copper only.
- N7. Not done from cp2 (SITE.md 26 says so): N1 Layers first load 1.66 MB on Compact_Pro (art.json unused by F.Cu),
  N4 (3D `cam` only at mount), N5.

### Checked and fine
Everything in Progress above; in short: cp2 M1, M2, S1-S9, N2, N3 fixed; schematic data = kicad-cli netlist, clicks =
IPC-D-356; crisp at every zoom, pan at frame cap, search, sheets, pinch / tap on phones; schematic <-> Layers / 3D links
for parts, schematic -> Layers for nets; stack order, vias, photos per layer (f6ee272) round-trip; 3D part panel links
(f6ee272); pair join rows = pair netlists, open contact documented; no console errors; 48 smoke tests; ci_checks OK;
360 MB; no leaks; attribution complete except S6.

## Notes for the coordinator
- Reviewed the committed states only: `git archive` of 0d5b62a and f6ee272 built in the scratchpad with their own
  `npm ci` and a frozen copy of the data; served on 5193 / 5194 (stopped at the end). Nothing in site/, tools/ or
  .claude/ touched; site/node_modules not linked or changed; the builder's servers left alone. Files written in the
  project: this report and work/site/review_cp3/ (screenshots, smoke logs).
- The frozen data predates 1e61480 (title blocks): its sheet SVGs still show the title line running past the frame
  (C07_sch_mcu_fit.png); CI rebuilds the data from the release, so this goes away with a release that includes it.
- In a local build the GitHub links use `tree/main/` (index.json `ref: "main"` without release assets) while the
  repository's branch is `master`; in CI `ref` is the tag, so the deployed site is fine.
- If SITE.md links this file, commit it in the same commit (cp2 M2).
