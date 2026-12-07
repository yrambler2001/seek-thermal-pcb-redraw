# RP data 1: bead-array order codes + replacement parts on C, D, S304_full, S304_half (and A's datasheet link)

Agent rp2, 2026-12-07. Brief: SCHEMATIC.md "After the stage: bead-array order codes and replacement parts" (the
user's table, not re-searched), schematic/reviews/rp_tools.md (keys, `--pcb-dir`, the placement findings),
schematic/reviews/rp_lands.md (datasheet links, model note lines). Every build private (`--work rp2`); nothing in
`out/` (incl. `out/pairs/`, `out/review_sch_*`) or the shared `work/<B>/` builds written (mtimes of all 9316 files under
`out/` and of `work/<B>/` top level + `variants/` + `fab/` compared before / after: no change). Nothing committed.
S304_full_27 and its pair map not touched.

## Files changed

| File | Change |
|---|---|
| `schematic/rename/C_rp.yaml` (new) | C L2, L5: mpn BK20104W121-T (Taiyo Yuden), replacement BLA2AAG121SN4D / Murata, datasheet `detail?pn=BK20104W121-T` (value stays 120R@100MHz) |
| `schematic/rename/D_rp.yaml` (new) | D L2, L5: value 240R@100MHz, mpn BK20104M241-T, replacement BLA2ABD221SN4D / Murata, datasheet `detail?pn=BK20104M241-T`, description "Ferrite bead array 4 x 240R @ 100 MHz, 0804 (2.0 x 1.0 mm)" |
| `schematic/rename/S304_full_rp.yaml`, `S304_half_rp.yaml` (new) | L1, L2, L3: mpn BK20104S121-T, replacement BLA2AAG121SN4D / Murata, datasheet `detail?pn=BK20104S121-T` |
| `schematic/rename/A_rp2.yaml` (new, second map after A_rp.yaml) | A L2, L5: datasheet only, `detail?pn=BK20104M121-T` (main part BK20104M121-T kept) |
| `C/decisions/parts/bottom_west.yaml`, `D/decisions/parts/top.yaml`, `S304_full/decisions/parts/bottom.yaml`, `S304_half/decisions/parts/bottom.yaml`, `A/decisions/parts.yaml` | by `rename.py <B> --parts <map>` (dry run first; reload: part fields as planned, decision problems 0 / 0). Values changed: A 2, C 8, D 12, S304_full 12, S304_half 12 |
| `C/decisions/footprints/ARRAY0804_8P_R19_20_20.yaml`, `..._R20_19_20.yaml`, `D/decisions/footprints/ARRAY0804_8P.yaml`, `sensors_common/footprints/ARRAY0804_8P_L23.yaml` | model note + "RP 2026-12-07 ..." : the board's new code + replacement, rp_lands.md section 5's Taiyo Yuden line ("Exact for the series ...") and the Murata line (0.5 vs 0.45 mm: a same-size stand-in); model file unchanged. Checked: YAML loads, only `model.note` changed (the note is not written into the PCB) |
| `A/decisions/footprints/ARRAY0804_8P.yaml` | the same, Murata line only (A keeps the model's own part; rp_lands.md: the Murata line on all six boards) |
| `schematic_common/templates/cam_mcu.yaml` | T_L2 / T_L5 `field_at`: four lines, left-aligned (below); comments. Users: A (omits T_L2 / T_L5: unaffected), C, D |
| `C/decisions/schematic/sheets/camera.yaml` | the data bus climbs to the die 100 mil further right (x 4900-5600, were 4800-5500) |
| `D/decisions/schematic/sheets/camera.yaml` | D's own L5: four lines left-aligned from x 4100 |

Not changed: `sensors_common/models/INDEX.md`, `C/models/INDEX.md`, `D/models/INDEX.md` still name the model's
origin as BK20104M121-T (true: it is that part's model; the INDEX row is shared with S304_full_27).

## Placements and why

- **C L2** (template T_L2, rows 7.5-10.5 = local y -650 / -550 / -450 / -350, from local x 1900 = sheet x 3400, left).
  Centred over L2 the fourth line lay on L2's pin numbers 1 / 8 (lint text_overlap x 2). The only free box above L2 is
  between PCLK's climb (R5's wire, x 3300) and the die-side data bus, whose DATA0 climb was at x 4800: 1500 mil for a
  ~1400 mil line. A's block (local x 2100) would have crossed that climb. So the block starts 100 right of PCLK's climb
  and C's eight data climbs move 100 right (x 4900-5600): the line ends ~110 before DATA0's climb; DATA6's climb still
  passes ~180 left of CAM_DATA7's label text, the die rows and labels are unchanged (netlist identical).
- **C L5** (template T_L5, local x 2600 = its MCU-side pin ends, rows 675-975 under it, left). Centred it passed lint,
  but A's and D's own L5 use exactly this block: the same template part now looks the same on all three boards.
- **D L2** (template T_L2, as C): 100 right of D's own PCLK climb (x 3300), rows 2450-2750 between PCLK (row 6) and L2's
  pin numbers; the far column there has no labels (rows 7-11 free), so the long line runs freely past x 4700.
- **D L5** (own symbol, from x 4100, y 3775-4075, left): centred at 4300 the fourth line ended on SCT_NSS's climb at
  x 3600; now it starts 500 right of it and ends ~5500, clear of J3.17's GND symbol (x 5600, above y 3650). Same as A.
- **S304_full, S304_half** (filt304 T_L1-T_L3, unchanged): looked at the sheets (crops below): each array's four
  lines centred under it, the fourth line ~150 mil above the next array's pin numbers and ~100 above the frame under
  L3; nothing crosses, each block starts with its Reference right under its array. No change (filt304 is also
  S304_full_27's template: left alone).

## Checks (private builds)

| Check | A | C | D | S304_full | S304_half |
|---|---|---|---|---|---|
| `draw.py <B> --work rp2 --drc`: readback / DRC | 0 diff; 0 / 0 (2 excl.) | 0; 0 / 0 (3 excl.) | 0; 0 / 0 (12 excl.) | 0; 0 / 0 (1 excl.) | 0; 0 / 0 |
| `--variant jlcpcb --work rp2_jlcpcb --drc` | 0; 0 / 0 | 0; 0 / 0 | 0; 0 / 0 | 0; 0 / 0 | 0; 0 / 0 |
| `--variant pcbway --work rp2_pcbway --drc` | 0; 0 / 0 | 0; 0 / 0 | 0; 0 / 0 | 0; 0 / 0 | 0; 0 / 0 |
| `samecopper.py` vs `work/<B>` / `work/<B>/variants/<v>` (x 3) | IDENTICAL x 3 | IDENTICAL x 3 | IDENTICAL x 3 | IDENTICAL x 3 | IDENTICAL x 3 |
| only non-geometry differences | L2, L5 fields | L2, L5 | L2, L5 (+ value) | L1-L3 | L1-L3 |
| footprints (all 3 builds): Replacement MPN / Manufacturer, hidden, Fab layer; MPN; Datasheet `detail?pn=` | L2, L5 (F.Fab) | L2, L5 (B.Fab) | L2, L5 (F.Fab) | L1-L3 (B.Fab) | L1-L3 (B.Fab) |
| `sch.py --work rp2 --pcb-dir work/<B>/drafts/rp2` + `schcheck.py --work rp2`: ERC left | 0 (8 acc.) | 0 (8) | 0 (10) | 0 (1) | 0 (2) |
| parity left | 0 (23 known) | 0 (36) | 0 (39) | 0 (4) | 0 (3) |
| netlist vs nets.yaml (same pads) / names | 67 / 67, 0 | 68 / 68, 0 | 70 / 70, 0 | 36 / 36, 0 | 42 / 42, 0 |
| Drawing lint (problems / style; texts) | 0 / 0 (704) | 0 / 0 (811) | 0 / 0 (806) | 0 / 0 (348) | 0 / 0 (387) |
| kicadxml netlist rp2 vs out/<B> (copy) | 89 nets identical | 103 identical | 106 identical | 40 identical | 45 identical |
| components rp2 vs out/<B> | only L2 / L5 fields | only L2 / L5 | only L2 / L5 | only L1-L3 | only L1-L3 |
| sheets rp2 vs out/<B> byte for byte | camera differs (vs A's rp1: only the 2 Datasheet lines) | camera only | camera only | sensor only | sensor only |

Before the placement change (template blocks as they were), lint on C and D gave text_overlap x 2 each (the fourth
line on L2's pin numbers 1 / 8); after: 0 / 0.

BOM (`fab.write_bom` per fab set into `work/<B>/rp2/<B>_rp2_<set>_BOM.csv`, compared with out/<B>/fab/<set>/assembly;
all compared in `work/C/rp2/bom_compare_all.txt`): line counts unchanged (A 28, C 40, D 33, S304_full 8, S304_half 11);
with the two new columns left out, only the array rows differ, e.g.
`14,2,"L2,L5",240R@100MHz,BK20104M241-T,Taiyo Yuden,BLA2ABD221SN4D,Murata,Ferrite bead array 4 x 240R ...` (D),
`17,1,L2,120R@100MHz,BK20104W121-T,Taiyo Yuden,BLA2AAG121SN4D,Murata,...` (C), `3,3,"L1,L2,L3",...,BK20104S121-T,
Taiyo Yuden,BLA2AAG121SN4D,Murata,...` (S304_full); A's row as rp1 (BLA2ABD121SN4D). JLCPCB BOMs: only the main
part changes (no replacement column), A's identical. Netlist comparison: `work/C/rp2/netlist_compare_all.txt`.

Pairs (`sch.py --pair <P> --work rp2_<S>`, `schcheck.py --pair <P> --dir work/pairs/rp2_<S>/<S>_A.kicad_sch`, lint as
sc3_pairs.sh: `schcheck.py A --dir <pair> --no-erc --no-parity --no-net`; logs `work/pairs/rp2_logs/`):

| Pair | vs its boards | vs the complete board | ERC left | lint (texts) |
|---|---|---|---|---|
| S304_full+A | 0 differences, 0 unexplained | C: 88 nets match, 10 known, 0 unexplained | 0 (15: 9 boards' + 6 map) | 0 / 0 (1229) |
| S304_half+A | 0, 0 | C: 89 match, 7 known, 0 unexplained | 0 (10) | 0 / 0 (1255) |
| S206_full+A | 0, 0 | B: 81 match, 15 known, 0 unexplained | 0 (10) | 0 / 0 (1156) |
| S206_half+A | 0, 0 | B: 78 match, 18 known, 0 unexplained | 0 (11) | 0 / 0 (1221) |

## Crops and PDFs

- C: `work/C/rp2/C_rp2_arrays_crop.png` (300 dpi), page `work/C/rp2/C_rp2_camera_page.png` / `.pdf`, all sheets
  `work/C/rp2/C_rp2_schematic.pdf`
- D: `work/D/rp2/D_rp2_arrays_crop.png`, `D_rp2_camera_page.png` / `.pdf`, `D_rp2_schematic.pdf`
- S304_full: `work/S304_full/rp2/S304_full_rp2_arrays_crop.png`, `S304_full_rp2_sensor_page.png` / `.pdf`,
  `S304_full_rp2_schematic.pdf`
- S304_half: `work/S304_half/rp2/S304_half_rp2_arrays_crop.png`, `S304_half_rp2_sensor_page.png` / `.pdf`,
  `S304_half_rp2_schematic.pdf`
- logs: `work/<B>/rp2/draw_{faithful,jlcpcb,pcbway}.log`, `samecopper_*.txt`, `sch.log`, `schcheck.log`

## For the shared rebuild (orchestrator, KiCad closed)

A, C, D, S304_full, S304_half: PCB (draw.py, both variants) and schematic must be rebuilt together (parity wants the
replacement fields on the footprints), then fab sets (BOM columns) and the four sensor+A pairs; S304_full_27+D comes
from the other agent's work.
