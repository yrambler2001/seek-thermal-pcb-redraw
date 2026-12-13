# Board C step 3: bottom-west review -- independent reviewer r3w (2026-11-27)

Saved by the orchestrator (the agent returns text). Photos + drawing only. All numbers on B.Cu unless stated;
doubtful and important wrong items also on B.Mask and B.Mask@4Bottom2 (they agree). Batch scripts in
`work\C\views\r3w\` (`landmeas.py`: 11 profiles per side from the land centre outward; `edges2.py`: median edge along a
chosen free-edge segment; both use measure.py's profile / threshold code) + `measure.py circle` / `edgeline`. Noise
~0.3-0.5 mil.

## Findings

| # | Severity | Place (B.Cu) | Measured | Drawn | Suggestion |
|---|---|---|---|---|---|
| 1 | wrong | R2 rows, x 148 / 170, y 256-303 | right-column centres y 256.30 / 272.40 / 288.25 / 303.09 (top / bottom edges over x 166.5-174.5, spread <= 0.2) -> spacings 16.10 / 15.85 / 14.84; B.Mask 16.16 / 15.71 / 15.02; @4Bottom2 16.03 / 15.75 / 14.94; left column (land ends at x 153.3, outside the copper bar) 256.37 / 272.17 / 287.86 / 303.0, same trend | even pitch 15.6 (256.3 / 271.9 / 287.5 / 303.1): R2.6 0.50, R2.7 0.75 off | rows at 256.3 / 272.4 / 288.25 / 303.1 (both columns); spacings 16 / 16 / 15 = whole mils (like U2's balls) |
| 2 | wrong (small, 3 photos) | L2 rows, y 218-277 | row centres (both columns within 0.15) 217.74 / 237.93 / 258.04 / 277.00 -> 20.2 / 20.1 / 19.0; B.Mask 20.0 / 20.1 / 18.8; @4Bottom2 19.95 / 20.1 / 18.9 | even 19.69: rows off -0.40 / +0.10 / +0.53 / -0.20 | rows at the measured y, or accept <= 0.53; pattern whole mils 20 / 20 / 19 |
| 3 | wrong (small, 3 photos) | L5 rows, y 124-183 | 124.30 / 144.17 / 162.96 / 183.24 -> 19.9 / 18.8 / 20.3; both mask photos agree | even 19.69: -0.18 / -0.36 / +0.54 / -0.05 | as L2; pattern 20 / 19 / 20, so ONE shared footprint cannot fit both L2 and L5 exactly (per-part pad positions or tolerance) |
| 4 | wrong (small) | R1 (392, 430) | R1.1 edges 362.86 / 382.22 (y 431-437, its only free span) -> 372.54; R1.2 402.03 / ~420.75 -> 411.39; part x 391.97; left edges on both mask photos (363.0 / 402.0) match R4's (363.2 / 401.9) | x 392.46 (pads 373.115 / 411.805): ~0.5 right | x ~391.95 (y 430.37 right: measured 430.4) |
| 5 | doubtful | R8 (522.9, 367.2) | pitch 39.15 (top-top 39.30, bottom-bottom 39.00); B.Mask 39.18; @4Bottom2 39.17; centres 347.65 / 386.80 | P39 (38.69), centre 367.25 | between the groups; with P39 each land within 0.25: keep unless a third type |
| 6 | doubtful | all land types | free corners rounded r ~2.5-3.5 (0402 2.4-3.9, mean ~3.3; R2 2.4-2.8; L2 / L5 inner corners 2.5-3.9) | sharp rectangles | nearly the same radius on 7, 9 and 19 mil lands -> etch rounding rather than a designed roundrect; board-wide call |
| 7 | ok (noise) | C2 x | C2.1 right edge 128.70 (29/29 profiles); C2.2 128.6-129.0; both left edges merge into pour / traces; with the 0402 x-extent 19.15 -> centre ~119.1 | 118.80 | optional +0.3 in x; y right (259.97 / 299.91) |
| 8 | ok, doubtful | TP6 | below | (488.58, 316.60) | keep |

## 0402 two-land table (pitch = mean of the two same-side edge pitches, independent of land size)

| Part | Axis | Type | Pitch | Centres measured (drawn) | Land size (x x y, free spans) |
|---|---|---|---|---|---|
| C11 | y | P39 | 38.77 (T 38.59, B ~38.94) | 37.69 / 76.45 (37.715 / 76.405) | 19.25 x 18.75 / 19.1 |
| R9 | y | P39 | 38.65 (38.46 / 38.83) | 37.74 / 76.38 (37.70 / 76.39) | 19.07-19.24 x 18.83 / 19.2 |
| C15 | y | P39 | 38.47 (38.32 / 38.61) | 348.38 / 386.85 (348.24 / 386.93) | - x 18.60 |
| C3 | y | P39 | 38.49 (38.35 / 38.63) | 348.27 / 386.76 (348.10 / 386.79) | - x 18.36 / 18.64 |
| R4 | x | P39 | 38.82 | 372.73 / 411.55 (372.81 / 411.50) | 19.14 / 19.25 x 18.61 / 18.93 |
| R1 | x | P39 | 38.85 | 372.54 / 411.39 (373.12 / 411.81) | 19.36 / 18.72 x 19.09 / 18.76 |
| R8 | y | P39 | 39.15 | 347.65 / 386.80 (347.91 / 386.60) | 18.91 x 18.95 / 18.65 |
| C2 | y | P40 | 39.94 (39.97 / 39.91) | 259.97 / 299.91 (260.02 / 299.94) | - x 18.54 / 18.48 |
| C5 | y | P40 | 39.72 (39.95 / 39.50) | 209.65 / 249.37 (209.48 / 249.40) | ~19.35 x 18.84 |
| C17 | y | P40 | ~39.8 (bottom edges 39.81) | ~209.7 / 249.45 (209.57 / 249.49) | - x 18.98 |
| C16 | y | P40 | 39.87 (40.20 / 39.55) | 276.10 / 315.98 (276.14 / 316.06) | - x 18.53 |
| C4 | y | P40 | 39.76 (40.25 / 39.28) | 276.36 / 316.12 (276.14 / 316.06) | - x 18.72 |
| R5 | x | P40 | 39.80 (left 40.19, right 39.41) | 358.81 / 398.61 (358.76 / 398.68) | 19.40 / 18.62 x 18.77 / 18.83 |

Groups distinct: P39 38.47-38.85 (mean 38.68, drawn 38.69), P40 39.72-39.94 (mean 39.82, drawn 39.92); R8 39.15
between. Land size the same in both groups: 19.15 in x and 18.77 in y in photo axes whatever the orientation ->
square ~18.95 (drawn 18.95), the x / y difference a photo effect. The groups are 1.2 mil apart; with R2's / L2's /
L5's whole-mil row spacings this may be ONE footprint whose land positions were rounded to the 1-mil grid (a hint:
the biases -0.32 / -0.18 do not fully match).

## Specific spots

- TP6: the printed label (ink box x ~131-165, y ~182-205, mirrored; the user's red "TP6" sits on it); B.Cu around is
  solid pour, no land; neither mask photo has an opening there (only a ~4 mil mask dent at (114, 216), no copper).
  Round lands in the area: TP1-TP5 at x 291.4-292.1, each with its label printed ~23 mil above (d 18.54 / 19.11 /
  18.49 / 19.62 / 19.12, centres within 0.15 of the drawing); (488.57, 316.65) d 18.79, joined to a trace on its left,
  no label nearby (the R8 / R5 labels belong to those resistors); FID4 (272.70, 41.21, d 28.3) / FID5 (558.53, 424.80,
  d 28.6) = fiducials; TP7 / TP8 labelled at their lands in the east. So the drawn TP6 sits on the only unlabelled
  19-mil land, and "TP6" is the only TP label without a land, ~340 mil away: most likely right; no better candidate.
- R2: lands 12.07-12.27 x 6.80-7.00 (drawn 12.15 x 6.88 ok); columns 148.37 / 170.41, 22.04 apart (ok); rows uneven
  (finding 1); R2.1-R2.4 joined by a vertical copper bar at x ~144-152 (one net); pairs 1-8 .. 4-5 across rows =
  the isolated-array pairing (Bourns CAY10); no pin-1 mark: arbitrary.
- L2 / L5: land height ~9.0-9.8 (mean ~9.3 = drawn); inner ends L2 456.86 / 479.45 (gap 22.59), L5 457.52 / 479.25
  (21.73) vs drawn 22.20 for both (each end within 0.25, ok); outer ends merge into traces, corner readings fit 22.0;
  column centres 468.16 / 468.39 (ok); pairs across rows ok; no polarity mark; for step 7: one shared mask opening per
  column of four lands.
- Lands joined to pour / traces (C2.1, C4.1, C5.1, C16.1, C17.1, C3.2, C15.2, R1.1, R1.2, R2's left column): drawn
  within 0.3 of their free edges except R1 (finding 4) and R2's rows (finding 1); C15.2 / C4.1 have no free x edge
  and follow their partner land (ok).

## Checked and right

All TP lands (round d 18.94 = drawn), FID4 / FID5; y of every vertical 0402 and x of R4, R5, R8, R9, C11; R2 / L2 /
L5 columns and land sizes; no rotation (L2, L5, R2 edges straight within 0.1 over 60 mil). Missing / extra: none
(every B.Mask opening left of x 545 is a drawn land or silk).

PNGs (`work\C\views\r3w\`): F_R2_rows.png, r2_z_bare.png, r2_mask.png (1); F_L2_rows.png (2); F_L5_rows.png (3);
F_R1.png, r1_1_bare.png (4); r8.png (5); c2_z.png (7); tp6lbl_B.Mask.png, tp6lbl_B.Cu.png, tp6_bcu.png,
ov_bnotes.png, full_bnotes.png (TP6); ov_bcu.png, ov_bmask.png, l5l2_mask.png (overviews); scripts landmeas.py,
edges2.py, rows.py.

Agent usage: ~264k tokens, 86 tool calls, ~16 min.
