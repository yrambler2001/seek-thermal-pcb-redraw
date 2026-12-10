# Board C step 3: fixer f5 (L3, R3, J1, L1 / L4, L8) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Brief: the common fixer brief + item list (whole-mil steps on
L3, R3, J1, L1 / L4, L8).

Summary: four footprints on the whole-mil pattern; L8 has no whole-mil pitch: left as measured. No DRC items on these
parts in the private build (`draw.py C --work f5 --drc`: no PROBLEM lines, readback 0); every land on its photo land
within ~0.3 mil on clean edges. The build's 2 DRC items are not f5's (one U1 F.Cu clearance, the H5 edge).

Photo stretch: an affine fit on U2's ball lands shows the B.Cu photo stretched along x: 8.1561 px/mil in x against
8.1315 in y, while the frame uses one mean scale (8.1444): x distances read ~0.14 % long, y ~0.16 % short. This
explains J1's 50.07 pitch; below the noise elsewhere.

## 1. L3 (QFN8_2.5x1.2_P0.5_BE): changed
- Rows from the free long edges of each bar only (no feet / end traces), cross-checked with `measure.py rect`; L3.8
  from its bottom edge (a trace on its top edge). Left column 192.38 / 211.29 / 231.10 / 251.42 (steps 18.9 / 19.8 /
  20.3); right 192.17 / 211.25 / 231.07 / 251.29 (19.1 / 19.8 / 20.2); B.Mask steps 19.8 / 20.0 (left), 18.9 / 20.0 /
  20.0 (right).
- Pattern 19 / 20 / 20 from the pin-1 row: rms 0.12; exact 0.5 mm 0.33; the 20 / 19 / 20 and 20 / 20 / 19 phases miss
  a row by ~1 mil.
- Columns: inner ends 1035.22 / 1052.56 (gap 17.34) + bar length 24.6 -> 41.94 apart -> 42 (the drafter's 42.2 within
  noise of 42).
- Lands: rows -29.5 / -10.5 / 9.5 / 29.5, columns +-21.0; sizes, feet, pin numbering unchanged.
- `at` y 221.5 -> 221.74; x stays 1043.85 (fit 1043.89). Largest move 0.40 (pins 2 / 7).

## 2. R3 (RARRAY4_P0.4_BE): changed
- Rows 304.26 / 319.90 / 336.09 / 352.25, steps 15.64 / 16.19 / 16.16, span 47.99: 16 / 16 / 16 (laid out at 16 mil);
  a 0.4 mm phase (16 / 16 / 15, span 47) misses the end row by ~1 mil.
- Columns: R3.1 (both ends free) centred 941.25, right-column lands 963.12-963.21 -> 21.96 apart -> 22 (was 21.82).
- Lands +-11 x +-8 / +-24; part line unchanged (centre fits within 0.02). Largest move 0.09.

## 3. J1 (PADS2x5_P50_BE): changed
- Columns: 10 readings from the land tips, least-squares pitch 50.07 = 50 x the photo stretch; lands x -100 / -50 / 0
  / 50 / 100, residuals -0.34 .. +0.28.
- Rows 389.90 / 439.96 (50.06 apart): already 50, unchanged.
- `at` x 1060.39 -> 1060.31; y 415.0 kept (fit 414.93). Largest move 0.28 (pins 9 / 10).

## 4. L1 / L4 (SMD0603_P63_BE): changed
- L1 edges 1129.40-1163.93 / 1192.08-1227.1, c-c 62.93; L4 1121.24-1156.07 / 1184.24-1218.95, c-c 62.94; B.Mask
  left-to-left 63.1 / 63.08.
- Pitch 63 (1.6 mm): lands +-31.5 (were +-31.45, a 0.05 move). Part lines unchanged (gap centres the cleanest reading).

## 5. L8 (SMD0805_P63_BE): no change
- All four sides free: edges 1232.55-1278.84 / 1295.92-1342.38; L-L 63.37, R-R 63.54, centres 63.45 = 63.36 after the
  stretch correction; B.Mask 63.55.
- Not whole mils within the noise (63 is 0.36-0.45 off, 64 0.55-0.65): measured 63.45 stays; a FIXER line in the note
  only.

## Files changed
- Footprints `QFN8_2.5x1.2_P0.5_BE.yaml`, `RARRAY4_P0.4_BE.yaml`, `PADS2x5_P50_BE.yaml`, `SMD0603_P63_BE.yaml` (lands
  + FIXER f5 note); `SMD0805_P63_BE.yaml` (note only).
- `C/decisions/parts/bottom_east.yaml`: L3 (`at` + FIXER line), J1 (`at` + FIXER line), by Edit; R3, L1, L4, L8 lines
  untouched.

## Doubtful
- L3 bar lengths (a land-size question, not touched): the corner bars reach ~0.9 mil further into the column gap than
  the middle bars (left inner ends 1035.6 / 1035.85 corner vs 1034.6 / 1034.8 middle; right 1052.46 / 1052.1 corner
  vs 1052.91 / 1052.77 middle); the single 24.6 length splits the difference, each inner end 0.35-0.7 off. Places
  (1035, 192), (1035, 251), (1052, 192), (1052, 251).
- L3.8's top edge fully covered by a trace and the foot at (1013-1035, 189): its row from the bottom edge.
- R3 right column: top / bottom edges cut by the bus necks, row readings scatter +-0.3; rows from the left column.

## PNGs (`work\C\views\f5\`)
After l3_after.png, r3_after.png, j1_after.png, l1_after.png, l4_after.png; before l3_before.png, r3_before.png,
l1_before.png, l4_before.png, l8_before.png; bare / mask l3_bare.png, l3_bmask.png, l3_left.png, l3_right.png,
r3_bare.png, j1_bare.png, l1b_right.png, l8_bmask.png. Helper eprof.py (batched edge profiles, report-only).

Agent usage: ~218k tokens, 80 tool calls, ~11 min.
