# Board D step 3: top-side parts (and P1) -- independent review r3t (2026-11-23)

Saved by the orchestrator from the reviewer's final message. The reviewer saw the photos, datasheets, the part
list and the drawing (own build `--work r3t`: readback 0 differences, DRC 10), not the drafter's notes or report.
Method: `measure.py cut` with +-30-mil profiles near the land corners (so necks / traces do not skew them), `circle`
for U2's balls and J1's pads; F.Mask (lands unground, finished) as the cross-check; datasheet pages rendered.
Orchestrator's decisions at the end.

## Findings

| Ref / footprint | Item | Drawn | Measured | Diff | Verdict |
|---|---|---|---|---|---|
| U2 BGA100_P0.8 | grid, position | 0.8 mm grid, centre (324.88, 263.03) | 100 balls (circle, F.Cu): median offset (+0.01, -0.03), all within 0.5 except A9 | <= 0.5 | OK |
| U2 | A9 | (183.15, 152.80) | F.Cu +0.9 x (a stain on its left edge); F.Mask (183.06, 152.29) on the grid | - | OK, keep the grid |
| U2 | ball land d | 16.72 | F.Cu clean fits 16.73 (median of all 16.9); F.Mask 16.3-17.0 | 0 | OK |
| U3 QFN8 | middle lands 8.65 x 23.6, pitch 19.74 | - | 8.4-9.2 x 23.6-24.0; centres within 0.3 | <= 0.3 | OK |
| U3 | L-shaped corner lands | wide part 12.85, toward the centre | wide 12.4-13.6, narrow 8.2-9.3; the same L on F.Cu and F.Mask | <= 0.7 | OK |
| U7 UQFN10 | 22.8 x 9.75; pin 1 26.55 long | - | width 9.0-9.3 raw; inner edges within 0.5; U7.1 top edge 726.4 vs U7.2 729.8: pin 1's longer land is real | <= 0.5 | OK |
| X1 | 28.2 x 29.7, pitch 39.78 x 55.30 | - | X1.3 28.18 x 29.69; all 4 centres within 0.2 | 0.2 | OK |
| L2 / L5 | 10.45 x 21.8, pitch 19.68 | - | width 9.8-10.2 raw; inner edges within 0.2; L5 lengths 21.6-21.7 | <= 0.4 | OK |
| L8 0805 | 55.15 x 47.6 | - | 55.4 x 47.4, centre within 0.05 | 0.3 | OK |
| SMD0402_P39 (C1 C6 C8 C9 C10 C20 C21 C26 C27) | land size | 20.05 x 19.9 | 19.6-20.0 x 19.4-19.7 | -0.3 | OK |
| SMD0402_P39 | pitch | 38.94 | per part 39.07-40.0; mean 39.49 (F.Cu), 39.6 (F.Mask) | +0.55 | CHANGE |
| C8, C6, C26, C27 | left land x | 62.07 / 62.05 / 62.04 / 61.87 | 61.40 / 61.53 / 61.37 / 61.37; right lands 100.8-100.9 (drawn 100.8-101.0) | -0.5 .. -0.7 | CHANGE |
| SMD0402_P36 (C4 C13 C22 R2 R24) | 19.8 x 22.4, pitch 35.58 | - | pitch 35.1-35.6 (mean 35.4); across: F.Cu C22 21.0, R24 21.4, others 22.2; F.Mask all 22.0-22.4 | <= 0.4 | OK (one land type; C22 / R24 read small through a residue halo) |
| SMD0402_P34 (FB1 FB2 FB4 FB6) | 24.6 x 23.1, pitch 33.84 | - | 24.1-25.2 x 22.0-22.8; pitch 33.25-33.72 (mean 33.6) | -0.2 | OK |
| J1 | round d 35.12, pitch 49.92 x 50.03 | - | d 35.0-35.5; centres within 0.35 | <= 0.35 | OK |
| J1.1 | shape | roundrect 35.9 x 35.8, r 13.8 | F.Mask: a clear octagon (chamfer legs 8.2-8.6); sides 35.9 x 35.7; diagonals 38.3-39.4 vs 39.3 | shape | UNSURE (optional) |
| J1.6 / J1.8 | position | on the grid | solid in the pour on F.Cu (no edge); F.Mask J1.6 (592.9, 523.8) on axis cuts, (592.4, 524.7) on diagonals; J1.8 no clean fit | <= 1 | UNSURE, keep the grid |
| P1 top face (row B) short fingers | 13.1 x 49.5, pitch 19.70 | - | x within 0.4; extent 890.4-940.0; width 12.3 (tight window) / 13.1-14 (wide) / 12.4-13.1 (F.Mask) | - | OK |
| P1 B1 / B12 | 12.3 x 67.5, y 878.5-946 | - | F.Mask 877-945.8; bottom end on F.Cu 945.8 / 947.0 | <= 1 | OK |
| P1 S3 / S4 | L: upper 31.8 wide, lower 36.6, step at y 911.3 | - | upper 30.9-32.1 (both photos); lower F.Cu (S3) 36.65, F.Mask 35.0-35.2 | outer extension -1.5 on F.Mask | UNSURE |
| P1 bottom face (row A) | (as measured on B.Cu) | - | matches B.Cu as it is (within 0.5) but not the top face: tilted 0.8 deg (centres y 918.6 at A2 -> 921.07 at A11), pitch 20.02 vs 19.70, longer (short 50.48 vs 49.5; long 69.5-70.8 vs 67.5), ends y 943-955 vs 940 / 946 (S2 2.9, A12 3.8 mil from the tip: 4 of the DRC edge errors); B.Mask puts the same fingers ~8 mil higher (A12 876-945, close to the top face), pitch 19.56, a similar tilt: both bottom photos are off; the bottom face should be the exact mirror of the top | up to ~9 | CHANGE after 4a |

## Land types
Three distinct 0402 land types, every part on the right one: P39 (near-square, pitch ~39.5), P36 (taller across,
~35.4), P34 (24.6 x 23.1, ~33.6). U3's corner lands are L-shaped (wide part toward the package centre); U7's pin-1
land longer toward the inside (as onsemi's land pattern). Land sizes vs F.Cu's read-thin effect are inconsistent:
U2, X1, U3, P36 drawn at the raw photo size, L2, U7, P39, P1 0.3-0.8 above raw: one rule for all lands is needed.

## Pin 1 / numbering
- U2: A1 bottom-left (the silk dot on F.Mask ~(162, 455) and the red dot agree); with rot 90 XTAL1 / XTAL2 (B1 / C1)
  are the balls nearest X1 and its load caps; the pair from U3 reaches E1 (USB0_DP) from below and E3 (USB0_DM)
  through the D / E channel. OK.
- U3 (no mark): pin 1 bottom-left, as drawn: both top corners join pours (GND, pins 8 / 5; pin 5 through a via at
  (343, 551)); the bottom-left corner joins a ~13-mil power band (VBUS); the bottom-right a short stub (ID); top
  middle lands go to U2, bottom middle lands to U7. OK.
- U7: pin 1 bottom-left, as drawn: the red dot, the longer land, D+ / D- (pins 1 / 2) through vias (320, 778) /
  (336, 762) to A6 / A7, GND (3) joined to the large pour, HSD1 (4-5) bare. OK.
- X1: pins 1 / 3 (top-left / bottom-right) to load caps C21 / C20; 2 / 4 not connected; numbering counter-clockwise
  as the datasheet's. OK.
- C4 / C13: "C4" right of the x 283.7 cap, "C13" under the x 252.3 cap: correct; C26 / C27 / C21 follow the parts'
  top-to-bottom order.
- **For the netlist step:** the photo routes the plug's D+ to the MCU's USB D- input: every link runs straight up
  its column: P1.A6 (D+) -> U7.1 (D+) -> U7.7 (HSD2+) -> U3.2 (D-) -> U3.7 -> U2.E3 (USB0_DM). No single part can be
  turned to undo it without breaking the other evidence: not a placement error; re-check in step 4.

## P1
Faces: the bottom face carries row A (fingers joined to traces at x 270 (VBUS, wide), 290 (thin, CC), 310 / 330 (thin
traces entering at the inner corners, D+ / D-), 370 (VBUS, wide), plus the long GND fingers); the top face (row B)
only B1, B4, B9, B12 joined. Order: A1 at the left (x 210) (Hirose's front view with the plug flipped, row A down,
gives the same order; it puts CC beside VBUS with SBU1 bare); A1 under B12, A12 under B1. B6 / B7: the plug has no
contacts there but the board has the fingers: faithful. Edge: top long fingers end 11.9 from the tip; S4's extension
6.9 from the tongue edge; S3's corner 5.4 from the r 22 tip arc (step 2's estimate).

## Completeness
All 25 listed top parts + P1 + J1 present; no photo lands without a drawn part; no drawn land on bare laminate.

## Recommended changes
1. SMD0402_P39: pitch 38.94 -> 39.5; C8 / C6 / C26 / C27 x -> ~81.15 (now 81.54 / 81.52 / 81.51 / 81.34).
2. P1 row A after step 4a: the exact mirror of row B (same sizes and y extents: short 890.5-940.0, long and S pads
   878.5-946.0, L shapes mirrored; the x of the opposite finger, A1 = 211.26 .. A12 = 427.94; no tilt), unless the
   registered B.Cu clearly says otherwise.
3. Optional: J1.1 as an octagon (35.9 x 35.8, chamfer legs ~8.4).
4. Re-check later: S3 / S4 lower extension (4.8 drawn; 3.3 F.Mask, 4.7 F.Cu); J1.6 / J1.8 (keep on the grid); one
   size rule for all lands; the USB D+ / D- chain (step 4).

## Orchestrator's decisions (2026-11-23)
- Adopted 1 (P39 pitch 39.5; C8 / C6 / C26 / C27 at x 81.15), 2 now rather than after 4a (row A = the exact mirror of
  row B: the two bottom photos disagree by up to ~8 mil here, the plug's contact rows face each other; re-check
  against the registered bottom photos after step 4a), and 3 (J1.1 an octagon, checked on F.Mask at zoom 8).
- Kept: S3 / S4's extension as F.Cu (the reference photo) shows it; J1.6 / J1.8 on the grid.
- Open for step 8a (lands re-measured for DRC, as on board A): one land-size rule against F.Cu's read-thin effect
  (sub-mil). For step 4: the USB D+ / D- chain.
- With both reviews: the bottom side's 0402 types merged into the top's (C0402_B -> SMD0402_P39, R0402_B ->
  SMD0402_P36, FB0402_B -> SMD0402_P34: the same land types within the bottom photo's scale error), and the bottom-only
  land types lost their `_B` suffix. Private build: 54 parts, 17 land types, readback 0 differences, DRC 8: U1's four
  thermal-pad gaps and P1's S1-S4 near the tongue edge (both the original's geometry: step 8).
