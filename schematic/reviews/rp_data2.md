# RP data, S304_full_27: U1 / U2 -> L1 / L2 (silk too), TDK main part, Murata replacement (agent rp3, 2026-12-07)

Brief: SCHEMATIC.md "After the stage: bead-array order codes and replacement parts (RP, 2026-12-07)", the user's
order codes (not re-searched); tools as schematic/reviews/rp_tools.md; datasheet link and model note from
schematic/reviews/rp_lands.md (sections 4 and 5). Board S304_full_27 and its pair map only. Every build private
(`work/S304_full_27/drafts/rp3*`, `work/S304_full_27/schematic/rp3`, `work/pairs/rp3_s27`; baseline before the
change `drafts/rp3_0`, `schematic/rp3_0`). Not written (timestamps checked at the end): out/S304_full_27*,
out/pairs/, out/review_sch_*, work/S304_full_27's shared build (readback.json / drc.json still 2026-12-04 16:48).
Nothing committed.

## 1. Rename U1 -> L1, U2 -> L2 (printed: the silk text changes too)

Map `schematic/rename/S304_full_27_rp_refs.yaml` (`U1: {ref: L1, printed: true}`, `U2: {ref: L2, printed: true}`);
`rename.py S304_full_27 --refs ...`: dry run, then applied: 38 values on 37 lines in 10 files, reload 0 problems.

| File | Change |
|---|---|
| parts/bottom.yaml | refs (rename.py); L1 / L2 / L3 notes: one dated RP sentence appended (history kept) |
| labels/bottom.yaml | refs (rename.py): silk text L1 / L2, same place, size, stroke (L1 keeps U1's narrow 16.92 / 4.23); a dated sentence appended to both notes |
| nets.yaml, tracks/B.Cu/main.yaml, zones/bcu.yaml | pad names U1.n / U2.n -> L1.n / L2.n (rename.py) |
| variants/jlcpcb.mask.yaml, jlcpcb / pcbway .tracks_e / .tracks_w.yaml | mask refs and pad names (rename.py) |
| fab.yaml | the two free texts rename.py reported, by hand: faithful "L1 stroke 0.107 mm"; jlcpcb "P3, L1, L2, L3, C4, C5" |
| exclusions.yaml | EXF01 / EXF02 notes (KiCad's DRC exclusion comments): "(L1 since 2026-12-07; ...)" / "(L1.3 / L1.4 since 2026-12-07; ...)" appended |
| schematic/sheets/sensor.yaml | `ref: L1`, `ref: L2`; the own frame "(U1, U2, L3, R1)" dropped and the template's `frame_a` used ("Camera bus filters: P3 -> CAM_* (L1-L3, R1)": same place and size, the refs now match the template); header comment rewritten (old refs noted) |
| schematic/sheets/root.yaml | "Die U3, rail array R2, filter arrays L1-L3, R1"; "Camera bus through the filter arrays L1-L3. ..."; the line "U1, U2: 4-line filter arrays as L3 (the refs as printed on the board)." -> "L1-L3: 4-line ferrite bead arrays; Replacement MPN = second source on the same lands."; header comment |
| schematic/symbols.yaml | `refs: [L1, L2, L3]` + comment |
| schematic/erc_accepted.yaml, schematic.yaml, connector.yaml | no U1 / U2: unchanged |
| schematic_common/pairs/S304_full_27+D.yaml | `through: S304_full_27: L1, L2` (comments: printed U1 / U2 until 2026-12-07); complete R5's comment "the filter L1". D's U1 (LDO) / U2 and C's refs untouched |
| schematic_common/templates/filt304.yaml | comments / description only (the S304_full_27 board line: own L1 / L2, frame_a used); no drawn item changed (S304_full / S304_half unaffected) |
| S304_full_27/README.md | one line under "Names": "Since 2026-12-07 (the user's order): U1 / U2 are L1 / L2, refs and silk text (SCHEMATIC.md RP)." |

Left as history (not decisions, or notes by rename.py's rule): notes / comments in board.yaml, vias.yaml, tracks,
zones, variants, rules; netlist/agreed, team1, team2, xray readings and names_sc27.yaml (step-4 readings: a later
`trackcheck.py` against them would name U1 / U2); inputs.yaml / registration.yaml comments; reviews/*.md. The die U3
and every other ref unchanged.

## 2. Part data

Map `schematic/rename/S304_full_27_rp.yaml`, `rename.py --parts` (dry run, then applied: 21 values on 3 lines).
L1, L2, L3: value 240R@100MHz, mpn MZA2010Y241C, manufacturer TDK, replacement_mpn BLA2ABD221SN4D,
replacement_manufacturer Murata, datasheet https://mm.digikey.com/Volume0/opasdata/d220001/medias/docus/603/MZA2010.pdf,
description "Ferrite bead array 4 x 240R @ 100 MHz, 0804 (2.0 x 1.0 mm)".

Land type `sensors_common/footprints/ARRAY0804_8P_D.yaml` (S304_full_27 only): the model note gets rp_lands.md
section 5's TDK line (same-size stand-in, 0.5 vs 0.45 mm) and the Murata BLA2A line; the model file stays; the
description names "R2 (10R x 4), L1, L2, L3".

## 3. Placement (Sensor sheet, page 3)

Each array's four lines stand centred under it at x 2300, 100 mil apart: Reference, Value (field_at), MPN, and
"Replacement MPN: BLA2ABD221SN4D" on the fourth row (L1 2400, L2 3400, L3 4400; the tool places the MPN and the
replacement under the field_at Value; T_L3 the same from the template). The 1410 mil line spans x 1595-3005 inside
the frame (700-3500), on the free row between the arrays: 200 mil above the next array's first pin row (2600 / 3600),
L3's 100 above the frame's bottom (4500); no label, wire or pin number crossed. The three blocks read alike and as
S304_full's, so no field_at was added (none would be better: moving the blocks right would run them into the CAM_*
labels, and left-aligning breaks the column's symmetry). Documented in sensor.yaml's header. The root sheet's parts
legend line explains "Replacement MPN". In the pair project the same sheet is used with the S_ prefix (lint 0).

## 4. Checks (private builds)

| Check | Result |
|---|---|
| `draw.py S304_full_27 --work rp3 --drc` | readback 0 differences; DRC 0 violations, 0 unconnected (3 excluded as decided) |
| `draw.py --variant jlcpcb --work rp3_jlcpcb --drc`, `--variant pcbway --work rp3_pcbway --drc` | readback 0; DRC 0 / 0 (3 excluded) each |
| `samecopper.py work/S304_full_27 work/S304_full_27/drafts/rp3 --refs S304_full_27_rp_refs.yaml` | edges, footprints, graphics, pads, tracks, vias, zones, DRC markers IDENTICAL; labels 2 differences = L1 / L2 glyphs (expected); fills: 2 ring-flat pad zones (PZB_V015 / V018 this run, <= 0.42 mil) = kicad-cli's known run-to-run alternation (the unchanged baseline rp3_0 vs work/S304_full_27 shows it too, PZB_V005 / V009, as SCHEMATIC.md's step-9 table records) |
| samecopper variants/jlcpcb vs rp3_jlcpcb, variants/pcbway vs rp3_pcbway | everything identical incl. fills (<= 0.081 mil); only the L1 / L2 labels differ |
| silk in `drafts/rp3/S304_full_27.kicad_pcb` | references L1 / L2 / L3 on B.SilkS; readback labels L1 at (449.71, 341.66), L2 at (449.31, 429.07) = the old U1 / U2 places; no "U1" / "U2" token left in the board file |
| footprint fields (L1-L3) | MPN MZA2010Y241C, Manufacturer TDK, Replacement MPN BLA2ABD221SN4D, Replacement Manufacturer Murata (hidden, B.Fab), the DigiKey datasheet |
| `sch.py S304_full_27 --work rp3 --pcb-dir work/S304_full_27/drafts/rp3` + `schcheck.py --work rp3` | ERC 5 items, 5 accepted, 0 left; parity 5 known, 0 left; netlist 38 / 38 same pads; names 0 of 38; Drawing lint 0 problems, 0 style notes (276 texts; rp3_0: 273) |
| netlist rp3 vs rp3_0 (kicadxml, U1 / U2 mapped) | 43 nets identical; components identical except L1-L3's value / MPN / manufacturer / datasheet / description and the two new fields |
| sheets rp3 vs rp3_0 | connector byte-identical; root and sensor changed; rp3_0 = out/S304_full_27 byte for byte |
| BOM (`fab.write_bom`) | `work/S304_full_27/rp3/S304_full_27_rp3_BOM.csv`: 7 lines as before; `4,3,"L1,L2,L3",240R@100MHz,MZA2010Y241C,TDK,BLA2ABD221SN4D,Murata,...`; JLCPCB form `..._BOM_jlcpcb.csv`: `240R@100MHz MZA2010Y241C,"L1,L2,L3",ARRAY0804_8P_D,` |
| pair `sch.py --pair S304_full_27+D --work rp3_s27`, `schcheck.py --pair ... --dir work/pairs/rp3_s27/S304_full_27_D.kicad_sch` | vs its two boards 1 difference, 1 known, 0 unexplained; vs C 84 nets match, 13 known, 0 unexplained; ERC 11 items, all on the boards' lists, 0 left (as published) |
| pair lint (`schcheck.py A --dir <pair> --no-erc --no-parity --no-net`) | 0 problems, 0 style notes (1244 texts; published 1239: + 3 here, + 2 from D's RP work in progress by the other agent) |

## 5. Pictures (work/S304_full_27/rp3/)

- `S304_full_27_rp3_changed_sheets.pdf`: the two changed sheets (root, Sensor); all three: `S304_full_27_rp3_schematic.pdf`
- `S304_full_27_rp3_sensor_arrays_crop.png`: the three arrays with their four lines, 300 dpi; whole pages
  `S304_full_27_rp3_sensor_page.png`, `S304_full_27_rp3_root_page.png` (150 dpi)
- `S304_full_27_rp3_silk_L1_L2_L3_crop.png`: kicad-cli 3D render (bottom), silk L1 / L2 / L3 beside the arrays;
  whole board `S304_full_27_rp3_bottom_render.png`
- `S304_full_27_rp3_silk_L1_L2_on_photo.png`: view.py, the drawn silk L1 / L2 outlines over the B.Mask photo's printed U1 / U2
- `pair_check.log`, `pair_lint.log`

## 6. For the shared rebuild (orchestrator, KiCad closed)

out/S304_full_27's PCB, the two variants and the schematic must be rebuilt together (draw.py, both `--variant`s,
sch.py, schcheck), then the pair published (`sch.py --pair S304_full_27+D --publish`) and the fab sets regenerated
(BOM columns, silk L1 / L2). The template filt304's T_L3 placement is shared with S304_full: a later change there
moves S304_full_27's L3 block too (checked at the end of this run: only comment changes in filt304.yaml).
