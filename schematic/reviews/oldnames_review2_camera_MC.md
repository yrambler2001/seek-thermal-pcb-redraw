# Old-name pass, review round 2 — area camera_MC

Area: `pcb/Mosaic_PCB604_REV_B/decisions/` and `pcb/Compact_PN_297_REV_2/decisions/` (155 files changed by the pass).
Diff read: `git diff --word-diff=porcelain 0a68b21..9aff574` over the area (BASE -> round-1 fixes), every
substitution in its line, the file opened where the line alone was unclear.

**Verdict: OK after the fixes below** (applied in the working tree, not committed). The pass's rewrites in this area
are right except 2 (a bottom-face letter and a capacitor letter); it missed 37 old board names, mostly paths the
tool's rules did not match (`work\B\...` with backslashes, `B/decisions/...` / `B/netlist/...` at a comment's start,
`schematic/rename/A_nets.yaml`), `measure.py B edges` (the tool rewrote `measure.py B cut` but not `... edges`), and
two prose letters. No fix touches data a build reads.

**Counts:**

| | |
|---|---|
| changes read | 1,408 substitutions in 880 lines (Mosaic 132 lines, Compact 748 lines) |
| correct | 1,406 |
| wrong, fixed (BASE wording restored) | 2 |
| missed, fixed (today's name) | 37 |
| doubtful, left | 0 (borderline cases judged in "Checked" below) |
| reported only | 3 (outside the area / tool state) |

Files edited: 24 (23 Compact, 1 Mosaic). YAML check: every edited file parsed and compared with HEAD; the data are
equal except 9 `note` values in 8 files (QFN8, SMD0402, parts/top_west, zones bcu_west / fcu_centre / fcu_west /
planes_in1 / planes_in4); the other 16 files changed in comments only. YAML keys the pass itself changed in the area
(BASE vs 9aff574, parsed): `note` 375, `description` 18, `source` 3 leaf values, nothing else.

## Plan

1. Parse the word diff of the area into every substitution, each shown in its line; read all of them.
2. Check which YAML keys the pass changed in the area (BASE vs 9aff574 parsed data).
3. Independent grep of the area at HEAD for missed board letters / short names / old sensor names (the brief's
   patterns plus paths `[A-D]/...`, `work\[A-D]\...`, `[A-D]_*.yaml`, `*.py [A-D]`, `[A-D]:` lists).
4. Fix wrong / missed ones in free text only (Edit, one place at a time); re-parse edited YAML vs HEAD.
5. Verdict, counts, table, lists.

## Progress

- [x] 1 parsed: 880 lines, 1,408 substitutions; all read (Mosaic: all correct; Compact: 2 wrong)
- [x] 2 YAML keys: only free text changed by the pass (above)
- [x] 3 missed-name grep: 37 missed tokens in 22 files
- [x] 4 fixes applied (39 edits in 24 files); YAML data equal to HEAD except the edited `note` values
- [x] 5 report

## Fixes

"wrong" = restored the BASE letter; "missed" = an old board name rewritten to today's name. Paths are repo-relative;
`C:` = `pcb/Compact_PN_297_REV_2/decisions/`, `M:` = `pcb/Mosaic_PCB604_REV_B/decisions/`.

| file:line | before | after | why |
|---|---|---|---|
| `C:vias/centre_west.yaml:29` | `against Compact_PN_297_REV_2 + local offset` | `against B + local offset` | wrong: B = the B.Cu ring ("B ring - local B-F offset", two lines above) |
| `C:footprints/SMD0402_P1.0mm.yaml:3` | `0.500 (Compact_Pro_PN_714_REV_D, L) / 0.350 (R) high` | `0.500 (C, L) / 0.350 (R) high` | wrong: C = the capacitors ("27 C, 11 R, 3 L") |
| `C:footprints/QFN8_2.5x1.2_P0.5_bs1.yaml:9` | `B: one gap 17.27` | `Compact_PN_297_REV_2: one gap 17.27` | missed: board B against "(Compact_Pro_PN_714_REV_D: inner gap 16.54 ...)" |
| `C:parts/top_west.yaml:8` | `the user's notes give none on B:` | `... on Compact_PN_297_REV_2:` | missed: board B's notes (U3 is a top part; "named by role = Compact_Pro's U3") |
| `C:nets.yaml:2` | `schematic/rename/B_nets.yaml` | `schematic/rename/Compact_PN_297_REV_2_nets.yaml` | missed: the file's name today (the old name is a dead path) |
| `C:nets.yaml:3` | `schematic/rename/B_ssel.yaml` | `schematic/rename/Compact_PN_297_REV_2_ssel.yaml` | missed: as above |
| `M:nets.yaml:2` | `schematic/rename/A_nets.yaml` | `schematic/rename/Mosaic_PCB604_REV_B_nets.yaml` | missed: as above |
| `M:nets.yaml:3` | `schematic/rename/A_ssel.yaml` | `schematic/rename/Mosaic_PCB604_REV_B_ssel.yaml` | missed: as above |
| `C:joins/bcu_west.yaml:2` | `B/decisions/zones/bcu_west.yaml` | `pcb/Compact_PN_297_REV_2/decisions/zones/bcu_west.yaml` | missed: repo path (the pass's form) |
| `C:joins/fcu_west.yaml:2` | `B/decisions/zones/fcu_west.yaml` | `pcb/Compact_PN_297_REV_2/decisions/zones/fcu_west.yaml` | missed: repo path |
| `C:joins/planes_in1.yaml:2` | `B/netlist/agreed/In1.Cu.yaml` | `pcb/Compact_PN_297_REV_2/netlist/agreed/In1.Cu.yaml` | missed: repo path |
| `C:tracks/F.Cu/centre.yaml:2` | `B/netlist/agreed/F.Cu.yaml` | `pcb/Compact_PN_297_REV_2/netlist/agreed/F.Cu.yaml` | missed: repo path |
| `C:zones/bcu_west.yaml:15` | `measure.py B edges` | `measure.py Compact_PN_297_REV_2 edges` | missed: the tool's board argument |
| `C:zones/fcu_centre.yaml:16` | `measure.py B edges` | `measure.py Compact_PN_297_REV_2 edges` | missed: the tool's board argument |
| `C:zones/fcu_west.yaml:15` | `measure.py B edges` | `measure.py Compact_PN_297_REV_2 edges` | missed: the tool's board argument |
| `C:zones/planes_in4.yaml:51` | `measure.py B edges` | `measure.py Compact_PN_297_REV_2 edges` | missed: the tool's board argument |
| `C:zones/planes_in4.yaml:52` | `measure.py B edges` | `measure.py Compact_PN_297_REV_2 edges` | missed: the tool's board argument |
| `C:joins/bcu_centre.yaml:6` | `work\B\views\zbc\rays.py` | `work\Compact_PN_297_REV_2\views\zbc\rays.py` | missed: work/ path (D4: today's names) |
| `C:joins/bcu_east.yaml:2` | `work\B\views\zbe\*.png` | `work\Compact_PN_297_REV_2\views\zbe\*.png` | missed: work/ path (D4) |
| `C:joins/bcu_west.yaml:5` | `work\B\views\zbw\b_*.png` | `work\Compact_PN_297_REV_2\views\zbw\b_*.png` | missed: work/ path (D4) |
| `C:joins/fcu_east.yaml:6` | `work\B\views\zfe\sh_j1.png` | `work\Compact_PN_297_REV_2\views\zfe\sh_j1.png` | missed: work/ path (D4) |
| `C:joins/fcu_west.yaml:6` | `work\B\views\zfw\sh_g01vias.png` | `work\Compact_PN_297_REV_2\views\zfw\sh_g01vias.png` | missed: work/ path (D4) |
| `C:joins/planes_in1.yaml:12` | `work\B\views\zp1\spokes.py` | `work\Compact_PN_297_REV_2\views\zp1\spokes.py` | missed: work/ path (D4) |
| `C:joins/planes_in1.yaml:16` | `work\B\views\zp1\j\*.png` | `work\Compact_PN_297_REV_2\views\zp1\j\*.png` | missed: work/ path (D4) |
| `C:joins/planes_in1.yaml:17` | `work\B\views\zp1\gen_joins.py` | `work\Compact_PN_297_REV_2\views\zp1\gen_joins.py` | missed: work/ path (D4) |
| `C:tracks/F.Cu/ffa.yaml:7` | `work\B\views\ffa\` | `work\Compact_PN_297_REV_2\views\ffa\` | missed: work/ path (D4) |
| `C:tracks/F.Cu/ffb.yaml:4` | `work\B\views\ffb\` | `work\Compact_PN_297_REV_2\views\ffb\` | missed: work/ path (D4) |
| `C:tracks/In1.Cu/zp1.yaml:4` | `work\B\views\zsp\rule_In1_VE012_VE022_pairs.png` | `work\Compact_PN_297_REV_2\views\zsp\...` | missed: work/ path (D4) |
| `C:zones/bcu_centre.yaml:12` | `work\B\views\zbc\rays.py` | `work\Compact_PN_297_REV_2\views\zbc\rays.py` | missed: work/ path (D4) |
| `C:zones/bcu_centre.yaml:13` | `work\B\views\zbc\` | `work\Compact_PN_297_REV_2\views\zbc\` | missed: work/ path (D4) |
| `C:zones/bcu_east.yaml:9` | `work\B\views\zbe\*.png` | `work\Compact_PN_297_REV_2\views\zbe\*.png` | missed: work/ path (D4) |
| `C:zones/bcu_west.yaml:12` | `work\B\views\zbw\` | `work\Compact_PN_297_REV_2\views\zbw\` | missed: work/ path (D4) |
| `C:zones/fcu_centre.yaml:10` | `work\B\views\zfc\` | `work\Compact_PN_297_REV_2\views\zfc\` | missed: work/ path (D4) |
| `C:zones/fcu_east.yaml:8` | `work\B\views\zfe\` | `work\Compact_PN_297_REV_2\views\zfe\` | missed: work/ path (D4) |
| `C:zones/fcu_west.yaml:12` | `work\B\views\zfw\` | `work\Compact_PN_297_REV_2\views\zfw\` | missed: work/ path (D4) |
| `C:zones/planes_in1.yaml:9` | `work\B\views\zp1\` | `work\Compact_PN_297_REV_2\views\zp1\` | missed: work/ path (D4) |
| `C:zones/planes_in1.yaml:10` | `work\B\views\zp1\` | `work\Compact_PN_297_REV_2\views\zp1\` | missed: work/ path (D4) |
| `C:zones/planes_in1.yaml:16` | `work\\B\\views\\zp1\\` (in a double-quoted `note`) | `work\\Compact_PN_297_REV_2\\views\\zp1\\` | missed: work/ path (D4) |
| `C:zones/planes_in1.yaml:19` | `work\B\views\zp1\K1_photo.png` | `work\Compact_PN_297_REV_2\views\zp1\K1_photo.png` | missed: work/ path (D4) |

## Checked and kept

- Not boards (left as they are): `B_1Top` / `A_1Top` (owner photo names), "parts C.txt" (owner file), U2 unit
  letters ("B System, G GPIO, C SPIFI"), BGA rows / columns ("rows A..K", "(A, B) read 14.76", "D/E", "B/C
  columns"), datasheet letters (A / D / E / C / H / K / G / B in SON8, SOT523, QFN8, WSON8, BGA100), transistor pins
  "(1 B, 2 E, 3 C)", "band A", "pour D", "region A / C / D", "Slot 1 (A | C)", priority options "A / B / C ZP40x",
  "rail C", checkpoints "C4" / "C4a" / "C4b", point "the B - VW018 - P2 line", channel "s_bend.py G-B", "B ring" /
  "B hole" / "B: trace ... excluded" / "F + B" / "(F 27.73, B 27.25)" (bottom face), DRC rule objects `A.` / `B.`,
  "Rev B", printed glyphs in Mosaic labels ("the C's back", "(C, rows ...)"), "(C, R, L)" in the Mosaic 0402
  description (round 1), report file names "fw_pins_r2_compact_*", product / firmware names ("Mosaic 8.108.1.19",
  "Compact 1.3.0.8", "Compact Pro 1.0.3.x", "the Mosaic 304-sensor firmwares").
- Board letters (the rewrite kept), checked in context: Mosaic `frame.yaml:28` "off the holes on D" (the same
  sentence is in Nano's frame.yaml); `schematic/sheets/mcu.yaml:75-76` "(A: 1.3.0.8 ...)" (the fw_pins reports use
  "A:" for board A); `mcu.yaml:65` "as D's caption"; the EDGE FIT notes "user: A top out 2.0 / D top in 1.2";
  `reshape.yaml:30` "A 17.08 / 20.40, D 8-21"; Compact `parts/top_east.yaml:16/18` "no model is published (A)"
  (board A's parts.yaml records Samsung's page gone); "Width classes, board B" (docs/DRAFTING.md's heading is now
  "Width classes, board Compact_PN_297_REV_2"); `fab.yaml:19` "the user will make a B variant later" (U3 model);
  `graphics/mask_bottom.yaml:17` "S >= 165 on B" (vs Compact_Pro, frame.yaml:52).
- D4 path rewrites (`work/A/...`, `out/A-jlcpcb/`, `A/reviews/...` -> `pcb/<board>/reviews/...`): all as decided.
  Every `pcb/<board>/...` path in the area resolves (57 distinct); `pcb/Compact_PN_297_REV_2/README` (no `.md`) was
  written so at BASE.
- No short or sensor old names left in the area (Mosaic / Compact / Nano hits are product / firmware names only).

## Reported only (not changed)

1. Outside this area, the same stale rename-file names: `pcb/Compact_Pro_PN_714_REV_D/decisions/nets.yaml:2-3`
   (`schematic/rename/C_nets.yaml`, `C_sync.yaml`) and `pcb/Nano_PCB5070_REV_8/decisions/nets.yaml:2-3`
   (`D_nets.yaml`, `D_ssel.yaml`); today's files are `schematic/rename/<board>_nets.yaml` etc. (for the
   Compact_Pro / Nano reviewers or the orchestrator).
2. `schematic/rename/boards.yaml`, `boards_text.yaml`, `catalogue_oc2.yaml` hold `A/netlist/...`, `B/README.md`,
   `measure.py A edges` ... (outside the area; they look like rename records, not judged here).
3. `tools/oldnames.py --scan` will likely list the two restored letters (`centre_west.yaml:29` B,
   `SMD0402_P1.0mm.yaml:3` C) as "left", like round 1's restored ones; this review is the authority for them.
