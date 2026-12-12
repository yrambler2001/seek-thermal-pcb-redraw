# Review rv-rn2: sensor-board rename 2 (2026-12-12) check

Reviewer rv-rn2. Subject: the five sensor boards renamed (S206_full -> S206_32FPS, S206_half -> S206_8FPS,
S304_full -> S304_18FPS, S304_half -> S304_9FPS, S304_full_27 -> S304_Nano_27FPS); commits 652db2a / 1646fc2 /
a901cd0 on BASE 6b8c070; checker report `schematic/reviews/rename2_check.md` (PASS, EXPECTED V6 x5, V9 x58).
Read-only review: no builds, nothing written outside this file, no commit.

## Plan

1. EXPECTED items (V6 x5, V9 x58): verify the stated reasons on the actual before / after files (>= 1 per class
   per board).
2. The checker: read the --map code paths (V4 / V6 / V7 / V9 / V10, the name mapping); independent spot checks
   (samecopper readback x2 boards, kicadxml netlist board + pair by hand, one fab set's Gerber copper).
3. Residuals: git grep for old names outside schematic/reviews/; each hit against keep_spans; photo-input paths
   resolve; sensor_inputs.py finds inputs per new name.
4. Out folders: new projects complete (+ .kicad_prl copies), boardview, fab sets; old ones untouched; out_after_ok
   complete and free of user files.
5. Docs: mapping notes + sample of renamed lines (SENSORS, README, FIRMWARE, SCHEMATIC).

## Progress / where I am

- [x] read: sensors.yaml, rename2_check.md (V9 EXPECTED = 15 reorder + 15 d356 + 11 PDF + 14 copper fill + 3
      gerbcheck blob = 58; V6 = 5 .kicad_pro), rename2_tooling_sr1.md, the A-D precedent review, sr1.out
- [x] my own whole-folder compare old out/<old>[-v] vs out/<new>[-v] (hand mapping, scratch scripts outside the
      project): see 1a / 4
- [x] V6 .kicad_pro x5 by hand (JSON diff): see 1b
- [x] V9 classes by hand (all 15 sets' Gerbers rastered, d356, 4 PDFs, 3 gerbcheck); V4 samecopper x3; V7 netlist
      board + pair; STEP point sets; commits 2 / 3 re-derived with my own rule: 1c, 2a
- [x] checker code (V4 / V6 / V7 / V9 / V10, mapping): 2b
- [x] residuals (git grep), photo inputs, sensor_inputs.py: 3
- [x] out folders lists: 4
- [x] docs: 5
- [x] verdict

Where I am: done (2026-12-12). Scratch scripts and outputs only in my scratchpad (rv/); nothing in the project
written except this file; no build, no commit. (One slip, no effect: a stray `python.exe -` with an empty
heredoc started an idle REPL in a background shell; it read nothing, ran nothing and was stopped.)

## Verdict

**OK.** The rename changed names only: no geometry, net, value or content difference anywhere I looked (copper
IDENTICAL, every Gerber of every set equal at 5 um, netlists equal, schematics / footprints / rules / fab notes /
CSVs / drills equal after mapping); the 63 EXPECTED items are what they say; residuals are all valid kept spans;
the photo inputs resolve; the new out folders are complete with the user's .kicad_prl; out_after_ok is complete and
holds no unique user file. Commit 4 ("verified") can be made as is.

Optional, non-blocking (exact fixes above): D1 one glossary sentence in four mapping notes ("the half boards" /
"the full pair"); D2 FIRMWARE.md:127 wording; C1 rename_check.py `raster_same` bbox to include region outlines
(future runs). When asking the user to OK the deletion: mention out/S304_half/.history (KiCad local history, empty)
and the two X1_parts.png copies (originals in out/sc3_questions).

## Findings

### 1a. Whole-folder compare of the 15 old / new board project folders (independent of rename_check)

Every file of out/<old>{,-jlcpcb,-pcbway} against out/<new>... (names and the six land types mapped by my own regexes,
S304_full(?!_27) guarded; UUIDs numbered by first appearance; .history skipped, see 4):
- bytes-equal: .kicad_dru 15, .kicad_prl 15 (= the prl copies), .kicad_sym 5, sym-lib-table 5, .brd 5, STEP 54 of 69
- equal after mapping: fp-lib-table 15, .txt (fab notes) 60, .csv (BOM / CPL / pos) 30
- equal after mapping + UUID numbering: .kicad_sch 21, .kicad_mod 255 (the U3 / U5 / P3 own variants under the new
  land names included)
- drill .drl 120 and job .gbrjob 60: equal once the date / generator header lines are dropped
- .d356 65 (fab + boardview copies): the same lines in another order (F3 class)
- .kicad_pro 5: see 1b. Not compared here: .kicad_pcb (V4 readback), Gerbers / PDFs / zips (below), html / js.
- File lists: identical except the land-type file names of the own variants (mapped), the new `.kicad_prl.generated`,
  and in old folders only: out/S304_half/.history/ and out/review_sch_{S206,S304}_half/<old>_X1_parts.png (see 4).

### 1b. V6 EXPECTED x5 (.kicad_pro): reason TRUE

JSON diff of out/<old>/<old>.kicad_pro (sha-equal to the snapshot copy) vs out/<new>/<new>.kicad_pro, all five:
before-only = `boards` [], `component_class_settings` (empty / version 0 / disabled), `cvpcb` [], `libraries` [],
`pcbnew.last_paths.*` "", `page_layout_descr_file` "", `schematic.legacy_lib_*`, `schematic.top_level_sheets` (the one
root entry naming the project's own .kicad_sch), `sheets` [], `tuning_profiles` (empty), `text_variables` {};
after-only: nothing; changed values: none (drc_exclusions included, UUIDs numbered). KiCad re-adds these on its
next save; nothing of the user's is lost (no non-default value among them).

### 1c. V9 EXPECTED x58: reasons TRUE (all five boards x three sets, not a sample)

My own raster (gerbonara + tools/gerber.Canvas at 5 um, canvas = ALL primitives incl. region outlines + 1 mm) of
every Gerber of the snapshot's first finish vs out/<new>/fab/<set>/<new>_<set>_ENIG/: 165 files.
- 139 files XOR = 0 px exactly: every file of the "same objects, another order" class (15 items: mask, paste,
  silk, In1 / In2 / F.Cu where listed, S304_9FPS faithful B.Cu / F.Cu) and Edge_Cuts. gerber_canon's claim holds.
- 26 copper files XOR 1-39 isolated px, 0 px after one 3x3 erosion (no 2-px-wide difference anywhere): the 14
  "copper Gerbers differ only in kicad-cli's fill" items. Two more of their files differ as text only (raster 0).
- Two non-first finishes checked the same way (S304_Nano_27FPS pcbway OSP, S304_9FPS jlcpcb HASL_leadfree): the
  same result; finish folders within a set differ only by the CreationDate header lines.
- .d356 x15 (and the boardview copies): same lines in another order (1a).
- Drawing PDFs x11 (4 checked, S304_9FPS faithful, S206_32FPS pcbway, S304_Nano_27FPS jlcpcb, S206_8FPS faithful):
  `pdftotext -raw` text equal LINE FOR LINE after mapping; `-layout` differs only where the longer names shift
  text that pdftotext then glues / splits (e.g. "S304_9FPS.kicad_pcbTH1" vs "... TH1"; on S304_Nano_27FPS the
  title-block row "Sheet: / File: S304_Nano_27FPS.kicad_pcb" interleaves). No old name left in the after text.
- gerbcheck x3 (S304_9FPS jlcpcb / pcbway B.Cu 797 -> 796 EXTRA, S304_Nano_27FPS faithful 225 -> 224 EXTRA): one
  photo blob less, MISSING and GERBER (0) equal, every other line equal; the sets' B.Cu Gerbers differ by 16 / 29
  isolated px (above). The F4 class (blob at zonecheck's 4 mil^2 limit) fits; not re-run (it would write views).

### 2a. Independent spot checks (my own mapping, not rename_check's)

- samecopper.py on the snapshot readback (land types + names replaced by my regexes) vs work/<new>: S304_Nano_27FPS
  shared, S206_8FPS pcbway, S304_9FPS jlcpcb: IDENTICAL (pads / tracks / vias / zones / graphics / labels /
  footprints 0 difference; fills within 0.005 mm; DRC markers identical). The only listed non-geometry items are the
  footprints' sheet `path` UUIDs (N9: sch_ids UUIDs from the board name); values and fields equal.
- kicadxml netlists (kicad-cli export into my scratchpad): S304_18FPS and the pair S304_Nano_27FPS_Nano vs the
  snapshot's netlist.xml, compared wider than V7 (value, footprint, datasheet, description, fields, libsource,
  properties, sheet path / file, nets with pin function / type, libparts with pins, sheet title blocks): 40 / 40
  and 72 / 128 equal, libparts and sheets equal. (kicad-cli's transient lock file touched the two folders' mtime;
  no file in out/ was written or changed.)
- Gerber copper: 1c (all sets).
- STEP (V9 compares only the size, 1 %): point multisets of the 15 STEP files: 9 equal; 6 differ by 81-176 points,
  all inside the die / shutter model definitions (local model coordinates; e.g. S304_18FPS faithful: the 85
  after-only points are all in Sensor_COB_6.0x5.0mm...step), the same products with the same counts, the model
  files byte-equal. The same flip exists inside ONE build (before: S304_full_27 faithful 30600 vs jlcpcb 30519
  points): KiCad's STEP exporter writes a model's sub-shapes a varying number of times. Not the rename.
- Commits 2 / 3 re-derived with my own rule: 1646fc2 (404 files) and a901cd0 (13 docs): every changed line = old
  line with the names / land types replaced, except 12 lines that keep an old name inside a kept span (user's
  `_draw` folders, `work/schematic/ys1/...`, `aligned_sensors\<old>\`) and the 13 mapping notes; one docs line
  uses the abbreviated `_S304H.yaml` / `_S27.yaml` -> `_S304_9FPS.yaml` / `_S304_Nano_27FPS.yaml` (the tool's
  `_<abbr>` rule, correct). Commit 1 = 496 x R100, nothing else.

### 2b. The checker (rename_check.py --map): could it pass a real change?

Read: SensorNames (the --map names), sensor_rename.Rules (the rule, keep spans), V4 mapped_readback + samecopper,
V6 sch_compare / pro_gui_keys, V7 netlist / net_compare, V9 v9 / v9_files / raster_same / gerber_canon /
pdf_names_only / blob_noise, V10 / v10_boardview.
- **The name rule is safe.** Alternation longest first with `S304_full(?!_27)`, boundaries `(?<![A-Za-z0-9])` /
  `(?![A-Za-z0-9])`: S304_full_27 can never become S304_18FPS_27 (git grep `18FPS_27|FPS_full|FPS_half`: 0 hits in
  the tree). The mapping touches only the BEFORE side and the new names did not exist at BASE, so it cannot make a
  different AFTER equal; keep spans are honoured on the before side, so a kept path renamed by mistake (or a renamed
  one kept) would come out UNEXPECTED, not equal. The land rule is many-to-one in theory (`X_S27` and
  `X_S304_full_27` both -> `X_S304_Nano_27FPS`), but no such pair of strings exists.
- **V6** exact text after the rule + UUID numbering; the .kicad_pro exception is narrow (only the listed KiCad-save
  keys, only when empty / the own root entry, the rest must be equal). **V7** compares value / footprint /
  datasheet / description / fields / sheet and nets (my wider compare in 2a found nothing more). **V10** .brd exact.
- C1 (minor, checker only, not needed for this rename): `raster_same()` builds its canvas from the x / y / cx
  attributes of the primitives; gerbonara's regions (`ArcPoly`, the zone fills) have none, so fill more than 1 mm
  outside the outermost flash / track is clipped away and not compared. It happens here on S304_Nano_27FPS B.Cu /
  F.Cu / In1.Cu and S206_8FPS In1.Cu; my full-extent raster (1c) shows only edge noise there, and V4's samecopper
  compares every fill at 0.005 mm. Fix (for the next use): in `raster_same`, also add the points of
  `p.outline` for `gerbonara.graphic_primitives.ArcPoly` to xs / ys.
- C2 (note): what V9 calls "differs only in kicad-cli's fill" is "no 3 x 3 block of differing pixels at 5 um",
  wherever it lies; a 5-10 um change of a track would pass V9 too. V4 compares tracks / pads / vias exactly
  (1e-6) and fills at 5 um, so V4 + V9 together cannot pass a geometry change; V9 alone could.
- C3 (note): samecopper does not fail on value / field / symbol-link differences (listed apart); covered by V7
  (all nine schematics) and V9's BOM / CPL / pos CSVs (sensor boards).
- C4 (note): V9 compares the Gerbers of the FIRST finish only (the others: fab notes) and the STEP by size; my
  checks in 1c / 2a close both for this run.
- Main boards' fab sets are not compared (not rebuilt): correct, their PCB copper is IDENTICAL x3 and no main-board
  part field names a sensor board (git grep: only root sheet texts and one camera.yaml comment).

### 3. Residuals (git grep, outside review reports)

`git grep -n -E "S206_full|S206_half|S304_full|S304_half|S206F|S206H|S304F|S304H"`, `**/reviews/**` excluded (all
review folders are keep_files), sensors.yaml / boards.yaml / boards_text.yaml / the three rename tools excluded
(keep_files): every remaining hit is a kept span with a valid reason:
- mapping note: 13 docs x 3 lines (README, Nano/README, the five sensor READMEs, SENSORS, SCHEMATIC, DRAFTING,
  FIRMWARE, datasheets/INDEX, sensors_common/models/INDEX).
- photo set `aligned_sensors[/\]<old>/...`: the five inputs.yaml (layer files + comments), three sensor READMEs,
  S304_Nano_27FPS/decisions/frame.yaml:1.
- pipeline stacks `out_sensors/work/<old>_<stem>_straight.jpg`: S206_32FPS outline.yaml:9, inputs.yaml:41.
- user's source folders `<old>/X/` (`<old>\X\`): S206_32FPS inputs.yaml:26, registration.yaml:53; S304_18FPS
  inputs.yaml:24, registration.yaml:13, netlist/xray/Inner.yaml:4.
- user's KiCad drawing folders `out/<old>_draw`: the eight tracks/In1|In2.Cu/user.yaml headers.
- work files outside work/<board>: `work/sensors/n4/<old>_nets.txt` (5 nets.yaml, 5 names_sc*.yaml, SENSORS.md:579),
  `work/sensors/g3m/...` (S206_8FPS In2.Cu main.yaml:7), `work/sensors/views/g3m/S304_half_X1_hidden.png` (S304_9FPS
  B.Cu main.yaml:68), `work/schematic/ys1/S304_half_sch` (mclk_osc.yaml:32).
- question page files: SCHEMATIC.md:388 (`out/sc3_questions/S206_half_X1_parts.png`, `S304_half_X1_parts.png`).
- the user's words: S304_Nano_27FPS In1.Cu main.yaml:8.
Nothing else. No kept-type reference carries a NEW name (grep of aligned_sensors / out_sensors / n4 / `_draw` /
`/X/` / sc3_questions with new names: 0).
Photo inputs: for each new board, `sensor_inputs.photo_set()` returns the old set name (S206_full, S206_half,
S304_full, S304_half, S304_full_27); every `file:` of the five inputs.yaml resolves (18 / 17 / 20 / 17 / 22 entries,
0 missing); aligned_sensors/<set>/ and its boards.json key exist; SRC_ROOT/<set>/X/ exists (4 / 8 / 10 / 6 / 36
files); the unmasked stacks `out_sensors/work/<set>_*_straight.jpg` exist.

### 4. Out folders

- New: out/<new>, out/<new>-jlcpcb, out/<new>-pcbway (x5), out/review_sch_<new> (x5), out/pairs/<new>_<M> (x5),
  out/review_sch_<new>_<M> (x5): every file of the old folder has its counterpart (1a; .kicad_pro / .kicad_pcb /
  .kicad_sch / .kicad_dru / libs / .pretty / 3dmodels / boardview .brd .d356 .html / fab 3 sets x 4 finishes + zips +
  STEP + assembly); `.kicad_prl` = byte copy of the old one in all 15 board folders and all 5 pair folders, the
  rebuilt file beside it as `.kicad_prl.generated`.
- Old: no file in any out_after_ok / out_after_review_ok / out_user entry is newer than the snapshot (01:32:55):
  untouched.
- out_after_ok is COMPLETE: every out/ and out/pairs/ entry with an old name is in exactly one list (out_after_ok
  30, out_after_review_ok 15, out_user 12, out_ad_era 10); every listed path exists.
- out_after_ok holds no unique user file. Two things only the old folders have, both safe to delete:
  - `out/S304_half/.history/` (11 KB): KiCad 10's local-history folder, created 2026-12-03 23:01 when the old
    project was opened in KiCad; its git repo has NO commit (no snapshot inside). KiCad makes a new one in
    out/S304_9FPS/ on the next open. Worth one line to the user when asking for the deletion OK.
  - `out/review_sch_S206_half/S206_half_X1_parts.png`, `out/review_sch_S304_half/S304_half_X1_parts.png`
    (2026-12-04): byte-identical copies of the files in out/sc3_questions/ (out_user, kept); the new review pages do
    not reference them (the X1 question closed 2026-12-10).
  - (the old .kicad_prl files: copied, see above; the old .kicad_pro: only KiCad defaults, 1b.)

### 5. Docs

Mapping note present in all 13 edited docs (after the A-D note); sampled renamed lines in SENSORS, README,
FIRMWARE, SCHEMATIC, DRAFTING, the Nano / S304_Nano_27FPS READMEs and the model index: names, paths and commands
correct, no mixed old / new spelling of one board, no `<new>_draw` / `aligned_sensors/<new>` path. As decided (N5 /
N7, sr1 Q1 / Q3): dated text such as "S304_18FPS + A (vs C)" mixes a new sensor name with an A-D letter, and
`out/review_<new>/index.html` links wait for the user's regeneration of the PCB review pages; both are explained by
the two mapping notes.
- D1 (minor, optional): the descriptive words of the old names are still used for groups of boards, ~35 lines
  (two of them quote the user, SENSORS.md 283 and SCHEMATIC.md 519: keep as they are):
  "the half boards" (SENSORS.md 171, 192, 230-239, 252-254, 370, 632, 799, 845; SCHEMATIC.md 218, 241, 351, 358,
  384, 394, 454, 466, 514, 517-529, 567, 574; FIRMWARE.md 285), "the full pair" / "the halves" (SENSORS.md 453-456,
  474, 479; DRAFTING.md 450), "the full sensor boards" (FIRMWARE.md 283). Not wrong (the boards are still the
  user's "206 half" etc., and most lines name the boards next to it), but no name says full / half any more, and
  "the full pair" can be misread as a pair project. Exact fix: append one sentence to the 2026-12-12 mapping note
  of SENSORS.md, SCHEMATIC.md, FIRMWARE.md and DRAFTING.md (inside the note, so the keep span still covers it):
  `"The half boards" / "the halves" = S206_8FPS and S304_9FPS, "the full boards" / "the full pair" = S206_32FPS
  and S304_18FPS (the words of the old names).`
- D2 (trivial, optional): FIRMWARE.md:127 (row 29) "Mosaic + S206_32FPS (8 FPS)" now reads like a contradiction;
  the 8 is the firmware's output rate (row 9 says it: 1 frame in 4). If wanted: "(the firmware's 8 FPS)".

**Old out/ folders (2026-12-12, the user's OK: "Recycle Bin, all")**: the sensor rename's 30 old build / pair / schematic-review folders and 15 old PCB review folders (sensors.yaml out_after_ok, out_after_review_ok) moved to the Windows Recycle Bin from an explicit list (work/rename2/recycle_list.txt); the user's own out/<old>_draw* folders, S304_full_draw.zip and sc3_questions stay.
