# Rename 3 (camera boards) tooling: agent cr1

Task (the orchestrator, 2026-12-12, the user: "Full rename"): Mosaic -> Mosaic_PCB604_REV_B, Compact ->
Compact_PN_297_REV_2, Compact_Pro -> Compact_Pro_PN_714_REV_D, Nano -> Nano_PCB5070_REV_8 as IDENTIFIERS everywhere;
product / firmware / model names stay. Deliverables: schematic/rename/camera.yaml, the tool + rename_check support,
text-candidates report, scripts (not run), dry run + scratch-clone apply test + private builds, path lengths.
No commit, no apply in the real tree, no build before the shared rebuild's "ALL DONE".

## Plan
1. Read the precedent (sensor_rename.py, rename_check.py, board_rename.py, sensors.yaml, paths.py, output_layout.yaml,
   rename2 scripts / reports) and the occurrences of the four short names in the tracked tree.
2. Classify the occurrences: identifier contexts (renamed) vs product / firmware / model / prose (kept).
3. Write camera.yaml (mapping, R1-R7, rules, keep spans, mapping note) and the tool (camera_rename.py, reusing
   sensor_rename / board_rename helpers) + rename_check --map support.
4. Dry run; text-candidates report; iterate until 0 problems and the split looks right.
5. Scripts: baseline (or reuse of the rebuild's output/) + work/rename3/cr1_rebuild.sh.
6. After ALL DONE: scratch-clone apply test, private builds (2 camera boards + 1 pair) and checks; path lengths.
7. Final report.

## Progress
- (step 1) started 2026-12-12; shared rebuild running (started 03:01).
- (step 1) precedent read: sensor_rename.py, rename_check.py (V1-V10, SensorNames), board_rename.py (EMITTED,
  doc_patterns, apply helpers), sensors.yaml, boards.yaml, paths.py, output_layout.yaml / .py, sr1_rebuild.sh,
  ol_rebuild.sh, rename2_tooling_sr1.md.
- (step 1) inventory (tracked, review reports and the earlier renames' decision files excluded): 1753 short-name
  tokens in 77 files: .md 1189 (FIRMWARE 299, DRAFTING 239, README 216, the board READMEs ...), YAML ~300 (pair maps
  147, output_layout.yaml 23, sheet texts, fab notes, parts descriptions, land types), .py 61. Tracked paths: the 4
  board folders (862 files), 29 rename maps, 5 pair maps, 2 land types. No `out/<B>`, `review_<B>`, `<B>-<variant>` or
  lib-nickname forms left in live files (step 1 rewrote them).
- (step 2) split found: every YAML scalar hit is an emitted text or data (keys, values, land types, mate b, erc where);
  no non-emitted YAML note holds a short name; product / firmware names sit in sheet texts (MCU sheets), YAML comments
  and docs. Python: only strings (code dicts / lists, help texts, PAIR_DOC) and docstrings; no code token.
- (step 3) schematic/rename/camera.yaml written (mapping, R1-R7, context rule data / prose / kept / paths, keep files,
  keep spans by class, instruction patterns, 4 pair_name overrides, mapping note, work / old output / prl lists).
- Finding: the camera board folders under output/ KEEP their names, so the rebuild writes <new>.* beside the stale
  <old>.* files (sch.py only deletes `<board>*.kicad_sch`; draw.py / boardview / review keep other names): R5 needs
  the old-name files moved out first (tool --old-outputs, script step), else rename_check V6 flags them and KiCad
  sees two projects in one folder.
- (step 3) tools/camera_rename.py written (sibling of sensor_rename.py, importing its / board_rename.py's helpers):
  place rule data / prose / kept per file kind (YAML via yaml.compose + board_rename EMITTED / NOTE_KEYS; Python via
  tokenize + ast docstrings; docs: first-line title = data); instruction patterns and keep spans from camera.yaml;
  overrides (`texts`), line edits (`code`), mapping note after the last top note block; read-back per place;
  --scan, --text-candidates (every token with its class), --old-outputs (R5 list / mv lines).
- (step 4) dry runs at 6486c0b (+ the orchestrator's staged output_layout_check.md, so a preview only): 0 problems,
  residual 0, kept forms renamed 0. Fixes from reading the split: pair-folder pattern first (DRAFTING.md:888
  "output/pairs/S304 9FPS + Mosaic/" was caught by `board folder`), new patterns `command substitution` ("every
  `Mosaic` in its commands ... reads `Compact`", 9 docs) and map alternations (`Mosaic|Nano_sync2.yaml`), the pair ref
  prefix keep span also before a backtick; keep-span regexes: literal spaces outside [] also match a wrapped line.
- Shared rebuild finished: ALL DONE, output_layout_check PASS (3654 file pairs).
- (step 5) rename_check.py camera mode: CameraNames (data rule on the before side, all nine boards for PCB /
  schematic / fab / boardview), V3 = camera_rename's scan, the snapshot's own log tag read from meta.json (a snapshot
  of the ol1 logs), --boards filter for partial tests. Identity test on the current tree against a test snapshot of the
  shared rebuild (work/rename3/test_before, taken from output/ + ol1 logs, 6.6 s, 0 problems): PASS V1-V10 (0
  UNEXPECTED / MISSING).
- (step 5) camera_rename.py --old-outputs (113 paths today: 108 in the four board folders, 5 pair folders),
  --old-outputs --move, --prl-copies [--apply]; scripts work/rename3/cr0_baseline.sh (reuse with checks / REBUILD=1)
  and cr1_rebuild.sh written (not run in the project).
- (step 6) scratch clone work/r3c (short path: KiCad's 253 limit; the clone's tracked files copied byte for byte from
  the project, autocrlf: index refreshed by `git add -u`, no content change), the camera boards' git-ignored files
  (models) copied in; tooling commit there = BASE 433eeb7: dry run 0 problems; --apply-moves (898 x R100, ignored
  files 22 / 22 moved along), --apply-edits (49 files, 262 changes), --apply-docs (17 files, 445 changes), read-back 0
  failed, each committed there; a second dry run plans nothing (0 problems after the fix: an override whose scalar
  holds its new value under the renamed key = done already); --scan 0 listed; rename_check V1-V3 vs the test
  snapshot: PASS (manifest 894 same + 26 edited as planned; first commit = 898 renames only; 66 plan entries exact).
- (step 7) path lengths with the new names (root 52 characters; scratchpad script, read only): output/ longest 215
  (Compact_Pro jlcpcb / pcbway .pretty, the shutter footprint, 73-character file name), work/<camera board> 205
  (schematic/sn1/check/proj/...), board folders 148, work/rename3/old_output/ (the quarantine, old names) 226; none
  over 230. Hypothetical: a --work id that repeats the board name (`<id>_<board>_fix/check/proj/...`) reaches 243 on
  Compact_Pro and 239 on Compact (none exists today): --work ids should stay short and never repeat the board name.
- (step 6) private builds in the clone running (cr1_rebuild.sh with overrides: Mosaic, Compact_Pro, Nano, S206_32FPS,
  S304_Nano_27FPS x3 + sch / schcheck / review / fab / boardview, pairs S206_32FPS+Mosaic_PCB604_REV_B and
  S304_Nano_27FPS+Nano_PCB5070_REV_8, --no-photos, no gerbcheck; rename_check --boards ... vs the test snapshot).
- (step 6) clone run 1 (03:34): camera chains readback 0 / DRC 0 / 0 (Mosaic x3, Compact_Pro, Nano so far); Mosaic
  schematic: ERC 0 left, parity 0, netlist 67 / 67, names 0, Drawing lint 0 problems; boardview 269 / 269 pins; fab x3
  exit 0. The two sensor chains failed in the clone only (their git-ignored 3D models in sensors_common/models were not
  copied; copied now, rerun after run 1). FINDING: S206_32FPS's schematic lint 1 problem (before 0): root texts[0]
  "P3 (to Mosaic_PCB604_REV_B's J3), J1 (FPC, not fitted), TH1 / TH2" overlaps the next caption "LDO U2: VIN_A ->
  +2V8_CAM" (x 3300). A width estimate of all 30 changing sheet texts (scratch script, stroke-font widths of
  tools/sch.py): 8 pass their frame's right edge or reach the next text: the five sensor root sheets' "Plugs into board
  <M>'s J3 ... split variant of board <C>." (+1774 to +1867 mil, frame edge 6650 passed by 351-748 mil),
  S206_32FPS / S304_18FPS root texts[0] (next caption at 3300: +339 / -30 mil), the p3_plug template note (+553 mil
  past its frame). The lint checks text against text only, not frames: these need a layout / wording decision (open
  question 1).
- (step 6) clone run 1 pairs (published although the sensor PCBs were missing: the overview is drawn from decisions):
  pair lint S206_32FPS+Mosaic_PCB604_REV_B 5 problems, S304_Nano_27FPS+Nano_PCB5070_REV_8 1 (before: 0 / 0, ol1):
  the overview's "Differences" column holds the known notes UNWRAPPED (tools/sch.py pair_root: two columns 5300 mil
  apart, only the extra / absent lists go through pair_wrap), so a note that grows past 5300 mil runs into the second
  column's line. Width estimate over all five pairs: 12 known notes pass 5150 mil after the rename (4 + 5 on the two
  S206 pairs, 1 on S304_18FPS+M, 2 on S304_Nano_27FPS+N), none before. (+ the sensor root text above, drawn again as
  a sub-sheet of the pair.) Open question 1.
- (step 6) clone run 1 checks (rename_check --map camera.yaml --boards Mosaic,Compact_Pro,Nano,S206_32FPS,
  S304_Nano_27FPS vs the test snapshot): camera boards all as wanted: **samecopper IDENTICAL 9 / 9** (Mosaic,
  Compact_Pro, Nano x faithful / jlcpcb / pcbway; zone UUIDs from the new names, R7 confirmed), draw logs equal
  (readback 0, DRC 0 / 0 + the decided exclusions), sch / schcheck lines equal (ERC, parity, netlist, names, Drawing
  lint 0), 8 of 9 schematic files equal after mapping (the 9th = .kicad_pro: no layer presets in my --no-photos builds,
  a test artefact), netlists equal (49 / 80 / 54 components), fab sets x3 equal after mapping with the known benign
  classes only (fill rasters, Gerber object order, d356 order, drawing PDFs 0 word hunks), boardviews equal, review
  pages 5 sheets each. Sensor chains / pair checks: clone-only failures (models), rerun below. gerbcheck skipped (the
  clone has no photos). BUG found and fixed in rename_check: the pair file names got the stem replacement twice in
  camera mode (S_<new> holds S_<old> as a prefix): sch_compare now relies on the rule alone for the sensor / camera
  renames (rule_based()).
- Orchestrator FYI (a97badf = step 1 verified, on 6486c0b: .gitignore out/ line removed, one comment line of the review
  page's HTML template in tools/sch_review_html.py): cr0_baseline.sh's reuse condition now allows exactly these
  (rename_check never compares the review page HTML; V10 reads its log line and the PDF); tested: reuse_ok = 0 on the
  current tree.
- (step 6) clone run 2 (sensor chains after copying their models, both pairs again, the checks): sensors readback 0,
  DRC 0 / 0, boardviews 104 / 104 and 105 / 105 pins, fab x3 exit 0. rename_check (--boards 5 boards + their 2 pairs):
  V1-V4, V7, V10 PASS; **samecopper IDENTICAL 15 / 15**; V6: every .kicad_sch / table / family.kicad_sym equal after
  mapping, only the 5 .kicad_pro differ (layer presets: my --no-photos builds); V8: both pairs' files equal, the
  overview re-flowed (EXPECTED class), netlists equal (69 / 72 components); V9 15 sets equal with the benign classes
  only, gerbcheck lines MISSING (skipped: no photos in the clone); V5 / V8 UNEXPECTED = the new Drawing-lint problems
  only. Lint of the boards / pairs the run did not cover (sch + schcheck --no-erc --no-parity --no-net in the clone):
  S206_8FPS Sensor sheet 2 problems ("As built: land 17 (VBIAS; biased by Q1 on board Compact_PN_297_REV_2) ..." now
  on #PWR0025's body and a wire), S304_18FPS 0, S304_9FPS 0, Compact 0; pairs S206_8FPS+M 6 (4 overview notes + the
  2 sensor-sheet ones), S304_18FPS+M 1 (overview note), S304_9FPS+M 0.
- (step 6) R5 tools tested on a scratch output root (PCB_OUTPUT_ROOT = a copy of output/camera/Nano PCB5070 + the
  Nano pair folder, renamed clone): --old-outputs listed 28, --move moved them to work/rename3/old_output/<path>, a
  second listing 0; --prl-copies --apply copied 4 (board, jlcpcb, pcbway, pair), byte-equal, the rebuilt file kept as
  .generated.
- rename_check: camera.yaml `texts` entries marked `emitted: true` (an agent's shorter wording of an emitted text) are
  applied to the before side too, so a wording fix of the overflowing texts passes V6-V9; regression: identity V3 /
  V6-V8 / V10 PASS, clone V6-V8 unchanged.
- Cleanup: the clone work/r3c and the test snapshot work/rename3/test_before removed (mine only); evidence kept in
  work/rename3/test_logs/ (clone_check.md, clone_check_v123.md, cr1_run1.out, cr1.out, lint logs, plan_applied.md,
  plan_second.yaml, clone_commits.txt, test_identity*.md).

## Summary (2026-12-12, cr1)

Deliverables (nothing committed, nothing applied in the project):
- `schematic/rename/camera.yaml`: mapping R1, decisions R1-R7, the place rule, keep files, keep spans by class
  (product / firmware / model / sensor / prefix / record), 18 instruction patterns, 4 pair_name overrides, mapping note,
  work / old-output / prl lists.
- `tools/camera_rename.py` (NEW): dry run, --apply-moves / --apply-edits / --apply-docs, --scan, --text-candidates,
  --old-outputs [--sh | --move], --prl-copies [--apply]. `tools/rename_check.py`: `--map schematic/rename/camera.yaml`
  (CameraNames, V3 camera scan, snapshot tag from meta.json, --boards, emitted overrides; fix: no double stem
  replacement for rule-based renames). A-D and sensor modes unchanged in behaviour (identity tests).
- Scripts (not run in the project): `work/rename3/cr0_baseline.sh` (default REUSE of the output/ rebuild: checks, then
  the snapshot from output/ + the ol1 logs; REBUILD=1 = an old-name rebuild first) and `work/rename3/cr1_rebuild.sh`
  (work folders renamed, old-name outputs moved to work/rename3/old_output/, nine chains JOBS=9 with the three fab sets
  + boardview in parallel, pairs, self-test, .kicad_prl copies, rename_check -> schematic/reviews/rename3_check.md).
- Reports: `work/rename3/plan.md` / `plan.yaml` (dry run at a97badf + my uncommitted tooling: a preview; the apply
  modes refuse it) and `work/rename3/text_candidates.md` (every token with its class).

**Snapshot reuse: sound.** The before state is the output/ tree + work/<B> shared files + ol1 logs of the 6486c0b
rebuild, provided nothing rebuilt since and the commits after 6486c0b touch no build input. Verified now: no file of
output/ newer than ol_rebuild.out, every work/<B> readback / drc / schcheck older, and a97badf changes only .gitignore,
reviews and one template comment of tools/sch_review_html.py (the review HTML is never compared). cr0_baseline.sh
checks all of it again at BASE and refuses otherwise. A test snapshot taken that way (6.6 s) passed the identity test
V1-V10 and served the clone test.

## Order for the orchestrator

1. Commit the tooling (tools/camera_rename.py, tools/rename_check.py, schematic/rename/camera.yaml, this report).
   That commit = BASE. (Decide open question 1 first if wording overrides go into camera.yaml: they belong to BASE.)
2. `sh work/rename3/cr0_baseline.sh > work/rename3/logs/cr0.out 2>&1` (reuse: snapshot work/rename3/before, seconds).
3. `.venv/Scripts/python.exe tools/camera_rename.py` (dry run AT BASE); read work/rename3/plan.md.
4. `--apply-moves work/rename3/plan.yaml` -> commit 1; `--apply-edits` -> commit 2; `--apply-docs` -> commit 3.
5. KiCad closed: `sh work/rename3/cr1_rebuild.sh > work/rename3/logs/cr1.out 2>&1` (~5-15 min); a reviewer reads
   schematic/reviews/rename3_check.md; commit 4 "verified".
6. After the user's OK: delete work/rename3/old_output/ (113 paths today: listed in work/rename3/old_outputs.txt by the
   script).

## The identifier / prose split (dry run, live files; review reports and the earlier renames' records kept whole)

Renamed 698 tokens:
- data 251: emitted texts 169 (titles "Board Mosaic: ..." -> "Board Mosaic_PCB604_REV_B: ...", fab notes
  "(Compact.d356)", sheet texts "Plugs into board Mosaic's J3 ...", parts descriptions "(to Mosaic's / Nano's J3)",
  pair-map notes / split lines), YAML keys 29 (pair maps' boards / roles / through / extra / absent, output_layout
  boards), YAML values 27 (pair: S206_32FPS+Mosaic, complete: Compact_Pro, mate b: Mosaic.J3, erc where
  "/Mosaic/Camera/", fp: ARRAY0804_8P_Nano), Python 26 (boardview BOARDS, zonecheck OFFSET_BOARD keys, compare_html
  default, paths.py listing, samecopper help, sch / schcheck messages and PAIR_DOC);
- doc 434 (instruction patterns in docs / comments / docstrings): paths into a board folder 274, tool commands 56
  (`draw.py Mosaic --work <id>`, `paths.py get board_out Compact`), work paths 48, "every `Mosaic` in its commands ...
  reads `Compact`" 13, file names 9, pair names / stems 8, rename maps 6, folder entries 5 + alternations 4, spaced pair
  folders 4 ("output/pairs/S304 9FPS + Mosaic/" -> "... + Mosaic PCB604 REV B/"), land types 3, fab / review files 2,
  --boards 2;
- title 9 (the H1 of README, the board READMEs, the models INDEX files); override 4 (output_layout pair_name).
Kept 1568 tokens: prose 567 (docs 563: "board Mosaic's record", "**Vias on Compact:**", FIRMWARE's tables; YAML
comments 4), sensor board 516 (S304_Nano_27FPS / "S304 Nano 27FPS"), product 131 (Compact Pro 87, Nano 200 / 300 38,
Seek ..., "Mosaic 320x240", Mosaic Starter-Kit), firmware 63 ("Compact 1.3.0.8", "Mosaic 8.108.1.19", "Compact XR",
"the Mosaic 304-sensor firmwares", "Mosaic SGPIO builds"), model folder 84 ("Mosaic PCB604 REV B" ...), record 191
(the earlier mapping notes 174, the answered pages review_Compact / "review Compact Pro" 17), pair ref prefix 16
(`prefix: "Mosaic_"`, "Symbol Mosaic_U2", `Mosaic_` / `Nano_` in docs). Whole files kept: review reports, boards.yaml /
boards_text.yaml / sensors.yaml, camera.yaml, the rename tools, tools/output_layout.py.
In the emitted MCU-sheet texts the firmware notes stay ("Compact 0.7.0.7 to 1.3.0.8 ...", "The Compact Pro and Mosaic
304-sensor firmwares ...", "Nano 200 (42.32.3.10 ...)"); the scan of the renamed clone found 0 tokens left to rename
and 0 kept forms holding a new name.

## Open questions

1. **Emitted texts that no longer fit (needs a decision before commit 2 or a follow-up layout step).** New Drawing-lint
   problems (before: 0 everywhere): S206_32FPS root 1 (texts[0] "P3 (to Mosaic_PCB604_REV_B's J3), J1 (FPC, not
   fitted), TH1 / TH2" over the caption at x 3300), S206_8FPS Sensor 2 (texts "As built: land 17 (VBIAS; biased by Q1
   on board Compact_PN_297_REV_2) ..." on a power symbol and a wire), pair overviews S206_32FPS+M 4, S206_8FPS+M 4,
   S304_18FPS+M 1, S304_Nano_27FPS+N 1 (tools/sch.py draws the "Differences" known notes unwrapped in 5300-mil columns;
   12 notes pass the column after the rename, none before) + the sensor sheets inside the pairs. Not seen by the lint
   (frames): the five sensor root texts "Plugs into board <M>'s J3 by P3 ...; <S> + <M> = a split variant of board
   <C>." pass the Board frame's right edge (6650) by 351-748 mil, and the p3_plug template note by ~550 mil. Options:
   (a) shorter wordings as camera.yaml `texts` overrides with `emitted: true` (supported by the tool and rename_check),
   e.g. dropping "board " / using two text lines; (b) sch.py wraps the overview's known notes like the extra / absent
   lists (a tool change: the overview re-flows, rename_check's EXPECTED class covers it); (c) a sheet agent moves the
   colliding texts after the rename. Which?
2. Titles: I read R2's "titles" as the schematic titles and each doc's first-line H1 (9 tokens, e.g. "# pcb_faithful
   -- boards Mosaic_PCB604_REV_B and Nano_PCB5070_REV_8 redrawn ..."); section headings stay prose. OK?
3. R5 quarantine: the old-name outputs inside the kept output/ folders are MOVED to work/rename3/old_output/ before the
   rebuild (needed: else KiCad sees two projects per folder and rename_check V6 flags the stale sheets). fab/<set>/ is
   left to fab.py (it replaces the set folder whole). OK, or list-only?
4. Prose kept as the nickname includes `Compact_Pro` with its underscore and FIRMWARE.md's A-D table (`Mosaic`,
   `Compact` ... in backticks: a record). OK?
5. tools/output_layout.py is kept whole (step-1 tool; its STEP2 table and `check` read the old out/ names). OK?
6. schcheck.py PAIR_DOC (a printed help string = data): its trailing `#` comments lose their alignment (+13 to +24
   characters); 207 doc / YAML lines grow past 120 columns. Accept (no re-wrap)?
7. pair_name overrides for Compact / Compact_Pro ("Compact PN 297 REV 2", "Compact Pro PN 714 REV D") although no pair
   uses them today: kept for completeness.
8. Path lengths: none over 230 (output 215, work 205, quarantine 226); a --work id that repeats the board name would
   reach 243 on Compact_Pro: brief agents to keep ids short and never repeat the board name.
9. The output_layout.yaml line-5 comment ("Step 2 of the camera rename ... only edits this file") stays as written
   (prose, now history).

## Where I am

Done (2026-12-12 ~04:00). Nothing committed; project files touched: tools/camera_rename.py (new),
tools/rename_check.py, schematic/rename/camera.yaml (new), this MD; git-ignored: work/rename3/ (scripts, plan,
candidates, test_logs). Next: the orchestrator (Order above; open question 1 first).

## Q1 follow-up (the orchestrator's decisions, 2026-12-12)

Decisions received: Q1 fix the texts before BASE (full board names kept; preference: shorter wording via overrides,
else frame / move, for the pair notes sch.py wrap or wording); Q2-Q7 OK as proposed (Q6: accept, no re-wrap).
- Wording overrides (camera.yaml `texts`, `emitted: true`, 13 entries; widths in mil by sch.py's stroke-font table,
  old -> by the rule -> override; every one now inside its limit, the overflow estimate reports 0 of 30):
  - the five root captions "P3 (to <M> J3) ..." (limit 2250: the next caption 2300 mil on): S206_32FPS 2044 -> 2639
    -> 2168 ("P3 (to Mosaic_PCB604_REV_B J3), J1 (DNP), TH1 / TH2"; J1's FPC is named on the root and the Connector
    sheet), S304_18FPS 1675 -> 2270 -> 2206, S206_8FPS / S304_9FPS / S304_Nano_27FPS fit either way but take the
    same form;
  - the five "Plugs into <M> J3 by P3 (DF40C); <S> + <M> = split variant of <C>." (limit 5600 = the Board frame,
    x 1000 .. 6650): 6001-6398 -> 5153-5551 ("board" x2, "'s", "a", "plug" dropped: "Plugs into" says P3 is the plug);
  - the two S206 "As built: land 17 (VBIAS; biased by Q1 on Compact_PN_297_REV_2) has no trace here: open" (S206_8FPS
    at x 5300: 4177 ran onto #PWR0025 and the wire at x 9100 -> 3572; S206_32FPS the same form);
  - the p3_plug template note "Mates Mosaic_PCB604_REV_B J3 (DF40C(2.0)-24DS-0.4V): P3 n <-> J3 26-n if even, 24-n if
    odd" (3958 was already at its frame's edge; 4553 -> 3898).
  No frame or position changed (a geometry change would show as a V6 difference; not needed).
- Pair overview: tools/sch.py `pair_wrap_width()` wraps a known note wider than 5150 mil (the 5300-mil column less a
  gap) at word boundaries, continuation lines indented "    " (pair_root keeps them in the note's column). With the
  old names no note is that wide, so the old names' overview is unchanged: `camera_rename.py --overview-check` (the
  five pairs drawn again with --work, root sheets compared with output/'s, UUIDs numbered): all 5 EQUAL. After the
  rename 12 notes wrap (lines 6 -> 10, 8 -> 13, 4 -> 5, 6 -> 6, 8 -> 10). rename_check: the overview root is compared
  as a set of texts, so the wrapped notes are the known benign class "overview texts re-flowed (look at page 1)"
  (V8 EXPECTED), and the pair lint's text-count change equals that re-flow (V8 plint EXPECTED, 0 problems both sides).
- rename_check maps the before side with the `emitted: true` overrides (whole text, then the rule): V6 / V8 compare
  the overridden texts as planned.
- cr0_baseline.sh: tools/sch.py may differ from 6486c0b only when --overview-check passes (run by the script; tested
  against the working tree: reuse_ok 0).
- camera_rename.py: an override whose scalar already holds its new value is "done already" (second dry run).
- Dry run in the project (a97badf + uncommitted tooling incl. tools/sch.py): 0 problems; name 228, text 17 (13 Q1 + 4
  pair_name), title 9, doc 434; residual 0.
- Re-test: a fresh clone work/r3c (tooling incl. Q1 = its BASE 2f435f1): dry run 0 problems, moves / edits (252
  changes) / docs (445) applied, read-back 0 failed, second dry run plans nothing (21 done already), V1-V3 PASS
  against a new test snapshot of output/ (work/rename3/test_before); the full rebuild of all nine boards + five pairs
  running.
- Re-test result (clone, all nine boards x faithful / jlcpcb / pcbway, schematics, fab sets, boardviews, all five
  pairs, self-test; --no-photos, no gerbcheck): **Drawing lint 0 problems on all nine boards and all five pairs**
  (before the fix: S206_32FPS 1, S206_8FPS 2, pairs 5 / 6 / 1 / 0 / 1). rename_check (full, vs the test snapshot of
  output/): V1-V5, V7, V10 PASS; samecopper IDENTICAL 27 / 27; V5: ERC / parity / netlist / names / Drawing lines of
  every board equal to the ol1 run's; V6: every .kicad_sch, family.kicad_sym and table equal after mapping (the
  overrides included), only the nine .kicad_pro differ (layer presets of my --no-photos builds: a test artefact); V7
  nine netlists equal; V8 all five pairs: psch / pcheck (ERC, nets) / preview lines equal, files equal, netlists
  equal, 5 x "overview texts re-flowed" + 5 x "plint +2..+7 texts = the re-flow, 0 problems" (EXPECTED); V9 27 sets
  equal with the benign classes only, gerbcheck MISSING x 27 (skipped); V10 32 OK. Self-test DRC 50 (as before, by
  design). Rendered at 150 dpi and looked at: the S206_32FPS caption, the S304_Nano_27FPS "Plugs into" line (inside
  its frame, the closest: ~1 mm), the S206_8FPS land-17 note (clear of the GND wire), the template note (inside the P3
  frame), the S206_8FPS+M and S304_Nano_27FPS+N "Differences" frames (wrapped notes in their column, no overlap).
  Evidence: work/rename3/test_logs/q1/ (clone_check.md, cr1.out, lint / pcheck logs, the PNG crops, plan_applied.md,
  plan_second.yaml). Clone and test snapshot removed.
- work/rename3/logs/ created (the scripts' log redirect needs it before they run).

## Updated summary after Q1 (supersedes the open questions above: Q1 fixed, Q2-Q7 decided as proposed)

- Q1 fixed without any geometry change: 13 wording overrides in camera.yaml (`emitted: true`; the five root
  captions, the five "Plugs into" lines, the two S206 land-17 notes, the p3_plug template note; every board name
  still in full) and a width-based wrap of the pair overview's known notes in tools/sch.py (pair_wrap_width, 5150 mil;
  the old names' overviews proven unchanged by camera_rename.py --overview-check). Lint 0 everywhere, the overflow
  estimate 0 of 30 sheet texts.
- Files to commit as BASE: tools/camera_rename.py (new), tools/rename_check.py, tools/sch.py, schematic/rename/
  camera.yaml (new), this MD. cr0_baseline.sh accepts tools/sch.py by running --overview-check itself.
- The dry run in the project (a97badf + this tooling uncommitted, a preview): 0 problems; moves 4 folders + 36 files;
  edits 49 files (252 changes: name 228, text 17, ...), docs 17 files (445 changes + 17 notes); residual 0. The split:
  renamed 688 (name 228, doc 434, title 9, override 17), kept 1567 (prose 567, sensor 515, record 191, product 131,
  model 84, firmware 63, prefix 16); work/rename3/text_candidates.md.
- Order as above (1. commit the tooling = BASE; 2. cr0_baseline.sh; 3. dry run at BASE; 4. the three apply commits; 5.
  cr1_rebuild.sh; 6. work/rename3/old_output/ to the Recycle Bin after verification).

## Where I am (final)

Done 2026-12-12 ~04:15. Nothing committed. Project files touched: tools/camera_rename.py (new), tools/rename_check.py,
tools/sch.py (pair_wrap_width), schematic/rename/camera.yaml (new), this MD; git-ignored: work/rename3/ (scripts,
plan, candidates, logs/, test_logs/).
