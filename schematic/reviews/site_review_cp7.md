# Site review, checkpoint 7 (v1.2.0 0cc68d1 .. f6f8dea: the 3D-render shots, KiCad's angled camera, field of view / parts gloss, render colours, React Boardview, the S304_Nano_27FPS turn, the home zones and corner dot, part outlines) - independent reviewer

**Verdict: ready to deploy. No must-fix.** Two should-fixes, both in the Pages workflow; neither stops the next Pages
run:
- S1: in CI the web job publishes 36 internal check files (`render3d/_shots.json`, `_bare_thumb.png`,
  `_bare_thumb_bottom.png`, `_iso_bare.png`, ~284 kB). The docs say they are "not published"; Vite copies
  `public/` whole.
- S2: the web job's 60 min limit has a margin of about 14 minutes. I estimate ~46 min from the runner's measured
  speed. When the limit is hit, the job is cancelled, and `if: failure()` then uploads no test results.

**Every owner decision of sections 35-43 is met.** I checked all 30 commits on a fresh build of 0e2ab67 (tests) and
on f6f8dea (the browser pass and the dot), at 1440 / 1920 / 390, dark and light:
- the Overview and home images come from the site's 3D view. The CI-like `npm run shots` on data without
  `render3d/` and without `_` files makes all 63 images **byte-identical** to the published ones;
- the angled image uses KiCad's camera (IoU 0.9963-0.9983 against KiCad's render);
- the 3D Field of view (0-70, default 45, `fv`) and Parts gloss (0-3, default 0.60, `pg`) sliders work;
- **the edge-on shrink is gone.** In a real mouse drag through the side view at 0 / 45 / 70 degrees, the board's
  middle-plane span varies by 0.000 %. Its on-screen width is largest at edge-on, with no dip;
- the photo links open their own Photos / X-ray entry;
- render colours: the stack-up values match METHOD.md's table, the fab copies keep the measured colours, and the
  3D side is `#6D744B` on every board;
- the React Boardview works on 9 / 9 boards, and Downloads lists only `.brd` / `.d356`;
- S304_Nano_27FPS is turned in the site's views only. The links stay absolute, the Boardview stays as drawn, and the
  KiCad renders are turned in the container too;
- the four home zones and the corner dot work. The dot never touches a board pixel, at 288 hovers;
- part outlines are on all nine boards, off by default.

**Tests:**

| Run | Passed | Skipped | Failed | Flaky |
|---|---|---|---|---|
| Windows (Edge, GPU) | 172 | 46 | 0 | — |
| Windows `CI=1` | 172 | 46 | 0 | 0 |
| Windows SwiftShader subset | 99 | 39 | 0 | — |
| Linux container, full suite with `CI=1` | 172 | 46 | 0 | 0 |
| Linux `home.spec` on f6f8dea | 6 | 4 | 0 | — |

The data checks, `site_shots.py --check` and `ci_checks.py` report 0 problems. The data job in the KiCad container
(S304_Nano_27FPS + Mosaic_PCB604_REV_B, every step, `--check`) exits 0 with 0 problems. Its boardview data and part
outlines are byte-identical to the local data, and its KiCad renders are turned exactly as the local ones.

## Where I am

- Done. All runs finished, this report is written, my preview server and containers are stopped.

## Must-fix

None.

## Should-fix

### S1. In CI the web job publishes the shots' internal `_` files (36 files) that the docs call "not published"

**Where:**
- `tools/site_shots.py:28`: "Files starting with "_" are never published (the build and the artifacts skip them)".
- docs/SITE.md lines 185, 187, 1186, 1326, 1544: "(not published)".
- `.github/workflows/pages.yml:195` runs `npm run shots` in the web job, which writes into `site/public/data`. Then
  `:200` `npm run build` and `:213-215` `upload-pages-artifact` with `path: site/dist`.
- `site/vite.config.ts:76-80`: the `_` filter exists only for the local `SITE_DATA` / `../work/site/data` copy.
  With `public/data` (CI) there is no filter.

**Reproduce:**
1. A minimal Vite build with a `publicDir` that holds `data/boards/X/render3d/_shots.json` and `_iso_bare.png`. Both
   land in `dist/` (evidence: `work/site/review_cp7/vitepub/dist/`).
2. The CI-like run: `npm run shots -- --data <copy of the data without any _ file and without render3d/>`. It
   creates 9 x `_shots.json`, `_bare_thumb.png`, `_bare_thumb_bottom.png`, `_iso_bare.png` in that data folder
   (evidence: `work/site/review_cp7/ciweb/`, `shots_ciweb.log`). In CI that folder is `site/public/data`, so Vite
   copies all 36 files into `dist/data/` and Pages serves them.

**Size and content:** about 284 kB. `_shots.json` holds the renderer string, timings, crops and camera numbers. There
are no personal paths, so this is not a leak. But it breaks the contract the docs state, and the deployed tree is
no longer what the artifact checks describe. The `site-data-final` artifact (`!site/public/data/**/_*`) correctly
leaves them out.

**Fix:** either:
- in pages.yml, after the shots step: `find public/data -name '_*' -delete` (the shots are checked by then); or
- in vite.config.ts, filter `_` files out of the public copy too, e.g. a `closeBundle` that deletes `dist/data/**/_*`.

The first is one line and matches the data job's artifact filter.

### S2. The web job's 60 min limit is tight, and a timeout leaves no test results

**Where:** `.github/workflows/pages.yml:159` (`timeout-minutes: 60`) and the `smoke-test-results` upload with
`if: failure()`.

**Measured:**
- **The runner's speed.** I compared the v1.2.0 Pages run (49324634490, read with `gh run view`; the smoke step took
  20.6 min there) with my Linux container on the 101 tests both ran. The GitHub runner is **1.11x slower** (17.6
  vs 15.9 min). On the 9 slowest tests it is 1.18x slower. SITE.md 36 assumed the runner was faster.
- **The suite now.** In the container: 31.0 min (172 tests). On the runner that is ~35-37 min. Add `npm run shots`
  (274 s in the container per SITE.md 37, so ~5.3 min) and the job's setup (checkout, npm ci, GLB 1.5 min, Python,
  Playwright with deps, build, uploads: ~5 min). Total: **~46 min of 60**.
- **What happens at the limit.** One `test.slow()` test that times out and is retried costs up to 2 x 540 s = 18
  min, which is past the limit. A job that exceeds `timeout-minutes` is *cancelled*. `failure()` is false then, so
  the test-results upload (the section 36 diagnostics) does not run in exactly that case.

**Fix:**
- `timeout-minutes: 90` for web (the data job already has 90);
- `if: failure() || cancelled()` on the smoke-test-results upload;
- optionally, correct SITE.md 36's "that runner is faster than this container".

## Nice-to-have

- **N1. Overview: S304_Nano_27FPS's photo strip is not turned.**
  - The three renders above it are turned 90 degrees, but the photo previews under "Photos of the original" show
    the board as drawn (portrait). The Facts line also says "16.29 x 18.43 mm" in the drawn order, while the turned
    images are wider than tall.
  - Evidence: `work/site/review_cp7/shots/OV_d1440_dark_S304_Nano_27FPS_3d.png`.
  - The owner's list of turned views (SITE.md 39) does not name the strip, so this may be intended. The click opens
    Layers turned, which is right.
  - Option: rotate the strip's `<img>` by `turn` with CSS (`transform: rotate(-90deg)`, the box already uses
    `object-fit: contain`). Or leave it as is and add a line to SITE.md 39.
- **N2. Home on phones: the intro tells touch users to "Point at a tile's picture"**, but touch has no zones (a tap
  opens the board, by design).
  - Evidence: `work/site/review_cp7/shots/HOME_p390_dark_top_half.png`; the text is at `site/src/pages/Home.tsx:96`.
  - Option: render the sentence only when `(hover: hover)` matches, or add "(with a mouse)".
- **N3. The corner dot is inside the image box on narrow mouse windows** (it never touches the board).
  - SITE.md 43 says the dot sits "inside the picture's 6 % margin". That holds only while a tile's picture is at
    least ~217 px (5 px offset + 8 px dot <= 6 %).
  - Measured (`scripts/dot_narrow.mjs`, `dot_narrow.json`):
    - 480 px window: 224 px pictures, 13.4 px margin, the dot outside the image box;
    - 420 px: 194 px pictures, 11.6 px margin, the dot 1-2 px inside the image box on 18 / 18 hovers;
    - 380 px: 174 px pictures, 10.4 px margin, the same.
  - At all three sizes the alpha under the dot is 0 (no board pixel), so it never covers the board.
  - Option: `left / top: calc(3% - 4px)`, or reword SITE.md 43.
- **N4. KiCad's render colours of the blue boards.** In KiCad's renders (the Overview's "KiCad render"), the mask over
  a copper pour on the blue boards comes out lavender-grey, while the bare laminate around traces / vias is the
  measured blue.
  - S304_Nano_27FPS top: the pour about `#5A6A9A`, the clearances about `#2F5F8F`
    (`shots/S304_Nano_kicad_top_crop_dark.png`).
  - This is the owner's "A step 5" model working as specified: METHOD.md's trace = mask over the fixed copper
    colour, with dL* +4.45..+5.63 measured in `kicad_render_colours_check.md`.
  - Not a defect. I note it only because large pours make it the dominant colour of those images. Worth one look by
    the owner if it was judged on the ladders' trace strips only.
- **N5. Two docs lines are stale:**
  - SITE.md 36's runner-speed sentence (see S2);
  - `site_data.py --check`'s help now says it is not check-only (cp6 N1). That part is done.

## Tests and checks

| Check | Where / how | Result |
|---|---|---|
| Build | `cd site && npm run build` at 0e2ab67 (data: work/site/data of 00:06, shots 00:05) | tsc 0 errors, built in 2.6 s (build.log) |
| Playwright, Windows | `PW_CHANNEL=msedge npx playwright test` (preview on 5179) | **172 passed, 46 skipped, 0 failed** (2.3 min; pw_win_normal.log) |
| Same with `CI=1` | `CI=1 PW_CHANNEL=msedge npx playwright test` | **172 passed, 46 skipped, 0 failed, 0 flaky** (6.7 min; pw_win_ci.log) |
| SwiftShader subset | `PW_SWIFTSHADER=1 PW_CHANNEL=msedge npx playwright test --grep "3D\|turn\|home\|outlines\|Boardview\|camera\|shots"` | **99 passed, 39 skipped, 0 failed** (13.2 min; pw_win_sw.log) |
| Linux, full suite as CI | `mcr.microsoft.com/playwright:v1.66.0-noble`, `--cpuset-cpus 0-3 --memory 8g --memory-swap 8g --rm`, DejaVu Sans / Mono, a clone of 0e2ab67, `CI=1` | **172 passed, 46 skipped, 0 failed, 0 flaky** (31.0 min; memory peak 3.68 GB; linux/suite_ci.log) |
| Linux, home.spec on f6f8dea | the same container, a clone pinned to f6f8dea | **6 passed, 4 skipped, 0 failed** (18 s; linux_home/suite_ci.log) |
| `site_data.py --only geometry,boardview,render,thumb --check` | on a COPY of work/site/data (`--out work/site/review_cp7/datacopy`; work/site/data not touched) | **problems 0**, 421 s, leak scan 17,041 files, 354.1 MB. geometry.json (with the part outlines) and boardview/ (json, .brd, .d356) **byte-identical** on all nine; KiCad renders within raytrace noise (mean 0.3-2.5 levels; 1 px size changes on Compact / Nano); S304_Nano `_render.json` turn 90 (compare_datacopy.log) |
| `site_shots.py --check` | on the copy (`--data datacopy`, the existing frames) | **problems 0**, 64 s; the 63 images byte-identical to the published ones (site_shots_check.log) |
| CI-like web job | `npm run shots -- --data ciweb` (data without `_` files and without render3d/, as the data job's artifact), GPU | **0 problems**, 110 s; **63 / 63 images byte-identical** to work/site/data; creates the 36 `_` files (S1) |
| `tools/ci_checks.py` | main checkout | **OK** (yaml 856, python 43, links 22, photos 9 / 77, leaks 1776, names) |
| Data job in the KiCad container | `kicad/kicad:10.0.8-full`, root, 8 GB, a clone of f6f8dea, `tools/ci_setup.sh`, the output tree copied in as `PCB_OUTPUT_ROOT`, `site_data.py --boards S304_Nano_27FPS,Mosaic_PCB604_REV_B --jobs 2 --check` | **exit 0, problems 0**, 652 s, cgroup peak 7.65 GB (page cache of the 1.4 GB tree copy included); details below |
| Browser: home zones | scripts/home.mjs, 1440 / 1920 / 390 x dark / light | 9 / 9 tiles x 4 zones right, text / off -> front, focus -> front, 36 images after idle (desktop), 9 on phones, a tap opens the board; 0 console messages, no sideways scroll |
| Browser: corner dot (f6f8dea) | scripts/dot.mjs, 1440 / 1920 / 1000 / 560 x dark / light, 288 hovers | the dot in the hovered corner every time, never over the image box, alpha 0 under it on all four images, >= 22.6 px from the board; contrast to the backdrop 8.7-9.6 (dark), 3.69-4.38 (light); none after leaving, none on focus |
| Browser: Overview, Layers, Boardview, pairs, Downloads | scripts/pages.mjs x 6 (1440 / 1920 / 390, dark / light) | all OK (below); 0 console messages, 0 HTTP >= 400, no sideways scroll (one 1440-light run broke when site/dist was rebuilt under my preview at 00:48 for f6f8dea; rerun OK) |
| Browser: 3D | scripts/m3d.mjs, dark and light | below |
| Old links | scripts/oldlinks.mjs | Boardview `side=bottom&rot=90&fh=1`, the old page's `side=B`, `part=U1`; Layers -> Boardview keeps side / rot / fh / net / z / cx / cy; a v1.1.0 `look=L1-PB-E0` -> perspective 45 |
| Runner vs container speed | `gh run view 49324634490` (read-only) vs linux/suite_ci.log, 101 common tests | runner 1.11x slower (S2) |

## The owner's decisions, checked

| # | Decision | Evidence | Result |
|---|---|---|---|
| 1 | Overview / home images from the site's 3D view; "KiCad render" toggle `render=kicad` | pages.mjs x 6: 9 / 9 boards show render3d/ by default; the toggle -> render/, URL `render=kicad`, back -> render3d/; the CI-like shots reproduce all 63 images byte for byte | met |
| 2 | Angled image = KiCad's camera (orthographic, Rx(-40) Rz(30)) | site_shots angled check: render IoU 0.9963-0.9983, mean boundary 0.17-0.33 px; camera IoU 0.9968-0.9989 | met |
| 2 | Field of view 0-70, default 45, 0 = orthographic, token `fv` | m3d.mjs: the slider 0-70 step 5, "45°"; the default projection is "perspective 45", k 1.020; `fv0` / `fv20` / `fv70` written, 45 not; a v1.1.0 look link -> 45 | met |
| 2 | Parts gloss 0-3, default 0.60, token `pg` | slider 0-3 step 0.05 "0.60"; `pg3.00` -> roughness r^3 (0.074 / 0.033 / 0.125), `pg0.00` -> 1.0; back to 0.6 writes nothing | met |
| 2 | Board size kept across the field of view | top view 290.6 -> 284.1 px (-2.2 %) at 70 degrees, angled 218.7 -> 225.0 (+2.9 %) | met (within SITE.md 37's 3 %) |
| 2 | Shots framed by the board, Nano's plug cut | frames.json `cut`: Nano top bottom, iso right + bottom; the other eight none | met |
| 2 | Edge-on dolly bug fixed | real mouse drags from +22 to -42 degrees through the front edge-on view, Compact_Pro and S304_Nano at 0 / 45 / 70: the middle-plane span varies 0.000 %; the board's on-screen width peaks at edge-on and falls off smoothly on both sides, with no dip (e.g. S304_Nano fv 70: 660 -> 690 at -0.9 degrees -> 563); Linux camera.spec 0.000 % | met |
| 3 | Photo links open the photo's own entry (`l=photo:<slug>`) | all nine boards' strips link `l=photo:...`; clicking one selects that entry ("X-ray 2 global", "B.Cu", "F.Mask"), in Layers' default orientation | met |
| 4 | Render colours: green like "B1 step 7", blue like "A step 5"; fab copies keep measured; 3D side olive | board.yaml = METHOD.md's table on all nine; the built S304_Nano stack-up `#154976DD` / `#5D601EFF` / `#013B68DD`; its fab gbrjob R49G100B148 (= #316494), R109G116B75 (FR4 natural), R37G85B131 (= #255583); `sideColour()` `#6D744B` on Mosaic / Nano / S304_9FPS / S304_Nano; the lit side in the angled shots (164, 174, 113) on green and blue boards alike | met (N4 is a note) |
| 5 | React Boardview; no HTML; release only `.brd` / `.d356` | 9 / 9 boards load, no console errors; Downloads: `.brd`, `.d356` (200), no HTML entry; publish_export `BOARDVIEW_SUFFIXES` = `.brd`, `.d356`; no `*_boardview.html` left in output/ | met |
| 6 | S304_Nano_27FPS turned 90 degrees counter-clockwise in the site's views only | Layers default rot 270 (info "turned 90° as the site shows this board"), bottom rot 90; Boardview rot 0, also when opened from Layers' default; pair mini rot 90 (others 0); Overview 3D images 1200 x 1063, KiCad renders turned (`_render.json` turn 90); 3D top / bottom: KiCad's right edge at the top of the screen (y 363 vs 759), bottom mirrored left-right; no `pcb/` file changes | met |
| 6 | Link rule: absolute; none -> default; old links keep their meaning | `fh=1` -> rot 0 flipped ("as drawn in KiCad flipped left-right"); `rot=90` -> 90; `rot=0` -> as drawn; a flip at the default writes `rot=270&fh=1`, then rotate -> `rot=0&fh=1`; reset -> nothing | met |
| 7 | Home: four invisible zones; no hover = front render; mouse / pen only; a tap opens | home.mjs (above), home.spec | met |
| 7+ | f6f8dea: a corner dot in the hovered zone, never over the board, easy to see | dot.mjs (above), Linux home.spec | met (N3: wording at < 217 px pictures) |
| 8 | Part outlines on all nine boards; checkbox always shown, off by default; `outl=1` | the checkbox on Mosaic / Nano / S304_Nano, unchecked, `hl` = [outline]; check -> `outl=1`, `hl` + `part-outlines`; uncheck -> gone; `outl=0` -> off; geometry.json: Mosaic 48 body + 1 box, others boxes (byte-identical on regeneration) | met |
| 9 | README link at the top; Linux layout fixes; pages.yml changes | README line 7; the two v1.2.0 failures pass in the Linux container (DejaVu), phone mode buttons 185 px each, no sideways scroll; pages.yml read below | met |

## pages.yml dry read

- **The `site_ref` copy list** (`data` job) is `site_data.py`, `site_geometry.py`, `site_boardview.py`,
  `boardview.py`. That covers every new import:
  - `site_data.py` imports `site_boardview` and `boardview` (steps geometry / boardview, the check).
  - Its other imports (`fa`, `paths`, `sexpr`, `owner`, `schcheck`, `publish_export`) are unchanged since v1.2.0,
    apart from `publish_export`'s suffix constants. `site_data` uses only its `buffer_mode` / `leak_hits`.
  - `site_shots.py` is not needed there: the web job checks out `site_ref` whole.
- **Shots in CI's software WebGL.** They work:
  - the Linux container runs Playwright's Chromium without a GPU (SITE.md 36 / 37: 274 s, 0 problems);
  - my CI-like run on data without `_` files and without `render3d/` gives 0 problems and identical images;
  - site_shots needs only published files (`board.json`, `geometry.json`, `render/iso.avif`, the photo previews).
  - The `node -e "require('./package.json')..."` guard works under `"type": "module"` (`-e` is CommonJS).
- **attach / deploy needs.**
  - `attach` needs `[fetch, web]` and zips `site-data-final`, i.e. the data after the shots, without `_` files.
  - `deploy` needs `[web, attach]`.
  - Both make sense: a failed attach blocks the deploy, which is wanted because Downloads links the zip.
- **Timeouts:** data 90 min (the v1.2.0 data step took 36.4 min); web 60 min (S2).
- **Published `_` files:** see S1.

## CI container result (pages.yml's data job)

**OK: exit 0 in 652 s, "problems: 0"; leak scan 3,444 files; cgroup memory peak 7.65 GB.**

**Setup** (ctest/run_cp7.sh, docker_run.sh):
- Image `kicad/kicad:10.0.8-full` (present, nothing pulled), `--user root --memory 8g --memory-swap 8g --cpus 4
  --rm`.
- A clone of f6f8dea, which is tag = site_ref, as after a release. The data job only differs from 0e2ab67 by the
  site's Home.tsx.
- `sh tools/ci_setup.sh`: Python 3.13.5, Pillow 13.0.0 with AVIF, OpenCV 5.1.0, numpy 2.5.5.
- The local output tree (rebuilt with the render colours) copied into the container as `PCB_OUTPUT_ROOT`, as the
  release zip is unzipped there.
- `site_data.py --boards S304_Nano_27FPS,Mosaic_PCB604_REV_B --out /work/data --tag v1.2.0 --jobs 2 --check`: every
  step, including the new `boardview` step and the part outlines in `geometry`.
- I ran two boards, not nine. They cover the turned board and the only board with Fab bodies.
- The four pairs with Mosaic and the S304_Nano pair are rebuilt too.

**Results** (ctest/results.txt, against a frozen copy of the local Windows data):

| | S304_Nano_27FPS | Mosaic_PCB604_REV_B |
|---|---|---|
| boardview step | 18 parts, 105 pins, 38 nets, 62 vias, worst 0.626 mil, problems 0 | 49 parts, 269 pins, 67 nets, 151 vias, worst 0.674 mil, problems 0 |
| boardview.json / .brd / .d356 | byte-identical to local | byte-identical to local |
| part outlines | 18 boxes + 1 without (MW1 "mask windows", no pads); geometry.json byte-equal to local | 48 Fab bodies + 1 box; geometry.json byte-equal to local |
| KiCad renders (`--rotate`) | `_render.json` turn 90, frames identical to local (top 1200 x 1200, board box the same to 0.001 px), thumb IoU 0.998; mean difference 0.37-0.71 levels (raytrace noise) | turn 0, frames identical; 0.79-1.73 levels |
| board.json | `turn` 90; files boardview_json / _brd / _d356, schematic_json / _pdf (no boardview_html); `shots` null (made later in web, as designed) | `turn` 0; the same files |
| index.json | turn 90, `thumb_kind` kicad (until the web job's shots) | turn 0, kicad |

The local Mosaic `_render.json` has no `turn` key: its renders predate section 39, and only S304_Nano was
re-rendered then. The check treats a missing key as 0, and CI renders everything again, so this does not matter.

## Notes for the coordinator

- **No product files changed.** I changed nothing in site/, tools/, docs/ or pcb/, committed nothing, pushed nothing
  and started no workflow. `gh` was used read-only (`run list`, `run view --json`, `run view --log` of the v1.2.0 Pages
  run).
- **Files written:**
  - `npm run build` wrote `site/dist/`, as asked. The coordinator rebuilt it at 00:48 for f6f8dea.
  - Playwright's results went to `work/site/review_cp7/pw_win_*` (`--output`).
  - The CI-like `npm run shots` used its own cache folder `site/node_modules/.vite-shots` (already there).
  - Everything else is under `work/site/review_cp7/`: scripts/, shots/, the logs and JSON files, datacopy/,
    dataorig/ and ciweb/ (three ~340 MB data copies, deletable), linux/, linux_home/, ctest/, vitepub/.
- **Servers:** my `vite preview` on 5179 served the browser checks and is stopped. The owner's dev server on 5178 was
  never touched.
- **Docker:**
  - Linux container: two `--rm` runs of `mcr.microsoft.com/playwright:v1.66.0-noble` with `--cpuset-cpus 0-3
    --memory 8g --memory-swap 8g`. Nothing was downloaded: node_modules and the DejaVu fonts came from the earlier
    agents' tars in the session scratchpad.
  - KiCad container: one `--rm` run of `kicad/kicad:10.0.8-full`, `--user root --memory 8g --memory-swap 8g --cpus
    4`. Its `tools/ci_setup.sh` installs python3-venv / pip and requirements.txt inside the container, as pages.yml
    does and as cp6 did.
  - No image pulled, no `wsl` command, no Docker Desktop restart.
- **Before the Pages run:**
  - S1 is a one-liner; S2 is two lines.
  - After either, a CI-only change needs no local suite run. A pages run by hand (the new tag, or `site_ref` = the
    commit) is the test.

## Code review notes (no finding unless listed above)

- **`viewxf.ts`.**
  - `orientOf(q, turn)` takes `rot` / `fh` / `fv` as absolute and falls back to `defaultRot` only when none is in the
    link.
  - `orientQuery` writes `rot` whenever the view is off the default or flipped, so an `fh` without `rot` always means
    rot 0.
  - Layers, LayerView (the fallback), the slider (`rotateTo`, replace) and the keys all go through `orientActions`.
  - The Boardview keeps the unturned rule (`rot || null`), consistent with "as drawn".
- **`Model3D.tsx`.**
  - The controls stay on the 35-degree reference camera; `drawCam()` follows it every frame.
  - `dollyK` is keyed on the field of view and the aspect only, which is the fix for the owner's bug.
  - Picking, `toScreen`, the pan scale (`viewScale = sheetScale / k`) and the phone sheet's view offset all use the
    drawing camera.
  - The parts' roughness is reset from the loaded value before `^pg`, so it does not compound over look changes.
  - The shot camera turns with `qTurn`; `shot=1` writes no `cam`.
  - `SD_AUTO` is set on the GLB body at load; a manual `sd` still wins.
- **`fitView.ts`:**
  - desktop only;
  - skips full screen;
  - follows body resizes without a loop (the view's top does not move when its height does);
  - removes the variable on unmount.
- **`Home.tsx`.**
  - Zones react to `pointerType !== "touch"` only, and focus no longer switches the image.
  - The idle preload is bounded by 4 s; lazy images below the fold resolve through the timeout.
  - A zone's image shows only once loaded.
  - The dot (`over`) follows the requested zone and is `pointer-events: none`, so the zones are unchanged.
- **Layers outlines:** geometry.json `body` (flat um polylines) via `ringXY`; older data falls back to the courtyards,
  closed by hand.
- **Data.**
  - `part_outlines` uses `site_boardview.model` (boardview.load), the Boardview's own reading. The `--check` re-runs
    the rule, and my regeneration matched byte for byte.
  - `render_rotate`: top / bottom `0,0,turn`, iso `-40,0,30+turn`. That matches the measured bottom direction in
    SITE.md 39.
  - `thumb_photo` builds the photo in the top view, then turns / mirrors it exactly (`orient_img`, `unorient_box`).
- **Render colours.**
  - `draw.py` writes `render_color` / `render_colors` and its readback compares the colours.
  - `fab.py` restores the measured ones with `set_stackup_colours`.
  - `decisions.py` validates the fields (`render_color` only on F.Mask / B.Mask).

## Plan

1. Read SITE.md 35-43, METHOD.md step 9 "Render colours", cp6's review; diffs v1.2.0..HEAD.
2. Fresh build; Playwright on Windows: normal, `CI=1`, SwiftShader subset.
3. Linux container: the full suite with `CI=1` (DejaVu, 4 pinned CPUs).
4. Data checks on copies: site_data `--only geometry,boardview,render,thumb --check`, site_shots `--check`,
   ci_checks.
5. KiCad container: the data job for S304_Nano_27FPS + Mosaic_PCB604_REV_B on a clone (own output folder).
6. pages.yml dry read; the CI-like web job (shots on artifact-like data); Vite's public-dir copy.
7. Browser pass on my preview (1440 / 1920 / 390, dark / light): home, Overview, 3D, Layers, Boardview, pairs,
   Downloads, old links.
8. Scope added by the coordinator: f6f8dea (the corner dot): Linux home.spec, the browser check.
9. This report.

## Progress

Details are in `work/site/review_cp7/PROGRESS.md`.
