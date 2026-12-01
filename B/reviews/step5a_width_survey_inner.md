# Board B step 5a: inner width survey (`wsi`, 2026-12-01)

Opus; ~329k tokens, 66 tool calls. Saved by the orchestrator from the agent's final message (the agent could not write
report files). Report only (no project file changed). Scratch scripts, crops and raw outputs in `work\B\views\wsi\`
(helpers `runw*.py` / `runpad.py` only batch `measure.py` at points chosen on `view.py` crops and do arithmetic on its
printed numbers; raw outputs `*_r*.tsv`; tables `tab_In2.md`, `tab_In3.md`).

## Method
- Spots chosen visually on `view.py` crops (overlay none, 10-mil grid, zoom 2.4-7), on straight runs, located with
  `cut`; grey, Otsu; `--len 10` (6-8 between the In3 parallels 12-14 mil apart, 13 on wide runs).
- **In2 / In3 copper is scratched almost everywhere** (dark grinding streaks across the traces): one plain `width`
  reading splits on a streak. So every spot = 5 `cut`s at 1-mil steps along the run (-2..+2); in each cut the plateau
  through the spot is joined with neighbouring plateaus separated by dark gaps < 2 mil (real gaps here >= 3.5);
  **width = median of the 5**, sd = scatter along the run. On clean spots this equals the plain reading; the note gives
  `[plain ..]` where they differ by > 0.3. Tested, not used: `--band 16` (helps In2 only), the saturation channel
  (ignores streaks but reads +0.3..+1.3 wider than grey on clean spots).
- Left out of the means (kept in the tables): spots on bends / flares (seen on zoom crops) and sd > 0.8. `G` = on a
  glass patch (dark level >= 155 instead of 125-150; copper reads narrower there).
- Pads / barrels: `edges` along 0 / 45 / 90 / 135 deg through the drawn via centre (+-13 pads, +-9 barrels), lines that
  end in a trace dropped, per via the median of its lines (lines > 1.5 from it dropped: teardrops / streaks). Planes:
  `edges` +-18 (anti-pads; the inner reading is the barrel) and +-26 (reliefs), `circle` on 4 vias per plane, `width`
  across spokes at r 16, `width --dark` across the In4 slots.

## In2.Cu track widths (raw, mil)
| x | y | angle | width | sd | thr | dark / light | note (group, pads) |
|---|---|---|---|---|---|---|---|
| 138.0 | 235.8 | 90 | 4.72 | 0.27 | 191.5 | 155/229 | g01 VW015-VW025 horiz y238 G [plain 4.25] |
| 199.7 | 285.3 | 135 | 4.56 | 0.35 | 195.5 | 166/222 | g01 diag G [plain 1.57] |
| 239.0 | 326.0 | 135 | 5.06 | 0.65 | 197.5 | 165/230 | g01 diag G [plain 4.01] |
| 275.0 | 360.0 | 135 | 3.11 | 1.33 | 189.5 | 155/221 | g01 diag G (not used: sd>0.8) [plain 1.19] |
| 450.0 | 402.7 | 90 | 5.43 | 0.56 | 174.5 | 132/217 | g02 VW027-VCE029 y404 [plain 4.60] |
| 512.6 | 386.6 | 45 | 5.20 | 0.17 | 182.5 | 138/228 | g02 diag NE |
| 600.0 | 370.9 | 90 | 4.63 | 0.84 | 190.5 | 153/226 | g02 y371 (not used: sd>0.8) [plain 3.54] |
| 720.0 | 371.4 | 90 | 4.91 | 0.12 | 186.5 | 139/235 | g02 y371 |
| 800.0 | 371.4 | 90 | 4.67 | 0.27 | 183.5 | 135/232 | g02 y371 |
| 496.8 | 170.0 | 0 | 5.26 | 0.36 | 186.5 | 149/224 | g03 VW006-VCE024 x497 [plain 4.52] |
| 496.8 | 230.0 | 0 | 4.84 | 0.29 | 192.5 | 155/230 | g03 x497 G [plain 3.70] |
| 600.0 | 318.9 | 90 | 4.86 | 0.37 | 188.5 | 152/223 | g03 y319 [plain 4.50] |
| 715.0 | 318.8 | 90 | 5.30 | 0.28 | 185.5 | 140/231 | g03 y319 |
| 590.7 | 130.0 | 0 | 5.23 | 0.41 | 185.5 | 149/219 | g04 VCW001-VCW025-VCE020 x591 [plain 4.57] |
| 590.8 | 215.0 | 0 | 4.78 | 1.65 | 187.5 | 151/222 | g04 x591 (not used: sd>0.8) [plain 2.02] |
| 578.1 | 253.1 | 45 | 6.93 | 0.53 | 190.5 | 152/226 | g04 diag into VCW025 (not used: flare) |
| 640.0 | 306.3 | 90 | 4.70 | 0.43 | 188.5 | 154/218 | g04 y307 [plain 2.34] |
| 700.0 | 306.3 | 90 | 5.00 | 0.16 | 183.5 | 140/227 | g04 y307 |
| 770.0 | 287.6 | 90 | 4.85 | 0.15 | 187.5 | 138/237 | g04 y288 into VCE020 |
| 640.0 | 114.8 | 90 | 4.96 | 0.38 | 182.5 | 138/225 | g05 VCW005-VCE022 y114 [plain 4.45] |
| 683.8 | 146.0 | 0 | 4.44 | 0.39 | 170.5 | 123/216 | g05 x685 between VCW014/015 and VCW018/019 |
| 703.0 | 201.0 | 135 | 4.66 | 0.15 | 185.5 | 147/224 | g05 diag SE |
| 748.7 | 246.3 | 135 | 4.89 | 0.46 | 186.5 | 146/225 | g05 diag SE |
| 825.9 | 286.1 | 135 | 5.21 | 0.24 | 182.5 | 136/229 | g05 diag SE |
| 865.0 | 303.3 | 90 | 4.92 | 0.41 | 186.5 | 142/230 | g05 y302 into VCE022 |
| 740.0 | 178.0 | 90 | 4.78 | 0.35 | 179.5 | 125/234 | g06 VCW019-VCE017 y178 |
| 754.2 | 190.0 | 0 | 6.71 | 0.77 | 183.5 | 135/233 | g06 (not used: on the bend) |
| 775.0 | 235.0 | 135 | 4.98 | 0.22 | 182.5 | 140/223 | g06 diag into VCE017 |
| 765.0 | 114.6 | 90 | 4.87 | 0.28 | 173.5 | 125/220 | g07 VCW016-VE002 y114 |
| 813.1 | 84.1 | 45 | 5.36 | 0.22 | 186.5 | 146/226 | g07 diag NE |
| 900.0 | 53.5 | 90 | 4.84 | 0.38 | 188.5 | 147/230 | g07 y52 [plain 4.52] |
| 960.0 | 53.0 | 90 | 5.05 | 0.35 | 186.5 | 145/228 | g07 y52 |
| 1000.0 | 52.6 | 90 | 4.22 | 0.55 | 181.5 | 140/223 | g07 y52 [plain 3.38] |
| 765.0 | 146.2 | 90 | 5.05 | 0.15 | 181.5 | 128/235 | g08 VCW020-VE003 y146 |
| 824.7 | 104.7 | 45 | 5.27 | 0.37 | 186.5 | 145/228 | g08 diag NE |
| 900.0 | 67.4 | 90 | 3.76 | 0.85 | 187.5 | 152/221 | g08 y68 (not used: sd>0.8) [plain 3.13] |
| 1000.0 | 68.1 | 90 | 4.78 | 0.88 | 180.5 | 142/216 | g08 y68 (not used: sd>0.8) [plain 2.48] |
| 808.4 | 212.0 | 0 | 6.70 | 0.58 | 188.5 | 145/232 | g09 VCE012-VE006 (not used: on the bend) |
| 845.0 | 152.5 | 90 | 5.27 | 0.47 | 187.5 | 145/230 | g09 y153 |
| 950.0 | 117.9 | 90 | 5.05 | 0.42 | 190.5 | 153/230 | g09 y119 |
| 970.0 | 142.5 | 90 | 11.29 | 0.32 | 192.5 | 151/232 | g10 WIDE y143 [plain 8.04] |
| 1030.0 | 142.2 | 90 | 11.00 | 0.45 | 188.5 | 146/230 | g10 WIDE y143 |
| 1080.0 | 142.3 | 90 | 10.92 | 0.25 | 190.5 | 145/234 | g10 WIDE y143 [plain 6.97] |
| 1149.9 | 220.0 | 0 | 11.14 | 0.34 | 189.5 | 148/228 | g10 WIDE x1150 [plain 8.52] |
| 1151.2 | 270.0 | 0 | 10.05 | 0.58 | 190.5 | 148/234 | g10 WIDE x1150 [plain 8.89] |
| 1129.9 | 334.9 | 45 | 11.05 | 0.19 | 190.5 | 149/229 | g10 WIDE diag to VE032 [plain 3.99] |
| 912.7 | 200.0 | 0 | 10.92 | 0.17 | 187.5 | 143/230 | g10 S branch x912 to VCE013 (wide) [plain 8.38] |
| 880.0 | 167.0 | 90 | 5.19 | 0.15 | 187.5 | 143/233 | g10 W branch y166 to VCE010 (thin) |
| 770.0 | 336.2 | 90 | 6.25 | 0.43 | 179.5 | 127/231 | g11 VCW028-VE016 y334 (local wide spot) |
| 815.0 | 335.8 | 90 | 5.13 | 0.69 | 184.5 | 138/231 | g11 y333 |
| 860.0 | 326.5 | 90 | 4.60 | 0.11 | 187.5 | 142/233 | g11 y327 |
| 895.3 | 344.7 | 135 | 5.34 | 0.64 | 189.5 | 146/233 | g11 diag SE [plain 3.03] |
| 1000.0 | 387.7 | 90 | 5.37 | 0.50 | 194.5 | 152/237 | g11 y388 [plain 4.31] |
| 1125.0 | 405.9 | 90 | 5.10 | 0.77 | 188.5 | 147/229 | g11 y403 [plain 3.99] |
| 1176.3 | 280.0 | 0 | 3.79 | 0.69 | 189.5 | 151/228 | g11 x1176 (not used: streak along the trace) |
| 960.0 | 142.4 | 90 | 10.92 | 0.52 | 192.5 | 150/233 | g10 WIDE y142 [plain 10.55] |
| 990.0 | 142.4 | 90 | 11.64 | 0.46 | 196.5 | 152/242 | g10 WIDE y142 [plain 9.60] |
| 1010.0 | 142.4 | 90 | 10.52 | 0.31 | 193.5 | 149/238 | g10 WIDE y142 |
| 1050.0 | 142.3 | 90 | 11.09 | 0.13 | 188.5 | 145/231 | g10 WIDE y142 |
| 1070.0 | 142.3 | 90 | 11.58 | 0.54 | 188.5 | 145/232 | g10 WIDE y142 [plain 10.12] |
| 1095.0 | 142.3 | 90 | 11.12 | 0.30 | 185.5 | 143/228 | g10 WIDE y142 [plain 4.62] |
| 1151.0 | 180.0 | 0 | 10.06 | 3.16 | 194.5 | 157/234 | g10 WIDE G (not used: sd>0.8) |
| 1151.0 | 200.0 | 0 | 10.68 | 0.69 | 191.5 | 153/229 | g10 WIDE x1151 [plain 6.50] |
| 1151.0 | 240.0 | 0 | 11.18 | 2.38 | 186.5 | 144/227 | g10 WIDE (not used: sd>0.8) |
| 1151.0 | 260.0 | 0 | 10.98 | 0.40 | 188.5 | 145/233 | g10 WIDE x1151 [plain 7.93] |
| 1151.0 | 290.0 | 0 | 11.39 | 0.53 | 189.5 | 146/234 | g10 WIDE x1151 [plain 8.53] |
| 912.7 | 192.0 | 0 | 11.75 | 0.79 | 188.5 | 145/231 | g10 S branch (wide) [plain 10.16] |
| 912.7 | 208.0 | 0 | 11.38 | 0.26 | 185.5 | 142/228 | g10 S branch (wide) [plain 9.36] |

## In3.Cu track widths (raw, mil)
| x | y | angle | width | sd | thr | dark / light | note (group, pads) |
|---|---|---|---|---|---|---|---|
| 390.0 | 319.6 | 90 | 4.37 | 0.30 | 183.5 | 146/218 | g01 VW020-VCW005 y320 |
| 420.0 | 319.3 | 90 | 3.70 | 0.31 | 185.5 | 145/226 | g01 y319 |
| 466.1 | 293.1 | 45 | 3.85 | 0.22 | 184.5 | 149/218 | g01 diag NE [plain 1.01] |
| 493.3 | 200.0 | 0 | 4.63 | 0.27 | 187.5 | 151/222 | g01 x493 [plain 3.28] |
| 493.0 | 180.0 | 0 | 4.90 | 0.39 | 189.5 | 149/230 | g01 x493 [plain 3.08] |
| 493.0 | 215.0 | 0 | 5.00 | 0.86 | 188.5 | 152/225 | g01 (not used: sd>0.8) |
| 492.3 | 235.0 | 0 | 4.50 | 0.65 | 193.5 | 161/224 | g01 x493 G [plain 3.24] |
| 520.1 | 125.1 | 45 | 3.36 | 0.72 | 183.5 | 146/219 | g01 diag NE [plain 0.85] |
| 512.9 | 200.0 | 0 | 5.07 | 0.54 | 188.5 | 149/227 | g02 TH2-VCW013 x513 [plain 4.59] |
| 513.0 | 220.0 | 0 | 4.76 | 0.58 | 190.5 | 159/219 | g02 x513 G [plain 1.22] |
| 512.0 | 250.0 | 0 | 4.06 | 0.65 | 190.5 | 158/222 | g02 x513 G [plain 2.77] |
| 513.0 | 270.0 | 0 | 4.19 | 0.76 | 189.5 | 148/231 | g02 x513 [plain 3.31] |
| 513.0 | 290.0 | 0 | 5.28 | 0.26 | 184.5 | 145/220 | g02 x513 |
| 526.4 | 148.4 | 45 | 4.84 | 0.21 | 186.5 | 148/223 | g02 diag NE [plain 3.85] |
| 652.0 | 82.7 | 90 | 4.76 | 0.38 | 180.5 | 138/221 | g03 VCW004-VCE019 y81 [plain 3.98] |
| 750.0 | 82.5 | 90 | 5.07 | 0.07 | 178.5 | 130/227 | g03 y82 |
| 809.9 | 150.0 | 0 | 5.21 | 0.42 | 187.5 | 147/228 | g03 x809 [plain 3.94] |
| 810.0 | 185.0 | 0 | 5.17 | 0.31 | 183.5 | 139/228 | g03 x809 [plain 4.67] |
| 831.3 | 227.7 | 135 | 5.04 | 0.16 | 182.5 | 138/226 | g03 diag SE to VCE019 [plain 3.12] |
| 790.0 | 52.0 | 90 | 5.16 | 0.86 | 182.5 | 146/215 | g04 VCW007-VCE026 (not used: sd>0.8) |
| 830.0 | 52.0 | 90 | 5.46 | 0.27 | 184.5 | 146/220 | g04 y52 |
| 880.2 | 81.8 | 135 | 4.85 | 1.49 | 186.5 | 148/223 | g04 diag (not used: sd>0.8) |
| 946.9 | 200.0 | 0 | 4.01 | 0.96 | 191.5 | 156/225 | g04 G (not used: sd>0.8) |
| 946.1 | 300.0 | 0 | 5.00 | 0.52 | 185.5 | 147/224 | g04 x946 [plain 4.60] |
| 716.8 | 150.0 | 0 | 5.31 | 0.30 | 173.5 | 126/219 | g05 VCW011-VCE033 x717 |
| 737.4 | 300.0 | 0 | 5.17 | 0.18 | 187.5 | 144/231 | g05 x737 (g07 / g09 beside) |
| 736.6 | 340.0 | 0 | 4.99 | 0.72 | 182.5 | 139/224 | g05 x737 [plain 4.28] |
| 765.0 | 114.0 | 90 | 5.20 | 0.52 | 181.5 | 136/228 | g06 VCW012-VCE034/VCE023 y115 [plain 3.29] |
| 799.0 | 175.0 | 0 | 5.16 | 0.51 | 183.5 | 141/224 | g06 x798 |
| 825.5 | 287.5 | 135 | 5.06 | 0.31 | 189.5 | 147/232 | g06 diag SE |
| 840.7 | 340.0 | 0 | 4.82 | 0.24 | 179.5 | 140/214 | g06 x840 |
| 875.0 | 321.7 | 90 | 5.50 | 0.23 | 189.5 | 148/231 | g06 T-branch y321 to VCE023 |
| 685.9 | 180.0 | 0 | 5.12 | 0.24 | 183.5 | 138/229 | g07 VCW014-VCW033 x686 [plain 4.75] |
| 724.9 | 300.0 | 0 | 5.47 | 0.70 | 189.5 | 145/233 | g07 x725 |
| 725.3 | 340.0 | 0 | 5.39 | 0.26 | 183.5 | 141/224 | g07 x725 |
| 669.7 | 220.0 | 0 | 5.22 | 0.29 | 188.5 | 151/226 | g08 VCW018-VCW032 x669 [plain 4.67] |
| 669.0 | 280.0 | 0 | 5.02 | 0.26 | 186.5 | 151/221 | g08 x669 [plain 4.52] |
| 668.7 | 330.0 | 0 | 4.64 | 0.92 | 187.5 | 150/222 | g08 (not used: sd>0.8) |
| 687.2 | 390.0 | 0 | 4.96 | 0.42 | 177.5 | 134/219 | g08 x687 [plain 3.37] |
| 750.6 | 260.0 | 0 | 4.85 | 0.59 | 187.5 | 145/228 | g09 VCW023-VCE024 x750 |
| 749.8 | 290.0 | 0 | 5.12 | 0.30 | 180.5 | 138/221 | g09 x750 |
| 763.4 | 220.0 | 0 | 5.40 | 0.27 | 185.5 | 140/230 | g10 VCE008-VCE036 x764 |
| 763.7 | 260.0 | 0 | 4.62 | 0.14 | 187.5 | 143/232 | g10 x764 |
| 790.0 | 303.1 | 90 | 5.10 | 0.14 | 181.5 | 133/231 | g10 y300 |
| 820.7 | 340.0 | 0 | 4.63 | 0.96 | 181.5 | 140/220 | g10 (not used: sd>0.8) |
| 870.0 | 436.8 | 90 | 5.29 | 0.23 | 178.5 | 129/228 | g10 y436 |
| 859.7 | 155.0 | 0 | 4.95 | 1.09 | 186.5 | 147/225 | g11 VCE006-VCE011 (not used: sd>0.8) |
| 858.5 | 150.0 | 0 | 5.10 | 1.07 | 185.5 | 146/225 | g11 (not used: sd>0.8) |
| 858.5 | 162.0 | 0 | 5.39 | 0.62 | 187.5 | 147/226 | g11 x858 [plain 4.37] |
| 860.0 | 168.0 | 0 | 5.19 | 0.75 | 185.5 | 145/224 | g11 x858 [plain 2.16] |
| 858.5 | 175.0 | 0 | 5.32 | 1.06 | 181.5 | 141/221 | g11 (not used: sd>0.8) |
| 1010.0 | 224.4 | 90 | 11.29 | 0.38 | 190.5 | 157/222 | g12 WIDE VCE014-VE028 y224 G [plain 4.90] |
| 1000.0 | 224.0 | 90 | 10.68 | 2.65 | 190.5 | 156/223 | g12 WIDE G (not used: sd>0.8) |
| 1020.0 | 224.0 | 90 | 10.86 | 2.72 | 190.5 | 156/222 | g12 WIDE G (not used: sd>0.8) |
| 1035.0 | 224.0 | 90 | 10.14 | 2.50 | 189.5 | 157/221 | g12 WIDE G (not used: sd>0.8) |
| 1065.0 | 237.0 | 135 | 10.58 | 0.12 | 190.5 | 156/223 | g12 WIDE diag G [plain 1.77] |
| 1076.1 | 247.9 | 135 | 9.99 | 0.19 | 186.5 | 150/221 | g12 WIDE diag [plain 4.24] |
| 1085.0 | 257.0 | 135 | 10.57 | 0.93 | 186.5 | 148/224 | g12 WIDE diag (not used: sd>0.8) |
| 1130.0 | 326.0 | 90 | 5.83 | 1.62 | 185.5 | 145/226 | g12 (not used: on the bend) |
| 1140.0 | 326.1 | 90 | 9.13 | 0.98 | 183.5 | 143/222 | g12 WIDE (not used: sd>0.8) |
| 1150.0 | 326.0 | 90 | 10.60 | 0.75 | 183.5 | 142/222 | g12 WIDE y326 [plain 8.92] |
| 1160.0 | 326.0 | 90 | 10.44 | 0.51 | 184.5 | 144/221 | g12 WIDE y326 [plain 3.81] |
| 1165.0 | 322.6 | 90 | 10.45 | 0.21 | 183.5 | 144/218 | g12 WIDE y325 [plain 2.58] |
| 1175.0 | 326.0 | 90 | 10.59 | 0.26 | 187.5 | 148/225 | g12 WIDE y326 [plain 5.82] |
| 1185.0 | 324.2 | 90 | 10.84 | 0.43 | 188.5 | 147/227 | g12 WIDE y325 [plain 6.47] |
| 1190.0 | 326.0 | 90 | 10.51 | 2.49 | 189.5 | 150/226 | g12 WIDE (not used: sd>0.8) |
| 1265.0 | 258.6 | 90 | 4.58 | 0.54 | 194.5 | 158/231 | g13 VE020-VE021 y258 G [plain 3.54] |
| 1275.0 | 258.4 | 90 | 4.51 | 0.14 | 192.5 | 158/227 | g13 y258 G [plain 3.87] |
| 1290.0 | 258.4 | 90 | 4.15 | 1.12 | 192.5 | 161/224 | g13 G (not used: sd>0.8) |
| 1300.0 | 258.4 | 90 | 3.60 | 0.82 | 191.5 | 159/223 | g13 G (not used: flare into VE021) |

## Noise
(a) Along the run (sd of the 5 readings 1 mil apart): 0.07-0.35 on clean spots (median In2 0.15, In3 0.2); 0.4-0.8 on
streaked spots after joining (plain single readings there drop to 0.3-3).

(b) Fixed threshold (the mid-level of the printed levels, and +-15 grey levels), median of 5:

| layer | spot | Otsu | thr 170 | thr mid | thr 200 |
|---|---|---|---|---|---|
| In2 | (720, 371.4) g02 | 4.91 | 5.09 | 4.90 (187) | 4.69 |
| In2 | (700, 306.3) g04 | 5.00 | 5.16 | 4.99 (184) | 4.83 |
| In2 | (770, 287.6) g04 | 4.85 | 5.04 | 4.84 (188) | 4.71 |
| In2 | (765, 146.2) g08 | 5.05 | 5.15 | 5.04 (182) | 4.91 |
| In2 | (860, 326.5) g11 | 4.60 | 4.83 | 4.60 (188) | 4.31 |
| In3 | (750, 82.5) g03 | 5.07 | 5.15 | 5.06 (179) | 3.83 streak |
| In3 | (737.4, 300) g05 | 5.17 | 5.46 | 5.16 (188) | 4.99 |
| In3 | (763.7, 260) g10 | 4.62 | 4.84 | 4.62 (188) | 4.50 |
| In3 | (790, 303.1) g10 | 5.10 | 5.22 | 5.10 (182) | 4.93 |
| In3 | (870, 436.8) g10 | 5.29 | 5.36 | 5.29 (179) | 3.33 streak |

Otsu = the mid-level within 0.01; +-15 grey levels move a width ~+-0.15 (0.1-0.3). One spot's reading: +-0.2.

## Smallest gaps (`width --dark`; raw = design, offset 0)
| layer | at | gap | between |
|---|---|---|---|
| In2 | (732, 173.1) | **3.54** | g06 trace - VCW020 pad (other net) |
| In2 | (795.5, 266.5) / (795.3, 276.6) | 4.32 / 4.35 | g05 - VCE017 pad / VCE020 pad |
| In2 | (688.7, 161.7) | 4.54 | g05 - VCW019 pad |
| In2 | (814.1, 193.9) | 6.73 | g09 - VCE010 pad |
| In2 | (424.4, 395.8) | **7.06** | g02 - VW026 bare barrel |
| In2 | (582.4, 379.3) / (762.5, 342.4) | 7.71 / 7.97 | g02 - VCW029 barrel; g11 - VCE027 barrel |
| In2 | (640, 312.5) | **8.02** | g04 - g03 (trace-trace) |
| In2 | (1096.1, 398.9) / (930, 60.4) | 10.06 / 10.40 | VE032 pad - g11; g07 - g08 |
| In3 | (700.2, 86.0) | **3.86** | g03 - VCW011 pad |
| In3 | (941.3, 314.6) / (732.3, 87.4) | 4.11 / 4.19 | g04 - VCE023 pad; g03 - VCW012 pad |
| In3 | (575, 79.2) / (606.3, 56.5) | 4.72 / 4.82 | g01 - VCW004 pad; g03 - VCW005 pad |
| In3 | (803.6, 175) | **7.06** | g06 - g03 (trace-trace) |
| In3 | (743.6, 290) / (731, 300) / (756.9, 260) | 7.53 / 7.64 / 8.51 (thr 185) | g05-g09; g07-g05; g09-g10 (the 4-trace bundle x 725-764) |
| In3 | (677.7, 190) | 11.64 | g08 - g07 |

In3 trace to bare barrel: no clean reading (the barrel is faint on In3); the readers give >= 4.7.

## Via artwork on In2 / In3 (raw)
| layer | kind | n | mean | sd | min | max | notes |
|---|---|---|---|---|---|---|---|
| In2 | N pad (joined) | 24 | **19.23** | 0.35 | 18.53 | 20.11 | all In2 pads except VE016 |
| In2 | L pad (VE016, the only L via with an inner pad) | 1 (5 lines) | **20.63** | 0.45 | 19.89 | 21.18 | lines 20.73 20.44 20.89 21.18 19.89; 22.19 and 17.21 dropped |
| In3 | N pad (joined) | 22 | **19.17** | 0.31 | 18.55 | 19.88 | excluded: VE020 17.54, VE021 17.36, VE028 18.52 (east-end glass, read small); VCW007 17.67 (streaks) |
| In2 | bare barrel (N VW018 VCW010; L VE015 VE017 VE033 VE036) | 6 | **8.96** | 0.15 | 8.71 | 9.13 | messy (glass / streaks): VW009, VE024, VE005, VE034, VW001, VCE016 |
| In3 | bare barrel (N VW009 VCW010; L VW001 VE015 VE017 VE034) | 6 | **8.94** | 0.23 | 8.50 | 9.16 | faint ones 7.0-8.2; VW018 / VE016 in glass: no edge |
| In1 / In4 | barrel inside the anti-pad (`circle`) | 4 / 3 | 9.43 / 9.16 | | 8.69 / 9.09 | 9.76 / 9.24 | |

- **Pads only where joined.** All 24 unjoined vias checked (12 per layer, N and L) show only the plated barrel (d ~9);
  none has a pad-sized disc. L vias have the same barrel as N vias (one drill).
- **Trimmed pads: none.** Radius toward the close other-net trace / away from it (from the drawn centre), with the gap:

  | layer | via | toward / away | gap |
  |---|---|---|---|
  | In2 | VCE017 | 8.69 / 9.30 | 4.32 |
  | In2 | VCE020 | 8.76 / 9.61 | 4.35 |
  | In2 | VCW020 | 9.57 / 10.10 | 3.54 |
  | In2 | VCW019 | 9.70 / 9.49 | 4.54 |
  | In2 | VCE010 | 9.37 / 9.95 | 6.73 |
  | In3 | VCW004 | 9.28 / 9.90 | 4.72 |
  | In3 | VCW005 | 10.02 / 9.40 | 4.82 |
  | In3 | VCW011 | 10.32 / 9.20 | 3.86 |
  | In3 | VCW012 | 9.32 / 9.17 | 4.19 |
  | In3 | VCE023 | unclear (streak) | 4.11 |

  The differences (-1.1 to +0.85) match lines with no trace nearby (+-0.5; registration residual 0.3-0.5 per via);
  board D's 1.5-mil flats would stand out, and the zoom crops show round pads.

## Planes In1 / In4 (raw)
| what | In1 | In4 |
|---|---|---|
| anti-pad d, N | **24.29** sd 0.32, 23.61-24.74 (n 8); circles VCW028 24.85, VCE027 24.61 | **24.40** sd 0.25, 24.04-24.73 (n 9); circles VE016 24.69, VCE013 24.50 |
| anti-pad d, L | VE016 24.14 (circle 24.23), VE015 24.36, VE033 24.29 (merged pairs read on their free lines) | VE016 24.69, VE015 24.31, VE033 24.08, VE010 23.8, VW003 24.56 |
| thermal relief | 4 lens-shaped gaps N / E / S / W, **4 spokes on the diagonals**; outer d 39.9 / 40.2 / 39.5 (VCE001, VW001 L, VE036 L); inner copper d 23.8 / 22.8 / 22.3 | same shape; outer d 40.1 / 40.0 / 39.6 / 40.1 (VCW008, VW018 both axes, VE009); inner 23.1 / 23.0 / 22.6 / 22.5 / 22.3 |
| relief gap | ~8.6 | ~8.6 |
| spoke width at r 16 | 5.6-8.2, **~7.5** (5 vias x 4 spokes) | 7.0-8.9, **~7.7** (5 vias x 4 spokes) |
| ring inside the relief | none separate: the copper inside the gaps runs straight into the spokes | none |

- **In4 slots** (raw): band 3 constant: 10.50, 10.53, 10.36, 10.25, 9.97, 10.40, 10.42 -> **10.35 sd 0.18**. Band 1:
  20.81 / 20.28 at x 429; 16.21 at (560, 222); 9.93 at (575, 225). Band 2: 20.56 at (509, 425); 9.83 at (509, 305);
  4.73 at (548, 267). Bands 1 and 2 are not one width. The three regions as in the agreed reading.
- **VCW028 on In4:** anti-pad d 24.28, centre (702.03, 350.80) = **(+1.53, +0.60) off the via** (step 4a: (+1.57,
  +0.63)); on In1 its anti-pad is centred, and the other In4 anti-pads are centred: in the original artwork. On In4 the
  barrels sit ~(-1.9, -0.3) from their anti-pads (drill registration).
- **TH1 / TH2:** In1: TH2 anti-pad 59.69 (4 lines; circle 59.73), TH1 59.6 (one free line; merged with VW002's anti-pad
  on its west side), barrel outer d 43.3-43.7. In4: TH1 59.48, TH2 59.33. In2: hole only (~40-41), no pad, no anti-pad
  ring. In3: **TH2 pad 62.4** (lines 61.73 / 62.25 / 62.33 / 63.43); TH1 hole only.

## Summary
- **In2 thin** (39 spots used): **5.01 +- 0.34** (4.22-6.25); clean spots 4.94 +- 0.23. **In2 wide** = g10 (the trunk
  VE032 -> x 1151 -> VE008 -> y 142 -> junction (912, 165), and the S branch to VCE013; 18 spots): **11.08 +- 0.40**
  (10.05-11.75); g10's W branch to VCE010 is thin.
- **In3 thin:** **4.90 +- 0.48** (44 spots); without g01 **5.04** (n 37). **In3 wide** = g12 VCE014-VE028: **10.60 +-
  0.35** (8 spots; without glass spots 10.48).
- **Nothing between thin and wide** on clean straight runs (In2 g11 one local wide spot at (770, 336), 6.25).
- **Low outlier candidate: In3 g01** (3.36-4.90, mean 4.2, 7 spots, in the streaked / glass west part); In3 g02 two low
  spots 4.06 (glass) / 4.19 (not glass).
- **Offsets to add to a raw reading: 0 on all of In1-In4 (+- 0.2-0.3).** No layer-to-layer offset above noise.
- **The inner pads are really larger than the outer rings** (an offset of -3.7 would make the thin traces 1.3 mil and
  the barrels 5.3 mil, smaller than the 7.1 finished hole). The barrel (~9.0-9.4) against the 7.1 finished hole gives
  24-29 um plating per side, so the absolute offset is ~0.

## Proposal (the orchestrator decides; combined with the outer survey)
- **Thin inner `w: 5` mil = 0.127 mm** (0.125 mm fits too; 0.1 mm would need an offset of -1.0, contradicted by the
  barrels and pads; C's 3 mil needs -2).
- **Wide inner: one class 0.275 mm = 10.83**, or an own width each (g10 11.1, g12 10.5); 0.25 mm / C's 9 too narrow, 0.3
  mm (11.81) too wide.
- **Own width:** none firm (In3 g01 only if a second look confirms it narrower than the other In3 traces).
- **`dia_inner`:** N 19.2 (0.49 mm), one value for In2 and In3; L 20.6 if a value per via type is possible (else 19.2;
  VE016 is the only L via joined on an inner layer); pads only where joined; round, no trims. A track end joins a via
  within 3.55 + 2.5 = **6.05** of its centre.
- **Inner clearance:** a 0.085 mm (3.35) rule clears every measured gap; 0.1 mm is broken at g06-VCW020 and g03-VCW011.
- **Planes (step 6):** anti-pad 24.3-24.4 (N and L the same); reliefs inner d ~22.8, gap ~8.6, 4 spokes at 45 deg
  ~7.5-7.7 wide; In4 band 3 10.35 all along, bands 1 / 2 traced by hand; VCW028's In4 anti-pad off-centre at (702.03,
  350.80) if faithful; TH1 / TH2 anti-pads ~59.5 on In1 / In4; TH2's In3 pad 62.4.
