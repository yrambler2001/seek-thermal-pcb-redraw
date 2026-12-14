# Site review, checkpoint 6 (7a5553f .. df6d396: lighting, sheet blocks, home hover, review 5 fixes, photo strip) - independent reviewer

**Verdict: ready to deploy. No must-fix.** Two should-fixes; neither blocks the deploy:
- S1 is a new path to an old race: the Schematic writes the old sheet's camera into the URL when a sheet is opened
  within 350 ms of a zoom or pan.
- S2 is old (already on the live v1.1.0 site): pair pages on phones sometimes scroll sideways by 20 px.

**Everything the commits promise works** on a fresh production build of df6d396, at 1920 / 1440 / 390, dark and
light:
- the sheet blocks on all 9 boards and 5 pairs (78 blocks; click, back / forward, breadcrumb);
- the home hover photo, in the render's place within 1 px, with a 200 ms crossfade;
- no caption strip and no white block in Layers (147 photo views per run);
- 3D on all nine boards:
  - the default looks;
  - only the class maps on first load;
  - the parts lit within 3 % from all six axes;
  - the S304_9FPS opening in laminate;
- the drawer on desktop and on phones, where the board stays above the sheet;
- no stray `cam`, and the kept look is no longer replaced.

**Tests:**
- The full suite passes, normally and with `CI=1`: 108 passed, 0 failed, 0 flaky.
- The 3D / Layers / photos tests pass twice under SwiftShader: 130 passed, 0 failed, 0 flaky. That was cp5's
  must-fix, and it is now fixed.
- The data checks, `ci_checks.py` and the pages data step in the KiCad container (Nano + S304_Nano_27FPS + their
  pair, every step) all pass with 0 problems.

**Regressions against live v1.1.0:** none found. The deep links and Downloads are the same, WebGL contexts are
released, and the console is clean. Desktop 3D's first load is 0.3-0.6 MB lighter per board than at cp5.

## Where I am

- Done. All checks ran, the report is written, the servers and containers are stopped.

## Must-fix

None.

## Should-fix

### S1. A sheet opened within 350 ms of a zoom or pan gets the old sheet's camera in its URL

**Reproduce:** on a board's Schematic tab (root), turn the wheel over a sheet block (e.g. Mosaic's Power), then click
the block within about a third of a second. Or, on a sub-sheet, turn the wheel and click the breadcrumb's "root"
at once.

**Result** (sch_stale.json, sch_stale2.json, shots/SCH_*.png):
- After the block click the URL is `#/b/Mosaic_PCB604_REV_B/schematic?sheet=1&z=2.74&cx=168.63&cy=124.49`. That is
  the root's zoom and centre on the Power sheet.
- The view on screen is still fit. A reload, a copied link, or back then forward shows Power zoomed 2.7x about the
  root's point: the sheet's corners at x -27..1124 in an 870 px view, where fit is 9..861. Both reload and
  back / forward were checked.
- With 600 ms between the wheel and the click the URL is clean (`?sheet=1`).
- The breadcrumb does the same: the root's URL gets the sub-sheet's `z / cx / cy`.

**Cause:** `moveTo` in Schematic.tsx writes the camera 350 ms after the last move (`timer.current`). `openSheet` (the
blocks, the breadcrumb, the sheet list) does not clear that timer, so it fires after the sheet has changed and
replaces the new entry's URL with the old camera.

The sheet list had the same race before. The blocks make it likely: you zoom towards a block and click it.

**Fix:** `window.clearTimeout(timer.current)` in `openSheet`, or in an effect on `sheet.n`.

### S2. Pair pages on phones: the board minis can make the page 20 px wider than the screen (old)

**Reproduce:** open any pair page at 390 x 844 (fresh load) a few times and check
`document.documentElement.scrollWidth`.

**Result** (scripts/minis.cjs, minis_local.json, minis_live.json; blocks_p390_light*.json): both minis are 400 px
wide in a 370 px column, so the page scrolls sideways by 20 px. This happened on 10 of 40 loads on the local build
and on 2 of 40 on the live v1.1.0 site. It is **not a regression**: it was already in v1.1.0, and it shows more
often locally because the data arrives sooner. My block checks hit it twice at 390 light. The minis are not
affected by the blocks.

**Cause:** BoardMini starts with `size = { w: 400, h: 300 }`. If the board's JSON arrives before the
ResizeObserver's first callback, the draw effect sets the canvas's CSS width to 400 px. The 1fr grid track cannot
shrink below its content, so the ResizeObserver then measures 400 and the width stays.

**Fix:** start from `{ w: 0, h: 0 }` and draw only once measured. Or give `.pair-minis > *` and `.mini-view`
`min-width: 0`, with the canvas at `max-width: 100%`.

## Nice

- **N1. `site_data.py --check` alone is not a check-only run.**
  - With no `--only`, `steps = set(STEPS)`, so it runs every step (KiCad exports, renders, photos, skin, schematic)
    and rewrites the data folder before it checks. In the container that was 4-7 minutes per board, so all nine
    boards take tens of minutes. It also rewrites the data under a running dev server.
  - The review brief expected it to only check. SITE.md does not say it is check-only, but the expectation is easy
    to have.
  - The checks themselves passed on a frozen copy (scripts/check_only.py).
  - Option: a `--check-only` flag (no steps; skip the `index.json` / `board.json` rewrite), or a sentence in the
    `--check` help.
- **cp5's open nice-to-haves are unchanged** (SITE.md 32 "Not done here"), re-observed:
  - N1 bytes (table below);
  - N3: `__m3d` still answers after leaving 3D;
  - N5: Customise before the phone gate, with #808080 placeholders;
  - N9: the Layers heap grows as on v1.1.0. contexts.cjs: 1.6 -> 46.6 -> 93.2 -> 138.7 MB, where cp5 had 1.6 ->
    46.2 -> 92.7 -> 137.6.

## Tests and checks

| Check | Where / how | Result |
|---|---|---|
| Build | `cd site && npm run build` at df6d396 (data: work/site/data, newest file 14:55:45) | tsc 0 errors, built (build.log) |
| Smoke + layers_photos, local settings | `PW_CHANNEL=msedge npx playwright test` (Playwright's own preview on 5179) | **108 passed, 24 skipped, 0 failed** (1.9 min); the dev-server tests ran and passed |
| Same, `CI=1` (GPU) | `CI=1 PW_CHANNEL=msedge npx playwright test` | **108 passed, 24 skipped, 0 failed, 0 flaky** (3.8 min) |
| 3D + Layers + photos tests under SwiftShader, x2 | `PW_SWIFTSHADER=1 CI=1 ... --grep "3D\|[Ll]ayers\|photos" --repeat-each 2` (84 tests x 2); renderer probe (smoke/probe.config.ts, the site's own config): "SwiftShader Device (Subzero)" in both projects, the RTX GPU without the flag | **130 passed, 38 skipped, 0 failed, 0 flaky** (21.7 min); axis legend 13.6 s, phone sheet 29 s; lighting top 206.2 / bottom 208.5 |
| `site_data.py --check`, check only | main()'s check block on a frozen copy (scripts/check_only.py) | **problems 0** (9 boards, 5 pairs; 114 s) |
| `tools/ci_checks.py` | main checkout | **OK** |
| Pages data step in the KiCad container | Nano_PCB5070_REV_8 + S304_Nano_27FPS + their pair, every step, `--check` | **OK**, problems 0, 713 s, 4.47 GB cgroup peak |
| Per-step memory in the container | Nano, `--only <step>` each, RUSAGE_CHILDREN | max 1.51 GB (photos) |
| Schematic blocks: 9 boards + 5 pairs | blocks.cjs: 78 blocks at 1440 dark; 19 per run at 1920 dark / light, 1440 light, 390 dark / light | all OK; S2 (old) seen on pair pages at 390 |
| Sheet camera race | sch_stale.cjs, sch_stale2.cjs (reload, back / forward) | S1 |
| Pan starting on a block | sch_focus.cjs | no stuck highlight |
| Home hover, 9 tiles x 3 sizes x 2 themes + reduced motion | home.cjs | aligned within 1 px, 200 ms crossfade, instant with reduced motion |
| Layers photos, 147 views x 4 size / theme runs + 99 zoomed | lphotos.cjs | 3 sized canvases, none lost / 300 x 150; no caption strip |
| 3D, nine boards | 3d_cp6.cjs | defaults OK; only the class maps load; parts' light within 1.6-3.0 % over six axes; S304_9FPS laminate OK |
| 3D drawer, desktop and phone | 3d_phone6.cjs (9 boards at 390, 360 x 740, 1920 / 1440 dark / light) | all OK (S3 of cp5 fixed) |
| cp5's 3D scripts | 3d_ui.cjs, 3d_ui2.cjs, misc.cjs | as cp5; S1, S2, S4 of cp5 fixed |
| Deep links (12) and Downloads (14 pages), live v1.1.0 vs local | deep.cjs | identical apart from the tag; 153 / 153 site files 200 |
| WebGL context release | contexts.cjs, 114 switches | 0 warnings, 0 errors |
| 10 page types x 3 sizes x 2 themes | layout.cjs | 0 console errors / warnings, 0 HTTP >= 400, no sideways scroll |
| First-load bytes | bytes.cjs | table below |
| Pair minis on phones, live vs local | minis.cjs, 40 loads each | 20 px sideways scroll on 2 / 40 (live) and 10 / 40 (local): S2 |
| Code review of the 13 commits | diffs, range-diff against the worktree branches | S1; merges clean |

## First-load bytes: live v1.1.0 / cp5 (1bbd92d) / now (df6d396)

Measured with cp5's method and script (scripts/bytes.cjs):
- cold cache, headless Edge;
- desktop 1440 x 900 at dpr 1; phone 390 x 844 at dpr 3 with the 3D gate clicked;
- live = the wire bytes from Pages (cp5's measurement; the live site is unchanged since);
- local = JSON / SVG / JS / CSS as gzip 6, images and GLB as they are.

| MB | Layers desktop | Layers phone | 3D desktop | 3D phone |
|---|---|---|---|---|
| Mosaic_PCB604_REV_B | 1.32 / 0.82 / 0.82 | 1.51 / 1.01 / 1.00 | 1.37 / 4.54 / 3.94 | 1.36 / 2.66 / 2.58 |
| Compact_PN_297_REV_2 | 1.46 / 0.84 / 0.84 | 1.50 / 0.88 / 0.88 | 1.33 / 3.48 / 3.04 | 1.33 / 2.39 / 2.39 |
| Compact_Pro_PN_714_REV_D | 1.67 / 0.98 / 0.98 | 1.72 / 1.02 / 1.02 | 1.27 / 3.57 / 3.15 | 1.27 / 2.43 / 2.44 |
| Nano_PCB5070_REV_8 | 1.47 / 0.86 / 0.86 | 1.71 / 1.10 / 1.10 | 1.34 / 3.75 / 3.23 | 1.34 / 2.45 / 2.38 |
| S206_32FPS | 0.76 / 0.56 / 0.56 | 0.86 / 0.66 / 0.66 | 0.87 / 2.35 / 2.04 | 0.88 / 1.39 / 1.36 |
| S206_8FPS | 0.69 / 0.52 / 0.52 | 0.79 / 0.62 / 0.62 | 0.87 / 2.30 / 1.99 | 0.88 / 1.40 / 1.36 |
| S304_18FPS | 0.78 / 0.56 / 0.56 | 0.90 / 0.68 / 0.68 | 0.90 / 2.49 / 2.14 | 0.91 / 1.54 / 1.51 |
| S304_9FPS | 0.67 / 0.50 / 0.50 | 0.79 / 0.62 / 0.62 | 0.87 / 2.58 / 2.25 | 0.86 / 1.52 / 1.53 |
| S304_Nano_27FPS | 0.59 / 0.46 / 0.46 | 0.70 / 0.57 / 0.57 | 0.77 / 1.90 / 1.61 | 0.74 / 1.21 / 1.21 |
| all nine | 9.40 / 6.10 / 6.10 | 10.48 / 7.16 / 7.15 | 9.58 / 26.97 / 23.41 | 9.56 / 16.99 / 16.75 |

- S1's fix took the old look's maps off desktop 3D: 3.6 MB over the nine boards. Mosaic's desktop first load is now
  the GLB plus the two 4096 class maps (1.40 + 1.19 + 1.06 MB).
- The 4096 class maps still make desktop 3D 2.4x v1.1.0 (cp5 N1, owner's choice pending).
- All 36 loads OK.

## CI container result (pages' data step: a camera board, its sensor board, their pair)

**OK: exit 0 in 713 s, "problems: 0"; cgroup memory peak 4.47 GB.**

**Setup** (ctest/run_cp6.sh; the way a manual pages run with `site_ref` does it):
- Image `kicad/kicad:10.0.8-full` (present locally, 7.54 GB; nothing pulled), `--user root` (as pages.yml's
  `options`), `--memory 8g --memory-swap 8g --cpus 4`, `--rm`.
- A clone checked out at tag v1.1.0; `site/` removed and replaced from df6d396 with `tools/site_data.py`,
  `site_geometry.py`, `boardview_page.html` (only `site_data.py` and `boardview_page.html` differ from the tag).
  `photo/` is unchanged since v1.1.0, and its `photos.yaml` already carries `crop_px`, `size_px` and
  `caption_strip_px`, which the caption fix needs.
- `sh tools/ci_setup.sh`; the local v1.0.0 release zip as `PCB_OUTPUT_ROOT` (no v1.1.0 zip here).
- `site_data.py --boards Nano_PCB5070_REV_8,S304_Nano_27FPS --out /work/data --tag v1.1.0 --jobs 1 --check`: every
  step (geometry, parts, svg, glb, render with the bare-board render, photos, **thumb**, skin, schematic with
  **blocks**, files), then all checks, including the new thumb IoU, caption-strip, mask-opening IoU and sheet-block checks.
  Both boards are given, so the pair S304_Nano_27FPS + Nano_PCB5070_REV_8 is checked too.

**Results** (ctest/results.txt, compared with the local Windows data):
- Pillow 13.0.0 (WebP, AVIF), OpenCV 5.1.0, numpy 2.5.5.
- Nano 410 s, S304_Nano_27FPS 264 s.
- Thumb: board IoU 0.9999 / 0.998, the same `render_frames` as locally. `thumb_photo.avif` is **pixel-identical** to
  the local one. `thumb.avif` (KiCad's raytraced render) differs by 1.6 / 0.8 levels on average.
- Index: `photo_thumb`, `thumb_size` and `thumb_board_px` are present for both boards.
- Caption strip: every photo's tiles and `preview_2048`, mean 0.00-0.05 where the strip would map. `_photos.json` is
  the same as locally.
- Schematic: blocks and sheets (with `parent`) are identical to the local data on both boards and all five pairs.
- Class maps: identical on Nano; S304_Nano_27FPS differs by at most 1-2 levels in 0.001-0.002 % of the pixels, as
  in cp5.

## Notes for the coordinator

- I changed nothing in site/ or tools/, committed nothing, pushed nothing and started no workflow.
- `npm run build` wrote `site/dist/` (git-ignored), as asked. Playwright's results went to work/site/review_cp6/smoke/
  (`--output`), not site/test-results. The dev-server tests made and removed their own `node_modules/.vite-test-<pid>`.
- **Servers:**
  - My preview on 5190 is stopped. Vite 8's command lock refuses a second `vite preview` of the same project, so it
    had to stop before Playwright could start its own on 5179. That one ended with the runs.
  - I restarted 5190 for one follow-up check (sch_stale2.cjs) and stopped it again.
  - The owner's dev server on 5178 was never touched.
- **Deploy:** nothing blocks it. S1 and S2 are small, one-line-level fixes. If they go in first, rerun the smoke
  tests (and the SwiftShader subset for any 3D change). Then run pages by hand (tag v1.1.0, `site_ref` = the
  commit). The data step regenerates everything, including `thumb` and the strip-free photos, as the container run
  showed.
- **Docker:** three `--rm` containers, one at a time, each `--memory 8g --memory-swap 8g --cpus 4`, all ended by
  themselves. The first try failed at once without `--user root` (run_cp6_try1_no_root.log). No `wsl` command, no
  Docker Desktop restart, no image pulled.
- **Files:** this report (untracked) and work/site/review_cp6/ (scripts/, JSON logs, shots/, smoke/, ctest/, deep/).
  work/ is git-ignored. A frozen data copy for the check-only run is in the session's scratch folder.

## Code review notes (no finding unless listed above)

- **Merges:** clean (see Progress). No conflict marker, nothing doubled or lost. The `.thumb` background stays
  theme-aware.
- **Data contract (`site_data.py` <-> `types.ts`):**
  - index.json `photo_thumb` / `thumb_size` / `thumb_board_px` <-> `BoardSummary` (optional; older data falls back
    to the preview).
  - board.json `renders.thumb_photo` and `render_frames` <-> `BoardMeta` (`render_frames?: ... | null`). The
    Overview lists only top / bottom / iso, so `thumb_photo` does not appear there.
  - schematic.json `blocks` {s, n, name, file, x, y, w, h, pins {name, x, y, net}} and sheet `parent` <-> `SchData`
    / `SchBlock` (`n: number | null`; the view drops blocks without a target, and `--check` reports them).
  - Container and local data agree key for key.
- **Model3D (S1-S4):**
  - Nothing loads before the GLB is in. `data-ready` is cleared per request and set by the applied one.
  - The cleanup clears the camera timer and removes the `end` / pointer listeners. The timer also checks the route
    (`parseHash`: board, tab `3d`, not `stack=1`).
  - TurnControls.dispose clears the wheel timer.
  - The phone sheet effect (`[drawer, go]`) measures with a ResizeObserver and resets `sheet` on cleanup. The view
    offset goes into the projection, so picking (`setFromCamera`), `toScreen` and pan (`viewScale`) stay consistent.
  - `keepLook` runs only from the drawer's `write`. The copy-link timer is cleared on unmount.
- **Lighting:**
  - The head lights are children of the camera, and the camera is added to the scene. The environment rotation
    follows the camera only in L1-L3 and is reset for L0.
  - The face shader replaces `totalDiffuse` with the palette colour for L2 / L3 only. The satin highlight uses
    per-face world directions.
- **Schematic:** the blocks hit test comes after pins / wires / labels and before symbols. The hover state is
  cleared on a sheet change and on pointer leave. The breadcrumb stops pointer events, so it starts no pan. A pan
  that starts on a block leaves no stuck highlight (sch_focus.json). The only problem is the camera timer (S1).
- **Layers:** the cleanup removes the captured canvases after `loseContext`. No context warnings over 114 switches,
  30 of them rapid.
- **Home:** the crossfade is CSS only. Focus works like hover. `prefers-reduced-motion` is covered by the global rule.
- **site_data.py:**
  - The bare render hides models by inserting `(hide yes)` after the model path, on a scratch copy only.
  - The 4096 / 2048 class maps are now even-sized (an exact half). The IoU check rebuilds the mask at the same scale.
  - `photo_area` raises if `size_px` != crop + strip, a guard against a changed publisher.
  - `check_photo_strip` reads only the top tile level where the strip can map.
  - The thumb check runs at the end of `check_board`, after the strip check, so `st["thumb"]` lands in the stats.
- **Memory with pages' `--jobs 4`** (ctest/run_cp6_rss.sh / .log): per-step peak RSS for Nano (the largest camera
  board, children included) is photos 1.51 GB, skin 1.29 GB, glb 0.79 GB, render with the bare-board render 0.57 GB,
  thumb 0.11 GB. Four boards at once stay near 6 GB on a 16 GB runner.

## Plan

1. Read the owner's asks (docs/SITE.md 30-33, the thumb parts of 5-7) and the diffs `7cfc085..df6d396`; compare the
   cherry-picked a47b2f4 / a453b94 and the merged 9e71cad with their worktree originals (merge resolutions in
   `styles.css`, `types.ts`, `site_data.py`).
2. CI container: pages' data step for one camera board and its pair in `kicad/kicad:10.0.8-full` (`--memory` <= 8g),
   in the background while I read code.
3. `cd site && npm run build`; own `vite preview` on 5190 (5178 is the owner's, untouched).
4. Function checks at 1920 x 1080, 1440 x 900, 390 x 844, dark and light:
   - schematic blocks on 9 boards + 5 pairs (click, back / forward, breadcrumb);
   - home hover on 9 tiles (alignment, fade);
   - Layers photos on all boards and layers (no strip, no white block);
   - 3D on 9 boards (default look, drawer desktop / phone, lighting from the six axis views, S304_9FPS opening);
   - review 5 fixes S1-S4.
5. Regressions: live v1.1.0 (deep links, Downloads, WebGL contexts, first-load bytes); cp5's scripts again; console,
   404s, sideways scroll.
6. Tests: full suite (normal, `CI=1`); 3D + layers tests under SwiftShader x2; `site_data.py --check`;
   `ci_checks.py`.
7. Code review of the commits; findings; verdict.

## Progress

- **Merges.** `git range-diff` of the worktree originals against what landed:
  - 9e71cad (sheet blocks) is patch-identical to its branch commit 437deae.
  - a47b2f4 / a453b94 (home thumb, cherry-picked from a branch based on 900646e, before the layout and looks commits)
    differ from d3b89b1 / c7561d7 only in context lines. `styles.css`: `.thumb` keeps the new `var(--backdrop)`
    (theme-aware) and gets the 200 ms crossfade; reduced motion is covered by the global rule at the end.
    `types.ts`: `renders` gains `thumb_photo`, `render_frames` sits before the looks' `skin` type, `BoardSummary`
    gains `thumb_size` / `thumb_board_px`. `site_data.py`: the docstring merges both STEPS lists, the thumb check sits
    after the schematic block check, `do_board` runs `thumb` after photos and before skin. Nothing lost or doubled.
- **CI container** (ctest/run_cp6.sh, run_cp6.log, site_data.log, results.txt): OK, see "CI container result".
- **Build:** `cd site && npm run build` at df6d396: tsc 0 errors, built in 2.9 s (build.log). `vite preview` on 5190.
- **Schematic blocks** (scripts/blocks.cjs; blocks_*.json; shots/SB_*.png): all 78 blocks of the 9 boards and 5 pairs
  at 1440 dark (hover outline + pointer + info line, click, URL `sheet`, breadcrumb chain and `aria-current`, back,
  forward, the parent's crumb, no camera in the URL): 78 / 78 OK. At 1920 dark / light, 1440 light, 390 dark / light
  (tap on phones): the first root block and one nested block per schematic, 19 / 19 OK each, apart from an
  intermittent 20 px sideways scroll on pair pages at 390 (S3 below: old, the board minis, not the blocks).
- **Schematic camera after a sheet change** (scripts/sch_stale.cjs, sch_stale.json): a wheel turn then a block click
  within 350 ms writes the old sheet's `z / cx / cy` into the new sheet's URL (S1 below).
- **Home hover** (scripts/home.cjs, home.json, shots/HOME_*.png, shots/HOME_contact_dark_1440.png):
  - 9 tiles x (1920, 1440, 390) x (dark, light), plus reduced motion: both images have the same CSS box and the same
    natural size (= `thumb_size`).
  - The photo's alpha box equals `thumb_board_px` within 1 px on all nine; 99.3-99.96 % of the photo's board lies on
    the render's opaque pixels. The contact sheet shows the board in the same place and scale on all nine.
  - Fade: render out ease-in, photo in ease-out. At ~85 ms: render 0.86, photo 0.46. Done in 235-250 ms as sampled
    with rAF, which is 200 ms plus frame steps. Reduced motion: instant (within a frame).
  - Phones: the render is shown, the photo hidden, as before. No console messages, no sideways scroll.
  - My first run flagged "mid-fade" on most tiles. That was my own threshold (I wanted the photo over 0.5 at 85 ms),
    not a site fault.
- **`site_data.py --check` on the current data**, check only (scripts/check_only.py, check_only.json / .log):
  - The command as given (`site_data.py --check` with no `--only`) is not check-only: it runs every step and
    rebuilds the whole data folder (`steps = set(STEPS)` when `--only` is empty; N1).
  - So I ran main()'s check block (`check_board`, `check_pair`, `check_paths`, `check_leaks`, the budget) on a frozen
    copy of work/site/data (newest file 14:55:45).
  - Result: **problems 0** on 9 boards + 5 pairs. Thumb IoU 0.994-0.9999. Caption strip worst mean 0.49 (an X-ray
    preview). Leak scan 16,924 files. 351.3 MB. 114 s.
- **3D, nine boards** (scripts/3d_cp6.cjs, f3d_cp6.json / .log, shots/L6_*.png, OP_*.png), 1440 dark:
  - Default look = the family's Blue / Green code; no `look` in the URL.
  - **First load requests exactly `F_cls_4096.webp` + `B_cls_4096.webp`** under skin/ (S1 fixed).
  - Parts in one grey, along the six axes: the spread is 1.6-3.0 % of the top value on every board (e.g. Mosaic
    209.5 / 205.6 / 206.2 / 208.1 / 204.6 / 205.3). In own colours top / bottom, e.g. Compact_Pro 108.9 / 105.8.
  - Console clean.
  - **S304_9FPS opening:** the default and L1 / L2 with PB / P1 / P2 / P3 / outline show that palette's laminate
    within 0-4 levels, 46-113 levels from the mask. L3 satin adds its highlight there (by design).
- **Layers photos** (scripts/lphotos.cjs, lphotos_*.json, shots/LP_*.png, shots/LP_zoom_contact.png): every photo
  view of every board (147: the layers with a photo, the X-rays, the combined photos), photo mode.
  - Canvases, at 1440 dark, 1920 light, 390 dark and 390 light: always three deck canvases of the view's size, none
    lost, none 300 x 150.
  - The band below the board: no row of the strip's grey.
  - Zoomed (110 px / mm) on the band at the bottom left, for the six boards whose frame reached past the photo: 99
    views. The contact sheet shows black or the photo's own surroundings below the board, with no caption text
    anywhere. The one automatic flag (S304_Nano_27FPS X-ray 2, a grey row of 0.93) is the X-ray's own dark-grey
    background above the black band, as SITE.md 33 notes.
- **Phones, review 5 S3** (scripts/3d_phone6.cjs, f3d_phone6.json, shots/PH_*.png):
  - All nine boards at 390 x 844 dark, two in light, two at 360 x 740.
  - The sheet covers 0.45 of the view. The page scrolls so the view ends at the screen's bottom.
  - The board's pixels lie wholly in the free part above the sheet, e.g. Mosaic: board y 336-538, sheet from y 581.
  - A copper colour change shows above the sheet (1,000-14,800 magenta px).
  - Closing puts the board back at the view's centre (0 px off). No `cam`, no sideways scroll, console clean.
  - Desktop drawer at 1920 / 1440, dark / light: the view keeps its size, the URL is unchanged, the drawer lies
    inside the view, Esc closes it.
- **cp5's 3D scripts again** (cp5_rerun_3d.log, f3d_ui.json, f3d_ui2.json, misc.json):
  - The drawer, the copy link round trip (mean |diff| 0.051), every board, reset, rotation (max step 4.1 degrees, up
    from +1 to -1), full screen (API, fallback, Esc, drawer inside) and the phone / 1920 layouts are as in cp5.
  - The axis legend: six of six in 3d_ui2's order. 3d_ui's naive order clicks a ball hidden behind the current one,
    as in cp5.
  - **S2 fixed:** no `cam` after drag -> Layers, wheel -> Schematic, top -> Overview.
  - **S4 fixed:** the kept look stays `L1-PB-E1` after opening a link with `L3-P3-E0`.
  - **S1 fixed:** the desktop timeline is GLB, then the two class maps, then `data-ready` (989 ms).
  - Still as in cp5: N5 (Customise before the phone gate, #808080 placeholders) and N3 (`__m3d` answers after leaving).
- **Deep links and Downloads** (scripts/deep.cjs, deep/live, deep/local): the 12 deep-link cases match the live v1.1.0
  site. The Downloads lists of 9 boards + 5 pairs are the same apart from the tag (the local data is built as `dev`,
  so its source links go to `main`). The 153 site files linked from them all answer 200.
- **`tools/ci_checks.py`** (ci_checks.log): OK (yaml 856, python 41, links 22, photos 9 / 77, leaks 1763, names).
- **cp5's contexts / layout / bytes scripts again** (regress.log, contexts.json, layout.json, pages.json,
  bytes_local_df6d396.json):
  - **WebGL contexts:** 114 switches including 30 rapid ones (leaving the viewers mid-load), 24 3D mounts: 0 context
    warnings, 0 errors, and the viewers draw afterwards. Layers' canvas removal (bdc6f4f) added none.
  - **Layout:** 60 page loads (10 page types x 3 sizes x 2 themes): 0 console errors / warnings, 0 HTTP >= 400, no
    sideways scroll, the Boardview page never scrolls. Panels, keys, full screen and the boardview theme are as in cp5.
  - **Bytes:** the table below.
