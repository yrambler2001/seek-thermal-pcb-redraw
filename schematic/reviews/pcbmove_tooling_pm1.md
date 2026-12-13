# The restructure (board sources into pcb/, docs into docs/): tooling, agent pm1

Task (the orchestrator, 2026-12-13, the owner's decision): move the nine board source folders and sensors_common/
into a new root folder pcb/ (`pcb/<board>/`, `pcb/sensors_common/`); everything else stays (tools/, schematic/,
schematic_common/, datasheets/, photo/, output/, work/<board>/); board names do not change, so every generated file
must come out the same. Scope extension (the owner, the same day, one link pass and one rebuild): the root docs move
into docs/ (README.md under a new name; the orchestrator writes a new short public README.md at the root afterwards),
the links to the removed output/answered/ and output/user/ pages become plain text, the layout keeps only what a tool
writes, and no new note repeats an old name (an old-name pass follows). Deliverables: plan (work/pcbmove/plan.md +
plan.yaml), tools/pcb_move.py (dry run, --apply-moves, --apply-edits, --apply-docs, --scan, each with a read-back;
plus --snapshot / --check around tools/rename_check.py), a scratch-clone test with a rebuild compared to the real
tree's current shared builds, this report. Nothing committed, nothing applied in the project; files touched there:
tools/pcb_move.py (new), work/pcbmove/ (git-ignored: plan, scripts, progress, test logs), this report.
`<project root>` below = the project folder; `<uploads>` = the folder holding it and the photo sets.

## Summary

**Plan** (dry run at 1d165ee, the current HEAD; a preview - the orchestrator re-runs it at BASE): 10 folders + 5 docs
moved (1394 tracked files, `git mv`: history follows); `--apply-edits` 430 changes in 175 files, `--apply-docs` 555
changes in 20 files; 0 problems. By rule: IN 145 (inputs.yaml photo paths), REL 4, SRC 400 (root-relative board
paths), PH 38 (`<B>/decisions/...`), DOCN 284 (doc names -> docs/...), ANS 46 (removed pages -> plain text), GI 10
(.gitignore), CODE 36 (the tools: tools/paths.py board_dir() and its users; the layout's answered / user items),
DOC 2, NOTE 20. Kept (counted, listed in plan.md): review reports, rename maps, netlist readings, migration tools,
69 YAML scalars, the footprint_dirs value, 5 README "<section>" mentions, 6 live `output/user/<board> draw/`.
Files: tools/pcb_move.py, work/pcbmove/plan.md + plan.yaml, work/pcbmove/pm0_baseline.sh, pm_build.py,
pm1_rebuild.sh, work/pcbmove/pm1_progress.md, evidence in work/pcbmove/test_logs/run1, run2, run3.

**Clone tests** (scratch clones beside the project at `<uploads>/pm1c`, `pm1e`, `pm1f`: the same depth, so every
photo path resolves as in the real tree and the builds ran WITH the photos; each clone = HEAD + the real working
tree's bytes of every tracked file (258 CRLF / 11 mixed line-end files as in the real tree), then the tooling commit
as BASE, then the three apply commits; output/ and the shared work files copied in with their times):

- Run 1 (pm1c, the pcb/ move alone, before = the real tree's current builds): apply 0 read-back failures; rebuild
  12.5 min; scan 22 ok / 0; rename_check V4-V10: V4 PASS (samecopper IDENTICAL 27 / 27, selftest), V8 PASS, V9 PASS
  (27 fab sets, EXPECTED classes only: fill noise, Gerber object order, d356 order), V10 PASS, V5-V7 one UNEXPECTED:
  Compact_PN_297_REV_2.kicad_pro of the real tree was re-saved by the KiCad GUI at 20:11, after the mark rebuild
  (20:09): 51 KiCad default keys, re-printed floats, the 8 DRC exclusions sorted (same places and notes) - not the
  move (every other board's .kicad_pro equal). Hence pm0 now refuses REUSE when a .kicad_pro is newer than the build.
  Extra tests: innercheck / trackcheck outputs = the real tree's (but the reading path pcb/...); publish_photos
  rewrote photo/<board>/*.avif byte-identical (git: 0 changes); kicad_import --make-copy + compare: "no track
  changes"; compare_html --prev <the real tree, unmoved, its own tools>: Mosaic + Nano x 8 layers 0.0 % different;
  rename.py dry run as before; publish_export own models 11 names, as at BASE.
- Run 2 (pm1e, the full restructure: pcb/ + docs/ + answered / user + layout, before = a fresh REBUILD=1 at BASE in
  the clone): pm0 REUSE refused as designed, snapshot of the real builds also taken (before_real); apply: moves 1394
  x R100, edits 175 files / 428, docs 20 / 555, 0 read-back failures; rebuild: every readback 0, DRC 0 / 0 (+ decided
  exclusions), schematics 0 errors, lint 0, selftest as always (0 diffs, DRC 50 by design); **rename_check V4-V10 all
  PASS**: samecopper IDENTICAL 27 / 27, V5-V7 every log line / schematic file / netlist equal, V8 5 pairs equal, V9 27
  sets equal with the EXPECTED classes only, V10 every review page / PDF / boardview; own models the same 11; scan 26 ok
  / 1 (my own new docstring "output/user/:" in paths.py tripped the ANS rule: reworded in the final tool).
- pm1f (the final tool at 1d165ee, after the parallel agent's publish_export / publish_photos / owner.py commit):
  dry run = the real tree's plan; apply 0 failures; scan 27 ok / 0; its tree = pm1e's but for the files 1d165ee
  changed (no build input) and the reworded docstring; publish_export imports, own models as at BASE.
- Run 3 (pm1e, the PARALLEL runner + the self-splitting check, the owner's request): the same tree rebuilt by
  work/pcbmove/pm_build.py (152 steps as a task graph, up to 12 at once: the three draws of a board together, the
  schematic chain / fab sets / boardview as soon as their build is there, the five pairs together with their own lint
  report folders) in **6.2 min**, 0 non-zero exits; `pcb_move.py --check` split into 11 parts at once in **0.9 min**
  (was 4.5): **PASS** (V4 55 OK - samecopper IDENTICAL 27 / 27 + selftest; V5-V7 36 OK; V8 35 OK; V9 50 OK + 85
  EXPECTED; V10 32 OK; 0 UNEXPECTED / MISSING); scan 27 ok / 0; own models as at BASE. pm1_rebuild.sh from start to
  report: 7.1 min (run 1: 17 min). The parallel build's outputs equal the serial before-state: the parallelism changes
  nothing a check can see.

## Decisions taken (the owner may overrule; each is one line in the tool)

1. **selftest/ stays at the root** (the default). Evidence: it is the tools' self-test, not one of the owner's PCBs;
   no file of it names a board folder and no board file names it (its inputs.yaml points at
   `../../aligned_canon-v2-repaired-preview/...`, valid unmoved); its output place comes from
   schematic/output_layout.yaml (`selftest: {folders: [selftest]}`); tools/publish_photos.py and
   tools/publish_export.py already treat it apart. The tools reach it through `tools/paths.py` `ROOT_BOARDS =
   ("selftest",)`, so moving it later = delete that entry + `git mv selftest pcb/` + its inputs.yaml one more `../`.
2. **One helper:** `tools/paths.py` `PCB_DIR = "pcb"`, `PCB_ROOT`, `ROOT_BOARDS`, `board_dir(B)` (pcb/<B>/; a name
   with a path separator = a folder relative to the project root, as before: rename.py hands decisions.Design a
   root-relative path). Named PCB_* rather than SRC_*: tools/sensor_inputs.py has its own SRC_ROOT (the owner's photo
   source folders). `paths.py get board_dir <B>` answers `pcb/<B>` for scripts. A later move of the source folders =
   the PCB_DIR line.
3. **footprint_dirs resolve from pcb/** (tools/decisions.py), so the five board.yaml values
   `footprint_dirs: [sensors_common/footprints]` stay, and with them the draw logs' NOTE lines; docs that quote the
   value keep it (a keep span), the README Layout says "paths from pcb/".
4. **YAML scalars are never changed**: the emitted texts (part descriptions, sheet texts, fab notes) must stay for
   identical outputs; notes / sources are dated evidence records (69 scalars name a root-relative board path or a root
   doc, listed in plan.md). YAML comments, Python comments / docstrings / help texts and the live .md docs get the pcb/
   prefix (doc names: Python comments and docstrings only, decision 11).
5. **Review reports stay as written** (schematic/reviews/**, pcb/<board>/reviews/**, pcb/sensors_common/reviews/**),
   as rename 3 kept them; every changed doc gets the layout note (decision 13), which says the review reports keep the
   paths of their day (`<board>/...` there = `pcb/<board>/...`, a root-level doc = `docs/...`). Also kept: the finished renames' maps (schematic/rename/**), the
   netlist readings (pcb/<board>/netlist/**).
6. **The rename tools are history**: board_rename.py, sensor_rename.py, camera_rename.py, output_layout.py and
   rename_check.py are not edited (each acts on the tree of its own BASE). rename_check.py's V4-V10 are reused for this
   move from outside: `pcb_move.py --snapshot` / `--check` give it an identity names class over the nine current
   boards, read fab.yaml from the board's source folder in either state, and map one thing in the before logs:
   `<B>/decisions/...` -> `pcb/<B>/decisions/...` (sch.py and schcheck.py print source paths).
7. **tools/publish_export.py needs no edit for the move**: its own-model check (`(?:^|/)models/...`, and since 1d165ee
   the `.../models/<name>.step` suffix) matches any folder depth, so it finds pcb/<board>/models/; pm1_rebuild.sh
   compares `publish_export.own_models()` before / after (the same 11 names and contents in every run). Its only edits
   are the three lines about the removed answered folder (decision 12); the rest of the file is kept whole.
8. **.gitignore**: the model rules move with the folders (`pcb/*/models/*`, `!pcb/*/models/INDEX.md`, the eight
   own-model negations); checked with `git check-ignore`: all 29 tracked model files not ignored, a manufacturer-named
   probe .step / any other file in a models/ folder ignored, INDEX.md and own-model names not ignored.
   .gitattributes needs nothing (file kinds only).
9. **Relative paths in moved files**: inputs.yaml photo paths one more `../` (145 entries; the target unchanged, proved
   by path algebra in the plan and by fa.Board.photo_path in --scan); a relative path in a moved doc / YAML comment only
   when it resolves from its own folder (S206_8FPS/README.md's ../SENSORS.md -> ../../docs/SENSORS.md, ../README.md ->
   ../../docs/METHOD.md, ../DRAFTING.md -> ../../docs/DRAFTING.md; S304_Nano_27FPS/inputs.yaml's comment
   `..\..\aligned_sensors\...`); the docs' root-relative `..\aligned_...` form and paths into another moved folder
   (`../sensors_common/models/...`) stay. The docs have no markdown links at all: every path in them is written from
   the project root (backticks), so moving a doc into docs/ needs no relative-link fix inside it.
10. **README.md -> docs/METHOD.md** (proposal; one constant, DOC_MOVES): the file is first of all the method that every
   agent brief points to (the principle, conventions, layout, decision-file fields, tools, the process checklist); board
   Mosaic_PCB604_REV_B's record is its worked example, the other boards keep their logs in pcb/<board>/README.md.
   "WORKLOG" would undersell the reference part agents must re-read at every step; "METHOD" is what the board READMEs
   call it ("same principle, conventions, tools and agent rules as ..."). DRAFTING.md, SCHEMATIC.md, SENSORS.md,
   FIRMWARE.md keep their names in docs/. The root README.md is free for the new public one (a plan entry only: the
   orchestrator writes it after commit 3; until then the root has none).
11. **Doc names** (rule DOCN, 284 changes in 139 files): a root doc named from the project root gets docs/ in front;
   README.md, "the top-level `README.md`", "top README" -> docs/METHOD.md; README "<section>" -> docs/METHOD.md
   "<section>" only when the method doc has the section and the board's own README does not (5 left as written,
   listed in plan.md: Compact / Compact_Pro "Step 6a / 7a results", Nano "v3 photos" - their own READMEs have them).
   Live docs, YAML comments, Python comments and docstrings only: tools/sch.py writes "the user's table, SENSORS.md"
   INTO the pair schematics (a Python string, emitted), and YAML scalars may be emitted texts: those stay, so the
   generated files stay the same.
12. **output/answered/ and output/user/** (rule ANS, 46 changes in 12 docs): each link to a removed page becomes plain
   text in its sentence ("(2026-12-02, answered page, removed 2026-12-13)", "choices page (removed 2026-12-13)",
   "to the user on the answered page, removed 2026-12-13"); the 2026-12-12 note line in 11 docs now names the drawing
   copies' place instead ("the user's drawing copies in `output/user/<board> draw/` (the rest removed 2026-12-13)").
   `output/user/<board> draw/` stays where it is the tool's place (6 mentions: kicad_import.py --make-copy writes
   there). schematic/output_layout.yaml loses `answered:` and `user.items` (only `user: {folder, draw}` stays: the one
   place a tool writes), tools/paths.py loses answered_dir() and the items lookups (user_dir() takes no item now),
   tools/publish_export.py drops answered_dir() from its never-entered folders (plus two docstring lines). The old
   `out/...` paths of folders that no longer exist (7 lines; the 2026-12-12 note says they keep them) are left to the
   old-name pass.
13. **The layout note** (one per changed doc, 20) states only the new layout: board sources in `pcb/<board>/`, docs in
   `docs/` (METHOD.md ...), generated files in output/ and work/<board>/, what stays at the root, and that the review
   reports keep the paths of their day (`<board>/...` there = `pcb/<board>/...`, a root-level doc = `docs/...`,
   README.md = docs/METHOD.md). No old board name in it.

## Open questions for the owner

Answered by the owner (2026-12-13, via the orchestrator): the plan approved; docs/METHOD.md; selftest/ stays at the
root; the removed-page wording as proposed; long lines accepted; the old rename tools stay for now (they leave the
tree in a later old-name pass, after this move is verified). The orchestrator writes the new root README.md.
The questions as they were asked:

1. **The method doc's name**: README.md -> `docs/METHOD.md` (decision 10), or `docs/WORKLOG.md` / another? (one
   constant; the dry run re-plans every mention.)
2. **selftest/ at the root** (decision 1) - or into pcb/ too? (ROOT_BOARDS entry out, `git mv`, its inputs.yaml +1 `../`.)
3. **The new public README.md** (step 6b): the orchestrator's text; until then the root has no README.md (commits 1-3).
4. **Records kept as written**: 69 YAML scalars naming a root-relative board path or a root doc (notes / sources /
   emitted texts), the 5 README "<section>" mentions the boards' own READMEs answer, the review reports - all listed in
   plan.md. OK, or should the old-name pass touch the non-emitted notes too?
5. **The removed pages' wording** (decision 12): "(answered page, removed 2026-12-13)" / "choices page (removed
   2026-12-13)" - OK?
6. **Long lines**: the prefixes take 123 doc / comment lines past 120 columns (listed in plan.md), as rename 3
   accepted - no re-wrap?
7. **The finished migration tools** (board_rename, sensor_rename, camera_rename, output_layout, rename_check) are left
   as history; after the move they would not run on the tree (output_layout.py also uses the removed answered_dir()).
   Keep them, or delete them in the old-name pass (pcb_move.py imports rename_check.py for --snapshot / --check: keep
   that one until the move is verified)?

## Run order for the orchestrator

From the project root, KiCad closed, no Explorer window / shell / editor holding a file inside a board folder (git mv
fails on an open handle), nothing else running, every other agent's work committed first (the dry run plans against
the files as they are at BASE; a file that changes later makes --apply-* refuse with "differs from the plan (sha256)").

1. **BASE** = commit the tooling: `tools/pcb_move.py` and this report (`work/pcbmove/` is git-ignored: the scripts
   pm0_baseline.sh, pm_build.py, pm1_rebuild.sh and the progress file stay there).
2. `mkdir -p work/pcbmove/logs && REBUILD=1 sh work/pcbmove/pm0_baseline.sh > work/pcbmove/logs/pm0.out 2>&1`
   (~6-7 min: a fresh before state built by BASE's tools with work/pcbmove/pm_build.py, then the snapshot
   work/pcbmove/before + pm0_ownmodels.json; made once, the script refuses an existing snapshot). REUSE (no REBUILD,
   seconds) is refused today: Compact_PN_297_REV_2.kicad_pro under output/ was re-saved by the KiCad GUI after the
   mark rebuild (20:11 > 20:09), which the check would list (run 1 below); REUSE stays for a later run when output/
   is untouched since its rebuild.
3. `.venv/Scripts/python.exe tools/pcb_move.py` - the dry run AT BASE; read work/pcbmove/plan.md; it must say
   "Problems (0)" (a CODE snippet that no longer matches a tool changed since this report is a problem: re-check
   that tool's edit). Expected at 1d165ee: 10 folders + 5 docs / 1394 files; edits 175 files / 430 changes; docs 20
   files / 555 changes; 0 problems.
4. `.venv/Scripts/python.exe tools/pcb_move.py --apply-moves work/pcbmove/plan.yaml` -> **commit 1** (moves only:
   `git status` shows 1394 R, nothing else; the root has no README.md from here until step 6b).
5. `... --apply-edits work/pcbmove/plan.yaml` -> `git add -u` -> **commit 2** (tools, board files, maps' comments,
   .gitignore).
6. `... --apply-docs work/pcbmove/plan.yaml` -> `git add -u` -> **commit 3** (docs + notes).
6b. **The new public README.md** at the root (the orchestrator's; a plan entry only): it names `docs/METHOD.md`,
   `docs/DRAFTING.md`, `pcb/<board>/`, `output/` ...; write paths from the project root (the docs' convention) so
   --scan's doc-name rule finds nothing to flag in it (a bare `README.md` / `SENSORS.md` there would be listed).
7. `sh work/pcbmove/pm1_rebuild.sh > work/pcbmove/logs/pm1.out 2>&1` (~7 min: the scan beside the task-graph
   rebuild, then the self-splitting check beside the own-model comparison) -> report
   `schematic/reviews/pcbmove_check.md`.
8. A **reviewer** agent reads pcbmove_check.md (expected: PASS, the EXPECTED classes only V9's fill noise / Gerber
   object order / d356 order, as in run 2 and 3) and plan.md -> **commit 4 "verified"** (the check report).
9. Then: the memory notes (board folders now `pcb/<board>/`), any agent brief that names `<B>/decisions/...`
   (DRAFTING.md itself is updated by commit 3).

## Risks

- **Open handles**: git mv of a folder fails while KiCad, an Explorer window or a shell sits inside it. The tool stops
  at the first failure and says how many moves are done; finish by hand (`git mv <rest>`) or `git reset --hard BASE`
  (nothing else is uncommitted at that point) and retry.
- **Moving target**: during this work HEAD moved three times (d24f7aa photos, 7e08f44 draw.py self-test, 1d165ee
  publish_export / publish_photos / owner.py; the last tested in pm1f). The plan is bound to BASE by
  sha256 per file; make the dry run only after all such work is committed. If a new tool reads a board folder by
  `ROOT / <board>`, the dry run does not know it: `--scan` part (2) lists it after the edits (fix it
  with board_dir before commit 2).
- **Line ends**: 258 tracked files are CRLF and 11 mixed in the working tree (the index holds LF); the tool keeps each
  line's own ending, so git sees exactly the planned changes; git prints "CRLF will be replaced by LF" warnings at
  `git add` (harmless, as today).
- **Logs name source paths**: sch.py's "(pcb/<B>/decisions/schematic)" and schcheck.py's ERC / Netlist lines now say
  pcb/...; anything that greps these lines for a fixed path must expect pcb/ (the check maps them).
- **Old scripts and records** in work/ and in the review reports name `<B>/...` paths: records, not run again.
- **Docs lines past 120 columns**: 123 (the pcb/ and docs/ prefixes; listed in plan.md), as rename 3 accepted; no
  re-wrap.
- **The owner's own references**: their KiCad recent-files lists point into output/ (unchanged); anything of theirs
  outside the project that names a board folder (shortcuts, notes) would need the pcb/ step; photo/ already mirrors
  pcb/<board>/.

## Progress (agent pm1, 2026-12-13)

- Precedent read (rename 3: camera.yaml, camera_rename.py, cr0 / cr1 scripts and reports); survey of every tool path
  into a source folder, every relative path inside the board folders, the docs, .gitignore / .gitattributes,
  publish_export / publish_photos / output_layout (work/pcbmove/pm1_progress.md has the details).
- tools/pcb_move.py written and iterated on dry runs in the project (preview only: work/pcbmove/plan.*); fixes found by
  the dry runs and the clone: a relative path whose target also moves must not be re-written (`..\parts C.txt` read
  as `..\parts`); `git check-ignore` through a text pipe on Windows turns every path into `path\r` (a false "not
  ignored"): now NUL-separated bytes; CODE lines kept to 120 columns; YAML / Python / .gitignore regions classified so
  that no emitted text is touched.
- HEAD moved three times during the work (d24f7aa, 7e08f44, 1d165ee): runs 1-3 ran on 7e08f44; pm1f re-applied the
  final tool at 1d165ee (its changes are export tools, no build input) with the same result.
- Scope extension (docs/, answered / user, the layout, no old names in new notes) and the owner's "in parallel instead
  of serial" (work/pcbmove/pm_build.py task graph, the self-splitting --check) folded into the same tool and scripts.
- Runs 1-3 and pm1f: results above; evidence in work/pcbmove/test_logs/run1/, run2/, run3/. The scratch clones are
  removed; nothing was changed in the project but tools/pcb_move.py, work/pcbmove/ and this report.
