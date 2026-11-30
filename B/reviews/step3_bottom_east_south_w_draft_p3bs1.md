# Board B step 3: drafter p3bs1 (bottom east-south-west, 2026-11-30)

Opus; ~285k tokens, 101 tool calls. The drafter's final report, saved by the orchestrator. `B/decisions/parts/bottom_east_south_w.yaml`
(7 parts: L3, R3, C10, C9, C8, C6, J1); private build `--work p3bs1 --drc`: no PROBLEM lines, readback 0, DRC 17
(U3's lands). Footprints `QFN8_2.5x1.2_P0.5_bs1`, `RARRAY4_P0.4_bs1`, `PADS2x5_P50_24.8x17.75_bs1`. B.Cu raw
(measure.py cut, Otsu 138-153, or edgeline 150); helpers `work/B/p3bs1/`; checks `work/B/views/p3bs1/` (chk_l3,
chk_r3, chk_caps, chk_j1).

## Land types

| Name | Used by | C's candidate | B measured | Verdict |
|---|---|---|---|---|
| QFN8_2.5x1.2_P0.5_bs1 | L3 | QFN8_2.5x1.2_P0.5_BE | rows 187.29 / 207.05 / 226.65 / 246.48: exact 0.5 mm (rms 0.06; C's 19/20/20 rms 0.27); bars 7.65 tall (row means 7.78 / 7.75 / 7.38 / 7.84); one inner gap 17.27 for all bars (C 16.54 corner / 18.1 middle); bars ~23.5 long, outer ends +-32.15 (ST's land 0.6 mm = 23.62); feet: pin 1 a 2.0 hump, pin 4 4.4 beyond the bar, both 6.02 wide; pins 5 / 8 3.8 / 4.3 beyond, 8.0 wide | own |
| RARRAY4_P0.4_bs1 | R3 | B's R2 type RARRAY4_P0.4_bm | rows exactly 0.4 mm (residuals <= 0.04); inner ends +-6.495 (R2 +-6.63); height 7.8 (R2 8.05); left lands 10.69 long (R2 10.55); right lands' free outer ends +18.31 (1.1 longer than R2's, whose right ends sit in its bus, drawn by symmetry) | own; may be one type with R2 |
| PADS2x5_P50_24.8x17.75_bs1 | J1 | PADS2x5_P50_BE (26.25 x 18.7) | ovals 24.8 long (6 free ends 24.46-25.15) x 17.75 (top row ~17.5, bottom ~18.0), stadium; pitch reads 50.22 x 50.14 (the photo ~0.3-0.4 % large near the right end) | own; drawn at 1.27 mm, bare, no paste |
| SMD0402_P39 (candidate) | C10, C9, C8, C6 | - | below | candidate used |

0402 (all vertical; pitch; land length top / bottom; width across, raw): C10 39.29, 17.58 / 18.2, 18.72 / 18.70 top,
17.80 bottom; C9 39.34, 17.50 / 17.72, 19.27 / 19.77 top, 18.68 bottom; C8 39.30, 17.40 / 17.71, 20.15 / 19.09 top,
18.42 bottom; C6 39.25, 17.17 / 17.37, 19.79 top, 18.10 bottom. Mean pitch 39.30 = 1.0 mm; lands ~17.6 along the part,
~18.5 across (top-row widths beside via rings probably high, bottom-row widths 1.5-2.2 inside the top edge a little
low); the 18.95 candidates ~1.4 too long along the part (chk_caps.png).

## Placements (bottom)

| Ref | fp | at | rot | pin 1 |
|---|---|---|---|---|
| L3 | QFN8_2.5x1.2_P0.5_bs1 | (1050.045, 216.87) | 180 | the user's red dot ~(1072, 178) by the top-right bar, whose foot is the short hump (as C) |
| R3 | RARRAY4_P0.4_bs1 | (958.885, 323.81) | 0 | no mark; as R2 / C's R3: pin 1 at the bottom of the left column |
| C10 / C9 / C8 / C6 | SMD0402_P39 | (999.90 / 1034.67 / 1070.20 / 1105.80, ~321.65) | 270 | pad 1 top |
| J1 | PADS2x5_P50_24.8x17.75_bs1 | (1067.59, 410.92) | 0 | pin 1 top-left (967.6, 385.9): the user's dot ~(938, 387) + a small printed white mark ~(943, 391) on B.Mask@4Bottom2 |

Named by role: J1 = the 2 x 5 oval field (C's J1; no label on B's notes). The brief's "two rows of oval lands" are this
one field (its 5th column at x ~1168 straddles the box edge: placed whole). Labels: L3 / R3 / C10 / C9 / C6 on their
parts; "C8 100n" written between C8 and C6 (C's order C10 C9 C8 C6 settles it); "R3 10k" runs towards C10 (nothing else
under it); no duplicates; L3 has no centre land (the dark band = bare laminate in the part's single mask window).

Doubtful: L3's outer bar ends (traces, +-0.5); L3 pins 5 / 8 feet outer sides inside their traces (left feet wider
8.0 vs 6.0, as C); L3 pin 1 foot a rounded hump (centre ~1 outward); R3's left outer end only row 4 free; the 0402
bottom lands on a ~9-wide copper band (top edges near necks +-0.4); J1 lands 6 / 8 merge into the pour, land 7 into
the via at (1095, 383). Near the box (not placed): the 0603 "...01BTA00" bead (C's L4) at (1126-1162, 318-348); R24 /
R19 / C23 left lands x ~1143-1163, y ~180-250; TP7's round land ~(1176, 291); the contact oval (1225, 435); C19's
right land ~(893, 397) (p3bs2 / p3bu). Datasheets: ECMF02-4CMX8 (pinout, footprint), Bourns CAY10 (array numbering).
