# Board rename, step S9: review rv-rn of the 132 UNEXPECTED items of `rename_check.md`

## Summary

**No real change from the rename (class d: 0).** All 132 items classified with evidence:

| Class | Items | What (finding) |
|---|---|---|
| (a) name-only / reorder-only | 102 | V9 75 Gerbers + 15 `.d356` of the five sensor boards: object order / aperture numbering (F3); V9 7 drawing PDFs: names + re-flow (F5); V8 5 pair lint text counts = the re-flowed overview lines (F6) |
| (b) intended | 7 | V3 README.md 302 x 2, 1097 x 4, 1098: the old tree `out/prev_73d4fe7` keeps `A/` / `D/` (rd1 items 2, 4) (F7) |
| (c) tool artefact | 23 | V6 4 `.kicad_pro` KiCad-save keys (F2); V9 12 "`<X>_<set>_ENIG` missing" = a mapping bug in rename_check.py (F8); V9 5 gerbcheck photo-blob counts +-1 = fill noise at zonecheck's 4 mil^2 threshold (F4); V4 1 + V9 1 S304_full_27 B.Cu fill = an equal-priority zone tie-break decided by RANDOM zone UUIDs (F1) |
| (d) real | 0 | |

**S304_full_27 (F1):** zones PZB_V005 (CAM_DATA3) / PZB_V009 (CAM_DATA2), priority 3 both, meet at board
(314-324, 216-228) mil; KiCad gives the gap to the zone with the larger UUID and `kicad_build.py` makes zone UUIDs at
random, so every build flips a coin (14 private builds of the same renamed tree: both states; 18 of 18 cases follow
the UUID order; a second pair V015 / V018 flips the same way). The shift: the gap between the two pours moves
~1.0 mil (0.025 mm), 5.4 + 5.9 sq mil; DRC 0 either way; the Gerber's 43 px are exactly there. Not the land-type
rename, not footprint order. To make it repeatable: a priority decision for the two pairs, or fixed zone UUIDs
(uuid5) in kicad_build.py; the rn0 state = V009 wins.

**rename_check.py (report-only) improved:** the F8 bug fixed (it had skipped all 12 main-board fab sets; now
compared: 84 more differences, all class a); the proven classes F2-F7 now come out EXPECTED with their reason and
proof (Gerber object multisets with apertures by definition, d356 line multisets, PDF word hunks via
`pdftotext -raw`, KiCad-save keys with empty defaults, lint count = re-flow delta, gerbcheck +-1 only when the set's
copper Gerbers are equal at 5 um, README bullets about `out/prev_73d4fe7`). Re-run: **2 UNEXPECTED left, both F1**
(V4 S304_full_27 shared, V9 S304_full_27 faithful B.Cu), kept UNEXPECTED on purpose (a geometry difference the
checker cannot prove benign by itself).

**Recommendation:** accept the rename as names-only (S9 passed with F1 explained). Optional follow-ups for the
orchestrator / user, none needed for the rename: (1) deterministic footprint and zone UUIDs in kicad_build.py
(uuid5 of board + id) would make rebuilds byte-comparable (no reorders F3, no coin flips F1); (2) or a priority
decision for V005 / V009 and V015 / V018 on S304_full_27 (1 mil, a photo reading); (3) samecopper's `--fill-tol`
help text says run-to-run fill noise is <= 0.0033 mm: the tie-break flips are 0.025 mm and should be named there.

## Where I am

Done (2026-12-11): all 132 classified, rename_check.py improved and re-run (report `schematic/reviews/rename_check.md`).
Private builds only (`work/S304_full_27/drafts/rvrn`), no commits.

## Progress

- [x] read the check report (132 UNEXPECTED: V3 7, V4 1, V6 4, V8 5, V9 115) and tools/rename_check.py
- [x] S304_full_27 B.Cu fill (V4 + V9): cause, size, determinism (private builds `--work rvrn`): F1
- [x] V3 README lines (rd1): F7
- [x] V6 .kicad_pro keys: F2
- [x] V8 plint text counts: F6
- [x] V9 gerbcheck summary lines (F4), `*_ENIG missing` (F8), Gerber aperture renumbering + d356 order (F3), PDF
      text (F5)
- [x] rename_check.py: benign classes -> EXPECTED, F8 fixed, canonicaliser sanity-tested, re-run

## Findings

### F1. S304_full_27 B.Cu fill (V4 shared samecopper; V9 faithful `S304_full_27-B_Cu.gbl` 43 px): (a)-like, nondeterminism, NOT the rename

**Cause: two zones of different nets with the SAME priority meet; KiCad breaks the tie by the zones' UUIDs, and
`tools/kicad_build.py` creates zones with random UUIDs (KIID v4 from `pcbnew.ZONE()`, line ~445-485: no fixed id).**
`PZB_V005` (/Sensor/CAM_DATA3) and `PZB_V009` (/Sensor/CAM_DATA2), both priority 3 on B.Cu, share a clearance gap
at board (314-324, 216-228) mil; the zone with the larger UUID fills up to the gap and the other one keeps its
clearance from it. A second pair works the same way: `PZB_V015` (CAM_VCC2) / `PZB_V018` (/Sensor/CAM_DATA7) at
(246-254, 244-252) mil.

Evidence (private builds `draw.py S304_full_27 --work rvrn --drc`, 14 runs of the SAME renamed tree, ~9 s each;
scratch scripts outside the project):
- Runs 1-6, fill distance matrix (samecopper's own `fills()` + Hausdorff, mil) against the snapshot (rn0) and the
  rn1 build: V005 / V009 take exactly two states; runs 1, 4, 5, 6 equal the rn0 snapshot (0.000), runs 2, 3 equal
  rn1 (0.000 on V009, 0.096 on V005); the two states are 1.002 / 1.004 apart, i.e. exactly the reported difference.
  V015 / V018 flip independently (0.417 / 0.415; runs 1, 4, 5 vs the rest); in rn0 vs rn1 they happen to agree.
- Runs 7-14 + the rn1 board: in all 18 cases (9 boards x 2 pairs) the zone with the larger UUID got the larger fill
  (V005 191.7 / V009 171.5 sq mil when V005's UUID is larger, 186.2 / 177.4 when V009's; V015 191.8 vs 190.4 the
  same way). rn1's board: V005 `5cf3...` > V009 `5b89...` -> V005 wins; the rn0 snapshot is the other state.
- `rn0_before` (the build before the baseline rebuild, BASE tree) vs a renamed run: V005 / V009 equal, only V015 /
  V018 differ: the same coin flips happen without any rename.
- The Gerber: rasterised at 5 um, the 43 eroded px are 6 blobs at Gerber (8.03-8.19, 12.77-12.88) mm = board
  (316-322, 219-223) mil, the V005 / V009 gap (board (317.2, 221.0) -> Gerber (8.057, 12.816)); copper "only before"
  on V009's side, "only after" on V005's side. Nothing at V015 / V018 (same state in both builds).

Size: the gap between the two pours (same width) sits ~1.0 mil (0.025 mm) further left or right; area 5.4 + 5.9
sq mil (~0.0073 mm2 together). Both nets are sensor data lines; DRC 0 in every state. Not visible at 1x.

What would make it repeatable (none needed for the rename; a tool / decision choice for the orchestrator):
1. a decision: give one zone of each touching equal-priority pair its own priority (V005 vs V009, V015 vs V018;
   which one wins is a photo reading, 1 mil), or
2. a tool detail: fixed zone UUIDs in `kicad_build.py` (e.g. uuid5 of board + zone id, as sch_ids / fab.py already
   do; written into the saved .kicad_pcb before kicad-cli's refill if the Python API cannot set `m_Uuid`). That
   makes every rebuild take the same state, but which state is then fixed by a hash, not by the photo.
To get the BASE (rn0) fill back now: rebuild until V009's UUID > V005's (50 % per build), or option 1 with
V009 above V005 (rn0's state). samecopper's `--fill-tol` note (run-to-run 0.0033 mm) does not cover this: the
tie-break flips by 0.025 mm.

### F2. V6 `<new>.kicad_pro` x 4 (Mosaic, Compact, Compact_Pro, Nano): (c) tool artefact

The snapshot's `A.kicad_pro` (and B, C, D) has 12 top-level keys, the fresh `out/Mosaic/Mosaic.kicad_pro` 4 (`board`,
`meta`, `net_settings`, `schematic`). Structural JSON diff, all four boards alike:
- before only: `boards` [], `component_class_settings` (assignments [], meta version 0, sheet classes disabled),
  `cvpcb` (no files), `libraries` (no pinned libs), `pcbnew` (6 empty `last_paths`, empty `page_layout_descr_file`),
  `sheets` [], `text_variables` {}, `tuning_profiles` (version 0, empty), `schematic.legacy_lib_dir` "",
  `schematic.legacy_lib_list` [], `schematic.bus_aliases` {}, `schematic.top_level_sheets` = the one root sheet
  `{filename A.kicad_sch, name A, uuid 0000...}`: KiCad's own empty defaults, written by a KiCad save.
- after only: nothing. Equal values everywhere else, incl. `drc_exclusions` (2 / 8 / 3 / 16 entries, equal once the
  item UUIDs inside them are blanked; those UUIDs are new on every build anyway).
- Why: `draw.py write_project` and `sch.py write_project` write their own keys and KEEP every other key of an
  existing file. The old `out/A/` (git-ignored, not moved) had been saved by KiCad once; `out/Mosaic/` was created
  fresh by rn1. A fresh private build has the same 3 / 4 keys (`work/S304_full_27/drafts/rvrn/S304_full_27.kicad_pro`:
  `board`, `meta`, `net_settings`), while the sensor boards' old folders still carry the 12 (e.g.
  `out/S304_full_27/S304_full_27.kicad_pro`). Nothing reads those keys (V5 ERC / parity, V7 netlists, V10 sheet
  counts all OK).

### F3. V9 Gerbers (mask, paste, silk) and `.d356` of every board x set: (a) reorder only

**Cause: not the rename.** KiCad saves footprints grouped by side and sorted by UUID within a group (checked in
`out/S206_full`, `out/S304_full_27`, `out/Mosaic`: ascending UUIDs per group), and `kicad_build.py` gives every
footprint a fresh random UUID per build (S304_full_27's U3 is `bc6e...` in one private build and `e975...` in rn1).
The plot follows that order, so every rebuild renumbers the apertures (KiCad numbers them by first use, incl. the
`FreePoly<n>` macro names), moves the `%TO.C,<ref>%` blocks and reorders the IPC-D-356 records.
Proof (now in `rename_check.py`): each Gerber is reduced to a multiset of drawing objects (flash / line / arc /
region, with the aperture's DEFINITION (template, parameters, macro body, aperture attributes) instead of its
D-number, the object attributes, polarity block and coordinates): before == after for every such file; the d356
files are equal as multisets of lines.

### F4. V9 gerbcheck summary lines x 5: (c) fill noise at a blob threshold

Mosaic pcbway In4.Cu (41 -> 42 EXTRA), Compact faithful B.Cu (236 -> 237 EXTRA), Compact jlcpcb B.Cu (215 -> 214
EXTRA), Compact_Pro jlcpcb In4.Cu (76 -> 75 MISSING), S304_half pcbway B.Cu (796 -> 797 EXTRA). These counts are the
fab copper vs the PHOTO (zonecheck's blobs), not vs the design (those lines are equal: 0.0 after slivers).
Re-running `zonecheck.py <new> <layer> --gerber <dir>` (no `--png`, nothing written) against the SAME current design
and photo with the snapshot's Gerber and with rn1's reproduces both counts exactly, so the count follows the Gerber.
The Gerbers themselves are equal at 5 um after one edge pixel (V9 raster compare: kicad-cli's run-to-run fill
noise). The blobs that come and go sit at zonecheck's listing limits: areas 4.1-4.9 mil^2 (limit 4.0), e.g. Compact
EXTRA (383.3, 163.6) 4.3 mil^2 (present in faithful-after and jlcpcb-before), Compact_Pro MISSING (342.5, 411.9) 4.1
and (647.9, 173.0) 4.2 vs (910.3, 352.8) 4.1, or thin ones next to the 1 mil opening (Mosaic EXTRA (173.1, 179.6),
thick 1.5).

### F5. V9 drawing PDFs (text): (a) names + re-flow

7 in the first report (sensor boards' notes quoting `B's q5a`, `C's 9a`, `B's q1a`, "D, from the same fab"); 12 more
appear once F8 is fixed (the main boards). `pdftotext -raw` (content order) and a word diff: every differing hunk is a
board letter -> its new name or a planned text. Main boards: 2 hunks each, "Title: Board A redraw" and "FAB NOTES:
board A," (file names like "(A.d356)" are mapped before); sensor boards: 0 hunks once the planned fab-note texts
(boards_text.yaml: "B's q5a" -> "Compact's q5a", "D, from" -> "board Nano, from", ...) are applied to the
whitespace-normalised text: the old `-layout` compare failed only because the longer names push words to the next
wrapped line. The old check used `-layout` and mapped every lone letter, which also hit the
drawing frame's zone letters A-D (that is why the main boards showed "-Mosaic ... | +A").

### F6. V8 plint x 5: (a) re-flow

`Drawing lint ... 1157 -> 1159 texts ... 0 problems, 0 style notes` (S206_full_Mosaic) and alike. The text-count
change equals the overview's re-flowed lines exactly (after-only minus before-only text items, already EXPECTED in
V8): S206_full +2 (6-4), S206_half +2 (6-4), S304_full +2 (6-4), S304_full_27_Nano +3 (6-3), S304_half +1 (2-1). The
longer names push "list: reason" lines over the wrap width, so sch.py writes the reason on its own line.

### F7. V3 README.md x 7 (lines 302 x 2, 1097 x 4, 1098): (b) intended

All inside the two bullets about the OLD tree `out/prev_73d4fe7` (git archive of tag `pre-v3-reshape`, whose folders
are `A/` and `D/`): rd1 items 2 and 4 (`rename_docs_rd1.md`): "that tree's boards are `A/` / `D/`", "photo paths in
its `A|D/inputs.yaml`", "`A|D/models` copied in", "`tools/draw.py A --drc`". Correct as written.

### F8. V9 "`<X>_<set>_ENIG` missing" x 12: (c) a bug in rename_check.py

`Names.files` mapped `A` before `_faithful|_jlcpcb|_pcbway` only when a word boundary followed (`\b`), and
`A_faithful_ENIG` goes on with `_`. So the snapshot's finish folder name was not mapped, the folder was reported
missing and the check skipped the WHOLE set (files, notes, assembly, zips, STEP) of all 4 main boards x 3 sets.
Fixed (`(?![A-Za-z0-9])`); the 12 sets are now compared (results in the re-run below).

### F9. rename_check.py changes (report-only) and the re-run

- `Names.files`: the F8 fix.
- V3: a README.md hit inside a bullet that names `out/prev_73d4fe7` -> EXPECTED (F7).
- V6 / V8 (`sch_compare`): a `.kicad_pro` whose before-only keys are KiCad-save keys with KiCad's empty defaults
  (or the one root-sheet entry naming the project's own root, uuid 0000...), the rest equal -> EXPECTED (F2).
- V8: the pair lint line is compared after the overview's texts; a text count off by exactly (after-only minus
  before-only overview text items), the rest of the line equal and 0 problems / 0 style notes on both sides ->
  EXPECTED (F6).
- V9: `gerber_canon()` (a Gerber as a multiset of drawing objects: flash / draw / arc / region; aperture by its
  definition incl. the macro body and aperture attributes; object attributes; polarity block; coordinates; `None` =
  something it does not model -> not accepted); equal -> EXPECTED (F3). `.d356` equal as line multisets -> EXPECTED.
  Drawing PDFs: `pdftotext -raw`, planned texts applied to the whitespace-normalised text, word hunks must be board
  letters -> new names -> EXPECTED (F5). gerbcheck summary lines off by <= 1 per MISSING / EXTRA (GERBER equal) and
  only when no copper Gerber of the set differs beyond fill noise -> EXPECTED (F4). Any other difference, and every
  zone-fill / raster difference, stays UNEXPECTED.
- Sanity tests of `gerber_canon` on 4 real files (mask, silk, copper, paste): one flash moved 1 unit, one used
  aperture's size, one `TO.C` ref, one region vertex, one draw removed -> all DIFFERENT; two aperture numbers swapped
  throughout -> equal. (An aperture only selected before regions, e.g. `D10 C,0.0`, does not change the image and
  compares equal, as it should.)

Re-run 2026-12-11 (`schematic/reviews/rename_check.md`, exit 1 = something UNEXPECTED is left):

| Check | OK | EXPECTED | UNEXPECTED | MISSING |
|---|---|---|---|---|
| V1 | 2 | 1 | 0 | 0 |
| V2 | 56 | 13 | 0 | 0 |
| V3 | 1 | 7 | 0 | 0 |
| V4 | 54 | 0 | 1 | 0 |
| V5 | 18 | 0 | 0 | 0 |
| V6 | 9 | 4 | 0 | 0 |
| V7 | 9 | 0 | 0 | 0 |
| V8 | 25 | 10 | 0 | 0 |
| V9 | 49 | 105 | 1 | 0 |
| V10 | 14 | 0 | 0 | 0 |

The 2 left: V4 `S304_full_27 shared: samecopper ... PZB_V005 / PZB_V009 B.Cu fill` and V9 `S304_full_27 faithful:
S304_full_27-B_Cu.gbl: 43 px`, both F1. V9 EXPECTED includes the 12 main-board sets that F8 had skipped: per set 7-10
Gerbers reordered (F3, Cu layers partly too), `.d356` reordered, the drawing PDF with 2 name hunks (F5); notes,
assembly, zip lists and STEP sizes of those sets equal.
