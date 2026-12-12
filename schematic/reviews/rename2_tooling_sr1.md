# Sensor-board rename: tooling (agent sr1, 2026-12-12)

Rename: S206_full -> S206_32FPS, S206_half -> S206_8FPS, S304_full -> S304_18FPS, S304_half -> S304_9FPS,
S304_full_27 -> S304_Nano_27FPS. This agent built the tool, the decisions file, the scripts and a DRY-RUN plan; the
orchestrator applies. Nothing committed, nothing moved in the project, no project file edited except tools/, the new
decisions file and this MD (+ git-ignored work/rename2/).

## Summary

- **Deliverables:** `schematic/rename/sensors.yaml` (mapping, N1-N9, land-type map, keep files / keep spans with
  reasons, mapping note, work / out / prl lists); `tools/sensor_rename.py` (NEW: dry run, --apply-moves,
  --apply-edits, --apply-docs, --scan, --text-candidates); `tools/rename_check.py --map schematic/rename/sensors.yaml`
  (sensor mode of the snapshot and V1-V10; A-D mode unchanged); `tools/sensor_inputs.py` photo_set() (a code change
  made BEFORE the rename, see Exceptions E1-E3); `work/rename2/sr0_baseline.sh`, `work/rename2/sr1_rebuild.sh` (not
  run); the plan `work/rename2/plan.yaml` + `plan.md`.
- **Dry run (project, BASE 57e1bcc + the uncommitted tooling):** 0 problems. Moves: 5 board folders (456 tracked
  files, no ignored files inside) + 40 files (29 rename maps, 5 pair maps, 6 land types) = 496 renames. Edits: 2454
  name tokens + 134 land-name tokens in 417 files (404 non-doc files 1768 changes, 13 docs 820 changes + 13 mapping
  notes). Kept: 108 tokens in keep spans, 4112 in whole kept files (3922 review reports, 190 the A-D decision files).
  Residual scan of the tree as planned: 0 hits, 0 kept references renamed.
- **Tests:** identity test of rename_check --map on the current tree: PASS (V1-V10, 0 UNEXPECTED / MISSING). Full
  apply test in a scratch clone: tooling commit = BASE, --apply-moves (R100 x 496) / --apply-edits (404 files) /
  --apply-docs (13 files), each committed there, read-back 0 failed; rename_check V1-V3 PASS; a second dry run plans
  nothing. Private builds of the RENAMED tree (all five boards x faithful / jlcpcb / pcbway, `--work`, `--no-photos`,
  in a clone inside work/rename2): readback 0, DRC 0 / 0 (exclusions as decided), **samecopper IDENTICAL in 15 of 15**
  against the current builds (land names mapped; zone UUIDs from the new names, N9 / fx3 confirmed); private sch +
  schcheck of the five: 0 / 0, ERC / Parity / Netlist / names / Drawing lines identical to rn1's (Drawing lint 0
  problems with the longer texts); every .kicad_sch, family.kicad_sym and table equal to out/<old> after UUID
  numbering + the rule (the .kicad_pro differs only by the layer presets of my --no-photos builds); netlists (V7)
  equal. Evidence: `work/rename2/test_logs/`. The clones were removed afterwards.
- **Main boards:** their root sheet texts name the sensor boards (emitted): the four schematics change. Their copper
  does not, but fab.py's staleness check covers every decisions/*.yaml, so the scripts redraw them x3 (V4 must say
  IDENTICAL); their fab sets are not rebuilt (unchanged inputs).

## Order for the orchestrator

1. Commit the tooling (tools/sensor_rename.py, tools/rename_check.py, tools/sensor_inputs.py,
   schematic/rename/sensors.yaml, this report). That commit = BASE.
2. `sh work/rename2/sr0_baseline.sh > work/rename2/logs/sr0.out 2>&1` (baseline + snapshot work/rename2/before).
3. `.venv/Scripts/python.exe tools/sensor_rename.py` (dry run AT BASE; the current plan was made with a dirty tree and
   is a preview only; the apply modes refuse it). Read work/rename2/plan.md.
4. `--apply-moves work/rename2/plan.yaml` -> commit 1; `--apply-edits` -> commit 2; `--apply-docs` -> commit 3.
5. `sh work/rename2/sr1_rebuild.sh > work/rename2/logs/sr1.out 2>&1` (work folders renamed, rebuild, .kicad_prl copies,
   rename_check --map -> schematic/reviews/rename2_check.md); a reviewer reads it; commit 4 "verified".
6. After the user's OK: delete `out_after_ok` (sensors.yaml, explicit list); `out_after_review_ok` only after the
   user has regenerated / copied the PCB review pages; `out_user` never.

## The rule and its safety

- name: `(?<![A-Za-z0-9])(S304_full_27|S206_full|S206_half|S304_full(?!_27)|S304_half)(?![A-Za-z0-9])` (built from
  sensors.yaml; `_` allowed on both sides: glued forms `review_sch_<old>_Mosaic`, `rp2_<old>`, `<old>-jlcpcb`,
  `<old>.d356`, `<old>.P3`). land: `_<abbr>` (S206F, S206H, S304F, S304H, S27) -> `_<new board>`; every changed land
  word must be listed in sensors.yaml land_types (else: a problem). No new name holds an old one (checked), so a re-run
  finds nothing.
- Read-back: only the planned lines change (+ the note lines in docs), line ends kept; YAML: same structure and every
  scalar, keys included, equals the rule applied to its old value (an independent check of the raw edit); Python: it
  parses and its token stream is unchanged except strings / comments. Apply modes: clean tree, BASE (moves: HEAD =
  BASE; later: BASE + exactly the earlier steps), sha256 per file, decisions sha256, read-back after writing.
- rename_check --map maps the before side with the same rule (unambiguous names), keep spans respected; V3 also lists a
  kept reference that holds a NEW name. V9 / snapshot fab: sensor boards only; V10 adds the boardview (.brd + the
  --check line).

## Exceptions (kept as written; sensors.yaml keep_files / keep_spans)

| # | What | Count | Why it keeps the old spelling (the code that reads it) |
|---|---|---|---|
| E1 | `aligned_sensors/<old>/...` paths and their file names `<old>_3_Top_No_Shutter_top.jpg` ... (inputs.yaml layer files, README / SENSORS / inputs comments) | 77 | the photo pipeline's aligned photo sets (read-only inputs made under the old names): `fa.Board.photo_path` = board folder + relative file (the folder moves at the same depth: paths stay valid); `sensor_inputs.py` ALIGNED + boards.json keys |
| E2 | `out_sensors/work/<old>_<stem>_straight.jpg` | 2 | the pipeline's unmasked stacks (read-only; `sensor_inputs.py` STACKS) |
| E3 | `<old>/X/...` (the user's S206_full/X/, S304_full\X\) | 5 | the user's source folders Desktop/uploads/sensors/sensors/<old>/ (read-only; `sensor_inputs.py` SRC_ROOT) |
| E4 | `out/<old>_draw`, `_draw_used_2026-12-03`, `S304_full_draw.zip` (the user track files' headers) | 8 | the user's hand-made KiCad copies: never moved / deleted. `kicad_import.py` read them once; its default `out/<B>_draw/` is used only by --make-copy / an import run, NOT at build time (a future import of an old drawing: `--from out/<old>_draw/<old>.kicad_pcb`) |
| E5 | `work/sensors/**`, `work/schematic/**` file names (`work/sensors/n4/<old>_nets.txt` ...) | 14 | git-ignored files outside work/<board>/; N6 renames only work/<old>/ |
| E6 | `out/sc3_questions/<old>_X1_parts.png` (+ the bare second name on SCHEMATIC.md:383) | 2 | files of a hand-made question page, not regenerated |
| E7 | old trees `prev_<commit>/...` | 0 | rule kept for safety |
| E8 | review reports (`*/reviews/**`, `schematic/reviews/**`; file names p3s206f ... are lowercase anyway) | 3922 | dated records (N5) |
| E9 | `schematic/rename/boards.yaml`, `boards_text.yaml` | 190 | the A-D rename's record (read only by board_rename.py / rename_check.py A-D mode) |
| E10 | sensors.yaml, the three rename tools, the mapping notes | - | name both spellings by design |

Code: `tools/sensor_inputs.py` derived E1-E3 from the board argument; it now uses `photo_set(board)` = the folder
under aligned_sensors/ that the board's inputs.yaml names (falls back to the board name): identical before the rename
(tested: every board -> itself), the old set names after it. No build-time tool reads E1-E6 by the board name. The
external firmware repo: FIRMWARE.md names only our boards (no s-f path or target holds a sensor name): renamed.

## Emitted texts (N4)

49 emitted scalars change by name (plan.md "Emitted texts that change", with the stroke-font growth): sheet texts of
all nine boards' root sheets, the sensor titles, pair maps (split / notes / known / contacts / absent notes), the fab
notes' `(<board>.d356)`. Largest growth 10.3 mm (Nano root: "Pairs with S304_Nano_27FPS on J3 (Nano +
S304_Nano_27FPS = ...)"), 9.0 / 7.7 mm (Compact_Pro / Mosaic root). The private schcheck runs of the five sensor
boards: Drawing lint 0 problems; the main boards' and pairs' lint comes in sr1. **Texts naming a board by the words
full / half in emitted places: none** (also none in the generated schematics / fab notes). In docs: 33 lines (plan.md
list), e.g. "the half boards' X1", "the full sensor boards ran ...": not changed; if wanted, "the half boards" ->
"the 8 / 9 FPS boards (S206_8FPS, S304_9FPS)" and "the full boards" -> "S206_32FPS / S304_18FPS".

## Open questions for the orchestrator

1. **N7 references:** docs name the PCB review pages `out/review_<old>/index.html` (11, sensor READMEs). The rule
   renames them (as the A-D rename, O8) although the pages are not regenerated now; alternative: a keep span
   `out/review_<old>` until the user regenerates them.
2. **X2SON4_DQN_W10.3_S304F** (a deleted land type, 7 mentions in notes / README): renamed to
   X2SON4_DQN_W10.3_S304_18FPS for one spelling; alternative: keep (it never existed under the new name).
3. **Dated A-D-era mixes:** dated text such as "S304_full + A", "S304_half+A.yaml" becomes "S304_18FPS + A",
   "S304_9FPS+A.yaml" (N5 renames dated sections, the A-D rule kept their letters). Fine as is?
4. **Catalogues / order codes** (`schematic/rename/catalogue_oc2..4.yaml`, `order_codes.yaml`: 115 tokens; A-D kept
   such hand-made data, O6) are renamed with the rename maps (N5). Keep that?
5. **Quoted user words:** one quote of the user holds an old name (S304_full_27/decisions/tracks/In1.Cu/main.yaml:8
   "S304_full_27's In1 strips ..."): renamed by the rule. Keep span for it?
6. **"Nano" inside S304_Nano_27FPS:** no tool matches a board as a substring (sch.py / schcheck.py prefixes
   `S_` / `Nano_` with startswith, rename_check boundaries); a text search for "Nano" now also finds the sensor board.
7. **Line length:** 102 lines grow past 120 columns (names +1 / +3, land names up to +12): accepted (no
   over-polishing) or re-wrapped later.
8. **Path length (Windows 260):** longest renamed path under out/ / work/ ~207 characters (work/S304_Nano_27FPS/
   schematic/<agent id>_S304_Nano_27FPS_fix/check/proj/...kicad_mod); KiCad's footprint save failed at 253 (my
   scratchpad clone), so ~45 characters of margin; agents' --work ids should stay short on S304_Nano_27FPS.
9. The A-D notes "(sensor boards unchanged)" stay (dated); the new note follows them in each edited doc.
10. Observed, not caused here: the untracked `C.zip` at the project root (listed by `git status` at the start of this
    session) is gone; the root folder changed at 00:44. This agent removed only its own two test clones
    (work/rename2/sr1_clone and one in its scratchpad).

## Findings (inventory, 57e1bcc, review reports excluded)

- Tracked paths with an old name: the 5 board folders, 29 rename maps, 5 pair maps; nothing else. Land types (N3): 6
  files in sensors_common/footprints + the deleted X2SON4_DQN_W10.3_S304F; the abbreviations occur only as `_<abbr>`
  suffixes. File types with hits: yaml 398, md 13, py 8.
- Main-board files with hits: the four root.yaml (emitted), Nano camera.yaml (comment), Nano/README.md.
- Tools with hits: boardview.py BOARDS (code), comments / docstrings of draw, innercheck, kicad_build, maskcheck,
  samecopper, sch, schcheck (the schcheck example block keeps its columns: S304_half -> S304_9FPS same length).
- Pair maps hold no sensor sheet path in their ERC `where` strings (only `/Mosaic/...`, `Symbol Mosaic_`): nothing
  silent there. sch.py picks the sensor as the board name starting with "S": all new names do.
- UUIDs: sch_ids (schematic), kicad_photos / fab (images), kicad_build zone UUIDs (uuid5 of the board name) and pair
  stems all change with the name; the 15 private builds prove the copper does not.

## Progress

- [x] precedent read (rename_plan.md, boards.yaml, board_rename.py, rename_check.py, rn0 / rn1, rename_check_review.md,
      fill_determinism_fx3.md)
- [x] inventory, exceptions (code read: sensor_inputs.py, kicad_import.py, fa.py, kicad_photos.py, fab.py, draw.py,
      sch_ids.py, kicad_build.py, boardview.py)
- [x] sensors.yaml; sensor_inputs.py photo_set()
- [x] tools/sensor_rename.py; rename_check.py --map
- [x] scripts sr0 / sr1 (not run)
- [x] dry run; identity test; apply test in a clone; private renamed builds + schematics
- [x] report

## Where I am

Done (2026-12-12). Nothing committed. Next: the orchestrator (see "Order").
