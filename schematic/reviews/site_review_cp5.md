# Site review, checkpoint 5 (ddb26c0, 76d7010, 1bbd92d + 7cfc085: leftovers, layout, 3D looks) - independent reviewer

**Verdict: NOT ready to deploy as it is: 1 must-fix, and it is in the tests, not in the site.** Under software WebGL
(SwiftShader, which is how GitHub's runner draws), the new smoke test "3D: the axis legend ..." failed 4 of 4 times.
It is a timing race: it passed when the CPU was also throttled 4x. If it fails on GitHub, the pages `web` job stops at
its smoke step and deploys nothing, as happened with v1.1.0 (cp4 M1). The fix is one line: poll for `cam` instead of
a fixed 600 ms wait. I checked the fix: 3 of 3 passed under SwiftShader.

Everything the owner asked for in SITE.md 28-30 works on the build of 7cfc085, at 1920 / 1440 / 390 px, in dark and
light:
- the default looks: the fixed Blue / Green sets on all nine boards;
- the Customise drawer, reset, the copy link round trip and "apply to every board";
- unlit photos, free rotation past the pole, the axis legend, the board-centre pivot, no drift;
- full screen with the API and with the fallback;
- collapsible panels that re-fit;
- the theme switch, which the boardview page follows;
- no page scroll on the Boardview tab;
- the new keys: Space, 0, F, `/` and Esc.

The deep links and Downloads lists match the live v1.1.0 site. WebGL contexts are released (0 warnings over 114 tab
switches). The CI container step works: Pillow writes the lossless WebP class maps, and `--check` passes.

There are 4 should-fixes:
- the old look's maps are also downloaded on desktop;
- a stray `cam` lands in the next tab's URL;
- the phone sheet hides the board;
- a visited link overwrites "apply to every board".

The 3D first load is now 2-3x bigger (N1).

Checked commits: ddb26c0, 76d7010, 1bbd92d, and the owner's follow-up 7cfc085 (fixed Blue / Green palettes, which
landed during the review). All four are local, not pushed. Function checks ran on scratch builds of 1bbd92d and then
7cfc085. Both builds used the same frozen data, because 7cfc085 changes no data.

## Must-fix

### M1. The axis-legend smoke test fails under software WebGL, so the Pages deploy would fail

**Reproduce:** run the test with `CI=1` and Chromium forced to SwiftShader (`--use-angle=swiftshader --use-gl=angle
--enable-unsafe-swiftshader --disable-gpu`; renderer "SwiftShader Device (Subzero)", as on GitHub's runner). Config:
work/site/review_cp5/smoke/playwright.swiftshader.config.ts.

**Result:**
- **87 passed, 1 failed**: "3D: the axis legend turns with the camera; clicking Z looks straight down, X from the
  right" failed on the first run and on its retry, at `expect((await site(page)).cam?.split(",").length).toBe(9)`
  (received `undefined`).
- `--repeat-each 3 --retries 0`: **3 of 3 failed**.
- With the GPU, all 88 pass, with and without `CI=1`.

**Cause (timing, not a site bug):**
- SwiftShader frames take 300-650 ms.
- The legend click's 380 ms animation ends ("settled") 1.20 s after the click.
- The camera's 400 ms save timer then writes `cam` at 1.79 s, about 0.59 s after settled.
- The test reads the URL a fixed 600 ms after settled, so it is just too early.
- The GPU timings are settled 0.44 s, `cam` 0.82 s.
- Evidence: swiftshader_axis.json, smoke/smoke_7cfc085_ci_swiftshader.log.
- GitHub's 4-vCPU runner is slower than this machine (cp4 measured 4-7x on Layers), so it fails there too.

**Fix:** in site/tests/smoke.spec.ts, replace the line after `await page.waitForTimeout(600);` with
`await expect.poll(async () => (await site(page)).cam?.split(",").length).toBe(9);`.

I checked this fix in a scratch copy of the tests: under SwiftShader it passed **3 of 3** (12.5-14.8 s each). Then
rerun the smoke tests under SwiftShader (the config above) before starting pages.

**Why this is a must-fix although it can pass:** the race depends on how frame time compares with the two timers.
With SwiftShader **and** the CPU throttled 4x, the whole suite passed: 88 passed, 0 failed, 0 flaky (the axis test
took 16 s). With SwiftShader alone it failed 4 of 4. GitHub's runner may land on either side, and a failure there
blocks the deploy. No other test failed or went flaky in either CI-like run.

## Should-fix

### S1. Desktop 3D downloads the old look's six maps, which production never shows

**Reproduce:** open any board's 3D tab at 1440 x 900 or wider and watch the network.

**Result:** before the class maps, the site requests `skin/F_color_4096.avif`, `F_orm.avif`, `F_height.avif` and the
same three for B. That is 0.29-0.60 MB on every board (Mosaic 0.60 MB), and they are decoded too. Evidence:
f3d_boards_7cfc085.json `skinFirstLoad`; misc.json `desktopSkinTimeline`. All nine boards do this. Phones do not,
because the "Load the 3D model" gate delays the effect.

`data-ready` is also set from that stale request (811 ms) before the 3D render's maps are in (853 ms). Tests that
wait for it can read a board without its maps.

**Cause:** on mount, the `skin` effect calls `api.skin("render")` while `look` is still null, so `setSkin` takes the
old-look path and runs `makeSkin("old")`.

**Fix:** in `setSkin`, only remember `curSkin` until the model is `loaded`, or parse the look before the first call.
Set `data-ready` only from the request that is applied.

### S2. A stray `cam` is written into the next tab's URL

**Reproduce:** in 3D, drag (or turn the wheel), then click "Layers" (or "Schematic") within about 0.4 s.

**Result:** the URL becomes `#/b/Mosaic_PCB604_REV_B/layers?cam=-35.70,3.97,...` (or `.../schematic?cam=...`).
Evidence: f3d_ui.json `stray_cam_*`. It also lands in shared links. If the next route is another board's 3D, that
board would take the old board's camera.

**Cause:** these timers survive the viewer's cleanup:
- `saveCam`'s 400 ms timer;
- TurnControls' 150 ms wheel "end" timer.

The drag case is old (v1.1.0 had the same timer). The wheel case is new.

**Fix:** in the cleanup, `window.clearTimeout(camTimer)`; in `TurnControls.dispose()`, clear `wheelTimer`. Or check
`disposed` inside the timer.

### S3. On phones the Customise sheet hides the board

**Reproduce:** at 390 x 844 (dark or light), open 3D, load the model, then open Customise.

**Result:**
- The view runs from y 260 and is 584 px tall.
- The sheet starts at y 424, covering 72 % of the view.
- The model sits at the view's centre (y 552), under the sheet.

So every change is made blind unless the user pans with two fingers. Evidence: S_3d_p390_dark_drawer.png,
S_3d_p390_light_drawer.png, f3d_ui2.json `layout_p390_*`.

**Fix:** use a lower sheet (about 40 %), and/or frame the board in the free top part while the sheet is open
(camera view offset).

### S4. A visited link replaces the look kept by "apply to every board"

**Reproduce:**
1. Turn on "apply to every board" with `look=L1-PB-E1`.
2. Open a link `#/b/Mosaic_PCB604_REV_B/3d?look=L3-P3-E0`.

**Result:** localStorage now holds `L3-P3-E0`, and S304_18FPS shows `L3-P3-E0-...` (misc.json `everyBoard`).

SITE.md 30 says the kept look is "used where the URL has none". A link someone sends should not change the device's
setting.

**Cause:** the effect after `lookAll` in Model3D.tsx copies any usable URL `look` into localStorage while the switch
is on.

**Fix:** update the kept look only from the drawer's own changes (in `write()` when "every board" is on).

## Nice (none blocks the deploy)

- **N1. The 3D first load is 2-3x bigger.**
  - At 1440 x 900 or wider the view loads both 4096 lossless class maps (Mosaic 1.19 + 1.06 MB, Nano 0.82 + 0.67 MB).
  - The table below has the numbers. Time until the network is idle at 20 Mbit/s: Mosaic 1.7 -> 3.0 s, Nano
    1.6 -> 2.7 s, S304_Nano_27FPS 1.4 -> 1.9 s (throttled.json).
  - The board shows KiCad's own faces until the maps arrive.
  - Options: 2048 first and 4096 when zoomed in, or 4096 only above about 2000 device px.
- **N2. The old look's AVIFs are still deployed.** They are 5.2 MB in 72 files. Once S1 is fixed nothing in
  production loads them (they serve the dev site's `look=current` only), so they could be left out of the Pages data.
- **N3. `window.__m3d` keeps the last 3D viewer alive.**
  - It is new in production. Its closures keep the last viewer's whole scope alive after leaving the tab: the scene,
    the textures, and the class maps' ImageBitmaps (about 120 MB decoded at 4096).
  - Evidence: f3d_ui.json; `__m3d.cameraState()` still answers on the schematic page.
  - The ImageBitmaps are never `close()`d.
  - The retention is bounded (one viewer): the heap stays flat over 24 3D mounts (leak_local.json).
  - Fix: `delete window.__m3d` in the cleanup, and `bmp.close()` when a class-map texture is disposed.
- **N4. `role="img"` wraps interactive controls.**
  - `.m3d-view` (3D and the layer stack) has `role="img"` and now holds the Customise drawer, the full-screen button
    and the in-full-screen Customise button, besides the part card.
  - ARIA makes an img's children presentational. Chromium still exposes them (a11y_3d.json); other browsers and
    screen readers may not.
  - Fix: `role="region"` with the label on the box, and `role="img"` + `aria-label` on the canvas.
- **N5. Customise works before the phone gate.** On phones it opens before "Load the 3D model" and shows #808080
  placeholders (M_phone_customise_before_load.png). Show the button once the model is in.
- **N6. The axis legend is a canvas with no keyboard access.** The top / bottom / angled buttons cover only two of
  the six views.
- **N7. The loading message vanishes too early.** The GLB callback's `setStatus("")` clears "Loading the board
  surface..." at once, because the first `setSkin` is async. Nothing says the faces are still loading.
- **N8. F can throw on the standalone boardview page.** When the boardview page is opened on its own, `F` calls
  `(el.requestFullscreen || el.webkitRequestFullscreen).call(el)` even where both are missing (iPhone Safari with a
  keyboard: TypeError). The button is hidden there, but the key is not guarded.
- **N9. Layers leaks heap (old, not from these commits).** The Layers tab's JS heap grows about 4 MB per visit, on
  the live v1.1.0 site (1.4 -> 67 -> 85 -> 103 MB over 3 x 4 visits) as now (1.5 -> 37 -> 54 -> 71 MB). The other
  tabs stay flat.

## First-load bytes per board: live v1.1.0 (then) vs the 7cfc085 build (now)

How it was measured:
- Cold cache, headless Edge.
- Desktop is 1440 x 900 at dpr 1; phone is 390 x 844 at dpr 3, with the 3D gate clicked.
- "Then" is the bytes on the wire from Pages, which gzips its JSON.
- "Now" is the local build, with JSON / SVG / JS / CSS as gzip level 6 (what Pages sends); WebP / AVIF / GLB as they
  are.
- Both include the app's own chunks.
- Scripts: scripts/bytes.cjs, bytes_live_v110.json, bytes_local_1bbd92d.json. 7cfc085 changes no data and loads the
  same files.

| MB (wire) | Layers desktop | Layers phone | 3D desktop | 3D phone |
|---|---|---|---|---|
| Mosaic_PCB604_REV_B | 1.32 -> 0.82 | 1.51 -> 1.01 | 1.37 -> 4.54 | 1.36 -> 2.66 |
| Compact_PN_297_REV_2 | 1.46 -> 0.84 | 1.50 -> 0.88 | 1.33 -> 3.48 | 1.33 -> 2.39 |
| Compact_Pro_PN_714_REV_D | 1.67 -> 0.98 | 1.72 -> 1.02 | 1.27 -> 3.57 | 1.27 -> 2.43 |
| Nano_PCB5070_REV_8 | 1.47 -> 0.86 | 1.71 -> 1.10 | 1.34 -> 3.75 | 1.34 -> 2.45 |
| S206_32FPS | 0.76 -> 0.56 | 0.86 -> 0.66 | 0.87 -> 2.35 | 0.88 -> 1.39 |
| S206_8FPS | 0.69 -> 0.52 | 0.79 -> 0.62 | 0.87 -> 2.30 | 0.88 -> 1.40 |
| S304_18FPS | 0.78 -> 0.56 | 0.90 -> 0.68 | 0.90 -> 2.49 | 0.91 -> 1.54 |
| S304_9FPS | 0.67 -> 0.50 | 0.79 -> 0.62 | 0.87 -> 2.58 | 0.86 -> 1.52 |
| S304_Nano_27FPS | 0.59 -> 0.46 | 0.70 -> 0.57 | 0.77 -> 1.90 | 0.74 -> 1.21 |
| all nine | 9.40 -> 6.10 | 10.48 -> 7.16 | 9.58 -> 26.97 | 9.56 -> 16.99 |

Notes on the table:
- **Layers got lighter.** art.json is no longer loaded for the default F.Cu view (ddb26c0); decoded bytes on
  Compact_Pro went from 5.79 to 3.51 MB.
- **3D got heavier.** It is now the GLB plus two lossless class maps: 4096 on desktop (0.71-2.25 MB per board), 2048
  on phones (0.30-0.97 MB). On desktop it also carries the old look's 0.29-0.60 MB (S1); fixing S1 brings Mosaic from
  4.54 to about 3.94 MB.
- **The data folder:** 351.8 MB. The class maps are 16.1 MB (36 files; 11.3 MB of it the 4096 ones); the old look's
  AVIFs are 5.2 MB.

## CI container result (pages' data step, one board)

**OK.**

**Setup:**
- Image `kicad/kicad:10.0.8-full` (present, 7.54 GB), with `--memory 6g --memory-swap 6g --cpus 4`.
- A clone checked out at tag v1.1.0, plus `site/`, `tools/site_data.py`, `site_geometry.py` and
  `boardview_page.html` from 1bbd92d. This is exactly what a manual pages run with `site_ref` does. Only those two
  tools files changed since v1.1.0; 7cfc085 changes no tools.
- `sh tools/ci_setup.sh`, then the local v1.0.0 release zip unzipped as `PCB_OUTPUT_ROOT` (no v1.1.0 zip here).
- Command: `site_data.py --boards S304_Nano_27FPS --out ... --tag v1.1.0 --jobs 1 --check`.

**Results:**
- **Exit 0 in 346 s, "problems: 0"**; cgroup memory peak 3.26 GB.
- Libraries: Pillow 13.0.0 with WebP True and AVIF True; OpenCV 5.1.0; numpy 2.5.5.
- The class maps came out: `{F,B}_cls_{2048,4096}.webp`, WEBP RGBA, lossless, 1834 x 2048 and 3668 x 4096.
- board.json `skin` has `cls` for both faces, `palettes` (P1 / P2 / P3 + measured) and `family: blue`.
- Against the local Windows build: the same sizes; pixels differ by at most 1-2 levels in 0.001-0.002 % of the
  pixels (rounding in OpenCV builds).
- The skin step alone takes 39-55 s with a peak RSS of 1.6 GB. It draws at 2x 4096 for every board, so the peak is
  about the same per board. With `--jobs 4` on a 16 GB runner, that stays under the photo steps' earlier ~2.5 GB per
  board.

**Files:** work/site/review_cp5/ctest/ (run_cp5.sh, run_cp5.log, scratch/site_data.log, scratch/cls_check.txt).

## Tests and checks

| Check | Where / how | Result |
|---|---|---|
| Build | scratch `git archive` of 1bbd92d, then of 7cfc085; own `npm ci`; frozen data | tsc 0 errors, built (16 s) |
| Smoke tests, local settings (Edge) | 1bbd92d / 7cfc085 | **87 passed, 11 skipped / 88 passed, 12 skipped**, 0 failed |
| Smoke tests, `CI=1` (Edge, GPU) | 1bbd92d / 7cfc085 | **87 / 88 passed**, 0 failed, 0 flaky (2.5 min) |
| Smoke tests, `CI=1` + SwiftShader (as GitHub's runner) | 7cfc085 | **87 passed, 1 failed** (axis legend, first try and retry; 3 / 3 on repeat): M1 |
| Smoke tests, `CI=1` + SwiftShader + CPU 4x (a copy of the spec with a CDP throttle) | 7cfc085 | **88 passed, 12 skipped, 0 failed, 0 flaky** (11.7 min) |
| M1 fix (`expect.poll`), SwiftShader, `--repeat-each 3` | scratch copy of the spec | 3 / 3 passed |
| `tools/ci_checks.py` | main checkout at 7cfc085 | **OK** (yaml 856, python 41, links 22, photos 9 / 77, leaks 1761, names) |
| Pages data step in the KiCad container | S304_Nano_27FPS, `--check` | **OK**, problems 0, WebP class maps + palettes |
| 3D, nine boards: default look, palette, pivot, drift, errors | 3d_boards_b.cjs (7cfc085) | all OK; S1 on all nine |
| Drawer: changes, dot, reset, copy link round trip, every board | 3d_ui.cjs | OK; S4 |
| Photos unlit | smoke "photo surface" (render vs photo within 1.0 / 1.1 / 0.4 levels) + F3D_*_photo_*.png | OK |
| Free rotation (3 vertical drags), axis legend (6 balls), pivot, straight drag | 3d_ui.cjs, 3d_ui2.cjs, 3d_boards*.cjs | OK |
| Full screen: 3D, stack, Layers, Schematic, Boardview (API + fallback) | 3d_ui.cjs, layout.cjs | OK |
| Panels: collapse, re-fit, kept on reload | layout.cjs | OK |
| Keys: Space, 0, F (not while typing), `/`, Esc | layout.cjs, 3d_ui.cjs | OK |
| Theme: both themes, boardview follows | layout.cjs, 60 page loads | OK |
| Boardview: no page scroll | layout.cjs (open, click, Space; 1920 / 1440 / 390) | scrollY 0 everywhere |
| 10 page types x 3 sizes x 2 themes | layout.cjs | 0 console errors / warnings, 0 HTTP >= 400, no sideways scroll |
| Phone layout of the drawer | 3d_ui2.cjs | in the viewport, no sideways scroll; S3 |
| Deep links (12 cases) | deep.cjs, live v1.1.0 vs local | identical |
| Downloads | deep.cjs | same lists as live (tag aside); 153 / 153 site files 200 |
| WebGL context release | contexts.cjs, 114 switches | 0 warnings, viewers draw afterwards |
| Heap over repeated visits | leak.cjs, local vs live | 3D flat; Layers grows as on v1.1.0 (N9) |
| First-load bytes, load time | bytes.cjs, throttled.cjs | table above; N1 |
| Accessibility tree of the new controls | a11y.cjs (Chromium CDP) | exposed in Chromium; N4 |
| Code review of the four commits | diffs | S1, S2, S4, N3, N5, N7, N8 |

## Code review notes (no finding unless listed above)

- **Fullscreen.tsx:**
  - One window keydown listener per viewer (capture), removed on unmount.
  - F is ignored with Ctrl / Alt / Cmd and while typing (text inputs, textarea, select, contenteditable). Range and
    colour inputs are not "typing", so F there toggles full screen, which is fine.
  - Esc in the fallback stops the event, so Layers' Esc does not also clear the selection.
  - The fallback restores the root's overflow.
- **Panels.tsx:** localStorage keys `seek-thermal-pcb-redraw:panel:<kind>` and `<kind>:fs` (open / closed), with
  try / catch. Each mount reads its own state; two viewers of one kind do not sync, which is fine.
- **theme.ts / theme.js:**
  - Choosing the system's own theme removes the key.
  - The `storage` event reaches the same-origin iframe; it was checked.
  - theme.js is a file, which satisfies the CSP.
- **Boardview page:**
  - postMessage both ways is checked against the source window.
  - The hash is written only on a change and never as an empty `#`.
  - `0` is fit, Space is side, F is full screen; nothing fires while typing in its search.
- **Layers (ddb26c0):** art.json loads only when an art layer is drawn; `ready` waits for it; `buildArt` is per board.
- **Stack3D:** the camera distance follows the spread; `extent` is deleted on cleanup; the gizmo and the controls are
  disposed.
- **turn.ts:**
  - Pointer capture and the listeners are removed on `dispose()`; the wheel timer is not (S2).
  - Two balls on one line: the front one wins, as expected.
- **looks.ts:**
  - Per-material uniforms through `onBeforeCompile` (the F and B faces keep their own colours; checked).
  - `parseLook` clamps every number.
  - PB / PG keep their copper unless the contrast slider is moved (ratio 0).
- **Model3D cleanup:**
  - Disposes the textures, the controls and the gizmo, then `forceContextLoss` (0 context warnings).
  - The look materials per rig are not disposed, which is harmless after the context loss.
  - `window.__m3d` retention: N3.
- **site_data.py step skin:**
  - The class maps use 2x supersampling plus area averaging; the SDF is clamped at +-8 mil.
  - `--check` demands both faces x both sizes, the palettes and the family.
  - The old trace / pour skin is still made (S1 / N2).

## Later commit 7a5553f (landed at 13:23, during the write-up; not in this review's scope)

**What it does:**
- parts lit the same from every side;
- mask openings drawn in the bare laminate colour;
- 2048 class maps an exact half of the 4096 ones;
- `--check` compares the openings with KiCad's mask layer (IoU).

**What I checked:** only CI readiness and M1, not its site function.
- **The container data step, rerun with 7a5553f's `site_data.py`** (ctest/run_7a5553f.sh, run_7a5553f.log,
  scratch_7a5553f/): **exit 0 in 398 s, problems: 0**, with the new IoU check included. Memory peak 4.1 GB (was 3.26);
  class maps and palettes as before.
- **M1's line is unchanged at 7a5553f** (smoke.spec.ts line 829). S1-S4 come from code that 7a5553f does not touch
  (it changes the lights and the palettes in Model3D / looks).

**The main checkout also holds work that is not from this review:**
- an uncommitted change to site/src/components/Model3D.tsx;
- untracked site/dist-5196/ and site/playwright.5196.config.ts.

If 7a5553f (or later) is deployed, its own function check is still owed.

## Notes for the coordinator

- I changed nothing in site/, tools/ or .claude/. site/node_modules was neither linked nor changed. Nothing was
  committed, pushed or tagged, and no workflow was started.
- **Files written:** this report (untracked) and work/site/review_cp5/ (scripts/, JSON logs, screenshots, smoke/,
  ctest/, deep/). work/ is git-ignored.
- **Scratch builds** ran in the session's scratch folder on port 5190; the owner's dev server on 5178 was untouched.
  The server is stopped at the end.
- **Docker:** two `--rm` containers (1bbd92d and 7a5553f), 6 GB each, one after the other; both ended by
  themselves. No `wsl` command, no Docker Desktop restart, no image pulled.
- **Deploy order:** fix M1 (test only), then rerun the smoke tests under SwiftShader (the config is in
  work/site/review_cp5/smoke/), push, then run pages by hand (tag v1.1.0, `site_ref` = the fix commit). S1-S4 can go
  in the same commit or the next one.

## Plan

1. Read the owner's asks (docs/SITE.md 28-30, work/site/looks/LOOKS.md) and the commits' diffs.
2. Scratch build of `git archive` (site, tools, docs) with its own `npm ci` and a frozen copy of work/site/data;
   `vite preview` on 5190.
3. Function checks:
   - every item of the commits at 1920 / 1440 / 390, dark and light;
   - the 3D on all nine boards;
   - Layers / Schematic / Boardview;
   - pair and home;
   - console, 404s, sideways scroll.
4. Regressions against the live v1.1.0 site: deep links, Downloads, WebGL contexts, load times, data size.
5. Tests: smoke tests (local, CI=1, and CI-like SwiftShader), plus ci_checks.py.
6. CI readiness: the pages data step for one board in the KiCad container.
7. Code review; findings; verdict.

## Progress (all done)
- Scratch build of 1bbd92d: `git archive 1bbd92d site tools docs .github` into a scratch folder, its own `npm ci` (93
  packages), a frozen copy of work/site/data (newest file 12:24:31 < the commit's 12:26:41), `npm run build` (tsc 0
  errors, 16 s), `vite preview --port 5190 --strictPort`. Smoke tests through a scratch copy of playwright.config.ts
  pointed at 5190.
- Smoke tests on 1bbd92d: local settings 87 passed, 11 skipped; `CI=1` 87 passed (2.5 min), 0 flaky.
- Coordinator note (mid-review): the owner corrected the green default. All five green boards now use one fixed
  set: copper #24B96B, bare #11775B, pads #E9C577, silk #F0F0EC. The follow-up 7cfc085 does it, so the per-board
  green difference in 1bbd92d is not a finding. I reviewed 7cfc085 and rebuilt it (second scratch build, same frozen
  data); the server on 5190 was switched to it.
- Container (ctest/): see "CI container result".
- **3D on all nine boards** (3d_boards.cjs on 1bbd92d, 3d_boards_b.cjs on 7cfc085, F3D_*.png / F3Db_*.png):
  - the default look follows the family: blue = Nano and S304 x 3; green = Compact x 2, Mosaic and S206 x 2;
  - on 7cfc085 the drawer shows exactly the owner's Blue / Green sets on every board, all "auto", no dot;
  - pads and gold contacts #E9C577; coil #BE7A5B where there is a coil;
  - pivot = the outline's centre (0.000 mm); a straight 600 px drag keeps the centre still;
  - `cam` has 9 numbers after a drag; 0 errors.
- **3D UI** (3d_ui.cjs, 3d_ui2.cjs; f3d_ui.json, f3d_ui2.json, D_*.png, G_axis_*.png, FS_*.png, S_3d_*.png):
  - The drawer's changes reach `look` (light, outline, a hex colour, the native picker); the dot shows; "Start from"
    says "Your settings"; F typed in a hex field does nothing.
  - **Copy link round trip:** the copied URL (cam + look) opened in a new page draws the same picture (mean |diff|
    0.05 levels over 224,640 samples).
  - **Every board:** turning it on makes another board show the kept look. Turning it off keeps the look in this
    board's URL, and the others go back. Reset removes `look` and the dot.
  - **Axis legend:** all six balls look along their axis.
  - **Rotation:** three vertical drags are continuous (at most 4.1 degrees per mouse step); the up vector goes from
    +1 to -1, so there is no wall at the pole.
  - **Full screen:**
    - F puts the view into full screen with the API.
    - The Customise button inside opens the drawer; Esc closes the drawer; the button leaves full screen.
    - The fallback is a fixed full window with the page scroll locked; Esc leaves it.
    - The layer stack works with F too.
  - **Layouts:** at 1920 and 390, dark and light, the legend stays clear of the drawer and there is no sideways
    scroll.
- **Layout** (layout.cjs, pages.json, layout.json, layout_run2.log, P_*.png, C_*.png, BV_*.png):
  - **60 page loads** (10 page types x 3 sizes x 2 themes): clean.
  - **Layers at 1920:** with both panels collapsed the view goes from 1320 to 1804 px, the three deck canvases
    follow, and the state is kept on reload.
    - Keys: Space on the view flips the side; Space on a panel button only presses it; `0` fits; F typed in the
      search does nothing; `/` opens the collapsed panel and focuses the search.
    - Full screen: panels become drawers; the net is kept.
  - **Schematic:** collapsed, the drawing goes from 853 to 956 px; full screen works.
  - **Boardview (1440 and 390):**
    - no page scroll when opening the tab, clicking the board or pressing Space;
    - Space flips the side and the site's URL follows;
    - F inside the iframe puts the site's box into full screen;
    - the header theme toggle makes the iframe follow.
- **WebGL contexts, heap, deep links, Downloads, bytes, throttled loads, misc:** see the table and findings above
  (contexts.json, leak_*.json, deep/, bytes_*.json, throttled.json, misc.json).
- **SwiftShader runs** (smoke/):
  - without throttling: the axis-legend failure M1; diagnosis in swiftshader_axis.json (sw_axis.cjs);
  - with CPU 4x: all passed;
  - the M1 fix: 3 / 3 passed.
- **7a5553f container rerun:** OK (see "Later commit 7a5553f").
