# Site review, checkpoint 4 (b820dd9, tag v1.1.0: the review of checkpoint 3 applied) - independent reviewer

**Verdict: the site code is OK (every cp3 finding fixed), but v1.1.0 is NOT deployed: 1 must-fix (CI).**

**Must-fix M1 (new): the v1.1.0 Pages run failed at its smoke step, so nothing was deployed** (run 49222097674:
fetch / data / attach OK, web **failure**, deploy skipped; https://yrambler2001.github.io/seek-thermal-pcb-redraw/
still 404 at 06:40 UTC). 53 / 56 passed on GitHub's runner; 3 Layers tests ran into the 5 s `expect` timeout:
"layers B: a net deep link selects it" (desktop + mobile: Mosaic `net=GND`, no `.lv-sel h3` within 5 s) and
"layers B: clicking a pad picks its net (orientation '')" (mobile: part not C26 within 5 s). Not a site bug: the
runner renders WebGL in software and ran 4-7x slower than here (e.g. "search a part" 1.1 s here, 4.2-6.0 s there); here
all 56 pass, and with SwiftShader + 4-6x CPU throttling the Mosaic GND panel needs 4.3-5.3 s (ci_like_swiftshader_cpu*.json),
right at the limit. Fix: `expect: { timeout: process.env.CI ? 30_000 : 5_000 }` in site/playwright.config.ts (perhaps
also `workers: process.env.CI ? 1 : undefined`), and wait for `__layers.ready` in the net deep-link test; then run
pages by hand (workflow_dispatch, tag `v1.1.0`, `site_ref` = the fix commit) - no new release needed. The live pass
below could not be done; it is owed once Pages has deployed.

Every cp3 finding is fixed in b820dd9:

| cp3 | finding | verdict | evidence (work/site/review_cp4/) |
|---|---|---|---|
| M1 | stack slider repainted every plane per step (0.56 s / step) | **fixed**: 62.8 ms per step = 2 frames at the pane's 31 ms cap, 0 plane repaints, no long task (real GPU) | realgpu_browser_pane.json, headless_m1h_s1h.json, M1_*.png / .jpg |
| M2 | schematic clicks jumped sheets | **fixed**: U2.E3 on the USB sheet stays on USB with unit D's pin table; the pair GND wire stays on sheet 2 | headless_m2a_m2b.json, M2a_*.png, M2b_*.png |
| S1 | WebGL contexts not released | **fixed**: 0 "Too many active WebGL contexts" over 70 switches / 39 viewer mounts (real GPU), 42 / 26 and 61 rapid ones (headless); a positive control proves only the 3 live contexts were left | realgpu_browser_pane.json, headless_m1h_s1h.json, headless_extra.json, S1_*.png |
| S2 | no links back to the schematic | **fixed**: Layers net -> schematic / 3D stack, Layers part link carries pin + net and opens U2's unit with A8 (Camera sheet), schematic net -> stack | headless_s2_s5_s6.json, S2_*.png |
| S3 | stack framing | **fixed**: whole stack in view for 4 boards x 1440x900 / 1280x720 / 390x844 (no plane on any viewer edge) | S3_*.png |
| S4 | phone width of the photo buttons | **fixed**: they wrap; scrollWidth 390 on all four stack pages and every other page | S4_*.png, headless_s34_reg.json |
| S5 | pair previews link to both boards | **fixed**: each mini has "in Layers" / "in the schematic" at the joined pin + net (+ side / layer); all four arrive with the pin selected | S5_*.png |
| S6 | licence texts | **fixed**: vis.gl MIT text for @loaders.gl / @math.gl and meshoptimizer's MIT (Arseny Kapoulkine) appended, no e-mail | headless_s2_s5_s6.json |

Smoke tests **56 / 56**; `tools/ci_checks.py` **OK** (clean clone at b820dd9); no console error or warning on any page at 1440 x 900
and 390 x 844; no horizontal scroll at 390; dist 360 MB (16,836 files). A / B against a build of f6ee272 (the cp3
state) with the same scripts reproduces M1 (539 ms / step), M2 (both jumps) and S1 (23 warnings) there.

## Plan
1. Read site_review_cp3.md and docs/SITE.md 27; the b820dd9 diff (site/src, tests, vite.config.ts).
2. Scratch build of `git archive b820dd9` (site tools docs .github schematic/reviews) in the scratchpad, work/site/data
   copied (frozen: newest file 05:47:08 < commit 06:28:13), own `npm ci`, `npm run build`, `vite preview` on 5196.
3. Each cp3 finding: reproduce the original scenario, confirm fixed, evidence into work/site/review_cp4/.
4. Smoke tests, ci_checks.py, console, regressions at desktop and 390 px.
5. The live site once Pages has deployed v1.1.0: load times, 404s, console. (Not possible: the Pages run failed, see CI.)

## Progress (all done)
- Scratch: `git archive b820dd9 ... | tar -x` into the scratchpad, `npm ci` (93 packages; site/node_modules untouched,
  nothing linked), `npm run build` (tsc 0 errors; dist 360 MB, 16,836 files), `vite preview --port 5196 --strictPort`
  (the builder's 5178 left alone). Smoke tests through a scratch copy of playwright.config.ts pointed at 5196, Edge
  (PW_CHANNEL=msedge): **56 passed** (smoke.log). `git clone` at b820dd9: `python tools/ci_checks.py` **OK** (yaml 856,
  python 41, links 22 files, photos 9 / 77, leaks 1753 files, names).
- Browsers: headless Edge (Playwright scripts in the scratchpad) for clicks at computed positions, real-mouse drags,
  screenshots; the Claude Browser pane (ANGLE / NVIDIA RTX 3080, D3D11) for real-GPU timing and contexts.

### M1 (stack slider)
- Real GPU, Nano stack, 30 slider steps (value + input event), time to the second animation frame after each step:
  **median 62.8 ms, p90 64.2, max 64.8** (idle frame 31 ms, the pane's cap: each step costs exactly the two frames
  waited for), no long task, `__stack.paints` unchanged (cp3: median 559 ms, p90 614, max 625). With photos on every
  plane and a net (`sp=1&net=SCLK`): median 62.5 ms, 0 repaints; the net / photo change itself repaints once (1 paint),
  so painting still follows net and photos.
- A/B with the same script in the same pane on a scratch build of f6ee272 (the cp3 state, same frozen data): median
  538.9 ms, p90 596.4, max 621.9 - the method reproduces cp3's 0.56 s, so the 62.8 ms is the fix.
- Phone (pane's mobile preset 375 x 812, dpr 2, reloaded so the planes are 1024 px; Compact_Pro): median 62.3 ms,
  0 repaints, scrollWidth 375.
- Headless, real mouse: 62 moves over the slider in 2.0 s (32 ms / move; cp3: 60 moves in 25 s), 0 repaints.
- Note: the camera is fitted once at arrival (at the arrival's spread); dragging the slider to 97-100 spreads the
  stack past the top and bottom of the view (M1_realgpu_stack_ex97_photos_SCLK.jpg). Wheel-zoom brings it back; fine.

### M2 (schematic sheet jumps)
- Nano `schematic?part=U7` (USB sheet), click U2's pin E3 (unit D, on the USB sheet; the camera put on the pin with
  `z/cx/cy` only, no `sheet`, as the smoke test does): URL `sheet=3&part=U2&net=VBUS&pin=E3`, the view stays on USB,
  zooms to unit D, panel "U2 LPC4330" with unit D's pin table (E3 USB0_VBUS ... F2), "Net VBUS: 6 wires and 4 pins on
  this sheet" (cp3: Power sheet, unit A's table without E3) (M2a_before_*.png, M2a_after_click_U2_E3_stays_usb.png).
- Pair S304_Nano_27FPS + Nano: row 2 -> sheet 2 "Connector" (`part=S_P3&pin=2&net=GND`); a click on a GND wire there
  (53.34,55.88 - 27.94,55.88, 8 mm from any pin / label): `sheet=2&net=GND`, still sheet 2, "6 wires and 4 pins on this
  sheet" (cp3: jumped to sheet 6) (M2b_*.png). GND is on sheets 2, 3, 5-8, so the old "most items" rule would have moved.
- A/B, the same script on the f6ee272 build: U2.E3 -> sheet 1 (Power), E3 not in the table; the GND wire -> sheet 6
  (ab_f6ee272/M2*_OLD_*.png, ab_f6ee272/headless_m2a_m2b.json): both cases reproduce, both are fixed in b820dd9.

### S1 (WebGL contexts)
- Real GPU (Browser pane): 70 hash switches over Nano / Mosaic / Compact_Pro / S304_Nano_27FPS x Layers / overview /
  3D / stack / schematic plus 15 Layers <-> overview round trips: 39 viewer mounts (27 Layers = 81 deck contexts),
  **0 "Too many active WebGL contexts"**, the last Layers' three contexts alive. Positive control: 20 extra webgl2
  contexts made in the page afterwards gave exactly 7 warnings (3 + 20 - 16): only the live viewer's 3 contexts were
  still active (cp3: 48 mounts -> 42 warnings).
- Headless: 42 switches / 26 viewer mounts -> 0 warnings, contexts alive, Layers and 3D draw afterwards
  (S1_headless_after_40_switches_*.png); 61 rapid switches 40-280 ms apart (viewers left before they finish loading)
  -> 0 warnings, 0 errors, the next Layers alive (S1_rapid_switches_then_layers.png).
- A/B, the same 42 switches on the f6ee272 build: 23 warnings (ab_f6ee272/headless_s1h.json).

### S2 (links back)
- `layers?part=U2&pin=A8&net=SCLK`: net block "in the schematic" (`schematic?net=SCLK`) and "in the 3D layer stack"
  (`3d?stack=1&net=SCLK`); part block "in the schematic" = `schematic?part=U2&pin=A8&net=SCLK` -> the Camera sheet
  (sheet 4, the unit holding A8; cp3 X04: Power), its pin table has A8, SCLK marked (S2_layers_to_schematic_U2_A8.png).
- The schematic net panel: "in Layers · in the 3D layer stack"; the stack link opens `3d?stack=1&net=SCLK` with the net
  shown (S2_schematic_net_to_stack_SCLK.png).

### S3 / S4 (stack framing, phone width)
- Nano, S304_Nano_27FPS, Compact_Pro, Mosaic at 1440 x 900, 1280 x 720, 390 x 844: the whole stack in the viewer in all
  12 shots; a pixel check of 3 px bands along the four viewer edges finds no plane there (S3_*.png). At 1440 x 900 the
  stack fills about a third of the viewer's width (bounding-sphere fit in a wide viewer); fine.
- 390 x 844: the ten photo buttons wrap to two rows; `scrollWidth` 390 on all four stack pages (S4_*_stack_390_page.png).

### S5 (pair previews)
- Pair S304_Nano_27FPS + Nano, row 6: sensor mini "in Layers" `S304_Nano_27FPS/layers?part=P3&pin=6&net=SCLK&l=B.Cu&side=bottom`,
  "in the schematic" `...schematic?part=P3&pin=6&net=SCLK`; main mini the same for J3.20. All four arrive with the pin
  selected (Layers: pin row "6 Pin_6 SCLK" / "20 Pin_20 SCLK"; schematic: the connector's sheet with SCLK)
  (S5_pair_row6_minis_links.png, S5_mini*_*.png). The minis still draw copper without art.json (N6 done).

### S6 (licences)
- third-party-licences.md (24.1 kB, 200, text/markdown) ends with "Licence texts not shipped by the packages": the vis.gl
  MIT text (Copyright Vis.gl contributors) for the eight @loaders.gl / @math.gl packages and meshoptimizer's MIT notice
  (Copyright (c) 2016-2026 Arseny Kapoulkine), no e-mail address anywhere in the file.

### cp3 nice-to-haves (done as SITE.md 27 says)
"part outlines" only on Mosaic (0 on Nano); row 12 of S304_Nano_27FPS + Nano tagged "open" with the note as title;
schematic search "zzqx" -> "No text on the sheets matches"; "1 wire and 1 pin"; U5's `~{WP}/IO_{2}` shown as W̅P̅/IO₂;
the stack's help line lists the board's own planes (headless_extra.json, N5_pin_markup_panel.png).

### Regressions
Home, overview, 3D, stack, Layers, Boardview, schematic, downloads, pair, About, sensor schematic, sensor Layers at
1440 x 900 and 390 x 844: no console error / warning, no HTTP error, no horizontal scroll (R_*.png, R_contact_desk.png,
R_contact_390.png, headless_s34_reg.json). Smoke 56 / 56.

### CI (the v1.1.0 release and Pages runs)
- checks (master, v1.1.0) success; release v1.1.0 success (18 m 50 s, 05:28-05:47 UTC); pages run 49222097674
  (workflow_run, 05:47): fetch OK, data OK (44 min), attach OK, **web failed at "Smoke test (Playwright, Chromium)"**,
  deploy skipped (ci_pages_49222097674_jobs.txt, ci_pages_49222097674_smoke.txt).
- The three failures are timeouts (each test failed at 5.2 s or after its 5 s poll), on the two Layers tests that run
  early, while the other worker ran heavy 3D tests ("3D: the board surface choice" took 17.7 s there). The pad-click test
  passed there on desktop (all three orientations) and on mobile for the other two, and every new cp3 test passed there
  (contexts, slider, unit pin, pair links): the CI data works, and the S1 fix also holds in software GL.
- Reproduction here: headless Edge with `--use-angle=swiftshader` and CDP CPU throttling: Mosaic `layers?l=F.Cu&net=GND`
  -> "Net GND" after 4.3 / 5.0 s (4x; desktop / Pixel 7) and 5.3 / 5.2 s (6x); the C26 pick 1.9-2.3 s
  (ci_like_swiftshader_cpu4.json, _cpu6.json). Real visitors have a GPU (here: 1.4 s for the whole test).

### Live site
Not checked: nothing deployed (404). Owed after the must-fix and a manual pages run. The script for it is ready
(work/site/review_cp4/scripts/live.cjs: cold-cache time to ready, bytes, HTTP >= 400, console, 13 pages x desktop / 390);
its run against the local build (local_loads.txt): every page ready, 0 HTTP errors, 0 console errors / warnings, first loads (uncompressed
local server) home 0.78 MB, 3D 2.3, stack 4.9, Layers (Compact_Pro) 5.0, schematic 1.1, pair 4.1 MB.

## Findings

### Must-fix
- M1. The v1.1.0 Pages deploy failed on smoke-test timeouts in CI (see the verdict and "CI"). Raise the CI expect
  timeout (and/or one worker), wait for `__layers.ready` in "a net deep link", re-run pages with `site_ref`.

### Should-fix
None.

### Nice (optional, none blocks the release)
- N1. The schematic pin table clips long net names at the panel's right edge (e.g. U2 unit D: `/USB/USB0_DM`,
  `unconnected-(U2D-USB0_ID-PadF1)`); now more visible because the clicked unit's table is shown
  (M2a_after_click_U2_E3_stays_usb.png). `overflow-wrap: anywhere` on that column.
- N2. The stack camera is fitted only at arrival; at the slider's far end the stack leaves the view (M1 note).

## Notes for the coordinator
- Reviewed the committed state only: `git archive b820dd9` built in the scratchpad with its own `npm ci` and a frozen
  copy of work/site/data; served on 5196 (and f6ee272 for the A / B on 5197), both stopped at the end. Nothing in
  site/, tools/ or .claude/ touched; site/node_modules not linked or changed; nothing committed, pushed or tagged; no
  workflow started. Files written in the project: this report (untracked) and work/site/review_cp4/.
- After the must-fix and a manual pages run, a short live pass is still owed (load times from Pages, 404s for data /
  tiles / GLB, console); the script is work/site/review_cp4/scripts/live.cjs (BASE defaults to the Pages URL; it needs a Playwright install, e.g. a scratch `npm ci` of site/).
