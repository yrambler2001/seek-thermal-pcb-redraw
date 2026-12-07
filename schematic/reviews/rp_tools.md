# RP tools: replacement part (second source) fields, board A as the test board

Agent rp, 2026-12-07. Brief: SCHEMATIC.md "After the stage: bead-array order codes and replacement parts". Every
build private (`--work rp0` = before, `rp1` = after); nothing in `out/`, `out/pairs/`, `out/review_sch_*` or the
shared `work/A/` build written (timestamps checked), nothing committed.

## Files changed

| File | Change |
|---|---|
| `tools/decisions.py` | part keys `replacement_mpn`, `replacement_manufacturer` (FIELDS["part"]); PART_FIELDS + `("replacement_mpn", "Replacement MPN")`, `("replacement_manufacturer", "Replacement Manufacturer")` right after Manufacturer: user fields written onto the footprint like MPN (hidden, F.Fab, only where the part has the key); the one-line check covers them |
| `tools/draw.py`, `tools/kicad_build.py` | comments only (both write `decisions.part_fields`, nothing else needed; the readback check compares every field) |
| `tools/sch.py` | PART_FIELDS + the two fields; `SHOW_NAME = {"Replacement MPN"}`: KiCad's `(show_name yes)` on that field (every unit, also where hidden); shown by default when the part has one, one line under the MPN (autoplace order Reference, Value, MPN, Replacement MPN; with `field_at` for the Value / MPN it follows the line before it), on the MPN's unit of a multi-unit part (`show: [MPN]` or `show: [Replacement MPN]` picks the unit); `hide: [Replacement MPN]`, `field_at: {"Replacement MPN": [x, y, justify]}`; MPN equal to the Value (MPN not shown): the replacement takes the MPN's line. New `--pcb-dir DIR` (with `--work` only): the PCB project beside the work schematic is copied from a private draw build (e.g. `work/A/drafts/rp1`) instead of `out/<B>`, footprint IDs read from it |
| `tools/fab.py` | standard BOM: columns `Replacement MPN`, `Replacement Manufacturer` after Manufacturer, both in the grouping key; JLCPCB BOM unchanged (main part only, grouped without the replacement) |
| `tools/rename.py` | key order follows PART_FIELDS (value, mpn, manufacturer, replacement_mpn, replacement_manufacturer, datasheet, description); docstrings |
| `DRAFTING.md` | parts keys (where the decisions live), the "Replacement part" bullet under `sheets/<id>.yaml`, the example line, style 7 (fields), `--pcb-dir` in Commands |
| `schematic/rename/A_rp.yaml` (new) | the --parts map for A |
| `A/decisions/parts.yaml` | L2, L5: `replacement_mpn: BLA2ABD121SN4D, replacement_manufacturer: Murata` (rename.py, dry run first; inserted after `manufacturer`, main part BK20104M121-T unchanged) |
| `A/decisions/schematic/sheets/camera.yaml` | T_L2 omitted from the cam_mcu placement, L2 placed on the template's point (3800, 3100, rot 90, mirror x: same place and symbol UUID) with its own `field_at`; L5's `field_at` (both: four lines, left-aligned) |

schcheck.py (parity is KiCad's own) and sch_review_html.py (KiCad's SVG) needed no change: the lint already reads
`show_name` (text = "Name: value"); parity compares every symbol field with the footprint (tested: the new
schematic against the OLD PCB gives `footprint_symbol_field_mismatch: Missing symbol field 'Replacement MPN' in
footprint` for L2 and L5; against the rp1 PCB: 0).

## How it shows, and why

`Replacement MPN: BLA2ABD121SN4D`, 50 mil, the fields' colour, the line under the MPN. The field name printed by
KiCad itself ("Show name") is the only way to label it while the field's VALUE stays the bare code (BOM, footprint
property, parity); a prefix in the value ("Alt: ...") would put the prefix into the PCB property and every BOM, and
a shorter display needs a second field (KiCad's parity would then want it on the footprint too). The full name
cannot be misread as a second main part. Cost: the line is long, 1410 mil for a 14-character code (lint metrics),
705 mil each side when centred.

A's layout: centred over the bodies as the template has them, L2's fourth line (row 11) lay over L2's pin numbers
1 / 8 (lint `text_overlap` x 2), and L5's ended 5 mil from SCT_NSS's climb at x 3600 (lint quiet, but touching).
So both blocks are left-aligned on the arrays' MCU-side pin ends: L2 above it at x 3600, y 2450 / 2550 / 2650 /
2750 (between PCLK on row 6 and L2's pin numbers), L5 below it at x 4100, y 3775 / 3875 / 3975 / 4075. A
template ref takes no per-board `field_at`, so T_L2 is omitted on A and L2 placed by A (the template's documented
way for the arrays, as A's L5 already was).

Crop: `work/A/rp1/A_rp1_L2_L5_crop.png` (300 dpi, page 5 Camera); whole page `work/A/rp1/A_rp1_camera_page.png`;
PDF `work/A/rp1/A_rp1_schematic.pdf`.

## Checks (private builds)

| Check | Result |
|---|---|
| `draw.py A --work rp1 --drc` | readback 0 differences; DRC 0 violations, 0 unconnected (2 excluded as decided, as before) |
| `samecopper.py work/A work/A/drafts/rp1` | IDENTICAL (pads, tracks, vias, zones, fills, graphics, labels, footprints, DRC markers); only L2 / L5 fields differ |
| L2 / L5 in `work/A/drafts/rp1/A.kicad_pcb` | `Replacement MPN` = BLA2ABD121SN4D, `Replacement Manufacturer` = Murata, hidden, F.Fab (beside MPN / Manufacturer); no other footprint has them |
| `sch.py A --work rp1 --pcb-dir work/A/drafts/rp1` + `schcheck.py A --work rp1` | ERC 8 items, 8 accepted, 0 left; parity 23 known, 0 left; netlist 67 / 67 same pads, names 0 of 67; lint 0 problems, 0 style notes (704 texts, rp0: 702) |
| netlist rp1 vs rp0 (kicadxml) | 89 nets identical; components identical except L2 / L5's two new fields |
| sheets rp1 vs rp0 | A.kicad_sch, A_mcu, A_power, A_usb byte-identical; A_camera differs (L2 / L5); rp0 = out/A byte for byte |
| other boards, new tools | B, C, D, S304_full, S206_half: `sch.py --work` output byte-identical with out/<B> (no replacement keys: nothing changes) |
| BOM (`fab.write_bom` to `work/A/rp1/`) | `A_rp1_BOM.csv`: 28 lines as before, old columns unchanged; `13,2,"L2,L5",120R@100MHz,BK20104M121-T,Taiyo Yuden,BLA2ABD121SN4D,Murata,...`; `A_rp1_BOM_jlcpcb.csv` identical with out/A/fab/jlcpcb's |
| pair `sch.py --pair S304_full+A --work rp1`, `schcheck.py --pair ... --dir work/pairs/rp1/S304_full_A.kicad_sch` | 0 differences / 0 unexplained vs its boards, 88 nets match C (10 known, 0 unexplained); ERC 0 left |
| pair lint (sc3_pairs.sh's run: `schcheck.py A --dir <pair> --no-erc --no-parity --no-net`) | 0 problems, 0 style notes (1226 texts; rp0: 1224), with the A_ prefixed refs |
| synthetic (U2 multi-unit, R2, C22 with MPN = value, in memory) | U2: MPN + Replacement MPN on unit 1 only, hidden on the others (show_name yes); C22: the replacement on the MPN's line; R2 autoplaced: four lines |

## For the next agents (C, D, S304_*) and the orchestrator

- Data: rename.py `--parts` with `replacement_mpn` / `replacement_manufacturer` (one-line entries; inserted after
  `manufacturer`). Map example `schematic/rename/A_rp.yaml`.
- Rebuild the PCB with the parts change and check the schematic against THAT PCB: `draw.py <B> --work N --drc`, then
  `sch.py <B> --work N --pcb-dir work/<B>/drafts/N`, `schcheck.py <B> --work N`. Without `--pcb-dir` the copy of
  out/<B>'s PCB lacks the fields: parity `footprint_symbol_field_mismatch` per part. The same holds for the shared
  rebuild: out/<B>'s PCB and schematic must be rebuilt together.
- Placement keys: `field_at: {Reference, Value, MPN, "Replacement MPN"}` (quote the key); `hide: [Replacement MPN]`;
  `show: [Replacement MPN]` (unit pick). Budget 1410 mil for the line.
- Simulated in scratch (fields injected in memory, nothing in the project written), lint only:
  - C (L2 / L5, BLA2AAG121SN4D): template T_L2's centred block puts the fourth line over L2's pin numbers 1 / 8
    (text_overlap x 2); T_L5 passes. A's block moved into the template (local Reference [2100, -650] ... Replacement
    [2100, -350], left) is crossed on C by its wire at x 4800 (local 3300, right of the far column): C needs its own
    place.
  - D: the same T_L2 overlap (x 2); D's own L5 (centred at 4300 like A's was) ends at SCT_NSS's climb x 3600 (lint
    quiet, touching). Tested clean (lint 0): T_L2's block as A's (template local [2100, -650 .. -350], left-aligned;
    or omit T_L2 on D as A does) + L5 left-aligned at x 4100, y 3775 .. 4075.
  - A no longer uses T_L2's / T_L5's `field_at` (both omitted), so a template change touches only C and D.
  - S304_half, S304_full (L1-L3), S304_full_27 (as U1 / U2 / L3): lint 0 with the default places; a look at the
    sheets is still theirs.
