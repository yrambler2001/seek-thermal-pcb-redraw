# Step 5a: width survey, board D (surveyor wsd, 2026-11-24)

Measurements only; the orchestrator decides. All values in mil, **raw** (as the photo reads them) unless a line says
"corrected". Spots are named by their team-1 group (`D/netlist/team1/<layer>.yaml`) and the pads / vias the group
joins. Board A's files were not opened.

## Method

- **Spot choice (visual):** whole-layer overviews and 300 x 300 quadrant crops (`work\D\views\wsd\ov_*.png`,
  `in2_*.png`, `in3_*.png`, `f_*.png`, `b_*.png`), then every spot marked on a crop (`m_f_*.png`, `m_b_*.png`,
  `m_in2_*.png`, `m_in3_*.png`) to check that it sits on a straight run, away from bends, pads, vias, junctions and
  visible scratches; zoom 6-14 crops where something looked odd (`in2_g17*.png`, `b_diag.png`, `f_g106.png`,
  `in3_vl073.png`, `in3_g08gap.png`, `in3_g10.png`, `f_dogB2.png`, `f_L54.png`, `in1_vu001.png`).
- **Centring:** `measure.py D cut LAYER X Y --angle A --len 8` at the eye position; the spot = the plateau centre.
- **Width:** `measure.py D width LAYER X Y --angle A --len 10` (Otsu threshold in a ~20 x 20 mil window; the
  threshold and the dark / light levels it prints are in the tables). Angle 0 = cut along x (vertical trace), 90 =
  horizontal trace, 45 across an x+y = const diagonal, 135 across an x-y = const diagonal.
- **Gaps:** `width ... --dark --len 10` at the middle of the gap, at the chosen angle and again without `--angle`
  (the tool's narrowest cut).
- **Via artwork:** `measure.py D circle LAYER --at ...` at all 153 vias, the rays starting inside the drilled hole
  (via position + the layer's hole-to-artwork offset of step 4a: F (+0.59, +1.01), B (-0.69, +0.31), In1 (+3.14,
  -0.64), In2 (+3.47, -0.59), In3 (+3.33, -1.48), In4 (+2.48, -0.47)); `--rmax` 12 (F / B), 16 (In2 / In3; 22 for
  the clearance ring around pads), 23 (In1 / In4). Each fitted edge was assigned by its kind and size and by the team-1
  reading of that via on that layer (pad / anti-pad / barrel only / plane join); kept only fits with rms <= 2.5-3 px
  (0.3-0.4 mil) and >= 60-75 % of the rays. Spoke widths: `width --angle --len 8` across each diagonal spoke, 15.9 from
  the via centre (the middle of the relief gap, r ~12-20).
- Helpers (`work\D\views\wsd\data\run.py`, `circ.py`, `calib.py`, `wstats.py`, `markview.py`) only run measure.py /
  view.py at listed points, parse the printed numbers and do the statistics; all raw outputs are in
  `work\D\views\wsd\data\` (`*_w.out` widths, `gaps*.out`, `noise.out`, `necks.out`, `spokes.out`, `c_*.tsv` /
  `cp_*.tsv` circle edges per via).
- Kinds in the note column: `thin`, `mid7` (~7.4 raw on F / B), `mid5` (In2 only), `wide`, `link` / `band` /
  `neck` (not plain traces), `xthin` / `xwide` (spot closer than 8 mil to a bend: listed, not in the statistics).

## 1. Track widths

### F.Cu

| x | y | angle | width | thr | dark / light | note (kind, group, pads) |
|---|---|---|---|---|---|---|
| 480 | 445.3 | 90 | 3.68 | 164 | 83 / 252 | thin, g02 U2.H2-VL021, run y 447 |
| 310 | 359.1 | 90 | 3.36 | 158 | 85 / 229 | thin, g07 U2.D3-F2, run y 359 |
| 262.0 | 385 | 0 | 3.41 | 152 | 75 / 229 | thin, g07 D3-FB6.2, run x 262 |
| 262.0 | 395 | 0 | 3.49 | 154 | 75 / 231 | thin, g07, run x 262 |
| 140 | 446.1 | 90 | 3.11 | 156 | 78 / 234 | thin, g08 U2.C1-X1.1, run y 446 |
| 120 | 445.8 | 90 | 3.05 | 156 | 77 / 239 | thin, g08, run y 446 |
| 99.6 | 428 | 0 | 3.63 | 160 | 84 / 241 | thin, g08, run x 99.6 |
| 75 | 404.6 | 90 | 3.99 | 164 | 91 / 235 | thin, g08, run y 404.6 |
| 59.3 | 365 | 0 | 3.90 | 158 | 81 / 240 | thin, g08, run x 59.3 |
| 59.2 | 375 | 0 | 3.80 | 160 | 83 / 236 | thin, g08, run x 59.3 |
| 170 | 435.5 | 90 | 3.35 | 158 | 79 / 235 | thin, g09 U2.B1-C20.2, run y 435 |
| 145 | 422.4 | 90 | 3.30 | 154 | 82 / 226 | thin, g09, run y 422 |
| 300.7 | 440 | 0 | 3.92 | 162 | 77 / 248 | thin, g10 U2.E2-U3.7, run x 300.8 |
| 308.9 | 445 | 0 | 3.91 | 164 | 79 / 250 | thin, g11 U2.E1-U3.6, run x 308.7 |
| 357.8 | 405 | 0 | 3.81 | 158 | 82 / 233 | thin, g12 U2.G2-L2.8, run x 357.6 |
| 366.0 | 445 | 0 | 3.40 | 156 | 79 / 235 | thin, g12, run x 366 |
| 385.6 | 420 | 0 | 3.45 | 156 | 75 / 236 | thin, g13 U2.G1-L2.7, run x 385.5 |
| 280.5 | 650 | 0 | 3.92 | 162 | 78 / 250 | thin, g15 U3.2-U7.7, run x 280.5 |
| 288.7 | 650 | 0 | 3.60 | 162 | 75 / 251 | thin, g16 U3.3-U7.6, run x 288.6 |
| 382.9 | 545 | 0 | 3.47 | 156 | 77 / 238 | thin, g18 L2.2-VL064, run x 383 |
| 316.1 | 665 | 0 | 3.77 | 164 | 78 / 251 | thin, g18, run x 316 |
| 405.5 | 590 | 0 | 3.29 | 156 | 81 / 230 | thin, g19 L2.3-VL060, run x 405.5 |
| 350 | 663.7 | 90 | 3.73 | 162 | 83 / 245 | thin, g19, run y 663.6 |
| 300 | 767.7 | 90 | 4.43 | 162 | 75 / 253 | xthin, g20 U7.1-VL077, short run y 766 <8 mil from bends |
| 300 | 757.1 | 90 | 4.14 | 164 | 80 / 251 | xthin, g21 U7.2-VL076, short run y 758 <8 mil from bends |
| 450.0 | 177 | 0 | 3.28 | 160 | 81 / 243 | thin, g25 J9-H8, run x 449.8 |
| 360 | 199.8 | 90 | 3.01 | 154 | 78 / 228 | thin, g25 H8-VU043, run y 199.8 |
| 418.3 | 250 | 0 | 3.32 | 156 | 79 / 236 | thin, g26 J7-VU062, run x 418.5 |
| 418.2 | 270 | 0 | 3.02 | 156 | 77 / 235 | thin, g26, run x 418.5 |
| 483.5 | 281 | 0 | 3.53 | 156 | 74 / 241 | thin, g27 VU054-K4, run x 483.2 |
| 440 | 326.6 | 90 | 3.69 | 154 | 78 / 237 | thin, g28 H3-VU070, run y 327.5 |
| 455 | 326.7 | 90 | 3.56 | 154 | 77 / 241 | thin, g28, run y 327.5 |
| 325.3 | 120 | 0 | 3.17 | 156 | 80 / 229 | thin, g30 D8-VU002, run x 325.2 |
| 341.9 | 91.9 | 45 | 3.49 | 158 | 86 / 228 | thin, g30, diagonal x+y 434 |
| 375 | 74.9 | 90 | 3.22 | 156 | 87 / 225 | thin, g30, run y 75 |
| 400 | 74.8 | 90 | 3.51 | 156 | 84 / 226 | thin, g30, run y 75 |
| 440 | 75.2 | 90 | 3.65 | 162 | 89 / 240 | thin, g30, run y 75 |
| 427 | 82.7 | 90 | 3.71 | 160 | 81 / 239 | thin, g31 G10-L5.5, run y 83 |
| 474 | 98.1 | 90 | 3.40 | 158 | 82 / 235 | thin, g31, run y 98 |
| 511.2 | 122.8 | 135 | 3.92 | 160 | 83 / 236 | thin, g31, diagonal x-y 388 |
| 529.5 | 141.6 | 135 | 3.77 | 156 | 81 / 229 | thin, g31, diagonal x-y 388 |
| 450 | 106.4 | 90 | 3.72 | 154 | 79 / 232 | thin, g32 G9-L5.8, run y 106.4 |
| 490.8 | 150 | 0 | 3.57 | 156 | 82 / 232 | thin, g32, run x 490.6 |
| 490.5 | 170 | 0 | 3.42 | 156 | 77 / 235 | thin, g32, run x 490.6 |
| 504.1 | 212 | 0 | 3.56 | 158 | 79 / 234 | thin, g32, run x 504 |
| 292.5 | 213 | 0 | 3.79 | 158 | 88 / 231 | thin, g33 VU025-D6, run x 291 |
| 292.5 | 118 | 0 | 3.08 | 154 | 83 / 227 | thin, g34 VU006-D9, run x 293.5 |
| 261.9 | 245 | 0 | 3.31 | 156 | 82 / 233 | thin, g35 D7-VU049, run x 263 |
| 294.1 | 245 | 0 | 3.47 | 156 | 80 / 233 | thin, g36 E7-VU050, run x 294 |
| 573.9 | 215 | 0 | 3.83 | 158 | 86 / 225 | thin, g106 L5.2-VU047, run x 573.7 |
| 388.0 | 315 | 0 | 3.08 | 158 | 78 / 238 | thin, VL012 stub (isolated), run x 388 |
| 277.8 | 395 | 0 | 7.55 | 158 | 80 / 234 | link, g03 U2.D2-D1 link between two balls (short) |
| 277.7 | 425 | 0 | 7.49 | 164 | 78 / 247 | mid7, g03, run x 278 |
| 277.9 | 440 | 0 | 7.53 | 164 | 77 / 248 | mid7, g03, run x 278 |
| 168.7 | 700 | 0 | 7.47 | 162 | 86 / 238 | mid7, g06 VL072-FB1.1, run x 168.6 |
| 168.7 | 695 | 0 | 7.44 | 164 | 88 / 239 | mid7, g06, run x 168.6 |
| 183.9 | 669.9 | 45 | 7.21 | 162 | 84 / 238 | mid7, g06, diagonal x-y -486 |
| 240 | 585.1 | 90 | 7.59 | 158 | 82 / 232 | mid7, g04 FB1.2-U3.1 band, run y 585 |
| 225 | 585.1 | 90 | 7.43 | 158 | 81 / 233 | mid7, g04 band, run y 585 |
| 228.9 | 650 | 0 | 9.65 | 160 | 81 / 240 | wide, g04 FB1.2-U7.9/10 trunk, run x 229 |
| 228.8 | 690 | 0 | 9.95 | 164 | 85 / 241 | wide, g04 trunk, run x 229 |
| 228.9 | 710 | 0 | 9.58 | 164 | 87 / 239 | wide, g04 trunk, run x 229 |
| 270.0 | 800 | 0 | 9.22 | 162 | 85 / 237 | wide, g04 to P1.B9, run x 270 |
| 270.3 | 815 | 0 | 9.13 | 162 | 83 / 239 | wide, g04 to P1.B9, run x 270 |
| 270.4 | 845 | 0 | 9.44 | 160 | 80 / 239 | wide, g04 to P1.B9, run x 270 |
| 211.1 | 800 | 0 | 9.36 | 158 | 83 / 234 | wide, g23 VL075-P1.B12, run x 211 |
| 211.3 | 815 | 0 | 8.99 | 158 | 81 / 234 | wide, g23, run x 211 |
| 211.3 | 845 | 0 | 8.85 | 156 | 81 / 232 | wide, g23, run x 211 |
| 368.8 | 800 | 0 | 9.28 | 162 | 82 / 239 | wide, g24 VL079-P1.B4, run x 369 |
| 368.8 | 815 | 0 | 9.27 | 162 | 84 / 238 | wide, g24, run x 369 |
| 369.0 | 845 | 0 | 9.29 | 156 | 80 / 231 | wide, g24, run x 369 |
| 427.9 | 790 | 0 | 9.29 | 158 | 77 / 237 | wide, g22 FB2.1-P1.B1, run x 428 |
| 428.2 | 815 | 0 | 9.04 | 156 | 79 / 234 | wide, g22, run x 428 |
| 428.2 | 845 | 0 | 8.73 | 154 | 76 / 233 | wide, g22, run x 428 |
| 351.7 | 590 | 0 | 9.44 | 162 | 85 / 236 | band, g17 U3.5/VL041 band x 346-356 (pour-like) |
| 277.8 | 418 | 0 | 7.52 | 160 | 77 / 243 | mid7, g03 U2.D1-C4.2, run x 278 |
| 277.9 | 432 | 0 | 7.61 | 162 | 77 / 247 | mid7, g03, run x 278 |
| 277.9 | 446 | 0 | 7.28 | 162 | 76 / 247 | mid7, g03, run x 278 (8 mil above C4.2) |
| 252 | 585.1 | 90 | 7.31 | 160 | 83 / 235 | mid7, g04 FB1.2-U3.1 band, run y 585 |
| 228.8 | 670 | 0 | 9.70 | 162 | 84 / 239 | wide, g04 trunk, run x 229 |
| 238.6 | 766.4 | 135 | 9.36 | 162 | 81 / 243 | wide, g04 U7.9/10-VL078 diagonal x-y -528 |
| 210.6 | 780 | 0 | 9.35 | 160 | 86 / 234 | wide, g23 VL075-P1.B12, run x 211 |
| 211.5 | 860 | 0 | 9.86 | 158 | 81 / 234 | wide, g23, run x 211 |
| 270.4 | 860 | 0 | 9.21 | 160 | 80 / 240 | wide, g04 to P1.B9, run x 270 |
| 369.2 | 860 | 0 | 9.60 | 156 | 79 / 234 | wide, g24, run x 369 |
| 428.2 | 860 | 0 | 9.40 | 156 | 77 / 233 | wide, g22, run x 428 |

### B.Cu

| x | y | angle | width | thr | dark / light | note (kind, group, pads) |
|---|---|---|---|---|---|---|
| 420 | 63.2 | 90 | 2.93 | 152 | 81 / 222 | thin, g06 R9.2-C3.2, run y 63 |
| 480 | 63.0 | 90 | 3.06 | 154 | 77 / 235 | thin, g06, run y 63 |
| 540 | 97.0 | 90 | 3.07 | 156 | 76 / 239 | thin, g10 C3.1-VU002, run y 97 |
| 300 | 110.9 | 90 | 3.98 | 156 | 80 / 230 | thin, g11 VU012-VU066, run y 111 |
| 400 | 111.5 | 90 | 3.17 | 154 | 79 / 228 | thin, g11, run y 111 |
| 148.0 | 190 | 0 | 3.64 | 152 | 73 / 232 | thin, g11, run x 148 |
| 148.0 | 215 | 0 | 3.28 | 152 | 71 / 236 | thin, g11, run x 148 |
| 330 | 119.2 | 90 | 3.66 | 156 | 83 / 231 | thin, g12 VU032-U5.6, run y 120 |
| 250 | 119.0 | 90 | 3.44 | 152 | 76 / 226 | thin, g12, run y 120 |
| 250 | 153.4 | 90 | 3.11 | 152 | 75 / 232 | thin, g13 VU023-U5.7, run y 155 |
| 400 | 183.1 | 90 | 3.15 | 156 | 83 / 231 | thin, g13, run y 182 |
| 370 | 182.8 | 90 | 3.58 | 156 | 83 / 233 | thin, g13, run y 182 |
| 230 | 184.9 | 90 | 3.25 | 154 | 79 / 232 | thin, g14 VU033-U5.3, run y 188 |
| 309.3 | 280 | 0 | 3.46 | 160 | 76 / 247 | thin, g18 VU059-VU051, run x 309 |
| 214.9 | 250 | 0 | 3.45 | 154 | 73 / 237 | thin, g24 VU041-R3.6-VL040, run x 214.5 |
| 400 | 282.2 | 90 | 3.63 | 154 | 77 / 236 | thin, g24, run y 282 |
| 450 | 301.5 | 90 | 3.34 | 158 | 80 / 238 | thin, g24, run y 300-305 |
| 500 | 303.4 | 90 | 3.53 | 158 | 80 / 236 | thin, g24, run y 300-305 |
| 566.9 | 330 | 0 | 3.34 | 158 | 77 / 247 | thin, g24, run x 567 |
| 566.8 | 360 | 0 | 3.28 | 158 | 78 / 244 | thin, g24, run x 567 |
| 627.2 | 470 | 0 | 3.82 | 160 | 83 / 243 | thin, g24, edge run x 627 (near board edge) |
| 600 | 524.6 | 90 | 3.42 | 164 | 85 / 250 | thin, g24, run y 524.5 |
| 586.3 | 320 | 0 | 3.82 | 160 | 81 / 244 | thin, g26 VU055-R3.5, run x 586.4 |
| 586.3 | 480 | 0 | 3.37 | 162 | 79 / 249 | thin, g28 R3.8-VL021, run x 586 |
| 540 | 510.0 | 90 | 2.93 | 164 | 82 / 249 | thin, g28, run y 510 |
| 505.5 | 390 | 0 | 3.50 | 162 | 82 / 239 | thin, g29 VU070-VL031, run x 505.4 |
| 505.4 | 410 | 0 | 3.51 | 160 | 82 / 238 | thin, g29, run x 505.4 |
| 479.6 | 467 | 0 | 3.46 | 160 | 83 / 238 | thin, g29, run x 479.8 |
| 540 | 517.8 | 90 | 3.38 | 166 | 85 / 249 | thin, g29, run y 518 |
| 440 | 325.8 | 90 | 3.07 | 158 | 81 / 237 | thin, g30 VU071-VL029, run y 326 |
| 515.9 | 376 | 0 | 3.59 | 158 | 79 / 238 | thin, g30, run x 516 |
| 527.3 | 430 | 0 | 3.46 | 156 | 79 / 233 | thin, g30, run x 527 |
| 497.7 | 402 | 0 | 3.56 | 160 | 80 / 238 | thin, g31 VL006-R4.2, run x 497.5 |
| 104.5 | 560 | 0 | 3.24 | 158 | 80 / 236 | thin, g37 VL032-U4.2, run x 104.4 |
| 104.2 | 580 | 0 | 3.80 | 158 | 81 / 235 | thin, g37, run x 104.4 |
| 149.1 | 540 | 0 | 3.33 | 160 | 75 / 253 | thin, g37 VL032-R1.2, run x 149 |
| 202.6 | 480 | 0 | 3.44 | 162 | 87 / 243 | thin, g44 VL019-J3.21, run x 202.8 |
| 202.9 | 530 | 0 | 3.69 | 164 | 85 / 244 | thin, g44, run x 202.8 |
| 334.6 | 370 | 0 | 3.56 | 160 | 81 / 243 | thin, g45 VU062-J3.19, run x 334.6 |
| 210.8 | 570 | 0 | 3.73 | 160 | 83 / 236 | thin, g45, run x 210.9 |
| 220.6 | 620 | 0 | 3.55 | 160 | 82 / 238 | thin, g48 J3.20-VL049, run x 220.5 (short run) |
| 441.6 | 600 | 0 | 3.45 | 162 | 85 / 242 | thin, g50 VL038-J3.9, run x 441.6 |
| 380 | 626.8 | 90 | 3.60 | 160 | 82 / 240 | thin, g50, run y 628 |
| 380 | 618.8 | 90 | 3.47 | 162 | 84 / 241 | thin, g51 VL036-J3.15, run y 619 |
| 433.8 | 590 | 0 | 3.68 | 164 | 84 / 244 | thin, g51, run x 433.6 |
| 360 | 473.5 | 90 | 3.47 | 160 | 76 / 251 | thin, g52 VL017-J3.22, run y 474 |
| 330 | 493.5 | 90 | 3.30 | 164 | 75 / 254 | thin, g53 R4.1-J3.18, run y 492.5 |
| 358.0 | 765 | 0 | 3.75 | 166 | 82 / 253 | thin, g65 VL055-VL077, run x 358 |
| 289.9 | 840 | 0 | 3.52 | 160 | 82 / 241 | thin, g69 R5.2-P1.A5, run x 290 |
| 289.8 | 820 | 0 | 3.86 | 160 | 85 / 239 | thin, g69, run x 290 |
| 315.4 | 845 | 0 | 3.77 | 166 | 87 / 248 | thin, g64 VL076-P1.A6, run x 315.5 |
| 323.4 | 845 | 0 | 3.89 | 164 | 81 / 248 | thin, g65 VL077-P1.A7, run x 323.3 |
| 140 | 262.9 | 90 | 7.34 | 162 | 79 / 244 | mid7, g22 C12.2-VL011 (VSSA), band y 259-268 |
| 192.9 | 327.1 | 135 | 7.06 | 160 | 83 / 235 | mid7, g22 diagonal band x-y -134 |
| 202.8 | 337.2 | 135 | 7.50 | 160 | 84 / 236 | mid7, g22 diagonal band x-y -134 |
| 212.9 | 347.1 | 135 | 7.42 | 160 | 84 / 233 | mid7, g22 diagonal band x-y -134 |
| 182.5 | 337.5 | 135 | 6.27 | 158 | 83 / 233 | neck, g01 GND pour band VU057/58 to VL003, x-y -155 |
| 192.4 | 347.6 | 135 | 6.34 | 160 | 84 / 233 | neck, g01 GND band to VL003, x-y -155 |
| 136.5 | 313.5 | 135 | 9.25 | 158 | 79 / 235 | wide, g23 C12.1-VL010 (VDDA), diagonal band x-y -177 |
| 146.3 | 323.7 | 135 | 9.19 | 160 | 81 / 236 | wide, g23, diagonal x-y -177 |
| 161.3 | 338.7 | 135 | 9.18 | 160 | 82 / 236 | wide, g23, diagonal x-y -177 |
| 171.3 | 348.7 | 135 | 9.50 | 162 | 82 / 238 | wide, g23, diagonal x-y -177 |
| 210.3 | 800 | 0 | 9.33 | 162 | 81 / 240 | wide, g70 VL075-P1.A1, run x 210 |
| 210.3 | 830 | 0 | 9.47 | 164 | 86 / 241 | wide, g70, run x 210 |
| 210.4 | 845 | 0 | 9.72 | 162 | 86 / 237 | wide, g70, run x 210 |
| 269.6 | 800 | 0 | 10.49 | 166 | 88 / 244 | xwide, g68 VL078-P1.A4, x 270 at 800: <8 mil below the bend |
| 270.2 | 830 | 0 | 9.60 | 162 | 82 / 242 | wide, g68, run x 270 |
| 269.9 | 845 | 0 | 9.89 | 162 | 84 / 242 | wide, g68, run x 270 |
| 368.6 | 800 | 0 | 9.58 | 166 | 87 / 245 | wide, g66 VL079-P1.A9, run x 368.5 |
| 368.7 | 830 | 0 | 9.23 | 162 | 84 / 240 | wide, g66, run x 368.5 |
| 368.6 | 845 | 0 | 9.58 | 162 | 83 / 240 | wide, g66, run x 368.5 |
| 427.6 | 800 | 0 | 9.56 | 160 | 85 / 233 | wide, g67 VL074-P1.A12, run x 427.7 |
| 427.6 | 815 | 0 | 9.18 | 158 | 84 / 233 | wide, g67, run x 427.7 |
| 428.1 | 845 | 0 | 9.82 | 160 | 85 / 232 | wide, g67, run x 427.7 |
| 269.9 | 815 | 0 | 9.18 | 164 | 85 / 243 | wide, g68, run x 270 |
| 270.3 | 860 | 0 | 10.03 | 166 | 88 / 246 | wide, g68, run x 270 |
| 210.5 | 860 | 0 | 9.96 | 160 | 86 / 236 | wide, g70, run x 210 |
| 368.6 | 860 | 0 | 9.38 | 162 | 82 / 245 | wide, g66, run x 368.5 |
| 427.9 | 860 | 0 | 9.18 | 158 | 82 / 234 | wide, g67, run x 427.7 |

### In2.Cu

| x | y | angle | width | thr | dark / light | note (kind, group, pads) |
|---|---|---|---|---|---|---|
| 534.6 | 150 | 0 | 3.63 | 166 | 111 / 219 | thin, g02 VU002-VL034, run x 534.6 |
| 534.6 | 230 | 0 | 3.86 | 162 | 104 / 219 | thin, g02, run x 534.6 |
| 497.4 | 340 | 0 | 3.80 | 162 | 111 / 213 | thin, g02, run x 497.5 |
| 497.4 | 370 | 0 | 3.82 | 162 | 108 / 215 | thin, g02, run x 497.5 |
| 497.3 | 405 | 0 | 4.18 | 164 | 112 / 215 | thin, g02, run x 497.5 |
| 476.1 | 466.1 | 45 | 4.73 | 164 | 119 / 207 | thin, g02, diagonal x+y 942 (short diagonal, ~8 mil from a via anti-pad) |
| 420 | 489.3 | 90 | 4.01 | 162 | 108 / 216 | thin, g02, run y 489.3 |
| 400 | 489.3 | 90 | 3.77 | 164 | 105 / 222 | thin, g02, run y 489.3 |
| 200 | 66.6 | 90 | 3.61 | 156 | 107 / 203 | thin, g03 VU006-VL033, run y 66.5 |
| 240 | 67.9 | 90 | 4.16 | 156 | 110 / 199 | thin, g03, run y 66.5 |
| 93.1 | 200 | 0 | 4.34 | 162 | 109 / 215 | thin, g03, run x 93 |
| 93.0 | 300 | 0 | 4.08 | 166 | 118 / 215 | thin, g03, run x 93 |
| 93.0 | 420 | 0 | 3.29 | 160 | 110 / 210 | thin, g03, run x 93 |
| 180 | 544.1 | 90 | 3.49 | 160 | 112 / 206 | thin, g03, run y 545 |
| 290 | 519.3 | 90 | 3.77 | 164 | 115 / 210 | thin, g03, run y 519 (to VL033) |
| 183.8 | 220 | 0 | 3.71 | 164 | 111 / 218 | thin, g04 VU009-VL013, run x 183.7 |
| 330 | 312.9 | 90 | 3.91 | 164 | 111 / 219 | thin, g04, run y 312.5 |
| 250 | 150.7 | 90 | 3.82 | 160 | 113 / 205 | thin, g05 VU013-VU028, run y 151 |
| 350 | 150.6 | 90 | 3.37 | 160 | 105 / 213 | thin, g05, run y 151 |
| 136.5 | 180 | 0 | 4.24 | 164 | 118 / 207 | thin, g06 VU014-VL025, run x 136.7 |
| 111.4 | 320 | 0 | 3.86 | 170 | 123 / 218 | thin, g06, run x 111.4 |
| 230 | 410.8 | 90 | 4.39 | 168 | 115 / 221 | thin, g06, run y 410.6 |
| 300 | 426.1 | 90 | 3.50 | 160 | 111 / 209 | thin, g06, run y 426 |
| 400 | 426.1 | 90 | 4.17 | 166 | 122 / 208 | thin, g06, run y 426 |
| 340 | 247.2 | 90 | 3.80 | 162 | 122 / 202 | thin, g07 VU016-VU049, run y 247 |
| 456.9 | 196.9 | 45 | 4.13 | 166 | 120 / 209 | thin, g07, diagonal x+y 654 |
| 556.7 | 300 | 0 | 4.02 | 176 | 132 / 218 | thin, g08 VU017-VL056, run x 557 |
| 557.2 | 420 | 0 | 3.66 | 162 | 109 / 213 | thin, g08, run x 557 |
| 517.3 | 517.3 | 45 | 4.08 | 162 | 109 / 214 | thin, g08, diagonal x+y 1035 |
| 398 | 619.0 | 90 | 4.04 | 164 | 109 / 219 | thin, g08, run y 617 |
| 441.1 | 181.1 | 45 | 4.50 | 166 | 123 / 207 | thin, g09 VU021-VU044, diagonal x+y 623 |
| 153.0 | 212 | 0 | 3.98 | 162 | 115 / 208 | thin, g10 VU022-VL016, run x 153.5 |
| 125.3 | 320 | 0 | 4.07 | 170 | 116 / 222 | thin, g10, run x 125.2 |
| 230 | 373.1 | 90 | 4.14 | 162 | 107 / 216 | thin, g10, run y 373.3 |
| 350 | 405.7 | 90 | 3.58 | 162 | 112 / 211 | thin, g10, run y 405.7 |
| 576.9 | 350 | 0 | 4.41 | 162 | 113 / 211 | thin, g11 VU047-VL058, run x 577.2 |
| 577.7 | 450 | 0 | 3.95 | 168 | 113 / 221 | thin, g11, run x 577.2 |
| 535.2 | 535.2 | 45 | 3.65 | 166 | 113 / 213 | thin, g11, diagonal x+y 1070 |
| 330 | 303.9 | 90 | 4.28 | 164 | 109 / 219 | thin, g12 VU048-VU055, run y 303.5 |
| 430 | 310.2 | 90 | 3.80 | 162 | 117 / 205 | thin, g12, run y 310.4 |
| 477.8 | 297.8 | 45 | 3.47 | 168 | 118 / 218 | thin, g12, diagonal x+y 776 |
| 365 | 295.9 | 90 | 3.88 | 164 | 103 / 224 | thin, g13 VU060-VU035, run y 296 |
| 455 | 248.5 | 90 | 3.80 | 162 | 110 / 214 | thin, g13, run y 250 |
| 403.9 | 283.9 | 45 | 4.00 | 168 | 118 / 217 | thin, g13, diagonal x+y 687 |
| 260 | 456.5 | 90 | 3.75 | 166 | 116 / 215 | thin, g15 VL032-VL024, run y 457 |
| 180.9 | 485.9 | 45 | 3.62 | 156 | 109 / 202 | thin, g15, diagonal x+y 667 |
| 350 | 578.8 | 90 | 4.08 | 162 | 111 / 210 | thin, g16 VL037-VL050, run y 579 |
| 400 | 578.9 | 90 | 3.87 | 166 | 111 / 219 | thin, g16, run y 579 |
| 230.6 | 744.4 | 135 | 5.56 | 164 | 112 / 213 | mid5, g17 VL073-VL078 leg, diagonal x-y -514 |
| 235.6 | 749.4 | 135 | 5.27 | 166 | 113 / 217 | mid5, g17 VL073-VL078 leg |
| 240.6 | 754.4 | 135 | 5.59 | 168 | 116 / 216 | mid5, g17 VL073-VL078 leg |
| 271.2 | 798.8 | 135 | 9.25 | 168 | 115 / 217 | wide, g17 VL078-VL079, diagonal x-y -528 |
| 275.9 | 804.1 | 135 | 9.79 | 168 | 117 / 216 | wide, g17, diagonal x-y -528 |
| 310 | 811.8 | 90 | 9.53 | 166 | 115 / 215 | wide, g17, run y 812 |
| 320 | 812.0 | 90 | 10.09 | 164 | 113 / 211 | wide, g17, run y 812 |
| 330 | 811.9 | 90 | 9.89 | 162 | 115 / 207 | wide, g17, run y 812 |
| 441.6 | 682.6 | 45 | 10.22 | 170 | 114 / 223 | wide, g17 VL079-VL044, diagonal x+y 1124 |
| 471.4 | 652.4 | 45 | 9.80 | 170 | 118 / 224 | wide, g17, diagonal x+y 1124 |

### In3.Cu

| x | y | angle | width | thr | dark / light | note (kind, group, pads) |
|---|---|---|---|---|---|---|
| 152.3 | 200 | 0 | 4.12 | 172 | 119 / 224 | thin, g01 VU013-VL068, run x 152 |
| 152.3 | 250 | 0 | 4.52 | 170 | 114 / 227 | thin, g01, run x 152 |
| 99.8 | 450 | 0 | 4.56 | 170 | 102 / 239 | thin, g01, run x 100 |
| 99.8 | 550 | 0 | 4.38 | 168 | 104 / 232 | thin, g01, run x 100 |
| 99.7 | 600 | 0 | 4.50 | 170 | 106 / 234 | thin, g01, run x 100 |
| 140 | 643.2 | 90 | 4.40 | 172 | 111 / 232 | thin, g01, run y 643 |
| 246.5 | 235 | 0 | 3.96 | 166 | 105 / 225 | thin, g02 VU025-VL001, run x 246.5 |
| 230.8 | 263.8 | 45 | 4.03 | 172 | 113 / 229 | thin, g02, diagonal x+y 494 |
| 600 | 153.9 | 90 | 4.28 | 166 | 111 / 221 | thin, g03 VU012-VL022, run y 154 |
| 625.7 | 250 | 0 | 4.25 | 176 | 128 / 226 | thin, g03, edge run x 626 |
| 625.6 | 300 | 0 | 3.78 | 174 | 124 / 224 | thin, g03, edge run x 626 |
| 625.9 | 400 | 0 | 3.83 | 180 | 139 / 226 | thin, g03, edge run x 626 |
| 614.2 | 280 | 0 | 4.54 | 168 | 111 / 225 | thin, g04 VU037-VL062, run x 614 |
| 614.3 | 380 | 0 | 4.25 | 172 | 118 / 222 | thin, g04, run x 614 |
| 536.3 | 536.3 | 45 | 4.01 | 168 | 107 / 229 | thin, g04, diagonal x+y 1072 |
| 565.1 | 280 | 0 | 4.31 | 172 | 112 / 230 | thin, g05 VU029-VL065, run x 565 |
| 565.1 | 420 | 0 | 4.01 | 172 | 115 / 229 | thin, g05, run x 565 |
| 490.0 | 553.0 | 45 | 4.41 | 166 | 98 / 234 | thin, g05, diagonal x+y 1043 |
| 403 | 627.1 | 90 | 4.44 | 168 | 111 / 222 | thin, g05, run y 627 (short) |
| 476.5 | 272 | 0 | 4.08 | 170 | 105 / 235 | thin, g06 VU036-VL020, run x 476.5 |
| 418.1 | 380 | 0 | 4.37 | 170 | 112 / 227 | thin, g06, run x 418 |
| 418.5 | 410 | 0 | 4.32 | 168 | 108 / 226 | thin, g06, run x 418 |
| 430 | 147.7 | 90 | 4.52 | 166 | 107 / 222 | thin, g07 VU018-VL023, run y 150 |
| 502.3 | 250 | 0 | 3.95 | 168 | 107 / 231 | thin, g07, run x 502 |
| 502.3 | 275 | 0 | 4.15 | 168 | 103 / 231 | thin, g07, run x 502 |
| 464.1 | 324.1 | 45 | 4.51 | 168 | 110 / 227 | thin, g07, diagonal x+y 788 |
| 437.2 | 390 | 0 | 3.96 | 168 | 108 / 230 | thin, g07, run x 437 |
| 437.2 | 420 | 0 | 4.55 | 166 | 106 / 226 | thin, g07, run x 437 |
| 404.2 | 329.2 | 45 | 4.39 | 176 | 115 / 237 | thin, g08 VU054-VL048, diagonal x+y 733 |
| 373.1 | 375 | 0 | 3.75 | 170 | 113 / 223 | thin, g08, run x 373 |
| 373.1 | 405 | 0 | 3.67 | 172 | 112 / 231 | thin, g08, run x 373 |
| 321.5 | 481.5 | 45 | 4.01 | 168 | 101 / 237 | thin, g08, diagonal x+y 803 |
| 249.7 | 585 | 0 | 4.86 | 174 | 115 / 233 | thin, g08, run x 249 |
| 249.1 | 600 | 0 | 3.84 | 174 | 113 / 236 | thin, g08, run x 249 |
| 496.4 | 445 | 0 | 3.95 | 170 | 107 / 232 | thin, g09 VL014-VL027, run x 497 |
| 276.2 | 280 | 0 | 4.36 | 170 | 110 / 232 | thin, g10 VU043-VL019, run x 276 |
| 276.1 | 330 | 0 | 4.41 | 172 | 109 / 236 | thin, g10, run x 276 |
| 297.9 | 380 | 0 | 4.02 | 168 | 112 / 222 | thin, g11 VU069-VL073, run x 298 |
| 252.1 | 444.1 | 45 | 4.38 | 170 | 95 / 250 | thin, g11, diagonal x+y 700 |
| 209.7 | 550 | 0 | 4.78 | 174 | 115 / 231 | thin, g11, run x 209.7 |
| 210.0 | 600 | 0 | 4.55 | 170 | 110 / 229 | thin, g11, run x 209.7 |
| 209.7 | 650 | 0 | 4.34 | 168 | 104 / 229 | thin, g11, run x 209.7 |
| 439.3 | 468 | 0 | 4.25 | 168 | 108 / 227 | thin, g13 VL016-VL049, run x 439 |
| 371.1 | 551.1 | 45 | 4.53 | 170 | 108 / 231 | thin, g13, diagonal x+y 922 |
| 467.9 | 430 | 0 | 4.21 | 166 | 107 / 224 | thin, g14 VL013-VL054, run x 468 |
| 471.6 | 500 | 0 | 4.68 | 166 | 107 / 224 | thin, g14, run x 471.5 |
| 439.9 | 544.9 | 45 | 4.39 | 166 | 98 / 233 | thin, g14, diagonal x+y 985 |
| 323.0 | 380 | 0 | 3.98 | 170 | 110 / 229 | thin, g15 VU053-VL024, run x 323 |
| 322.5 | 420 | 0 | 4.41 | 164 | 103 / 230 | thin, g15, run x 323 |
| 352.9 | 322.9 | 45 | 3.85 | 168 | 108 / 229 | thin, g15, diagonal x+y 676 |
| 260 | 739.1 | 90 | 10.05 | 172 | 106 / 238 | wide, g12 VL075-VL074, run y 739 |
| 300 | 739.0 | 90 | 9.96 | 174 | 107 / 241 | wide, g12, run y 739 |
| 350 | 738.9 | 90 | 9.96 | 174 | 105 / 242 | wide, g12, run y 739 |
| 390 | 739.1 | 90 | 9.96 | 164 | 98 / 228 | wide, g12, run y 739 |


Notes on single spots:
- F.Cu (277.8, 395) reads the D2-D1 link between two balls (D1 spans y 396-413), not the g03 run below D1: listed as
  `link`; the g03 run is measured at y 418-446.
- In2 g17 (VBUS, VL073 -> VL078 -> VL079 -> VL044) is two widths: the first leg from VL073's pad to VL078 (diagonal
  x-y = -514, ~45 mil long) reads 5.3-5.6, everything from VL078 on reads 9.3-10.2 (`in2_g17b.png`; the leg looks
  brownish on the high-zoom crop but reads 212-227 = In2 copper with `level`).
- In2 (476.1, 466.1): the g02 diagonal x+y = 942 is short and passes ~8 mil from an anti-pad: kept, the 4.73 is the
  layer's largest thin reading.
- In3 edge run g03 (x ~626): the laminate between the trace and the board edge reads 139-149 instead of ~104, so Otsu
  rises; with the layer's fixed mid-level `--thr 169` the three spots read 4.30 / 3.82 / 4.08 (Otsu 4.25 / 3.78 /
  3.83). B.Cu g24's edge run (627.2, 470) reads 3.83 with `--thr 160` (Otsu 3.82). Otsu did not fail anywhere
  (no black background inside the 20-mil windows).

### BGA dogbone necks and short pad-to-via links (separate kind, not in the statistics)

Measured at the middle of the ball-edge-to-ring-edge gap, across the ball-to-via line and with the narrowest-cut
search:

| layer | x | y | width (cut angle) | narrowest (angle) | thr | dark / light | kind: between |
|---|---|---|---|---|---|---|---|
| F.Cu | 175.30 | 114.86 | 3.54 (129) | 3.54 (128) | 154 | 82 / 224 | dogbone, U2.A10-VU009 neck (ball-ring gap 3.6) |
| F.Cu | 222.70 | 128.10 | 3.52 (130) | 3.47 (136) | 154 | 79 / 227 | dogbone, U2.B10-VU014 neck (ball-ring gap 4.3) |
| F.Cu | 175.32 | 176.14 | 3.81 (136) | 3.80 (134) | 156 | 83 / 228 | dogbone, U2.A8-VU022 neck (ball-ring gap 5.9) |
| F.Cu | 175.37 | 207.74 | 3.74 (136) | 3.69 (132) | 158 | 82 / 230 | dogbone, U2.A7-VU032 neck (ball-ring gap 5.7) |
| F.Cu | 208.88 | 240.18 | 6.14 (141) | 6.04 (138) | 160 | 85 / 232 | dogbone, U2.B6-VU041 neck (ball-ring gap 1.6) |
| F.Cu | 192.09 | 255.55 | 3.22 (133) | 3.20 (140) | 156 | 79 / 233 | dogbone, U2.A6-VU048 neck (ball-ring gap 7.6) |
| F.Cu | 238.27 | 318.16 | 5.17 (45) | 5.16 (48) | 158 | 78 / 236 | dogbone, U2.C4-VU066 neck (ball-ring gap 5.5) |
| F.Cu | 348.64 | 349.66 | 4.85 (135) | 4.84 (134) | 160 | 86 / 232 | dogbone, U2.F3-VL004 neck (ball-ring gap 5.7) |
| F.Cu | 206.77 | 381.21 | 8.78 (45) | 8.76 (48) | 158 | 84 / 229 | dogbone, U2.B2-VL010 neck (ball-ring gap 5.6) |
| F.Cu | 474.69 | 381.11 | 4.21 (134) | 4.21 (135) | 160 | 77 / 242 | dogbone, U2.K2-VL014 neck (ball-ring gap 5.7) |
| F.Cu | 474.79 | 412.76 | 4.47 (134) | 4.29 (124) | 160 | 72 / 251 | dogbone, U2.K1-VL017 neck (ball-ring gap 6.0) |
| F.Cu | 380.13 | 176.14 | 8.80 (44) | 8.78 (46) | 160 | 83 / 234 | dogbone, U2.G8-VU027 neck (ball-ring gap 6.1) |
| F.Cu | 602.6 | 173.8 | 10.01 (90) | 9.21 (78) | 160 | 87 / 229 | link, L5.3-VU029 (land-ring gap 1.5) |
| F.Cu | 588.5 | 144 | 2.87 (0) | 2.82 (174) | 154 | 83 / 220 | link, L5.4-VU017 neck N (gap ~10) |
| B.Cu | 518 | 290 | 9.28 (90) | 9.21 (84) | 160 | 81 / 238 | link, U5.8-VU064 (land-ring gap ~6) |
| B.Cu | 47.4 | 283 | 15.65 (90) | 14.28 (86) | 160 | 86 / 228 | link, VU056-R25.1 (gap ~1.7) |
| B.Cu | 43.8 | 637 | 7.25 (90) | 7.21 (86) | 162 | 85 / 236 | link, VL053-U4.1 (gap ~6) |
| B.Cu | 412 | 591 | - | 8.13 (118) | 160 | 77 / 244 | link, J3.2-VL043 |

- Thin dogbones read 3.2-3.8 at their middle (A10, B10, A8, A7, A6), flared ones 4.2-5.2 (K2, K1, F3, C4); B6-VU041
  6.0 is all flare (ball-to-ring gap only 1.6). **Two dogbones are wide:** U2.B2-VL010 (VDDA) and U2.G8-VU027 (GND)
  read 8.8 (`f_dogB2.png`). The ring-overlapping necks (H9-VU018, H7-VU045, G5-VU061, G3-VU071, K5-VU063) have no
  neck to measure.
- Links: L5.4-VU017 is a real thin neck (2.8 at its waist, `f_L54.png`); L5.3-VU029 (gap 1.5) is all flare;
  B.Cu U5.8-VU064 (+2V8) 9.2, J3.2-VL043 (GND) 8.1, VL053-U4.1 (BUCK_SW) 7.2; VU056-R25.1 is merged copper (14-15.6),
  not a trace.

## 2. Noise of one reading

Five spots per layer: the same cut 1.5 mil before / after the spot along the run, then at the spot with a fixed
threshold at the layer's mid-level (F 159, B 160, In2 163, In3 169 = (dark + light) / 2 of the printed levels) and
with that threshold -25 / +25.

| layer | spot (x, y, angle) | kind / group | -1.5 along | at spot (Otsu) | +1.5 along | fixed mid thr | thr -25 | thr +25 |
|---|---|---|---|---|---|---|---|---|
| F.Cu | (310.00, 359.10, 90) | thin g07 | 3.44 | 3.36 (thr 158) | 3.33 | 3.33 (thr 159) | 3.78 (thr 134) | 2.88 (thr 184) |
| F.Cu | (99.60, 428.00, 0) | thin g08 | 3.62 | 3.63 (thr 160) | 3.75 | 3.64 (thr 159) | 3.90 (thr 134) | 3.45 (thr 184) |
| F.Cu | (490.80, 150.00, 0) | thin g32 | 3.81 | 3.57 (thr 156) | 3.25 | 3.55 (thr 159) | 3.81 (thr 134) | 3.32 (thr 184) |
| F.Cu | (228.90, 690.00, 0) | wide g04 | 9.94 | 9.95 (thr 164) | 9.56 | 9.98 (thr 159) | 10.18 (thr 134) | 9.81 (thr 184) |
| F.Cu | (277.70, 425.00, 0) | mid7 g03 | 6.93 | 7.49 (thr 164) | 7.75 | 7.52 (thr 159) | 7.69 (thr 134) | 7.37 (thr 184) |
| B.Cu | (586.30, 320.00, 0) | thin g26 | 3.38 | 3.82 (thr 160) | 3.55 | 3.81 (thr 160) | 4.09 (thr 135) | 3.57 (thr 185) |
| B.Cu | (300.00, 110.90, 90) | thin g11 | 3.82 | 3.98 (thr 156) | 3.72 | 3.95 (thr 160) | 4.14 (thr 135) | 3.73 (thr 185) |
| B.Cu | (540.00, 517.80, 90) | thin g29 | 3.50 | 3.38 (thr 166) | 3.46 | 3.42 (thr 160) | 3.66 (thr 135) | 3.25 (thr 185) |
| B.Cu | (368.70, 830.00, 0) | wide g66 | 9.54 | 9.23 (thr 162) | 9.24 | 9.24 (thr 160) | 9.41 (thr 135) | 9.06 (thr 185) |
| B.Cu | (202.80, 337.20, 135) | mid7 g22 | 7.47 | 7.50 (thr 160) | 7.78 | 7.51 (thr 160) | 7.65 (thr 135) | 7.37 (thr 185) |
| In2.Cu | (534.60, 150.00, 0) | thin g02 | 3.86 | 3.63 (thr 166) | 4.02 | 3.65 (thr 163) | 3.87 (thr 138) | 3.47 (thr 188) |
| In2.Cu | (93.00, 300.00, 0) | thin g03 | 3.86 | 4.08 (thr 166) | 3.90 | 4.11 (thr 163) | 4.34 (thr 138) | 3.89 (thr 188) |
| In2.Cu | (350.00, 578.80, 90) | thin g16 | 3.68 | 4.08 (thr 162) | 4.25 | 4.07 (thr 163) | 4.30 (thr 138) | 3.90 (thr 188) |
| In2.Cu | (320.00, 812.00, 90) | wide g17 | 10.07 | 10.09 (thr 164) | 9.66 | 10.09 (thr 163) | 10.32 (thr 138) | 5.61 (thr 188) |
| In2.Cu | (235.60, 749.40, 135) | mid5 g17 leg | 5.49 | 5.27 (thr 166) | 5.54 | 5.32 (thr 163) | 5.61 (thr 138) | 4.89 (thr 188) |
| In3.Cu | (99.80, 450.00, 0) | thin g01 | 4.53 | 4.56 (thr 170) | 4.77 | 4.58 (thr 169) | 4.99 (thr 144) | 4.20 (thr 194) |
| In3.Cu | (565.10, 280.00, 0) | thin g05 | 4.36 | 4.31 (thr 172) | 4.26 | 4.34 (thr 169) | 4.90 (thr 144) | 4.06 (thr 194) |
| In3.Cu | (418.10, 380.00, 0) | thin g06 | 4.34 | 4.37 (thr 170) | 4.29 | 4.38 (thr 169) | 4.59 (thr 144) | 4.22 (thr 194) |
| In3.Cu | (300.00, 739.00, 90) | wide g12 | 10.09 | 9.96 (thr 174) | 9.60 | 10.04 (thr 169) | 10.48 (thr 144) | 9.42 (thr 194) |
| In3.Cu | (371.10, 551.10, 45) | thin g13 diag | 4.41 | 4.53 (thr 170) | 4.01 | 4.54 (thr 169) | 4.75 (thr 144) | 4.32 (thr 194) |

- **Along the run (+-1.5 mil):** sd of the three readings 0.04-0.29 per spot (one 0.42: F.Cu g03 at 423.5 reads 6.93),
  pooled rms **0.20 mil**. This matches the spread inside each class (thin sd 0.25-0.30 per layer), so most of the
  class spread is reading noise; trace-to-trace differences are at most ~0.2.
- **Fixed mid-level threshold vs Otsu:** differences <= 0.08 everywhere (Otsu sits at the mid-level on these
  windows).
- **Threshold +-25 grey levels:** 25 lower reads thin +0.19..+0.56, mid / wide +0.14..+0.44; 25 higher reads thin
  -0.17..-0.45, mid / wide -0.14..-0.62 (In2's g17 at thr 188 splits on a scratch: 5.61). The reading depends on
  the threshold at this level; all tables use the 50 % point, which is what the offsets below calibrate.

## 3. Smallest gaps

`width --dark --len 10` at the gap middle; "narrowest" = the same point without `--angle`. Typical channels are
included for comparison.

| layer | x | y | angle | gap | narrowest (angle) | thr | dark / light | kind: between |
|---|---|---|---|---|---|---|---|---|
| F.Cu | 577.5 | 215 | 0 | 3.37 | 3.36 (5) | 156 | 87 / 224 | trace-pad: g106 trace (J3_3) - L5.1 land (J3_1) |
| F.Cu | 310 | 362.6 | 90 | 3.69 | 3.58 (94) | 160 | 88 / 232 | trace-pad: g07 trace y359 - U2.E2 ball |
| F.Cu | 361.7 | 405 | 0 | 3.93 | 3.92 (178) | 158 | 82 / 232 | trace-pad: g12 trace x357.8 - U2.G1 ball |
| F.Cu | 440 | 79.1 | 90 | 4.09 | 4.09 (88) | 162 | 89 / 241 | trace-trace: g30 (y75) - g31 (y83) |
| F.Cu | 288.5 | 213 | 0 | 4.25 | 4.18 (174) | 162 | 90 / 234 | trace-pad: g33 trace x292.5 - U2.D7 ball |
| F.Cu | 288.8 | 118 | 0 | 4.39 | 4.34 (175) | 158 | 86 / 232 | trace-pad: g34 trace x292.5 - U2.D10 ball |
| F.Cu | 569.8 | 215 | 0 | 4.36 | 4.35 (1) | 156 | 82 / 226 | trace-pour: g106 trace - L5 centre band (g01) |
| F.Cu | 284.7 | 650 | 0 | 4.40 | 4.29 (162) | 162 | 76 / 251 | trace-trace: g15 - g16 |
| F.Cu | 304.9 | 440 | 0 | 4.45 | 4.44 (175) | 162 | 79 / 248 | trace-trace: g10 - g11 |
| F.Cu | 80 | 400 | 90 | 4.18 | 4.17 (93) | 164 | 93 / 232 | trace-pad: g08 trace y404.6 - X1.2 land |
| F.Cu | 414.2 | 250 | 0 | 4.86 | 4.74 (11) | 158 | 78 / 238 | trace-pad: g26 trace x418.3 - U2.H6 ball |
| F.Cu | 328.5 | 718 | 0 | 7.65 | 7.41 (169) | 162 | 83 / 238 | pad-pour: U7.4 land - g01 pour |
| F.Cu | 300 | 762.3 | 90 | 6.26 | 4.66 (39) | 164 | 81 / 252 | trace-trace: g21 (y757) - g20 (y767) |
| F.Cu | 528 | 448.2 | 90 | 6.36 | 5.72 (76) | 160 | 86 / 237 | J1.1/VL021 band - g01 pour finger below |
| F.Cu | 520.1 | 230.6 | 90 | 4.84 | 4.77 (78) | 160 | 83 / 234 | trace-via: g32 trace y234.8 - VU038 ring (GND) |
| B.Cu | 270 | 299.8 | 90 | 3.45 | 3.45 (90) | 158 | 86 / 230 | trace-pad: g18 trace y303.6 - U5.1 land |
| B.Cu | 500 | 299.7 | 90 | 3.78 | 3.78 (89) | 160 | 81 / 237 | trace-pad: g24 trace y303.4 - U5.8 land |
| B.Cu | 623 | 448 | 0 | 4.01 | 3.99 (4) | 164 | 85 / 244 | trace-via: VL022 ring - g24 edge trace x627 |
| B.Cu | 400 | 115.2 | 90 | 4.30 | 4.27 (97) | 154 | 79 / 228 | trace-trace: g11 (y111) - g12 (y119) |
| B.Cu | 300 | 115.0 | 90 | 4.16 | 4.16 (90) | 156 | 80 / 231 | trace-trace: g11 - g12 |
| B.Cu | 501.6 | 390 | 0 | 4.32 | 4.32 (0) | 160 | 82 / 238 | trace-trace: g31 (x497.7) - g29 (x505.5) |
| B.Cu | 437.6 | 590 | 0 | 4.14 | 4.14 (0) | 162 | 83 / 244 | trace-trace: g51 (x433.8) - g50 (x441.6) |
| B.Cu | 206.8 | 570 | 0 | 4.29 | 4.29 (2) | 160 | 84 / 236 | trace-trace: g44 (x202.9) - g45 (x210.8) |
| B.Cu | 319.4 | 845 | 0 | 4.24 | 3.97 (158) | 164 | 84 / 249 | trace-trace: g64 (x315.4) - g65 (x323.4) |
| B.Cu | 540 | 513.8 | 90 | 4.70 | 4.70 (91) | 164 | 84 / 249 | trace-trace: g28 (y510) - g29 (y518) |
| B.Cu | 380 | 622.8 | 90 | 4.55 | 4.53 (81) | 162 | 83 / 241 | trace-trace: g51 (y619) - g50 (y627) |
| B.Cu | 265.5 | 177.9 | 45 | 4.48 | 4.47 (46) | 158 | 78 / 233 | via-pad: VU025 ring - U5.3 land corner |
| B.Cu | 248.6 | 714 | 90 | 8.14 | 7.79 (108) | 162 | 89 / 236 | pad-pour: J3.21 land - g01 pour under J3 |
| In2.Cu | 530.6 | 220 | 0 | 4.12 | 4.05 (170) | 160 | 101 / 221 | trace-pour: g02 trace x534.6 - VU038 island |
| In2.Cu | 530.3 | 215 | 0 | 4.81 | 4.73 (167) | 160 | 99 / 217 | trace-pour: g02 trace - VU038 island |
| In2.Cu | 365 | 299.9 | 90 | 4.15 | 4.15 (89) | 164 | 105 / 223 | trace-trace: g13 (y296) - g12 (y303.5) |
| In2.Cu | 365 | 291.7 | 90 | 4.54 | 4.54 (88) | 164 | 103 / 225 | trace-pour: g13 - g18 island above |
| In2.Cu | 330 | 308.5 | 90 | 4.92 | 4.88 (86) | 164 | 109 / 219 | trace-trace: g12 (y303.9) - g04 (y312.9) |
| In2.Cu | 504.6 | 126.5 | 90 | 4.69 | 4.64 (97) | 162 | 106 / 221 | trace-pad: g09 trace y121.5 - VU016 pad |
| In2.Cu | 290.5 | 462.2 | 90 | 6.19 | 6.05 (86) | 168 | 119 / 215 | trace-pour: g15 trace - g21 pour (user's point 290.5,468.2) |
| In2.Cu | 474 | 539.9 | 90 | 7.63 | 6.95 (136) | 164 | 113 / 211 | trace-pour: g16 - g01 strip tip below VL037 |
| In2.Cu | 420 | 484.0 | 90 | 6.62 | 6.62 (90) | 166 | 107 / 222 | trace-pour: g02 y489 channel (typical) |
| In2.Cu | 87.6 | 300 | 0 | 6.83 | 6.81 (176) | 168 | 115 / 220 | trace-pour: g03 x93 channel left (typical) |
| In3.Cu | 498.1 | 210 | 0 | 3.20 | 3.20 (0) | 168 | 104 / 237 | trace-pad: g07 trace x502 - VU036 pad |
| In3.Cu | 498.1 | 206 | 0 | 3.95 | 3.77 (158) | 168 | 106 / 234 | trace-pad: g07 trace - VU036 pad |
| In3.Cu | 218 | 729.3 | 90 | 2.60 | 2.35 (74) | 172 | 108 / 234 | pad-trace: VL073 pad (VBUS) - g12 wide trace (USB_GND_CONN) |
| In3.Cu | 377.5 | 390 | 0 | 3.23 | 3.19 (172) | 172 | 110 / 232 | trace-pour: g08 trace x373 - g18 pour |
| In3.Cu | 272.1 | 330 | 0 | 3.66 | 3.58 (12) | 172 | 105 / 237 | trace-pour: g10 trace x276 - GND pour around VU067 (W) |
| In3.Cu | 296 | 621.3 | 90 | 3.26 | 3.25 (86) | 172 | 105 / 248 | trace-trace: g13 - g08 |
| In3.Cu | 285 | 621.2 | 90 | 3.71 | 3.65 (96) | 172 | 105 / 242 | trace-trace: g13 - g08 |
| In3.Cu | 266.3 | 627.2 | 90 | 3.86 | 3.77 (82) | 170 | 104 / 238 | pad-trace: VL049 pad - g08 trace below |
| In3.Cu | 205.3 | 690 | 0 | 4.31 | 4.29 (4) | 170 | 105 / 233 | trace-pour: g11 x209.7 - pour W |
| In3.Cu | 609.4 | 330 | 0 | 5.29 | 5.07 (166) | 172 | 112 / 230 | trace-pour: g04 x614 - g17 island W |
| In3.Cu | 94.3 | 450 | 0 | 6.38 | 6.31 (171) | 174 | 101 / 247 | trace-pour: g01 x100 channel (typical) |

Smallest gaps per layer (raw, the smaller of the two readings):
- **F.Cu:** trace-pad **3.36** (g106 J3_3 trace - L5.1 land J3_1, (577.5, 215), `f_g106.png`), 3.58 (g07 - U2.E2),
  3.92 (g12 - U2.G1), 4.17-4.34 (g08 - X1.2, g33 - U2.D7, g34 - U2.D10); trace-trace **4.09** (g30 - g31), 4.29-4.44
  (g15 - g16, g10 - g11); trace-pour 4.35; trace-via 4.77 (g32 - VU038 ring); pad-pour 7.41 (U7.4).
- **B.Cu:** trace-pad **3.45** (g18 - U5.1), 3.78 (g24 - U5.8); trace-trace **3.97** (g64 - g65), 4.14-4.70
  (six more pairs); trace-via 3.99 (VL022 ring - g24 edge trace); via-pad 4.47 (VU025 - U5.3); pad-pour 7.79 (J3.21).
- **In2:** trace-pour **4.05** (g02 - VU038 island); trace-trace **4.15** (g13 - g12); trace-pad 4.64 (g09 - VU016
  pad); ordinary trace-pour channels 6.6-6.8; the user's point (290.5, 468.2): 6.05-6.19, clean.
- **In3:** pad-trace **2.35** (VL073 pad, VBUS - g12 wide trace, USB_GND_CONN, (218, 729.3), `in3_vl073.png`);
  trace-pour 3.19 (g08 - g18 pour), 3.58 (g10 - GND pour at VU067); trace-pad 3.20 (g07 - VU036 pad, the reader's
  3.3-3.8 doubt spot); trace-trace **3.25** (g13 - g08, (296, 621.3)); ordinary channels 6.3.
- From the circle fits (pour clearance rings, raw): In2 pad-to-pour (32.68 - 18.62) / 2 = 7.03, In3 6.74; In1 / In4
  anti-pad ring around the barrel 7.45 / 7.52; In1 / In4 relief gap (radial) 7.7 / 8.2.
- Gaps are dark features: they read narrower by the same amount copper reads wider, i.e. design gap = raw - offset
  (offsets below): F / B unchanged, In2 +0.4 (min 4.45 / 4.55), In3 +0.7 (min 3.05, then 3.9-3.95).

## 4. Calibration on the via artwork

Edges (circle fits from inside the hole): **hole** = first dark->light edge (3-8); **outer ring** (F / B) = the
light->dark edge 13-19; inner **pad** = light->dark 15-22 (the pad's outer edge; the artwork, centred on the drawn via;
the hole sits ~3.4 mil to its right, inside the pad); **clearance outer** = the dark->light edge 26-40 around a pad
(rmax 22; only where trace channels leave enough of the ring: 13 / 14 of the pad vias); **anti-pad** = dark->light
20-30 around an unconnected via (artwork, centred on the drawn via); **barrel** = light->dark 7-11.5 around the
hole of an unconnected via (the drilled wall, centred on the hole); **relief inner / outer** (In1 / In4, joined vias)
= the inner (light->dark) and outer (dark->light) edges of the four lens gaps N / E / S / W (the spokes are on the
diagonals; the robust fit drops the spoke rays). Per-via values: `work\D\views\wsd\data\c_*.tsv`, `cp_*.tsv`.

| layer | kind | n | mean | sd | median | min | max |
|---|---|---|---|---|---|---|---|
| F.Cu | outer ring d | 116 | 15.85 | 0.22 | 15.83 | 15.41 | 16.40 |
| F.Cu | hole d | 134 | 5.54 | 0.41 | 5.58 | 4.61 | 6.54 |
| B.Cu | outer ring d | 114 | 15.78 | 0.25 | 15.80 | 14.76 | 16.50 |
| B.Cu | hole d | 140 | 5.95 | 0.37 | 5.97 | 4.72 | 6.83 |
| In2.Cu | pad d (trace vias) | 24 | 18.52 | 0.42 | 18.62 | 17.27 | 18.97 |
| In2.Cu | clearance outer d around pads | 13 | 32.54 | 0.69 | 32.68 | 30.43 | 33.09 |
| In2.Cu | anti-pad d (unconnected, in pour) | 50 | 25.09 | 0.22 | 25.11 | 24.46 | 25.61 |
| In2.Cu | barrel d (unconnected) | 67 | 8.93 | 0.13 | 8.91 | 8.54 | 9.35 |
| In2.Cu | hole d | 127 | 5.04 | 0.24 | 5.06 | 3.87 | 5.58 |
| In3.Cu | pad d (trace vias) | 26 | 18.96 | 0.20 | 18.95 | 18.48 | 19.40 |
| In3.Cu | clearance outer d around pads | 14 | 32.17 | 0.68 | 32.43 | 30.52 | 32.61 |
| In3.Cu | anti-pad d (unconnected, in pour) | 66 | 24.73 | 0.21 | 24.72 | 24.18 | 25.17 |
| In3.Cu | barrel d (unconnected) | 79 | 9.18 | 0.22 | 9.17 | 8.73 | 9.73 |
| In3.Cu | hole d | 126 | 4.85 | 0.26 | 4.87 | 4.03 | 5.54 |
| In1.Cu | anti-pad d (isolated) | 86 | 23.66 | 0.34 | 23.72 | 22.06 | 24.23 |
| In1.Cu | barrel d (isolated) | 90 | 8.86 | 0.30 | 8.83 | 8.23 | 10.05 |
| In1.Cu | relief inner d (joined) | 14 | 24.14 | 0.25 | 24.15 | 23.54 | 24.51 |
| In1.Cu | relief outer d (joined) | 15 | 39.31 | 0.71 | 39.52 | 38.12 | 40.19 |
| In1.Cu | spoke width (6 vias x 4) | 24 | 7.86 | 0.44 | 7.86 | 6.67 | 8.89 |
| In1.Cu | hole d | 112 | 4.60 | 0.44 | 4.73 | 3.32 | 5.31 |
| In4.Cu | anti-pad d (isolated) | 108 | 24.05 | 0.25 | 24.05 | 23.22 | 24.54 |
| In4.Cu | barrel d (isolated) | 124 | 9.03 | 0.12 | 9.02 | 8.81 | 9.51 |
| In4.Cu | relief inner d (joined) | 17 | 23.80 | 0.16 | 23.78 | 23.56 | 24.19 |
| In4.Cu | relief outer d (joined) | 17 | 40.06 | 0.32 | 40.16 | 39.55 | 40.65 |
| In4.Cu | spoke width (6 vias x 4) | 24 | 7.54 | 1.10 | 7.69 | 3.93 | 9.03 |
| In4.Cu | hole d | 130 | 4.83 | 0.23 | 4.86 | 3.35 | 5.46 |

Low In2 pads: VU035 17.27 and VU059 17.34 (VU059's hole reads light / filled, its fit is poor); the rest 18.2-19.0.
In4 spokes 3.93 / 4.99 are spokes running into a neighbour's anti-pad (VU011 SW, VL045 NW); without them median 7.7.
The In1 / In4 joined vias have a plane-side "pad" of d ~24 (= the isolated anti-pad size) inside a relief annulus to
d ~39.5-40 with ~7.8-wide diagonal spokes (`in1_vu001.png`): for step 6.

### What one physical size read on several layers shows

1. **F.Cu vs B.Cu** (same ring artwork): 15.83 vs 15.80 (medians; means 15.85 / 15.78): the two faces read the same
   within 0.05. Against the decided ring 15.82: offset F -0.01, B +0.02, i.e. **0 on both**. (Their holes read 5.58 vs
   5.97 although the rings agree: the plated hole is not a clean reference between the faces; tented / partly filled
   hole mouths are the likely reason.)
2. **In2 vs In3** (the same via artwork on both signal layers): In3 reads copper wider by pad +0.33, anti-pad
   (dark) +0.39, pad-clearance ring width +0.29, barrel +0.26, hole (dark) +0.19: **In3 = In2 + 0.3** (+-0.07). An
   offset-free check agrees: (pad + clearance outer) / 2 = 25.65 on In2, 25.69 on In3 (the same artwork), and
   (barrel + hole) / 2 = 6.99 / 7.02 (the same hole).
3. **Inner vs outer** (no via artwork is common: the outer ring and the inner pad are different pads). Two
   independent comparisons, same sign:
   - the plated hole, the only feature visible on all six layers: outer 5.58 / 5.97 (mean 5.77), inner 5.06 (In2),
     4.87 (In3), 4.86 (In4), 4.73 (In1): inner layers read copper wider by **+0.7 (In2) / +0.9 (In3)** (+-0.2, the
     F / B hole disagreement);
   - the trace classes, if a class has one design width on every layer (usual): thin In2 - outer +0.42, In3 +0.75;
     wide In2 +0.39, In3 +0.57: **+0.4 (In2) / +0.65 (In3)**, and their difference (0.3) is exactly what the via
     artwork gives for In3 - In2.
   Taking the traces' values (they agree with the via-artwork difference and give one value per class on all four
   layers): **offsets (design = raw + offset): F.Cu 0, B.Cu 0, In2 -0.4, In3 -0.7** (the holes would say -0.7 / -0.9;
   the difference only matters for the inner pad size, see below). The planes, for completeness: (barrel - hole)
   relative to In2 gives In1 +0.13, In4 +0.15 (i.e. ~-0.5); the anti-pad vs relief-inner pair (same size) says In1
   reads 0.34 wider than In4. Not needed for routing.
4. **Inner pads are really larger, not only read larger.** Raw 18.62 (In2) / 18.95 (In3) against the outer 15.82:
   +2.8 / +3.1. Corrected with the offsets above: **18.22 / 18.25** (one value on both layers, which also confirms
   the In3 - In2 offset); with the hole-based offsets 17.92 / 18.05. To make them equal to 15.82, the inner layers
   would have to read copper ~3 mil wider than the outer ones; both inner-vs-outer comparisons (plated holes, trace
   classes) put the difference at 0.4-0.9. So D's inner via pads are a different, larger pad: ~18.2 (+-0.2).
   The same offsets bring the rest of the inner via artwork together too: isolated anti-pad 25.5 (In2) / 25.4 (In3),
   pad clearance outer 33.1 / 33.1, pour-to-pad clearance 7.43 / 7.44, barrel 8.5 / 8.5, ordinary trace-to-pour
   channels 7.0-7.2 / 7.0.

## 5. Summary

Raw widths per layer (mean +- sd, range, n; spots < 8 mil from a bend and the special kinds excluded):

| layer | thin | mid | wide | offset | corrected thin / mid / wide |
|---|---|---|---|---|---|
| F.Cu | 3.52 +- 0.27 (3.01-3.99, 49) | 7.44 +- 0.13 (7.21-7.61, 11) | 9.34 +- 0.30 (8.73-9.95, 22) | 0 (ring -0.01) | 3.52 / 7.44 / 9.34 |
| B.Cu | 3.47 +- 0.25 (2.93-3.98, 52) | 7.33 +- 0.19 (7.06-7.50, 4) | 9.49 +- 0.28 (9.18-10.03, 20) | 0 (ring +0.02) | 3.47 / 7.33 / 9.49 |
| In2.Cu | 3.92 +- 0.30 (3.29-4.73, 48) | 5.47 (5.27-5.59, 3: g17 leg) | 9.80 +- 0.33 (9.25-10.22, 7) | -0.4 | 3.52 / (5.07) / 9.40 |
| In3.Cu | 4.25 +- 0.28 (3.67-4.86, 50) | none | 9.98 +- 0.04 (9.96-10.05, 4) | -0.7 | 3.55 / - / 9.28 |

- **thin**: every signal trace on all four layers; no sub-groups beyond noise (per-trace means F 3.1-3.9, B 3.0-3.8,
  In2 3.6-4.0 (one single diagonal spot 4.5), In3 4.0-4.4; F.Cu's traces between the BGA balls average ~3.4 vs ~3.6
  outside: within one reading's noise).
- **mid (~7.4 raw)** on the outer layers only, four traces with >= 3 spots each: F.Cu **g03** U2.D1-C4.2
  (USB0_VDDA3V3, 7.28-7.61, n 5), F.Cu **g06** VL072-FB1.1 (VIN, 7.21-7.47, n 3), F.Cu **g04's band** FB1.2-U3.1
  at y 585 (7.31-7.59, n 3), B.Cu **g22** C12.2-VL011 (VSSA, band y 263 + diagonal x-y -134, 7.06-7.50, n 4).
- **wide (~9.3-10 raw)**: F.Cu g04 (VBUS: trunk x 229 9.58-9.95, diagonal to VL078 9.36, x 270 to P1.B9 9.13-9.44),
  g22 / g23 / g24 (finger feeds, 8.73-9.86); B.Cu g23 (VDDA diagonal band, 9.18-9.50), g66 / g67 / g68 / g70 (finger
  feeds, 9.18-10.03); In2 g17 from VL078 on (9.25-10.22); In3 g12 VL075-VL074 (9.96-10.05). F.Cu's finger feeds
  (mean 9.25) read ~0.35 narrower than B.Cu's (9.55) and than F.Cu's own g04 trunk (9.7); one reading's noise is 0.2,
  so this is either a real 9.2 / 9.7 split or photo variation near the tongue: one wide class covers both (sd 0.3).
- **Between thin and mid / mid and wide:** In2 g17's first leg VL073 -> VL078 (5.27-5.59, n 3); B.Cu's GND pour band
  VU057/VU058 -> VL003 (6.27 / 6.34: a pour neck, zones); F.Cu U7 short runs g20 / g21 4.1-4.4 (< 8 mil from bends,
  thin with flare); nothing between 7.6 and 8.7.
- **Not plain traces:** F.Cu g17 band x 346-356 at U3.5 / VL041 (9.44, pour-like), the D2-D1 link (7.55), B.Cu
  VU056-R25.1 (merged copper); dogbones / links in section 1.
- **Offsets** (design = raw + offset): F.Cu **0**, B.Cu **0**, In2 **-0.4**, In3 **-0.7** (In3 - In2 = 0.3 from the
  via artwork; inner vs outer from the traces, the plated holes say 0.3 more; section 4). Gaps and other dark features:
  design = raw - offset.

## 6. Proposal (the orchestrator decides)

1. **Width classes for D** (design widths; raw = design - offset):
   - **thin `w: 3.5`** - every signal trace (raw F / B <= ~4.3, In2 <= ~4.8, In3 <= ~5.1).
   - **mid `w: 7.4`** - F.Cu g03 (U2.D1-C4.2), g06 (VL072-FB1.1), g04's band FB1.2-U3.1; B.Cu g22 (C12.2-VL011).
     (Means 7.49 / 7.37 / 7.44 / 7.33: one class fits all four; or the same value as four own widths.)
   - **wide `w: 9.4`** - F.Cu g04, g22, g23, g24; B.Cu g23, g66, g67, g68, g70; In2 g17 from VL078 to VL044; In3 g12.
     (Corrected means 9.34 / 9.49 / 9.40 / 9.28.)
   - **own width:** In2 g17's leg VL073 -> VL078 **`w: 5.1`** (raw 5.47, n 3). Nothing else needs one.
   - Dogbones / links by A's rule (narrowest raw): thin necks 2.8-5.2 (incl. L5.4-VU017 2.8, B6-VU041 6.0 = all flare,
     thin like its neighbours); **wide dogbones U2.B2-VL010 (VDDA) and U2.G8-VU027 (GND) 8.8**; links U5.8-VU064 9.2,
     J3.2-VL043 8.1 -> wide; VL053-U4.1 7.2 -> mid; L5.3-VU029 all flare (land-ring gap 1.5).
   - For information: 3.5 / 7.4 / 9.4 mil = 0.089 / 0.188 / 0.239 mm (0.09 / 0.19 / 0.24 mm would be 3.54 / 7.48 /
     9.45); the ring 15.82 = 0.402 mm. Not decisive (round half-mils fit as well).
2. **Per-layer offsets:** F.Cu 0, B.Cu 0, In2 -0.4, In3 -0.7.
3. **Inner via pad: one size for In2 + In3, `18.2`** (corrected 18.22 / 18.25 from raw medians 18.62 / 18.95; with the
   hole-based offsets 17.9 / 18.05). One value because both layers carry the same via artwork (offset-free check
   25.65 / 25.69, corrected anti-pads 25.5 / 25.4, clearances 33.1 / 33.1). It is a real, larger pad (+2.4 over the
   outer 15.82), not a reading effect.
4. **Board A's classes do not fit D:** A's thin 3 is 0.5 below D's corrected thin mean on every layer (2.5 x the sd
   of one reading, far beyond the noise of a ~50-spot mean); A's wide 8.5 is 0.9 below D's 9.4 (D's raw wide never
   reads below 8.7); D has a mid class (7.4) that A handled as own widths (A's VBUS 6.5-7.2, VSSA ~6.8). A's method
   (design = raw + layer offset, offsets from the via artwork) does fit; D's offsets are F 0 / B 0 / In2 -0.4 / In3 -0.7.
5. **Clearance (for the rules):** the original runs much tighter than 5 mil: smallest raw gaps F.Cu 3.36 (trace-pad) /
   4.09 (trace-trace), B.Cu 3.45 / 3.97, In2 4.05 / 4.15 (corrected 4.45 / 4.55), In3 2.35 (VL073 pad - g12) then
   3.19-3.25 (corrected 3.05, then 3.9-3.95). A 5-mil DRC clearance would flag many of D's track pairs.

## Unexpected / doubtful

- In2 g17 (VBUS) changes width at VL078: 5.5 raw from VL073, 10 after (`in2_g17b.png`).
- In3 VL073's pad (VBUS) comes within 2.35-2.60 raw (~3.0 corrected) of the g12 wide trace (USB_GND_CONN) at (218,
  729): the tightest gap on the board (`in3_vl073.png`).
- Two wide BGA dogbones (B2-VL010 VDDA, G8-VU027 GND, 8.8 raw) among the thin ones.
- F.Cu holes read 0.4 smaller than B.Cu holes although the rings agree: the outer holes are not a clean reference.
- In1 / In4 joined vias: the relief's inner "pad" is d ~24 (the size of the isolated anti-pad), not the via ring;
  relief outer ~39.5-40, spokes ~7.8 on the diagonals (for step 6).
- F.Cu finger feeds (9.2) vs B.Cu finger feeds and F.Cu's g04 trunk (9.6-9.7): either a 9.2 / 9.7 split or photo
  variation; kept as one wide class.
