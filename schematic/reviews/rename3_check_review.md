# Review rv-rn3: camera-board rename 3 (2026-12-12) check

Reviewer rv-rn3. Subject: the four camera boards renamed (Mosaic -> Mosaic_PCB604_REV_B, Compact ->
Compact_PN_297_REV_2, Compact_Pro -> Compact_Pro_PN_714_REV_D, Nano -> Nano_PCB5070_REV_8); commits 4deb2d0 / acaed0c /
22946f1 on BASE b0e7c87; checker report `schematic/reviews/rename3_check.md` (1 UNEXPECTED, 0 MISSING; EXPECTED V8 x10,
V9 x102). Read-only review: no shared builds, nothing written outside this file, no commit.

## Plan

1. The UNEXPECTED item (Compact_Pro_PN_714_REV_D faithful gerbcheck 65/38 -> 64/35): before / after reports, blob lists
   line by line, history of this count in earlier identical-copper rebuilds (work/rename2/logs, work/output_layout/logs),
   my own raster compare of the set's copper Gerbers vs work/rename3/old_output.
2. EXPECTED items: >= 1 per class per camera board (Gerber reorder, d356 order, PDF reflow, copper fill text,
   gerbcheck blob +-1, V8 overview re-flow / plint counts).
3. Independent spot checks: samecopper / readback x2 camera boards; netlist board + pair by hand; one fab set's copper
   Gerbers raster-equal vs old_output.
4. Residuals: git grep for the old identifiers outside schematic/reviews/ and work/, each hit classed (a) kept
   product / firmware / prose per camera.yaml or (b) leftover identifier; output/ folder + file names.
5. Output folders: new board folders complete (project + .kicad_prl, jlcpcb/ pcbway/ fab/ boardview/ "schematic
   review"/); pair folders; nothing left under old names in output/.
6. Docs: READMEs, SCHEMATIC.md, FIRMWARE.md, SENSORS.md, DRAFTING.md with the new names; relative links resolve.

## Progress / where I am

- [x] 1 UNEXPECTED: classified (F1)
- [x] 2 EXPECTED classes: all four boards, every class (F2)
- [x] 3 spot checks: samecopper x2, netlists board + pair, all 12 camera fab sets rastered (F3)
- [x] 4 residuals: git grep + output/ names (F4)
- [x] 5 output folders (F5)
- [x] 6 docs + the three commits re-derived (F6)
- [x] verdict

Where I am: done (2026-12-12). Scratch scripts and outputs only in my scratchpad (rv-rn3/); nothing in the project
written except this file; no build, no commit; kicad-cli ran only on copies in the scratchpad; zonecheck.py /
samecopper.py ran without --png (print only). (One slip, no effect: a stray `python.exe` with no script started an
idle REPL in a background shell; it read nothing, ran nothing and was stopped.)

## Verdict

**OK with fixes** (one small doc fix, D1; the rest optional). The rename changed names only: copper IDENTICAL
(samecopper x2 of mine, fills within 0.005 mm, DRC markers equal), all 156 Gerbers of the 12 camera fab sets equal at
5 um after one edge pixel (mask / paste / silk / outline exactly), .d356 / drawing PDFs equal after mapping, netlists
of a board and a pair equal (wide compare), the three commits re-derive as names only + 17 decided wording overrides
+ the 17 mapping notes. The UNEXPECTED item is kicad-cli fill-variant noise at zonecheck's blob thresholds (F1), not a
change. Every EXPECTED class holds on the files (F2). No leftover board identifier in the tree or in output/ names;
the new folders are complete, the pair folders carry the new names, nothing under an old name is left in output/
except the answered pages (kept by design). Commit 4 ("verified") can be made once D1 is in (or without it; it is a
reader aid only).

Fixes (exact text below): D1 add the camera-rename mapping note to S206_8FPS/README.md (recommended). Optional: D2
one line under FIRMWARE.md section 6's old table; C1 rename_check.py `blob_noise` tolerance for fill-variant flips;
C2 keep the per-layer gerbcheck blob lists in the snapshot (cr0_baseline.sh).

## Findings

### F1. The UNEXPECTED item (Compact_Pro_PN_714_REV_D faithful gerbcheck): kicad-cli fill / blob-threshold noise, NOT a change

- Where: only In4.Cu changed (diff of `work/rename3/before/logs/ol1_gerbcheck_Compact_Pro_faithful.log` vs
  `work/rename3/logs/cr1_gerbcheck_Compact_Pro_PN_714_REV_D_faithful.log`, names mapped): In4.Cu 65 MISSING / 38 EXTRA
  -> 64 / 35 (Gerber vs design 9.6 -> 8.5 mil^2 of edge pixels, 0.0 after the sliver removal both times); B.Cu "vs the
  design" 437.1 -> 437.0; every other line equal (F.Cu / In1-In3 / B.Cu counts, both mask / silk summaries, Edge.Cuts,
  144 drill hits, F / B paste).
- Blob lists: the per-layer lists (work/<B>/views/gerbcheck/faithful/In4_Cu.txt) hold only the top 25 and the old one
  was overwritten, so I re-ran `zonecheck.py Compact_Pro_PN_714_REV_D In4.Cu --gerber DIR --top 500` (no --png: prints
  only, writes nothing) on the snapshot's Gerbers (`work/rename3/before/boards/Compact_Pro/fab/faithful/first`) and on
  the new ones (`.../fab/faithful/faithful ENIG`), both against today's readback and photo. It reproduces both summaries
  exactly (65 / 38 and 64 / 35). Matching the blobs by centre (< 1.5 mil): every AFTER blob has its BEFORE blob (areas
  within +-1 mil^2); the four BEFORE-only blobs are all threshold blobs:
  MISSING (673.0, 98.9) 6.6 mil^2 thick 1.1 (just over the 1.0 mil opening; after: 3.1 mil^2 at (672.0, 97.5)),
  EXTRA (1353.5, 117.5) 4.1, EXTRA (887.5, 123.1) 4.1, EXTRA (623.9, 182.8) 4.1 mil^2 (listing limit 4.0; after: 3.6 /
  3.7 / 3.9 mil^2 at the same places). With `--min-area 0.5` the counts are 257 / 175 before and 256 / 175 after.
- Raster (my own gerbonara canvas at 5 um, all primitives incl. region outlines, scratch script): the set's six copper
  Gerbers before vs after: In1 / In2 XOR 0 px; F.Cu 161, In3 3, B.Cu 21, In4 3257 px; 0 px left after a 2 x 2 erosion
  on every layer (no difference is more than one 5 um pixel wide). In4.Cu's text differs much more than its raster:
  the same two fill regions (+2V8 / VDD) and 20 flashes, but 23178 -> 28213 region vertices (+2V8 9499 -> 6237, VDD
  13679 -> 21976): the plane fill came out as another polygon variant in this build, the copper the same to one edge
  pixel (copper area 11702728 -> 11702619 px = 0.0027 mm^2). The export itself is deterministic (the four finish
  folders of the cr1 faithful set differ in In4.Cu only by the 2 date header lines), so the variant comes with the build's
  board file (new UUIDs / item order every build), as the F3 / F4 classes of the earlier renames say.
- History: In4.Cu's fill comes in variants between identical-copper builds and the blob counts follow the variant.
  The faithful In4 Gerber of the A-D snapshot (work/rename_before/boards/C, 2026-12-10, rn0) is raster-identical to
  ol1's (XOR 0, same 23178 vertices): 65 / 38 in rn0, rn1, ol1. The jlcpcb In4: rn0 25476 vertices 76 / 42, ol1 21409
  vertices 75 / 42, cr1 25476 vertices 76 / 42 (rn0 vs cr1 XOR 0 px; ol1 vs cr1 XOR 3353 edge px): the same flip, there
  within +-1. Over rn0 / rn1 / ol1 / cr1 the camera boards' counts moved on In4.Cu (A, C) and B.Cu (B) only, +-1 each,
  until this +1 / +3 (my table from the four runs' gerbcheck logs).
- Classification: EXPECTED (F4 class: blobs at zonecheck's 4 mil^2 / 1 mil limits, carried by kicad-cli's fill
  variant); the checker's +-1 rule is simply too narrow for a fill-variant flip on a large plane layer. Proposed
  checker change: see C1 below (optional, for future runs).

### F2. EXPECTED items (V8 x10, V9 x102): the stated reasons hold (checked on the files, every camera board)

Before = the snapshot `work/rename3/before` (first finish = ENIG for every set), after = `output/camera/<model>/<model
REV>/fab/<set>/<set> ENIG/` and `output/pairs/`. My own scripts in my scratchpad, names mapped by my own regex
(Compact never inside Compact_Pro, S304_Nano_27FPS and the pair prefixes Mosaic_ / Nano_ kept).
- Gerber "same objects, another order": every Gerber of all 12 camera sets rastered at 5 um (13 files x 12 = 156): all
  mask, paste, silk and Edge.Cuts files XOR 0 px. Op multisets (aperture definition + its attributes, object
  attributes, polarity, coordinates per operation; regions as vertex lists) for B_Mask, B_Silkscreen, F_Paste and
  In1_Cu of the faithful set of each of the four boards: equal multisets (92 / 1344 / 171 / 40 ops on Mosaic, 272 /
  3447 / 38 / 57 Compact, 267 / 2966 / 46 / 34 Compact_Pro, 128 / 1688 / 176 / 40 Nano). TRUE.
- Copper "differ as text only in kicad-cli's fill": same op multisets except fill regions (B_Cu: Mosaic 3, Compact 10,
  Compact_Pro 10, Nano 5 regions with other vertex lists, same nets, same count; every flash / track equal); raster:
  every copper file of the 12 sets 0 px after a 3 x 3 erosion (In4.Cu 1996-3353 edge px on Mosaic / Compact_Pro /
  Nano, 0 on Compact; the other layers 0-161; two Nano
  In4 files keep one 2 x 2 block, i.e. 10 um, gone after 3 x 3). TRUE.
- .d356 (all 12 sets): the same records in another order; the one line that differs after sorting is the fixed-width
  `P  JOB   <board>` header, whose padding shrinks with the longer name (80 columns kept). TRUE.
- Drawing PDFs (all 12, not only the 8 listed): `pdftotext -raw` word streams equal after mapping (421 / 359 / 395
  Mosaic ... 598 / 587 / 631 Compact_Pro words), 0 hunks; no old board identifier left in any after text. TRUE.
- gerbcheck +-1 (one per board where listed; Nano has none): zonecheck re-run on snapshot vs new Gerbers (`--variant`
  for the variant sets) reproduces each pair of summaries; the only blobs that come / go: Mosaic faithful In4.Cu
  MISSING (310.3, 548.5) 4.1 mil^2; Compact faithful B.Cu EXTRA (383.3, 163.6) 4.3 mil^2; Compact_Pro pcbway In4.Cu
  MISSING 4.1 out, 4.2 + 4.1 in. All at the 4 mil^2 listing limit. TRUE.
- V8 (pair overviews; S206_8FPS_Mosaic_PCB604_REV_B, S304_18FPS_Mosaic_PCB604_REV_B, S304_Nano_27FPS_Nano_PCB5070_REV_8
  checked): the overview's text items 173 -> 180, 172 -> 175, 166 -> 168 = exactly the plint text counts +7 / +3 / +2;
  all text as one word stream equal after mapping (683 / 590 / 542 words) except where a colon moves: sch.py's
  `pair_wrap` appends ": <note>" to a list's last line only while it fits 98 characters, else puts the note on its
  own indented line WITHOUT the colon (e.g. before `... S_TP18: test points on P3's lines`, after `... S_TP18` +
  `    test points on P3's lines`; `FID6` / `holes, fiducials` the other way round). Existing rule, same words. plint
  0 problems / 0 style notes on all five. TRUE.

### F3. Independent spot checks

- samecopper (my own mapping of the snapshot readbacks into my scratchpad: board identifier tokens only, 54 / 92 in
  the readbacks + 1 in each drc.json): Nano_PCB5070_REV_8 shared vs work/Nano_PCB5070_REV_8 and Compact_PN_297_REV_2
  jlcpcb vs work/Compact_PN_297_REV_2/variants/jlcpcb: RESULT IDENTICAL (edges / footprints / graphics / labels /
  pads / tracks / vias / zones identical, fills within 0.005 mm, DRC markers identical). The listed non-geometry
  items (54 / 92 footprints) differ ONLY in the sheet path UUIDs (R7: sch_ids from the board name); values, fields,
  sheet names and the (mapped) sheet files equal.
- Netlists (kicad-cli 10 kicadxml export from COPIES of the project files in my scratchpad, so nothing touched in
  output/): Compact_Pro_PN_714_REV_D vs the snapshot's netlist.xml: components 80 / 80, nets 103 / 103, libparts 20 /
  20, 0 differing (value, footprint, datasheet, description, fields, libsource, properties, sheet file / names, nodes
  with pin function / type), sheet title blocks equal; pair S304_Nano_27FPS_Nano_PCB5070_REV_8 vs the snapshot's:
  72 / 72, 128 / 128, 21 / 21, 0 differing, sheets equal.
- Fab set Gerbers raster-equal: done for all 12 camera sets (F2). Note: work/rename3/old_output holds no fab folders
  (fab.py rewrites them in place); the before Gerbers are the snapshot's `fab/<set>/first` copies (= ol1's ENIG).

### F4. Residuals (git grep outside schematic/reviews/, */reviews/ and work/)

- `git grep -E "\b(Mosaic|Compact|Compact_Pro|Nano)\b"`: 767 hits in 34 files. 208 are in camera.yaml's keep_files
  (boards.yaml, boards_text.yaml, sensors.yaml, camera.yaml, camera_rename.py, rename_check.py, board_rename.py,
  output_layout.py).
- The file-name forms (`<old>_<x>`, not a new name, not a ref prefix): only the mapping-note line naming "the pair
  ref prefixes Mosaic_ / Nano_" (16 docs). No `<old>.kicad_*`, `<old>/`, `work/<old>`, `<old>_sync.yaml`, `<old>_draw`
  or `ARRAY0804_8P_<old>` left; no command / option / backticked form (`draw.py X`, `--boards X`, `` `X` ``) except
  FIRMWARE.md:389-392 (below).
- .md docs, token by token (my own classifier with camera.yaml's keep-span regexes): mapping notes 352, product 119
  (Compact Pro, Nano 200 / 300, Seek ...), model folder 81 ("Mosaic PCB604 REV B" ...), firmware 59 (Compact 1.3.0.8,
  Mosaic 304-sensor firmwares ...), answered pages 12, running prose 556 (the nickname, R2), titles 0. The 11 hits my
  filter flagged as path-like are all prose ending a sentence ("... on board Mosaic.", "like Compact_Pro.") plus
  FIRMWARE.md:389-392, the A-D rename's record table (`A` -> `` `Mosaic` `` ...) and :446 "Board letters there: A =
  Mosaic ..." (the fw_pins reports' letters): records / prose, class (a). See D2 for the table.
- YAML / Python / other text (outside keep_files): 23 lines, all class (a): emitted sheet texts with firmware versions
  (Compact mcu.yaml:70 / 75, Mosaic mcu.yaml:79, Nano mcu.yaml:80-82: "Compact 0.7.0.7 to 1.3.0.8", "Compact Pro and
  Mosaic 304-sensor firmwares", "Mosaic 8.108.1.19", "Nano 200 / 300"), YAML comments (prose: Nano camera.yaml:77-78,
  mcu.yaml:77-79 "as on Mosaic", buck_tps62590.yaml:88 "Compact_Pro 100k", output_layout.yaml:5), the model folders, the
  sensor folder "S304 Nano 27FPS", the pair-name example and the answered pages in output_layout.yaml:13-16 / 21 / 37 /
  48-49. No tools/*.py hit outside keep_files (zonecheck's
  OFFSET_BOARD, compare_html's BOARDS, paths.py's examples are renamed; no `"Nano" in ...` style test anywhere).
- (b) leftover identifiers that should have been renamed: **none**.
- output/ names (every folder / file): old tokens only in `output/answered/review Compact` and `review Compact Pro`
  (the answered pages, record span). Inside output/ text files the old tokens are product / firmware sheet texts,
  the model folder paths, and the `"filename": "Mosaic.kicad_prl"` (or `"A.kicad_prl"`) meta line inside the
  `.kicad_prl` byte copies (R5; KiCad rewrites it on its next save, as with rename 2).

### F5. Output folders

- The four camera folders `output/camera/<model>/<model REV>/`: project (`<new>.kicad_pro/_pcb/_sch/_dru/.pretty`,
  4 sub-sheets, fp-lib-table, sym-lib-table, family.kicad_sym, 3dmodels), `<new>.kicad_prl` (byte copy of the old,
  the rebuilt one beside it as `.kicad_prl.generated`), `jlcpcb/` and `pcbway/` (project + prl copy + .generated),
  `boardview/` (.brd .d356 _boardview.html), `fab/` (3 sets x 4 finish folders + 4 zips + STEP + assembly: 273 files),
  `schematic review/` (8 files). Every file of `work/rename3/old_output/.../<model REV>/` (78 / 118 / 143 / 178)
  has its renamed counterpart; every file except the three prl copies is newer than the snapshot. No `pcb review/`
  anywhere: generated on request only (output_layout.yaml:29), none existed at BASE either; the docs' 19 references
  to `.../pcb review/` wait for the user's regeneration (as in rename 2).
- Pairs: `output/pairs/S206 32FPS + Mosaic PCB604 REV B` ... `S304 Nano 27FPS + Nano PCB5070 REV 8` (5): file lists
  equal to the old folders after mapping (48 / 51 / 48 / 51 / 45), pair .kicad_prl = byte copies of the old.
- Sensor folders untouched in name (`output/sensor/S304 Nano 27FPS` keeps its Nano); their .pretty hold the renamed
  land types `ARRAY0804_8P_Mosaic_PCB604_REV_B` / `ARRAY0804_8P_Nano_PCB5070_REV_8[__L1..3, __R_Array...]`.
- Nothing under an old name left in output/ (F4); the old trees are complete under work/rename3/old_output/ (113 moves,
  old_outputs.txt), awaiting the user's OK to delete. old_output holds no fab folders (fab.py rewrote them in place).

### F6. Docs and the commits

- Commits re-derived with my own reverse mapping (new -> old): 4deb2d0 = 898 x R100 only. acaed0c: 172 changed lines =
  the old line with names replaced, plus 17 lines = camera.yaml's 17 `texts` overrides exactly (old at BASE, new at
  HEAD, all 17; the only wording change beyond names: S206_32FPS root caption "J1 (FPC, not fitted)" -> "J1 (DNP)",
  as decided, the FPC is named on the root's texts[6]). 22946f1: 384 changed lines = names only (9 of them equal up to
  column re-padding, README.md's folder table and one DRAFTING line), plus exactly 7 added lines per doc (the 6-line
  mapping note + blank) in all 17 docs.
- Read in context: README, DRAFTING (the "every `Mosaic_PCB604_REV_B` in the commands and paths reads `<board>`" rule
  in DRAFTING.md:29 and all seven board READMEs is consistent with the renamed commands), SCHEMATIC (13a sync maps,
  pair review paths, the C schematic records), SENSORS, FIRMWARE (b4 `Compact_PN_297_REV_2/README.md`), the model
  indexes: commands, paths, file names and titles carry the full names, prose the nicknames, no mixed spelling inside
  one command or path.
- Links: the docs hold no markdown links (0 `[..](..)` in 20 docs); 357 backticked paths that contain a new name or a
  model folder: 273 resolve, 84 are patterns / commands (`<id>`, `...`, `--work`), 29 do not resolve: 19 `pcb review/`
  paths (above; one also with a `NAME` placeholder), 6 `NAME` / `X` placeholders, 4 bare file names whose folder is given in the sentence
  (README.md:284, SCHEMATIC.md:332; the files exist in schematic/rename/ and the board folder). None broken by the
  rename.
- **D1 (fix, small).** `S206_8FPS/README.md` is the only doc that uses the nicknames in its own prose ("Main board
  Mosaic; a split of board Compact (SENSORS.md).", line 21) but has no camera-rename note: the tool adds the note only
  to docs it edits, and this one needed no edit. Its four siblings carry the note. Proposed change: insert after line
  18 (the blank line after the `out/` -> `output/` note) the same six lines as `S206_32FPS/README.md:19-24`, followed
  by a blank line:
  ```
  > 2026-12-12: the camera boards were renamed after their silkscreens: Mosaic -> Mosaic_PCB604_REV_B, Compact ->
  > Compact_PN_297_REV_2, Compact_Pro -> Compact_Pro_PN_714_REV_D, Nano -> Nano_PCB5070_REV_8 (land types
  > ARRAY0804_8P_Mosaic / _Nano likewise). Commands, paths, file names, pair names and titles use the full names;
  > 'Mosaic', 'Compact', 'Compact_Pro' and 'Nano' in prose = that board. Product and firmware names (Seek Compact,
  > Compact Pro, Nano 200 / 300, Mosaic 8.108.1.19 ...) and the pair ref prefixes Mosaic_ / Nano_ are unchanged, as are
  > the review reports.
  ```
  (datasheets/INDEX.md and sensors_common/README.md name the boards only inside the A-D note: no note needed.)
- **D2 (optional).** FIRMWARE.md section 6 "PCB boards: done and verified" still reads as current: the A-D table's
  "New" column says `Mosaic` ... `Nano` and line 394 says "The sensor boards keep their names." (stale since rename 2
  too). Proposed: after line 394 add "Both were renamed again on 2026-12-12 (sensor boards: S206_full -> S206_32FPS
  ...; camera boards: Mosaic -> Mosaic_PCB604_REV_B ...): see the notes at the top of this file." Record text,
  non-blocking.

### Checker notes (rename_check.py, optional, for future runs)

- **C1.** `blob_noise` (rename_check.py:1136-1144) accepts +-1 per kind; F1 shows a fill-variant flip on a large
  plane can move 3 threshold blobs at once while the copper Gerbers are raster-equal (the call site already requires
  `cu_bad is False`, and the photo / readback side is the same, so with equal copper a count change can only be
  threshold noise). Proposed: in `blob_noise`, return True when `abs(dM) <= 3 and abs(dE) <= 3` (GERBER count still
  equal), and keep the +-1 wording in the EXPECTED text as "+-3 (fill-variant flip)". Alternatively keep +-1 and let
  the reviewer classify, as here.
- **C2.** The snapshot (work/rename3/cr0_baseline.sh) keeps only the gerbcheck log summaries; the per-layer blob lists
  `work/<B>/views/gerbcheck/<set>/*.txt` are overwritten by the rebuild (work/<old> is renamed in place). Proposed:
  copy them into `before/boards/<B>/fab/<set>/gerbcheck/` so a reviewer can diff the lists directly (I re-ran
  zonecheck on the snapshot Gerbers instead).
- Note: V9's `raster_same` already includes the region outlines (rename 2's C1 is in).
