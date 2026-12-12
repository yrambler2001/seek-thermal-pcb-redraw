# Board C step 3: fixer f2 (J2, U5) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Brief: the common fixer brief + item list (J2 contacts / tabs,
U5 columns / rows on the whole-mil pattern).

Summary: J2 and U5 on whole-mil land positions. Private build clean for both parts: no PROBLEM lines, readback 0, no
DRC items on J2 or U5 (the build's 11 DRC items are the U1 / U3 gaps, f1's, plus H5's edge).

## 1. J2 contacts: changed
Re-measured on F.Cu (10 horizontal profiles per contact, y 190-217):
- F.Cu 904.94 / 925.06 / 944.91 / 963.90 / 983.77 (sd 0.1-0.2), steps 20.12 / 19.85 / 18.99 / 19.87.
- F.Mask 905.01 / 925.07 / 944.94 / 964.05 / 983.92; F.Mask@1Top 904.98 / 925.03 / 944.94 / 964.02 / 983.94; the
  reviewer's numbers agree.
- Every set fits 20 / 20 / 19 / 20 (0 / 20 / 40 / 59 / 79 from contact 1), residuals <= 0.15 (F.Cu) / 0.08 (masks);
  the other phase (20 / 19 / 20 / 20) and the exact 0.5 mm pitch leave 0.6-1.0.
- Drawn steps were 20.06 / 39.97 / 58.94 / 78.85 (not exactly whole); contacts now x 904.97 / 924.97 / 944.97 /
  963.97 / 983.97.

## 2. J2 fixing tabs: whole mils, -29 / +108 from contact 1
- Measured F.Cu centres 875.98 / 1013.25 (16-17 profiles, sd 0.14), y 248.8 both; F.Mask 875.98 / 1013.19,
  F.Mask@1Top 875.99 / 1013.23.
- Offsets from contact 1: -28.94..-29.02 and +108.19..+108.34 across the three photos.
- Left tab on -29 within 0.06; right tab 0.19-0.34 off (at / below the 0.3-0.5 edge noise). -29 / +108 is also
  exactly the datasheet's tabs at +-1.74 mm (+-68.50 mil) about the contacts' centre (contact 1 + 39.5): the same
  metric pattern rounded to 1 mil as the contacts.
- Least squares on all 7 lands (F.Cu): contact 1 at 904.97, tabs 875.97 / 1012.97.
- Tab y kept as measured (no whole-mil reference in y: the contacts' lower ends are trace flares, the land sizes not
  whole mils).
- Footprint frame: contacts -39.5 / -19.5 / +0.5 / +19.5 / +39.5, tabs +-68.5; bounding box x 866.12-1022.82, so J2
  `at` x 944.63 -> 944.47 (y 226.39 unchanged).
- Largest move 0.24 (right tab), then contact 5 +0.15; after the fix within 0.28 of every F.Cu reading.

## 3. U5 columns: exact 50.0 steps
Both side edges of all 8 lands on F.Cu, edgeline at a fixed threshold 146, free stretches only (avoiding the via
necks of U5.1-3 and U5.4's right side):
- Top row (U5.8..5) 646.67 / 696.81 / 746.63 / 796.71; bottom row (U5.1..4) 646.34 / 696.58 / 746.60 / 796.75.
- Otsu edges agree within 0.08; free pitch fit 50.06.
- Offset fit 646.635 on F.Cu (masks 646.69 / 646.64, reviewer 646.71, drafter 646.64).
- Columns now x 646.64 / 696.64 / 746.64 / 796.64 (-75 / -25 / +25 / +75 about the unchanged centre 721.64); U5 `at`
  unchanged.
- Largest move 0.14 (U5.1 / 8); largest residual 0.30 at U5.1; on average the top row reads 0.13-0.23 right of the
  bottom row on all three photos.

## 4. U5 rows: no change
- Ends: top row 201.54-201.97 / 234.16-234.17, bottom row 418.11-418.37 / 450.51-450.74 -> row centres 217.97 /
  434.44, spacing 216.47 (drafter 216.6, reviewer 216.5).
- 0.47 from 216, 0.53 from 217: no whole-mil reading within the noise; equals 5.5 mm (216.54) within 0.07. The drawn
  +-108.3 rows (216.6) stay, 0.07 from the readings. Land sizes unchanged.

## Files changed
- `C/decisions/footprints/FPC_59453_5P_P0.5.yaml`: pad positions + a FIXER f2 note.
- `C/decisions/footprints/WSON8_6x5_P1.27.yaml`: column positions + a FIXER f2 note.
- `C/decisions/parts/top.yaml`: J2 (`at` x 944.47 + FIXER line), U5 (FIXER line only), one Edit each.

## Doubtful
- U5 row spacing (721.6, 326.2): possibly 217. The frame's anisotropy (y reads ~0.15 % short) and U3's row (207.33
  read for 208, ~0.3 % short) would turn 216.47 into 216.8-217.2; kept the measured value because the raw reading is
  not whole mils.
- J2 tab span (1013.2, 248.8): the photos read 137.2-137.27 against the whole-mil (and datasheet) 137.0; the right tab
  now sits 0.22-0.28 left of the three readings.
- Build NOTE "pad number MP used by 2 pads": unchanged (the drafter's naming).

## PNGs (`work\C\views\f2\`)
j2_after.png, u5_top_after.png, u5_bot_after.png; before / bare: j2_before.png, j2_mask.png, u5_before.png,
u5_top_bare.png, u5_bot_bare.png. Helpers: cuts.py, edges.py, u5_spec.txt.

Agent usage: ~173k tokens, 52 tool calls, ~9 min.
