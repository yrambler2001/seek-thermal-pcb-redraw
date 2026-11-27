# Board C step 3: fixer f4 (X1, U4, U6) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Brief: the common fixer brief + item list (X1 pads 2 / 4 and
steps, U4, U6 on the whole-mil pattern).

Summary: all four items applied. Private build (`draw.py C --work f4 --drc`): no PROBLEM lines, readback 0; none of
the 11 DRC items involve X1, U4 or U6 (they are the U1 / U3 F.Cu gaps and H5's edge). Every land sits on its photo
land within ~0.3 mil, except the two edges listed under doubtful points.

## 1. X1 pad numbering: changed (pads 2 and 4 swapped)
Followed Murata's Figure 1 (p.3 of `SPEC_XRCGB24M000F0L00R0.pdf`, the electrode-side view): (1) top-left, (2)
top-right, (3) bottom-right, the fourth electrode bottom-left; the drawn strap joins it to (2). So 1-2-3-4 runs
clockwise there. Seen from the top, a bottom part shows its electrode side, turned but not mirrored: the reviewer was
right.
- Footprint (component view) now: 1 top-left, 2 bottom-left, 3 bottom-right, 4 top-right (the same order as KiCad's
  Crystal_SMD_2016-4Pin).
- On the board: 1 top-right, 2 bottom-right, 3 bottom-left, 4 top-left (checked with `items.py`).
- Pin 1 and the 1-3 crystal diagonal unchanged.

## 2. X1 whole-mil steps: changed to 39 x 55
- Columns: B.Cu land edges give a pitch of 39.08 (top row), ~39.3 (bottom row), 39.2 from a fit on all clean
  edges; the two mask photos 39.21 / 39.14. 39 fits; 40 would be 0.8 off.
- Rows: 55.0 on B.Cu, 55.0-55.07 on B.Mask: already whole.
- Pads moved from +-19.6 / +-27.49 to +-19.5 / +-27.5 (largest move 0.1). The fitted centre (949.73, 102.88) is within
  noise of the drawn one: `at` kept.

## 3. U4 (WSON-6): changed to rows 26 / 26, columns 83 apart
- Rows: left column centres 196.69 / 222.915 / 249.0, steps 26.23 / 26.07; mask photos 26.0 / 25.9 and 25.97 / 26.1.
  A 0.65 mm pitch would need 26 / 25 or 25 / 26 (span 51), but the photos show a span of 52.0-52.3. Rows +-26.1 ->
  +-26.
- Columns: 83.23 apart on B.Cu (left-left 83.30, right-right 83.17); the drafter's 83.4 used a left edge spoiled by
  copper beside the land. Mask photos 82.9 / 82.75 -> 83. Columns +-41.7 -> +-41.5: every pin moves 0.2 (the largest
  move).
- EP: sides 1276.26 / 1314.08, centre 1295.17 (B.Mask 1295.08), centred between the columns (gaps 9.5 / 9.85): stays
  at (0, 0), size unchanged; the top strip 185.35-186.8 is left for the zones step.
- `at` (1295.23, 222.83) kept (fit 1295.27, 222.75-222.83).

## 4. U6 (USON-8): changed to 20 / 20 / 19 down the board
- Row steps from the top edges: 20.23 / 19.91 / 18.90 (left column), 20.45 / 19.88 / 18.96 (right); mask photos
  19.87 / 19.90 / 18.90 and 20.10 / 19.95 / 18.99.
- Fit on both columns' edges (rms): 20 / 20 / 19 0.14 (0.07 / 0.13 per column); 20 / 19 / 20 0.49; 19 / 20 / 20 0.57;
  uniform 0.5 mm 0.34; the drafter's 19.74 0.32.
- Columns 91.02 apart -> 91.
- Footprint: pins 1->4 (and 8->5) at -29.5 / -10.5 / 9.5 / 29.5, rows +-45.5; board rows now 45.28 / 65.28 / 85.28 /
  104.28.
- U6 `at` y 75.07 -> 74.78; largest land move 0.40 (pins 1 and 8). No centre pad.

## Files changed
- `C/decisions/footprints/XTAL_2016_4P_BE.yaml`, `WSON6_2x2_EP_BE.yaml`, `USON8_2.5x2.5_P0.5_BE.yaml`: pads,
  description, note (measurements, chosen pattern). The X1 note lost the drafter's old pad-order sentence and the
  "pitch 1.0 x 1.4 mm" reading.
- `C/decisions/parts/bottom_east.yaml` (one Edit per change): X1 note corrected ("2 top-left / 4 bottom-right", "1 TR,
  2 TL, 3 BL, 4 BR") + a FIXER f4 line; U6 new `at` + FIXER f4 line; U4 a FIXER f4 line only.

## Doubtful
- U4 column spacing: 83 rather than 84 because the mask photos (82.75-82.9) support it, though B.Cu alone reads
  83.23; the right column now reads 0.2 right of the drawn lands (edges 1323.93 / 1349.93 at ~(1337, 210)).
- U4.4 top edge reads 190.83 against 191.4 drawn, but only on a short free stretch at x 1342-1347; the mask photos
  read 191.4-191.5.
- X1 bottom-right land (969.5, 130.4) reads 27.17 wide against 26.15-26.75 for the others: size, not position;
  unchanged.

## PNGs (`work\C\views\f4\`)
X1.png, U6.png, U4.png (overlay); x1_bare.png, u6_bare.png, u4_bare.png, u4_left_ov.png, u4_right_ov.png;
xrcgb_p3.png (datasheet page). Helpers: lands.py (p3e's), lands2.py (profile placement), fit_u6.py (arithmetic).

Agent usage: ~190k tokens, 51 tool calls, ~8 min.
