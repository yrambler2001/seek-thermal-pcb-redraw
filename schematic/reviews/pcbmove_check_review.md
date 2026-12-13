# Review rv-pm: the restructure (board sources into pcb/, docs into docs/) check

Reviewer rv-pm. Subject: the pure restructure of 2026-12-13 (the owner's decision): the nine board source folders +
sensors_common into `pcb/<board>/` (selftest/ stays at the root), the root docs into `docs/` (README.md ->
docs/METHOD.md), links to the removed output/answered/ and old output/user/ pages as plain text, tools via
`paths.board_dir()` / `PCB_DIR`. Commits on BASE d712e53: 43a8d2f (git mv only), bb36f6d (edits), e731ef6 (docs);
then 08f1d80 (new root README.md, LICENSE, LICENSES/). Check report `schematic/reviews/pcbmove_check.md` (untracked;
PASS). Read-only review: nothing written in the project except this file, no build, no commit, no push. Scratch only
in my scratchpad (rvpm/). `<project root>` = the project folder.

## Plan

1. Commit 1 = renames only (`git show --stat -M`, no content change); commits 2 / 3 = only the planned edits
   (re-derive a sample of each rule from plan.yaml; read the whole diff for anything unplanned).
2. Independent spot checks: fa.Board(B).photo_path(L) for every inputs.yaml layer of every board; decision-file
   references outside the board folder (models ../sensors_common/..., footprint_dirs); `git check-ignore` on every
   */models/* file; publish_export.py (--check-only) / publish_photos.py (--dry-run); tools/paths.py functions; grep
   for ROOT / "<board>" or a hard-coded root board folder in the tools.
3. Docs: link checker (markdown links + backticked repo-like relative paths) over docs/*.md, pcb/*/README.md,
   schematic/*.md, README.md; broken ones split into pre-existing (also broken at 1d165ee) and new; the removed-page
   wording (docs/SENSORS.md, pcb/Compact_PN_297_REV_2/README.md); no old root location of a moved doc / board left
   outside the keep-list.
4. The check report's EXPECTED classes (sample V9: fill noise / object order / d356 order / blob counts).
5. The owner's workflows: `python tools/draw.py <board>` briefs, review / compare tools, kicad_import.py, sensor_inputs.py
   (photo_set, SRC_ROOT), work/ paths.

## Progress / where I am

- [x] 1 commits (F1)
- [x] 2 spot checks (F2)
- [x] 3 docs (F3; fixes D1-D3)
- [x] 4 check report classes (F4)
- [x] 5 workflows (F5)
- [x] verdict

Where I am: done (2026-12-13). Scratch scripts / logs only in my scratchpad (rvpm/; the scratch clone, export and
output copies removed afterwards); nothing in the project written except this file (checked: no file under work/,
output/, pcb/, docs/, tools/, schematic/ ... newer than my first scratch script but this one); no build in the
project, no commit. Run in the project, all read-only: paths.py, publish_export.py --check-only, publish_photos
`board_photos(dry=True)`, kicad_import.py compare (`--from` the shared build), rename.py --dry-run with an empty map,
zonecheck.py without --png, samecopper.py, pcb_move.py --scan. KiCad (draw.py) ran only in a scratch clone.

## Verdict

**OK with fixes** (two small doc fixes, D1 and D2; D3 optional). The restructure is what it says: commit 1 is 1394
pure renames, commits 2 and 3 re-derive byte for byte from plan.yaml and contain nothing else, the YAML edits change
no data except the 145 photo paths (each one more `../`, every one resolving to the same photo) and the layout's
removed answered / user items; the tools reach the source folders only through `paths.board_dir()` / `PCB_ROOT`, and
every tool I ran works on the new tree (photo paths, models, footprint_dirs, .gitignore, publish_photos byte-identical,
publish_export check + scratch export, kicad_import, rename.py, sensor_inputs' photo sets); a fresh clone of HEAD
with no photo sets builds S206_8FPS `--drc --no-photos` IDENTICAL to the shared build. The check report's EXPECTED
classes hold on the files (three sets re-compared with my own code, the blob item traced to one 3.6 -> 4.3 mil^2 blob).
What is wrong is in the docs only: one half-prefixed or-list in docs/METHOD.md (D1) and, in the new root README.md
(08f1d80, after the check ran), bare doc names in the `docs/` row (four of them make `pcb_move.py --scan` fail at
HEAD; D2 prefixes all five). With D1 + D2
(text below) the scan, run in a scratch clone with the fixes applied, gives 27 ok / 0 problems; re-run it in the
project after the fix (P1) before commit 4 "verified".

Fixes (exact text in "Fixes" below): D1 docs/METHOD.md 1153; D2 README.md 46; D3 (optional) README.md 42 + 98;
P1 re-run the scan and record it with the check report.

## Findings

### F1. The commits: renames only, then exactly the plan

- **43a8d2f**: `git show -M --name-status`: 1394 entries, all `R100`, 0 insertions / 0 deletions; every destination is
  `pcb/<source>` except the five docs (README.md -> docs/METHOD.md, DRAFTING / SCHEMATIC / SENSORS / FIRMWARE.md ->
  docs/); per folder 130 / 278 / 308 / 166 / 86 / 92 / 91 / 91 / 96 / 51 = plan.md's table. Nothing tracked is left
  under an old root board folder and none of them exists on disk any more.
- **bb36f6d / e731ef6 re-derived from plan.yaml** (scratch script: each planned change applied by line / column /
  old -> new to the previous commit's blob, compared with the commit's blob): 175 / 175 files of commit 2 (430 changes:
  IN 145, DOCN 151, SRC 75, CODE 36, PH 12, GI 10, REL 1) and 20 / 20 files of commit 3 (555 changes: SRC 325, DOCN
  133, ANS 46, PH 26, NOTE 20, REL 3, DOC 2) come out byte-equal; the commits change no file outside the plan and the
  plan names no file the commits leave out. Commit 3 touches .md files only.
- **What the edits can reach**: of the 161 YAML files in commit 2, 151 load to the same data (comment-only edits); the
  other 10 are the nine inputs.yaml (145 values, each the old `file:` with one more `../`, nothing else) and
  schematic/output_layout.yaml (only `answered:` and `user.items` gone). tools/draw.py and tools/kicad_build.py: AST
  equal (comments / docstrings only); the other 11 tools changed code, all of it read (the CODE list of plan.md:
  `paths.board_dir()` / `PCB_DIR` / `PCB_ROOT` / `ROOT_BOARDS`, footprint_dirs from `PCB_ROOT`, answered_dir() and the
  user items gone, schcheck's two messages naming the real nets.yaml path). Every edited tool imports `paths`.
- **Rule samples**: IN all 145 (F2); REL all 4 (`pcb/S206_8FPS/README.md` -> `../../docs/{SENSORS,METHOD,DRAFTING}.md`,
  the S304_Nano_27FPS inputs.yaml comment `..\..\..\aligned_sensors\S304_full_27\`: all resolve); GI all 10 (F2);
  CODE all 36 (above); SRC / PH / DOCN through the link check (F3) plus a scan of the character before each planned
  token: 354 after a backtick, 197 after a space, 143 after `(`, 26 at a line start, one after `**` (fine) and **one
  after `|`** (D1 below: an or-list half prefixed). ANS / NOTE / DOC read (F3).

### F2. Spot checks: photos, decision references, .gitignore, publish tools, paths.py, no root joins

- **Photos**: `fa.Board(B).photo_path(L)` for every inputs.yaml layer of the nine boards and selftest: 155 / 155 exist
  and each resolves to the same file as the old entry (git show 1d165ee:<B>/inputs.yaml resolved from `<root>/<B>`).
  No other `file:` entry in inputs.yaml.
- **Decision references outside the board folder**: every `model: {file: ...}` of each board's footprints, parts and
  shared footprint folders resolved as `fa.model_path` does: 4 / 4 / 6 / 4 camera, 10 x 5 sensor, all on disk
  (`../sensors_common/models/...` = pcb/sensors_common/models/, `models/...`, `${KICAD10_3DMODEL_DIR}/...`);
  `footprint_dirs: [sensors_common/footprints]` (5 sensor boards) -> pcb/sensors_common/footprints/ exists;
  `decisions.Design(B)` for all ten boards: 0 problems.
- **.gitignore**: all 29 files under any `*/models/` on disk are tracked, and `git check-ignore --no-index -v` shows each
  re-included by its own `!pcb/*/models/...` rule (INDEX.md x5, the owner's 24 STEP files); probes: a manufacturer
  .step and any other file in a models/ folder (also a subfolder) ignored, INDEX.md / Sensor_COB_*.step not ignored.
  Only side effect: `selftest/models/<non-.step>` is no longer ignored (the old `*/models/*` covered it); selftest
  has no models/ folder, so nothing changes (no fix).
- **publish_photos.py**: `board_photos(..., dry=True)` for S206_8FPS and Nano_PCB5070_REV_8 (15 entries): every
  entry's sha256 / crop / size equal to the tracked photo/<board>/photos.yaml (byte-identical AVIFs from the moved
  inputs). **publish_export.py**: `own_models()` 11 (as at BASE), `deny_dir_names()` = .history / check / compare /
  pcb review / selftest / user; `--check-only work/github/export`: check OK (58 s); a scratch export
  (`--dest <scratch> --boards S206_8FPS,Mosaic_PCB604_REV_B --no-photos`): export OK, 203 files, the owner's models
  in every 3dmodels/ (faithful + both variants).
- **tools/paths.py**: the listing prints `source folders: pcb/<board>/ (selftest: selftest/)`; `get board_dir` ->
  `pcb/Mosaic_PCB604_REV_B`, `selftest`, `pcb/sensors_common`; `get user_dir` / `user_draw_dir S206_8FPS` ->
  `output/user`, `output/user/S206 8FPS draw`; `get answered_dir` -> "no path function" (removed); no live tool calls
  answered_dir() or user_dir(item) (only tools/output_layout.py, a kept history tool that no longer runs, as the
  tooling report says).
- **No root joins left**: grep over tools/*.py (the six history / migration tools aside) for `ROOT / <var>`,
  `f"{B}/decisions..."`, a board name followed by `/` in a string, and globs over the root: none. The hard-coded board
  names left (boardview.py BOARDS, compare_html.py --boards default, zonecheck.py OFFSET_BOARD) are names, not folders.

### F3. Docs: links, removed pages, old places

- **Link check** (scratch script; markdown links + backticked tokens starting with a repo folder, `../` / `./` or a
  root file name; patterns with `<...>`, `*`, `{}`, `...` skipped; a token resolves from the project root (the docs'
  convention) or, for `../`, from the doc's folder; on disk for the new tree, in `git ls-tree 1d165ee` for the old):
  21 live docs (README.md, docs/*.md, pcb/*/README.md, pcb/*/models/INDEX.md, datasheets/INDEX.md; schematic/ holds
  no live .md, only the 102 review reports, records kept as written): 799 path tokens, 757 resolve, 42 do not, no
  markdown link except README.md's one https link.
  - **38 pre-existing** (the same doc / token broken at 1d165ee after mapping pcb/ and docs/ back): generated pages
    that are not built now (`output/.../pcb review/index.html` x27, `output/compare/index.html` / `data.json`),
    or-lists / placeholders (`schematic/rename/catalogue_oc2|oc3.yaml`, `work/Mosaic_PCB604_REV_B/drafts/X`), the
    firmware repo's `docs/PCB_NAMES_RENAME.md` (FIRMWARE.md says "repository s-f": clear in context), the removed
    `tools/netrename.py` in a dated plan table, and METHOD.md's command line `../../.venv/Scripts/python.exe tools/draw.py
    A --drc` (run "from that folder", a 2026-11-26 record).
  - **4 new, all in the new root README.md line 46**: the `docs/` row names `METHOD.md`, `DRAFTING.md`, `SENSORS.md`,
    `SCHEMATIC.md`, `FIRMWARE.md` bare. Readable in that row, but against the docs' root-relative convention, and
    `pcb_move.py --scan` at HEAD (08f1d80) now fails on exactly these (4 problems, 26 ok); the check report's scan
    ran at e731ef6, 39 s before 08f1d80, so the PASS does not cover README.md (D2).
  - 59 tokens broken at 1d165ee are gone: the 46 output/answered/ links and old output/user/ items, now plain text.
- **Removed pages as plain text**: every former link in docs/SENSORS.md (18) and pcb/Compact_PN_297_REV_2/README.md (13)
  read in context; headings read "(2026-12-02, answered page, removed 2026-12-13)", sentences "choices page removed
  2026-12-13" / "to the user on the answered page, removed 2026-12-13": natural, the owner's approved wording. A few
  read a little stiff ("**Stop S2 page** (removed 2026-12-13) (scratchpad ...)", "choices page (answered page, removed
  2026-12-13)", SENSORS.md 986 "the used copies renamed (removed 2026-12-13)"): understandable, left as they are (no
  over-polishing). No live doc or live tool names output/answered/ any more; output/user/ appears only as
  `output/user/<board> draw/` (kicad_import.py's place).
- **Old places**: in the live docs no board folder at the root (the only hits are the decided `footprint_dirs:
  [sensors_common/footprints]` value, docs/METHOD.md 97 and pcb/sensors_common/README.md 14), no placeholder source
  path without pcb/ (`<B>/decisions/...` etc.: none), bare root doc names only inside the layout note ("the docs are in
  `docs/` (METHOD.md ...; DRAFTING.md, ...)", clear) and README.md 46 (D2). YAML comments of pcb/, schematic/,
  schematic_common/, selftest/: none. Tool comments / docstrings: none (sch.py 2901's emitted "SENSORS.md" kept by
  design).
- **One wrong edit** (D1): docs/METHOD.md 1153 (the 2026-11-26 "previous version" note) now reads "since the rename
  from `Mosaic_PCB604_REV_B|pcb/Nano_PCB5070_REV_8/models`": the SRC rule prefixed the second half of an or-list only
  (plan.md's "or-lists ... 0" missed it).
- **Mosaic_PCB604_REV_B has no README.md** in its folder (its record is docs/METHOD.md), but the new root README says
  "Details: `docs/METHOD.md` and each board's `pcb/<board>/README.md`" and its `pcb/<board>/` row lists "the board's
  README" (D3, small); the layout note's "(... models/, README.md)" is the same simplification, left as is.

### F4. The check report's EXPECTED classes: right

82 EXPECTED = 27 sets x (copper fill + object order + d356 order) + 1 gerbcheck blob count. Re-checked with my own
compare (scratch fabcmp.py: gerbonara objects as a normalized multiset (aperture by shape and size, not number), regions
as shapely unions with the symmetric difference and whatever of it survives a 2.5 um inward buffer; .d356 sorted
records; .drl comments aside) on three sets, before = work/pcbmove/before/boards/<B>/fab/<set>/first, after = output/:
- S206_8FPS faithful ENIG: B_Cu fill only (same 292 objects, 108 regions, sym. diff 162 um^2, nothing wider than
  5 um); 8 Gerbers same objects in another order; Edge_Cuts / F_Paste / both drills equal; d356 same 178 records in
  another order = the report's "1 copper fill, 8 order, d356 order".
- Mosaic_PCB604_REV_B faithful ENIG: fill in B_Cu / F_Cu / In2 / In3 (230 / 68 / 241 / 12 um^2, nothing wider than
  5 um), 8 same-object files, d356 438 records reordered = "4 copper, 8 order".
- Compact_PN_297_REV_2 jlcpcb ENIG: fill in B_Cu / F_Cu / In3 (644 / 56 / 70 um^2, nothing wider than 5 um), 9
  same-object files, d356 reordered = "3 copper, 9 order".
- The blob item (Compact_PN_297_REV_2 jlcpcb gerbcheck B.Cu 214 -> 215 EXTRA): the two gerbcheck logs differ in that
  one summary line only; `zonecheck.py ... B.Cu --variant jlcpcb --gerber DIR --top 500` (no --png: print only) on both
  sets: all 261 BEFORE blobs found again (same place, area within 0.1 mil^2); the one new blob EXTRA (383.3, 163.6)
  4.3 mil^2 is there before too at 3.6 mil^2 (`--box 370 150 400 180 --min-area 0.5`): it crossed the 4.0 mil^2
  listing limit with the fill variant. Threshold noise, as classed.
V4-V8 / V10 list only OK lines (samecopper IDENTICAL 27 / 27, netlists, schematic files, pairs, boardview, review
pages); nothing there needs a class.

### F5. The owner's workflows

- **`python tools/draw.py <board>`** (agent briefs, DRAFTING.md, README.md's "Rebuilding"): board names are unchanged
  and `fa.Board` takes its folder from `paths.board_dir`; work/<B>/ (fa.work_dir) and output/ are unchanged. Shown on
  a fresh `git clone` of HEAD in my scratchpad (one level deeper than the project, so no photo set resolves):
  `draw.py S206_8FPS --drc --no-photos` built in 10 s, readback 0 differences, DRC 0 / 0 (+1 decided exclusion), and
  `samecopper.py work/S206_8FPS <clone>/work/S206_8FPS` = IDENTICAL (tracks, vias, zones, fills within 0.005 mm,
  DRC markers). So the root README's rebuild recipe works from a clone, and nothing outside the repo but the photos is
  needed. The README's commands use options that exist (draw.py --drc / --no-photos / --variant, fab.py --set,
  boardview.py --check, sch.py --pair --publish).
- **Docs' commands with source paths**: `netcheck.py Mosaic_PCB604_REV_B DIR`, `rename.py <B> ... [--dir COPY]`,
  `trackcheck.py ... --reading` (folder relative to the project root, default now `pcb/<B>/netlist/agreed|team1`):
  consistent with the tools. `rename.py S206_8FPS --nets <empty map> --dry-run`: runs, 0 changes, writes nothing
  (rename.py hands decisions.Design the root-relative `pcb/<B>`, which board_dir takes as it is).
- **kicad_import.py** (the user's drawing copies): compare mode against the shared build (`--from`): "no track
  changes"; `--make-copy` then compare with `PCB_OUTPUT_ROOT` pointing at a scratch copy of one board: the copy lands in
  `<root>/user/S206 8FPS draw/` (paths.user_draw_dir, unchanged) and compares clean. output/user/ does not exist in the
  project now (the owner removed the old items); the tool makes it on --make-copy.
- **sensor_inputs.py**: `photo_set()` for the five sensor boards = S206_full / S206_half / S304_full / S304_half /
  S304_full_27 (read from pcb/<B>/inputs.yaml), each present in SRC_ROOT (unchanged: relative to the project root,
  or PCB_SENSOR_SRC), in aligned_sensors/boards.json and with its pcb/<B>/registration.yaml. convert / warp not run
  (they write work/).
- **Review / compare tools**: review_html.py, boardview.py, gerbcheck.py, zonecheck.py, maskcheck.py, view.py,
  measure.py, compare_html.py take board names and go through fa.Board / paths (no root join, F2); V10 of the check
  covers the review pages and boardviews; compare_html.py --prev on an unmoved tree was run by pm1 (run 1, 0.0 %);
  I did not run it again.
- **Outside the repo**: agent briefs / memory notes that name `<B>/decisions/...` need `pcb/<B>/...` (the tooling
  report's step 9; not visible to me); the old migration tools (board_rename, sensor_rename, camera_rename,
  output_layout, rename_check) do not run on the new tree, as decided (history, old-name pass later).

## Fixes

**D1** `docs/METHOD.md` line 1153 (the 2026-11-26 "previous version" note). Problem: the SRC rule prefixed only the
second half of an or-list. Change

    rename from `Mosaic_PCB604_REV_B|pcb/Nano_PCB5070_REV_8/models`), then from that folder

to

    rename from `pcb/Mosaic_PCB604_REV_B/models` / `pcb/Nano_PCB5070_REV_8/models`), then from that folder

(Not `pcb/Mosaic_PCB604_REV_B|Nano_PCB5070_REV_8/models`: --scan flags its `Nano_PCB5070_REV_8/`; tried in the
scratch clone.)

**D2** `README.md` line 46 (the `docs/` row of "What is where"). Problem: bare `METHOD.md` / `DRAFTING.md` /
`SENSORS.md` / `SCHEMATIC.md` / `FIRMWARE.md`, against the docs' root-relative convention; `pcb_move.py --scan` at
HEAD: 4 problems. Change the row to

    | `docs/` | the method and working log (`docs/METHOD.md`), the rules the drafting agents followed (`docs/DRAFTING.md`), the sensor boards (`docs/SENSORS.md`), the schematic stage (`docs/SCHEMATIC.md`), the firmware cross-check (`docs/FIRMWARE.md`) |

**D3** (optional) `README.md`: pcb/Mosaic_PCB604_REV_B/ has no README.md (its record is docs/METHOD.md). Line 42,
change "the photo inputs list, the board's README and review reports, its 3D models" to "the photo inputs list, the
board's README (Mosaic_PCB604_REV_B's record is in `docs/METHOD.md`) and review reports, its 3D models"; line 98,
change "Details: `docs/METHOD.md` and each board's `pcb/<board>/README.md`." to "Details: `docs/METHOD.md` (with
board Mosaic_PCB604_REV_B's record) and each other board's `pcb/<board>/README.md`." (scan-clean, tried.)

**P1** (process) After D1 + D2: `.venv/Scripts/python.exe tools/pcb_move.py --scan` in the project (seconds; expected
"27 ok, 0 problems") and add its result to `schematic/reviews/pcbmove_check.md`'s "Also" section (its scan ran at
e731ef6, before 08f1d80), then commit 4 "verified". No rebuild needed: D1-D3 touch .md files only.

Not fixed on purpose (no over-polishing): the few stiff removed-page phrases (F3), the layout note's "(... models/,
README.md)" (Mosaic has none), `selftest/models/` non-STEP files no longer ignored (no such folder).

## Could not check / not checked

- Full rebuilds: none in the project (rule); I relied on the check report's V4-V10 for the 27 builds and re-compared
  3 of the 27 fab sets myself (all three classes found as reported); one scratch-clone build of one sensor board.
- compare_html.py, review_html.py, boardview.py, fab.py, sch.py / schcheck.py not run by me (V5-V10 and pm1's run 1
  cover them); sensor_inputs.py convert / warp and kicad_import.py --write not run (they write into the tree).
- Agent briefs and memory notes outside the repo, and the owner's own shortcuts / KiCad recent-file lists.
- The 844 kept review-report mentions and the 69 kept YAML scalars were not re-read one by one (kept by design; the
  layout note explains the old paths there).
