# Board B step 3: fixer f3a (four land-type fixes from the reviews, 2026-11-30)

Opus; ~191k tokens, 63 tool calls. The fixer's final report, saved by the orchestrator. Private build `--work f3a
--drc`: readback 0, 27 footprint types (two array files merged), DRC 17 (U3's finger gaps only), 0 unconnected. Crops
(photo | drawing) `work\B\views\f3a\`; helper `work\B\f3a\pair.py`.

1. **One array footprint `RARRAY4_P0.4` for R2 and R3, kept ASYMMETRIC** (R3's copper shows it). Free ends (measure.py
   cut, B.Cu): left lands R2 rows 1 / 4 10.60 / 10.51, R3 row 4 10.74 -> 10.62; the left outer ends 17.19 (R2) / 17.24
   (R3) from each part's inner-gap centre. Right lands only R3's free: 11.47-12.20 over nine cuts (11.76; drafter 11.81)
   -> 11.78. R3 is the only part with both columns' ends free, its right lands 1.0-1.2 longer in every row (2-3x the
   noise; lighting cannot do it: each land has one edge facing each way); R2's B.Mask window has R3's width and left
   margin, so its hidden right ends very likely match; a symmetric 11.2 / 11.2 would put R3's four free right ends ~0.6
   short and its left end ~0.6 long. Inner gap 13.13 (R2 13.27, R3 12.99), height 7.93 (13 clean readings), rows
   exactly 0.4 mm. R2 was 10.55 x 8.05 symmetric, R3 10.69 / 11.81 x 7.8 -> both left 10.62 / right 11.78 x 7.93. No
   re-centring (R3's drawn ends 941.70 / 952.32 / 965.45 / 977.23 vs measured 941.7 / 952.39 / 965.38 / 977.19). R2 /
   R3 lines point at the new type (notes added); `RARRAY4_P0.4_bm` / `_bs1` deleted. Crops fix_r2, fix_r3.
2. **L3's feet** (`QFN8_2.5x1.2_P0.5_bs1`): pin 4's foot narrows from 7.07 at the bar (flare) to 4.68 near its tip; the
   middle readings 5.52 / 5.48 / 5.41 -> 5.47, its inner side in line with the bar's inner end (pin 1's foot too short to
   read). Lengths beyond the bar pin 4 ~4.5, pin 5 4.03-4.08, pin 8 ~4.25 (drafter 4.48 / 4.04 / 4.22): within ~0.25 of
   4.25 -> one 4.25. Feet were 6.02 (right) / 8.01 (left) wide -> all four 5.47, mirrored; pins 4 / 5 / 8 extend 4.25
   (were 4.475 / 4.035 / 4.215); pin 1's short foot kept (end 181.35, measured 181.0-181.3). Crop fix_l3.
3. **U4's exposed pad** (`WSON6_2x2_EP_P0.65_bs2`): 36.17 x 74.26 (chamfer 16.4) -> 36.2 x 62.99 (1.6 mm), centred on
   the pin rows (board y 187.05-250.05, x 1284.21-1320.41); chamfer on the measured line x - y = 1044.94 (legs now
   10.78); the via hole (1317.38, 259.14) top ~255.15 now 5.1 clear (cut 0.5 into it before). Crop fix_u4.
4. **U1's thermal pad** (`X2SON4_1x1_P0.65_bm`): cuts 21.37 / 21.27 (one pair of sides), 20.14-21.07 (mean 20.64, the
   other); the photo centre (437.84, 254.33) = (-0.63, -0.37) from the pins' centre (as the reviewer); each direction
   averaged over the fixer's, the drafter's and the reviewer's readings -> one square side 21.03. The 21.7 x 21.0
   rectangle offset (-0.72, +0.45) -> a 21.03 square at 45 deg centred on the pins (438.47, 254.70); gap to all four
   land chamfers 6.30 (photo 6.4-7.4). Crop fix_u1.
