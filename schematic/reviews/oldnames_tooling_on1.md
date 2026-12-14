# The old-name pass: tooling, agent on1

Task (the orchestrator, 2026-12-13, the owner's decision "The current repo (current active files) should have no
mention of old names"): plan the pass, write the tool, test it in scratch clones, report; nothing applied in the
project. OLD names = every earlier name of the nine boards: the camera boards' letters A / B / C / D and short names
Mosaic / Compact / Compact_Pro / Nano used as board names, the sensor boards' S206_full / S206_half / S304_full /
S304_half / S304_full_27 (and the land-type abbreviations _S206F ... _S27). Not old names: product and firmware names,
part references and net names that happen to be letters, the factory strings in firmware data, the substring Nano in
S304_Nano_27FPS. Scope (the owner: "active files only"): rewrite every active file; keep the review reports and git
history as written; remove the finished rename migrations and their maps; keep the paths to the owner's read-only
photo folders and files even where their names carry old names.

Files touched in the project: `tools/oldnames.py` (new), `work/oldnames/` (git-ignored: the rules, the plan, the
scripts, the progress file, the test evidence), this report. `<project root>` = the project folder, `<uploads>` = the
folder holding it and the photo sets.

## Summary

**Plan** (`work/oldnames/plan.md` + `plan.yaml`, dry run at b441e78 = HEAD; the orchestrator re-runs it at BASE):
**627 files edited, 7623 changes, 72 files removed, 0 unsure, 0 problems.**

| Area | Files | Changes | Of which |
|---|---|---|---|
| `pcb/<board>/decisions/` (notes, comments) | 486 | 4693 | letters 4623, texts 51, sensor names 16, short names 3 |
| `docs/*.md` | 5 | 895 | short names 466, letters 376, texts 36, dropped notes 14, D1 1, sensor 2 |
| `pcb/<board>/README.md` | 9 | 613 | letters 489, short names 78, dropped notes 23, texts 23 |
| `schematic_common/` (templates, symbols, pair maps) | 34 | 536 | letters 505, texts 19, D1 10 |
| `pcb/<board>/netlist/` (the readings) | 37 | 427 | letters 422, sensor names 5 |
| `pcb/<board>/footprints/` (sensors_common) | 22 | 262 | letters 252, texts 10 |
| `pcb/<board>/models/INDEX.md` | 5 | 93 | letters 71, dropped notes 11, texts 7, short 4 |
| `tools/` (comments, docstrings, one help example) | 16 | 51 | letters 48, texts 2, D1 1 |
| `pcb/<board>/inputs.yaml`, `frame_points.yaml`, `registration.yaml` | 10 | 35 | letters 35 (photo paths kept) |
| `datasheets/INDEX.md` | 1 | 16 | letters 13, dropped notes 2, texts 1 |
| `schematic/output_layout.yaml`, `selftest/decisions/board.yaml` | 2 | 2 | texts |
| `README.md`, `LICENSE`, `LICENSES/`, `.gitignore`, `photo/` | 0 | 0 | the root README's trademark sentence names the products (kept) |

By rule: letters 6834, short camera names 552, sensor names 24, `texts` / `phrases` 151, dropped rename notes 50 (the
2026-12-10 letter note, the 2026-12-12 sensor note, the 2026-12-12 camera note in every doc that had them), owner-
decision items 26 (D1 13, D2 11, D5 2). Kept and counted: 5477 tokens (owner paths 137, product / firmware / model
names 380, S304_Nano_27FPS 491, not-board letters 4260 by rule, 209 letters answered "keep" one by one).

**Removals (72):** the four board-name migrations' maps (`schematic/rename/boards.yaml`, `boards_text.yaml`,
`sensors.yaml`, `camera.yaml`), their tools (`tools/board_rename.py`, `sensor_rename.py`, `camera_rename.py`,
`rename_check.py`), the two other finished migrations (`tools/output_layout.py`, `tools/pcb_move.py`) and the 62
other files of `schematic/rename/` (the schematic stage's net / ref / part-field maps and order-code catalogues).

**Clone tests** (two scratch clones beside the project, `<uploads>/on1a` and `<uploads>/on1s`, run at the same time;
each = HEAD + the real tree's bytes of every tracked file + the tooling commit as BASE, a fresh BASE build with
work/pcbmove/pm_build.py and `pcb_move.py --snapshot`, then the apply, a full rebuild with photos and
`pcb_move.py --check` = rename_check.py V4-V10 with every board mapped to itself):

- **Without the owner-decision items (on1s, `--skip-decisions`): PASS** - every one of the other edits changes
  nothing a check can see: samecopper IDENTICAL on all 27 builds + the self-test, every draw / schematic / pair log
  line, every schematic file and netlist, the 5 pairs, every fab set (only the usual kicad-cli fill-noise classes,
  EXPECTED as in every earlier rebuild), every review page and boardview.
- **With them (on1a, the proposals applied)**: the check against BASE lists exactly the decision items (V6: the three
  boards' `.kicad_pro` exclusion comments = D2; V8: the five pairs' `M_` refs / nets = D1; 91 rows); the BASE
  snapshot with only those substitutions made (work/oldnames/on1_mapsnap.py) against the rebuild: **PASS**. So the
  generated files change in these places and nowhere else (listed exactly under "Clone tests").
- After the removal commit: `--scan --final` OK (0 left, 0 unsure, 0 pending); every remaining tool imports as at
  BASE (the same three KiCad-Python modules need KiCad's interpreter in both states); the self-test draws (readback 0,
  DRC 50 by design).
- Run 2 = the final rules and tool (627 files / 7624 changes; since then one doc-wording entry for D1 in DRAFTING.md:
  7623, no build input) through the run order's own scripts
  (`--part data` / `--part docs` commits, on1_rebuild.sh, `--remove`, on2_after_remove.sh): the same results -
  skip PASS; all: PASS against the mapped snapshot, scan --final OK, 0 tool lines name a removed file, imports and
  self-test as at BASE. The clone's dry run gave this plan's 627 files and changes exactly (one file differing only
  in line ends: the clone's checkout).

## What the tool does

`tools/oldnames.py` names no old name itself (its own scan finds only articles in it); everything is in the rules
file `work/oldnames/rules.yaml` (see "Run order" for keeping a record of it):

- **Places**: every tracked text file outside the kept files; YAML scalars and comments located by the YAML composer
  (key path, emitted or not), Python comments / docstrings / strings / code by the tokenizer, .md whole. A context
  pattern runs on a copy of the text with the line-leading `#` / `>` blanked, so it reads across comment and quote
  lines.
- **Token rules**: sensor names and land abbreviations (unambiguous: every place); short camera names (guarded: never
  inside a current name, Compact never inside Compact_Pro, Nano never inside S304_Nano_27FPS); letters only in board
  contexts (below). Replacement = the current name in place; a root-relative old board-folder path also gets `pcb/`.
- **Keep spans** (a token inside one is kept, in every place): the owner's photo paths and file names
  (`aligned_canon* / aligned_sensors / out_sensors` paths, "the user's S206_full/X/", `parts A.txt` ...), product
  names (Seek ..., Compact Pro, CompactPRO, Nano 200 / 300, the root README's trademark sentence), firmware versions /
  variants / families / board codes / strings (Mosaic 8.108.1.19, Compact FF, Mosaic builds, the Mosaic core, Compact
  297 rev 7, "32k Compact"), the output model folders ("Mosaic PCB604 REV B"), S304_Nano_27FPS.
- **The letters** (11 400 standalone capital A-D in the active files, most of them not boards: B = the bottom side,
  via types A / B, X-ray poses A-D, USB-C rows, U2 unit letters, revision letters, datasheet dimensions, printed
  characters in the label notes, articles ...): a letter is rewritten only in a board context (`letter_board`: "board
  A", "A's", "as A", "on / for / from ... A" (B only outside the sensor boards' files), lists "A / D / C / B", board
  paths, tool commands, `ref:` columns, pair "+ A", tables ...), never in a not-board context (`letter_not`, checked
  first: 82 patterns, e.g. "F / B", "B ring", "type A", "pose C", "rail B", "U2 A", "D+", "Device:C", dimension lists
  "B 7.4, C 4.4", "the C" of a silk text). Every letter the rules left open was read in its
  line and answered in the rules' `decide:` list (`<file>:<line>:<col>: board | keep`; 326 answers: 117 board, 209
  keep, each listed with its line in plan.md "Per-case answers" for review); the
  answers move with the edits for the post-apply scan (`kept_after` in the plan). Final: 0 unsure.
- **Exact rewrites** (`texts`, 17) where the token rule cannot word it: the FIRMWARE.md board-letter lines and the
  old -> new table of section 6, METHOD.md's lines about the old `out/prev_73d4fe7` tree, the A-C range, the owner's
  two quotes in the old letters (D5), the output_layout.yaml comment naming the camera rename, the self-test's header
  ("decisions for A": a copy of board Mosaic_PCB604_REV_B's), the two mentions of removed tools, DRAFTING.md's
  sentence on the pair prefix (D1). **Phrases** (8): the
  range "A-D" ("the camera boards", "camera-board ..."), the out/ note's "for Mosaic, Compact, Compact_Pro, Nano"
  ("for the four camera boards"), the layout note ("The review reports keep the paths and board names of their day"),
  a removed comparison page's folder.
- **Dropped notes**: the three dated rename notes at the top of the docs; the sentence that defines "the half boards"
  / "the full boards" (no old name in it) stays where it followed the sensor note.
- **Read-back** (`--apply`): YAML = the BASE file's data with every planned edit mapped from its source position into
  the scalar value (quotes, escapes and folding aligned character by character), constructed and compared with the
  new file's data (structure, keys, types and every other value unchanged); Python = parses and the code tokens are
  unchanged; every file = sha256 before (bound to the dry run) and after (= the plan), and a second run of the rules
  finds nothing more. `--scan` = the residual scan (`--final`: no pending removal / decision item either).

## Removals: which files and why (decided with evidence)

- No build, check or export tool imports or reads any of them: `samecopper.py` imports `rename.load_map` (rename.py
  stays: the general net / ref renamer); the migration tools import only each other (`camera_rename` <- `board_rename`
  + `sensor_rename`; `rename_check` <- `board_rename` (+ the other two lazily); `output_layout` / `pcb_move` <-
  `rename_check` lazily). In the clone, every remaining tool imports as at BASE and the self-test draws after the
  removal (test results below).
- The four board-name maps hold old -> new maps by design; their tools hold the context rules; `output_layout.py`'s
  STEP2 table is the camera rename's map and it uses the removed `answered_dir()`; `pcb_move.py`'s plan constants
  name the old sensor names. All six tools did one finished job (their reports are kept in schematic/reviews/).
- `rename_check.py` and `pcb_move.py` are still needed for this pass's own check (pcb_move.py --snapshot / --check
  run rename_check.py's V4-V10 with every board mapped to itself): the run order removes them only after the
  verified rebuild.
- `schematic/rename/*` (62 more files: `<board>_nets|parts|cat|codes|sync|ssel|rp|rp2|sync2|x1|cat2|rp_refs.yaml`,
  `catalogue_oc2|oc3|oc4.yaml`, `order_codes.yaml`): each was applied once by `tools/rename.py` (2026-12-04 ..
  2026-12-12; the results are in the decision files, SCHEMATIC.md records the counts); no tool reads them; 35 of them
  name old boards (`order_codes.yaml` has `board: A` .. `board: D` as data). Kept, they would need 227 more edits (124
  in data scalars) and 169 more letters answered one by one. The docs keep 25 mentions of these paths (11 files) as
  records (git history has the files). To keep them instead: delete the `schematic/rename/*` line in the rules'
  `remove:`; the dry run then plans their edits.
- After the final scan, `tools/oldnames.py` itself has done its job: proposed last commit `git rm tools/oldnames.py`
  (history keeps it; its rules file is not in the tree).

## Keep-list (counted, never edited)

- Whole files: the review reports (`pcb/*/reviews/**`, `schematic/reviews/**`), `LICENSES/`.
- The owner's photo folders and files in paths: `inputs.yaml` (photo `file:` values and comments), registration /
  frame notes, docs (137 tokens): e.g. `../../../aligned_sensors/S206_full/top/S206_full_3_Top_No_Shutter_top.jpg`,
  `aligned_canon-v3-repaired a d/A/top/A_4TopNoMask_top.jpg`, `out_sensors/work/S206_full_<layer>_straight.jpg`, "the
  user's S206_full/X/", `parts A.txt`. `tools/sensor_inputs.py photo_set()` needs no change: it derives the owner's
  photo-set folder name from inputs.yaml (no old name in the code).
- Product / firmware / model names (380), S304_Nano_27FPS (491), and the letters that are not boards (4260, by rule;
  plan.md lists every rule with its count).
- File names in the tracked tree: none outside the reviews carries an old name (`netlist/team3/spots_B.yaml` = the B.Cu
  spots; `fw_pins_B.md` and the like are review reports, kept, and the docs name them as they are).

## Decisions for the owner (proposals; plan.md lists every place)

| | Item | Where it shows | Proposal | Alternatives |
|---|---|---|---|---|
| D1 | the main board's ref / net prefix in the five pair projects, `Mosaic_` / `Nano_` (`prefix:` in 5 pair maps, 5 ERC-exclusion `where` strings, 2 DRAFTING.md lines, schcheck.py's help example; FIRMWARE.md's record of the 2026-12-10 choice reworded either way) | the five pair schematics: every main-board ref (Mosaic_U2 ...), the net names prefixed where both boards have one of that name, the pair netlists, check / lint logs, review pages / PDFs, the pairs' ERC exclusions | **`M_`** (the main board; the sensor's refs are already `S_`): short, no board name | the full board name (drop `prefix:`: sch.py's default `<board>_`, 20 more characters per ref on crowded sheets); keep `Mosaic_` / `Nano_` |
| D2 | decision notes written into generated files: 5 DRC exclusion notes (Compact_Pro_PN_714_REV_D EXC01, S304_18FPS EXF01, S304_Nano_27FPS EXF01-EXF03: "kept, as A / C / D") | the boards' `.kicad_pro` `drc_exclusions` comments (`<id>: <note>`, cut at 300 characters by draw.py): KiCad's DRC dialog | **rewrite like every note** | keep those five notes' letters |
| D3 | the nicknames "the half boards" / "the halves" / "the full boards" / "the full pair" (from *_half / *_full) | no generated file; 67 places in docs and comments | **keep** (not board names; the docs keep their one-line definition with today's names) | "the 8 / 9 FPS boards", "the 32 / 18 FPS boards" (a phrase pass) |
| D4 | references to local, git-ignored records named with old names: `work/sensors/n4/S206_full_nets.txt`, `work/sensors/g3m/...`, `work/schematic/ys1/S304_half_sch`, `out/S206_full_draw`, `out/A-jlcpcb/` ... (45) | no generated file | **rewrite with today's names** (planned; nobody can open them from the repository either way); optional, local only: rename those few work/ records | keep them as written (they then stay as old names) |
| D5 | the owner's two quotes in SENSORS.md written "in the old letters" | no generated file | **today's names, no longer verbatim** (planned) | keep the quotes verbatim |
| D6 | spans kept as product / firmware names close to a board name ("Compact 297 rev 7", "Mosaic 603 rev 0", "the Mosaic core", "32k Compact") | no generated file | **keep** | rewrite any of them (one line each) |

**The owner's answers (2026-12-14, via the orchestrator), set in the rules before BASE:** D1 **keep** `Mosaic_` /
`Nano_` (the decision entry became the keep span "pair ref prefix"; the two D1-only `texts` entries dropped: no
generated pair file changes); D2 rewrite; D3 keep; D4 rewrite the references, no local work/ or out/ file renamed; D5
today's names; D6 keep; the 66 map files (+ the rules' copy) and the 6 migration tools removed as planned, and
`tools/oldnames.py` last. The plan with these answers: 627 files / 7609 changes (D2 11, D5 2), 0 unsure, 0 unused
answers, 0 problems.

Also for the owner's information (no decision needed unless they object): the netlist readings
(`pcb/<board>/netlist/**`, agent records like the reviews) are rewritten, as the scope's "any other non-review file in
the board folders" says (427 changes in 37 files); dead `out/` paths of removed folders get today's names (as the
earlier renames did for the sensor boards' `out/S206_32FPS-jlcpcb/`).

## Clone tests

Scripts (work/oldnames/, git-ignored): `on1_clone.sh NAME` (the clone: `git clone` of the real repo, the real
working tree's bytes of every tracked file (270 CRLF / mixed files as in the real tree), tools/oldnames.py + the
rules, work/pcbmove/pm_build.py, the sensor boards' warped inputs work/<S>/inputs (inputs.yaml reads them), then the
tooling commit = BASE); `on1_test.sh all|skip` (run 1); `on1_final.sh` (run 2 = the final rules through the real run
order's scripts; its first all-variant attempt did not pass the interpreter path on to on1_rebuild.sh - fixed in the
script, and that clone re-ran from its two apply commits). Evidence: work/oldnames/test_logs/run1/, run2/. Both clones at
`<uploads>/` (the project's depth: every photo path resolves, the builds ran WITH the photos), run at the same time
(the two BASE builds 14.4 / 14.7 min side by side, the two rebuilds the same; ~6-7 min each alone).

**Run 1** (the rules as of 23:09: 632 files / 7682 changes; the later rule changes touch only comment / note / doc
places, and the decision items are the same 27):

| | on1s: `--skip-decisions` | on1a: every planned edit |
|---|---|---|
| dry run in the clone | the real tree's plan of that time (the same counts) | the same |
| apply | 632 / 632 files, 7655 changes, 0 refused | 632 / 632, 7682, 0 refused |
| scan after the apply | OK: 0 left, 0 unsure (27 decision items listed, not applied) | OK: 0 left, 0 unsure |
| rebuild (152 steps) | 0 non-zero exits | 0 non-zero exits |
| check vs BASE | **PASS**: V4 55 OK (samecopper IDENTICAL 27 / 27 + selftest), V5 18, V6 9, V7 9, V8 35, V9 53 OK + 82 EXPECTED, V10 32 | 91 UNEXPECTED = the decision items: V6 3, V8 88 |
| check vs BASE mapped with D1 / D2 | - | **PASS** (V9 52 OK + 82 EXPECTED: the same fill-noise classes) |
| --remove / scan --final | - | 72 / 72 removed; OK (0 left, 0 unsure, 0 pending) |
| tools import / self-test | - | 38 modules, the same 3 (kicad_build, kicad_markers, kicad_readback: KiCad's Python) fail as at BASE; selftest readback 0, DRC 50 (by design) |

**Run 2** (the final rules and tool; the clones reset to BASE, the final tool + rules committed as BASE2, the BASE
snapshots reused: the build inputs at BASE are the same; then the real run order's scripts):

| | on1s: `--skip-decisions` | on1a: every planned edit |
|---|---|---|
| dry run in the clone | 627 files / 7624 changes / 72 removals / 0 unsure / 0 unused answers = the real tree's plan then | the same |
| `--apply --part data` / `--part docs` | 607 + 20 files, 5984 + 1613 changes, 0 refused | 607 + 20, 6006 + 1618, 0 refused |
| scan after the apply | OK (27 decision items listed) | OK (0 left, 0 unsure, 72 removals pending) |
| rebuild | 14.5 min, 0 non-zero exits | 0 non-zero exits |
| check vs BASE | **PASS**: V4 55 (samecopper IDENTICAL 27 / 27 + selftest), V5 18, V6 9, V7 9, V8 35, V9 53 + 81 EXPECTED, V10 32 | 91 UNEXPECTED (V6 3, V8 88): the decision items |
| on1_rebuild.sh: mapped snapshot + check | - | 55 files / 2489 substitutions; **PASS** (V9 52 + 82 EXPECTED) |
| `--remove` + on2_after_remove.sh | - | 72 / 72; scan --final OK (0 left, 0 unsure, 0 pending); 38 tools, imports as at BASE; 0 tool lines name a removed file; selftest readback 0, DRC 50 |

The EXPECTED rows are the classes every earlier rebuild had (kicad-cli's fill noise in copper Gerbers that are equal as
rasters, Gerber object order, gerbcheck blob counts +-3); the counts move by one between runs for that reason.

**The generated files the owner-decision items change** (on1_mapsnap.py's map, `test_logs/run1/all/mapped.json`;
nothing else differs):

- **D1 (`M_`)**, the five pair folders (output/pairs/<sensor> + <main>/): the main board's sheet files (every
  `Reference` property and instance `reference`: Mosaic_H1 -> M_H1 ...) and the root sheet's join / open lines
  ("JOIN S_P3.7 (P3_7) <-> M_J3.17 (GND) ..."), the pair netlist (refs and the prefixed net names), the pair publish /
  check log lines. Per pair 7 files (S304_Nano_27FPS + Nano_PCB5070_REV_8: 6): 475 / 475 / 478 / 474 / 549
  substitutions (S206_32FPS, S206_8FPS, S304_18FPS, S304_9FPS, S304_Nano_27FPS pairs). The pair review pages / PDFs
  carry the same refs (V10 compares their exit lines and sheet counts: equal). No board project changes.
- **D2**, the exclusion comments (the `drc_exclusions` of the board's `.kicad_pro` and every build's DRC report
  `drc.json`: faithful, jlcpcb, pcbway; S304_Nano_27FPS's draw log prints EXF03): Compact_Pro_PN_714_REV_D EXC01
  "... kept (as D's islands)" -> "(as Nano_PCB5070_REV_8's islands)"; S304_18FPS EXF01 "... as C's EXC03 VCW023" ->
  "as Compact_Pro_PN_714_REV_D's EXC03 VCW023"; S304_Nano_27FPS EXF01 / EXF02 / EXF03 "kept, as A / C / D" -> "kept,
  as Mosaic_PCB604_REV_B / Compact_Pro_PN_714_REV_D / Nano_PCB5070_REV_8" (all five stay under draw.py's 300
  characters).
- D3-D6 change no generated file.

## Run order for the orchestrator

From the project root, KiCad closed, nothing else running, every other agent's work committed (the plan is bound to
the bytes at BASE: a file that changes later makes `--apply` refuse it).

1. Set the owner's answers in `work/oldnames/rules.yaml` first (then the dry run plans them): D1 = the `decisions:`
   entry with `new: M` (the proposal; another short prefix = another `new`); the full board names = delete that entry
   (the short-name rule then writes `Mosaic_PCB604_REV_B_` / `Nano_PCB5070_REV_8_`, which is also tools/sch.py's own
   default); keep `Mosaic_` / `Nano_` = move its regex from `decisions:` to `keep_spans:`. D2 kept as written = 11
   `decide:` keep lines (plan.md lists the 11 places). D5 kept verbatim = replace the two `texts` entries by a
   `keep_spans` entry for the two quotes. D3 / D4 / D6 as proposed need nothing (D4 kept = a `keep_spans` entry).
   With another D1 answer also adjust the `texts` entry "pair prefix wording" (DRAFTING.md).
2. **BASE** = commit `tools/oldnames.py`, this report and, for the record, a copy of the rules as
   `schematic/rename/oldnames.yaml` (the removal glob takes it out again in commit 5, so history keeps the exact rules
   the pass ran with; the tool itself reads `work/oldnames/rules.yaml`, the same bytes: `--apply` checks the sha256).
3. `.venv/Scripts/python.exe tools/oldnames.py` - the dry run AT BASE; it must print `unsure 0; ... answers unused 0;
   problems 0` (expected at BASE = b441e78 + the tooling commit: 627 files / 7623 changes / 72 removals (73 with the
   rules' copy); a new unsure letter or an unused answer = a file that changed: answer it in `decide:`).
4. `mkdir -p work/oldnames/logs && sh work/oldnames/on0_baseline.sh > work/oldnames/logs/on0.out 2>&1` (~7 min
   alone; the BASE build with work/pcbmove/pm_build.py + `pcb_move.py --snapshot work/oldnames/before` + the
   tools-import list).
5. `... tools/oldnames.py --apply work/oldnames/plan.yaml --part data` -> `git add -u` -> **commit 2** (tools, board
   files, maps, templates, comments); `--part docs` -> `git add -u` -> **commit 3** (the .md docs).
6. `sh work/oldnames/on1_rebuild.sh > work/oldnames/logs/on1.out 2>&1` (~8 min alone: the scan beside the rebuild,
   `pcb_move.py --check` against BASE (lists the owner-decision items' changes), the snapshot mapped with them
   (`on1_mapsnap.py`, from BASE vs HEAD's pair-map prefixes and exclusion notes) and the same check against it, which
   must PASS) -> report `schematic/reviews/oldnames_check.md`.
7. A **reviewer** agent reads oldnames_check.md and plan.md -> **commit 4 "verified"**.
8. `tools/oldnames.py --remove work/oldnames/plan.yaml` (git rm of the 72; 73 with the rules' copy) -> **commit 5**;
   then `sh work/oldnames/on2_after_remove.sh > work/oldnames/logs/on2.out 2>&1`: `--scan --final` must say OK; every
   remaining tool imports as at BASE; the self-test draws.
9. Optional **commit 6**: `git rm tools/oldnames.py` (and nothing else); then the memory notes (no rename maps any
   more; the review reports keep the names of their day).

## Risks

- **Moving target**: the plan is bound to BASE by sha256 per file; a change after the dry run makes `--apply` refuse
  that file (re-run the dry run). The `decide:` answers are keyed by BASE line:col: an edit of a file before the dry
  run can shift them (a shifted answer shows as unsure or as a wrong-place answer: the dry run prints the unsure; read
  plan.md's changes of that file).
- **Long lines**: full names in place of letters make many notes and comments longer (YAML flow lines and doc lines
  past 120 columns); no re-wrap (as the earlier renames accepted).
- **Readability**: lists like "as A / D / C / B" become four full names; the meaning is unchanged.
- **CRLF**: the tool keeps each file's line ends; git prints the usual "CRLF will be replaced by LF" warnings at add.
- **Records**: 25 doc lines name removed maps' paths, a few name removed tools (two say "removed since"); the review
  reports keep every old name by design.
- **Words that are not names**: the tool rewrites tokens; a reader may still meet "the half / full boards" (D3) and
  file names of kept reports (`fw_pins_B.md`, `step4b_spots_n3_B.md` ...), which are records' names.
- **A letter read wrongly**: the rules were tuned on the data (12 600 open letters -> 0), with random samples of the
  rewrites read after each round and every remaining case read in its line; a wrong board letter in a note would be a
  wording error in a comment, never a build change (the skip test proves no generated file depends on them). The
  reviewer should read plan.md's "Per-case answers" and sample "Every change".

## Progress (agent on1, 2026-12-13)

- Read the README, docs/METHOD.md's notes and process checklist, DRAFTING.md's rules, the camera rename's rules and
  tool (camera.yaml, camera_rename.Rules), the earlier renames' not-board list (boards.yaml), rename_check.py's names
  classes, pcb_move.py's --snapshot / --check and pm_build.py.
- Survey of the active files: ~1 900 short camera names, ~570 sensor names, ~11 400 standalone capital A-D; the
  imports of the migration tools (none from a build tool).
- tools/oldnames.py (dry run / --apply / --remove / --scan) with the rules in work/oldnames/rules.yaml; the letter
  rules iterated on the data (open letters 12 609 -> 2 817 -> 984 -> 413 -> 215 -> 0, then 69 + 52 + 8 more after
  tightening the rules for B and for dimension letters), 326 cases answered one by one.
- A trial clone found two read-back faults (value-level re-analysis; an article before a new name): the YAML read-back
  now maps each edit from its source position into the value; fixed.
- Run 1 and run 2 in parallel clones (results above); the clones are deleted afterwards. Nothing in the project was
  changed but tools/oldnames.py (new), work/oldnames/ and this report.

## Real-tree apply, steps 1-6 (2026-12-14, the orchestrator after the owner's answers)

- 1: the answers in work/oldnames/rules.yaml (D1 keep: the keep span "pair ref prefix", the two D1-only `texts`
  entries dropped; D2-D6 as proposed). 2: BASE **0a68b21** (tools/oldnames.py, this report, the rules' copy
  schematic/rename/oldnames.yaml). 3: dry run at BASE: 627 files / 7609 changes (D2 11, D5 2), 0 unsure, 0 unused
  answers, 0 problems, 73 removals. 4: on0_baseline.sh: BASE build 6.4 min, 0 failing steps; snapshot 9 boards, 5
  pairs, 165 logs. 5: **db8c568** `--part data` 607 files / 5995 changes; **0031fca** `--part docs` 20 files / 1614
  changes; 0 refused, every file read back. 6: on1_rebuild.sh: scan OK (0 left, 0 unsure, 73 removals pending);
  rebuild 7.5 min, 0 failing steps; check vs BASE: 3 UNEXPECTED = V6, the three boards' `.kicad_pro` exclusion
  comments (D2), V8 35 OK (no pair file changed); check vs BASE mapped with ONLY the D2 substitutions (15 files: the 3
  `.kicad_pro`, the 9 `drc.json` of their faithful / jlcpcb / pcbway builds, S304_Nano_27FPS's 3 draw logs; 23
  substitutions; no prefix map): **PASS** (V4 55 OK = samecopper IDENTICAL 27 / 27 + selftest, V5 18, V6 9, V7 9,
  V8 35, V9 51 OK + 83 EXPECTED fill noise, V10 32) -> schematic/reviews/oldnames_check.md.
- Then the reviews (the orchestrator's agents), committed as 9aff574 "Old names 3" (round 1,
  schematic/reviews/oldnames_review.md: 115 wrong rewrites restored, 53 missed board names fixed) and 62d5797 "Old
  names 4" (round 2, every change read by area, schematic/reviews/oldnames_review2_*.md: 19 more wrong rewrites
  restored, 117 more missed names fixed, `<B>` placeholders -> `<board>`). Text only: the rebuild check above still
  stands. The reviews are the authority for these lines.

## Verified (2026-12-14)

- The rules re-bound to HEAD 62d5797 without changing any tracked file (work/oldnames/on3_rebind.py; the rules file is
  git-ignored): in the 162 active files the reviews changed, the earlier `keep` answers moved through the line diff
  0031fca -> HEAD (67 moved, 37 dropped with their changed lines), and every token the reviews put back recorded as
  `keep` (170); two context rules narrowed where the reviews restored a phrase the rules would rewrite again (the
  range `A-D` is not a board range after "columns" (BGA columns) or in "1-6 / A-D" (the A4 frame's zones); the
  product name "Compact Pro" also across a line break). 0 tokens left that the reviews did not cover.
- `tools/oldnames.py --scan --final` at 62d5797: **0 left, 0 unsure, 0 owner-decision items**; only the 73 planned
  removals pending (taken out by the next commit). Kept tokens 5492 (the owner's photo paths, product / firmware /
  model names, S304_Nano_27FPS, the pair prefixes Mosaic_ / Nano_, the letters that are not boards).
- Next: `--remove` (6 migration tools + all of schematic/rename/, the rules' copy included: 73 files) and
  on2_after_remove.sh; then `git rm tools/oldnames.py`.
