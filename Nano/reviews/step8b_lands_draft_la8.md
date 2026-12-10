# Board D step 8b: lands re-measured, drafter la8's report (2026-11-25; saved by the orchestrator)

Done. Three land types changed (U5, X1, P1); every other flagged land checked and kept, with reasons. Private build
`draw.py D --work la8 --drc`: no PROBLEM line, `readback check: 0 differences`, DRC 0 unconnected. One side effect: P1's
edge-clearance findings got worse (the measured long-pad tips are longer).

**Files changed:** `D/decisions/footprints/WSON8_6x5_P1.27.yaml` (U5: all 8 pads + note), `XTAL_2016_4P.yaml` (X1: 4 pads +
a comment block), `P1.yaml` (8 pads: S1-S4, A1, A12, B1, B12). No parts files, tracks or masks touched.

**Method:** `measure.py`'s own profile / threshold / crossing functions at chosen points (batch helpers in
`scratchpad\la8\`: lm.py, corners.py, ends.py, radial.py, p1.py; none extracts regions). Sides: edge profiles across each
side at chosen offsets, threshold at the copper / laminate mid-level (~158). Corners: the side lines, then one profile
along the 45-degree diagonal, r = 2.414 x the inset d (A's method); cross-check: an arc fitted to 36 side profiles per
corner.

**B.Cu offset: not corrected.** D's own step 5a found B.Cu offset 0 (rings 15.80 vs 15.82), and the lands agree: the
mean outward offset of clean sides is -0.23..+0.03 on F.Cu and -0.14..+0.10 on B.Cu for every type (0402 P36 / P39 on
both sides: F -0.23 / -0.03, B -0.14 / -0.10). This also answers step 3's question: F.Cu does not read lands thin, no
rule needed.

## 1. Etch baseline (square-drawn lands, free corners only)

| layer | diagonal r | arc fit r | by type (diagonal) |
|---|---|---|---|
| F.Cu | 2.62 (n 34, sd 0.93); relaxed filter 2.78 (n 98) | 2.99 (n 32) | C 2.73, FB 2.50, L2 2.91, L5 2.44, L8 2.42, P1 3.44, U7 2.11 |
| B.Cu | 2.71 (n 63, sd 0.80); relaxed filter 2.78 (n 98) | 2.92 (n 63) | C 2.46, J3 2.37, P1 3.24, R 2.97, U4 3.41 |

A square-drawn land reads r ~2.7 (d ~1.1) on both faces.

## 2. Changes

- **U5 (B.Cu):**
  - corners: pins 2-8 `roundrect` r 4.5 (free corners of pins 2-8: diagonal mean 4.40, n 14; arc mean 4.60, n 18); pin 1
    stays square (U5.1: diagonal 2.46 / 2.54, arc 3.35 / 2.60 / 2.70 = the baseline; the same pattern as A's U5).
  - columns +-108.37 -> +-108.0 (216.0 apart): left column outer ends 264.94 (drawn 264.68), inner ends 298.95 (298.33);
    right inner 481.20 (481.42), outer 514.67 (515.07); measured spacing 215.99, the part centre unchanged. The 9 via
    rings round U5 sit within 0.15 in x on B.Cu (no local registration error); step 3 had measured on the unregistered
    photo.
  - U5.1 0.5 lower (local y -75.53): top edge 279.63 (drawn 279.31, n 10), bottom 298.10 (297.41, n 12); the other 6
    lands sit within +-0.18 of their rows (sd 0.12).
  - U5.5 (via in pad VU016) 32.47 x 16.97: all four sides read 0.45-0.65 inside the type (left 481.63, right 514.10 beside
    the hole, top 129.75, bottom 146.72).
- **X1 (F.Cu):** X1.1, X1.2, X1.4 `roundrect` r 6.7 (diagonal mean 6.71, n 7; arc mean 6.74, n 8); X1.3 stays square
  (diagonal 1.95 / 1.95 / 3.37 / 3.58, arc 2.75-3.45). The original's squarer ("marked") land is our X1.3, not X1.1:
  terminals 1 / 3 are interchangeable, not renumbered (for the orchestrator). Sizes and positions within the noise.
- **P1 tips:** row A (bottom face) long pads S1, S2, A1, A12: bottom edge 946.0 -> 947.35 (B.Cu: S1 947.62, A1 947.08, A12
  947.11, S2 947.58; B.Mask photo 946.6-947.1). Row B (top face) S3, S4, B1, B12: -> 946.45 (F.Cu is ground at the tip
  bevel: S4 ends at 939.0, S3 944.4, B12 / B1 ragged; tips read on the F.Mask photo 946.38-946.60, n 22). The short
  fingers read as drawn on both faces (tops 890.34 F / 890.26 B, bottoms 940.06 / 940.12): the tongue is registered and
  the long tips really differ (the rows are no longer exact mirrors at the tips). S1-S4 otherwise as drawn on the copper
  photos (S3 outer edge below the step 476.42, S2 475.88, S1 163.20; steps 910.4-911.7); F.Mask confirms S4's damage on
  F.Cu is grinding: S4 stays the mirror of S3.

## 3. Checked, not changed

- **R3:** square (30 corners, diagonal mean 2.89); ends as drawn (R3.6 / R3.7 right ends 597.4-597.9 where free; the 6c
  EXTRA blobs were where traces leave the corners). R3.5 vs VL007: photo gap 5.63, VL007's ring reads r 6.9 instead of
  7.91: a ring flat (rf8's).
- **U2 balls C4, C5, G6, E5, J5, E3:** d 16.65-16.94, centres within 0.25; each via ring reads r 7.0-7.3 toward its ball
  (rf8's). J9 (d 17.49) and J5 have copper bumps toward their vias (photo gap J9 / VU018 3.35-3.6): balls unchanged.
- **J3.22:** bottom end 592.5 (+0.85, 5 profiles), but the row's free inner ends scatter 590.89-592.60 (mean 591.61 = the
  drawn value): within the type's land-to-land scatter. Corner at the baseline; photo gap along the diagonal 4.43. The
  J3 type's outer ends read 0.28-0.46 inward: below the change threshold.
- **L2.2:** edges within 0.32; ring-to-land gap 3.7-4.1; VL036's ring reads 0.3 small.
- **R6.2:** edge 48.3 (+0.15); photo gap 3.9 (a track / ring matter).
- **C19.1, C23.1, C3, R25.2:** corners at the baseline (C19.1 diagonal 3.24 / 2.63; photo corner gaps C19.1 5.30, C23.1
  4.57; R25.2's "r ~4" corner reads 3.31, arc 2.60).
- **U3:** all lands as drawn within ~0.4 (U3.8 bar 270.84-279.77, foot 267.0; U3.1 foot 267.1; U3.4 bar 329.9-339.1, foot
  343.1-343.7): the 6c "narrower / offset" flag came from `items.py` bounding boxes, wrong for these custom pads. The GND
  lands are not wider than drawn (their mask openings are simply tight). U3.4's bottom +0.25; VL048's ring r 7.4-7.55.
- **U4.7:** its bottom-right corner is cut on the photo by the pour's clearance arc round VL069 (3.4 on the diagonal);
  joined solid into the pour, not visible at 1x: not changed.
- **U4.6:** right edge 59.0-59.5, width 12.16, inside the type's 12.06-13.00 scatter.
- **FB3:** left edges 0.6-0.8 inside, right edge as drawn (161.12); width 22.35 vs 23.1: doubtful, not changed.
- **C25:** C25.2 18.85 x 18.9, C25.1 19.04 x 20.24, per-edge -0.83..+0.39: inconsistent edge to edge, doubtful, not changed.
- **P36 widths:** bottom parts ~22.0, top parts 22.4 (0.2 per side): kept.

## 4. DRC after the changes (my build includes rf8's ring-flat work in progress)

29 violations, 0 unconnected, 12 excluded as decided. Gone since 8a (32): U5.3 / U5.6 / U5.7 / U5.8 clearance and all 3
hole-clearance pairs (with round rings U5.3 vs VU025 would be 3.87, computed; rf8's flat on VU025 clears the rest);
X1.4 vs VL001 / VL002 (computed 4.97 / 5.34 with round rings); R3.5, the U2 balls, U3.4 (through rf8's flats). Left:

| finding | drawn | what it is |
|---|---|---|
| C19.1 / TBM014 | 3.77 | land corner square-drawn; photo 5.30 (step 8c) |
| C23.1 / TBW015 | 3.91 | land corner; photo 4.57 |
| J3.22 / TBS003 | 3.61 | land corner; photo 4.43 |
| L2.2 / VL036 (F.Cu) | 3.61 | ring (0.3 small) |
| R6.2 / TBW010 | 3.64 | track; photo 3.9 |
| F.Cu GND track / via at (611.3, 173.6) | 3.89 | not a land |
| copper_edge P1.S1 | 2.81 (was 3.58) | measured tip vs the tip-corner arc (step 2's estimate r 22 +- 5) |
| copper_edge P1.S4 | 3.33 (was 3.58) | same |
| via_diameter 14, annular_width 7 | | rf8's flats below `board.yaml`'s minimums |

## 5. Checks

- trackcheck (`--work la8`): F.Cu 108, B.Cu 72 joined, 0 open, 0 extra joins (loose only ZF02 / ZB02 / ZB03).
- maskcheck (shared 8a build vs mine; OPEN+ = drawn opening where the photo has mask): U5 box OPEN+ 123 -> 86, WHITE 3479
  -> 3499; X1 OPEN+ 104 -> 24, WHITE 280 -> 289; P1 top OPEN+ 378 -> 380, bottom 166 -> 169 (WHITE unchanged). The openings
  still match; round U5.5 OPEN+ 13 -> 0.
- New NOTEs: TBN013 (U5.2) last segment now 1.16 deg off 45, TBN010 (U5.6) 0.15 deg: both ends inside their lands, not
  edited.

## 6. Doubtful / for the orchestrator

- TBN013: the trace's vertical axis 281.5-281.7, U5.2's centre now 281.87: a short stub inside the land would fix the
  off-45 segment.
- U4 rows (not applied; not flagged, TBW016 / TBW023 would need stubs): the rows read ~0.55 closer to the exposed pad
  each (inner ends +0.63 n 3 / -0.67 n 2; outer +0.30 / -0.38 / -0.82): suggest +-41.875 -> +-41.33.
- U4.7's bottom edge reads 696.2-696.7 at x 58-82 (drawn 697.84).
- U3.5's top end reads 0.75 short (not flagged).
- X1 numbering: the original's marked terminal is our X1.3.
- Doubtful lands: FB3 (137-162, 680-738), C25 (337-397, 70-92), J3.22 (243-253, 563-593).
- P1 tip corner: S1 sits 2.8 from the r 22 arc; whether the finding stays depends on the tongue-tip corner estimate.

Crops: `work\D\views\la8\` (e.g. `u5_after.png`, `x1_after.png`, `p1_left_b_after.png`, `p1_right_fmask_after.png`,
`j3_22.png`, `u3_1.png`, `u4.png`, `fb3.png`, `c25.png`, `r25.png`).

## Addendum 1 (la8, after the orchestrator's follow-up: U4 rows, U4.7, U3.5, TBN013)

1. **U4 pin rows +-41.875 -> +-41.33** (82.66 apart, was 83.75; `footprints/WSON6_2x2_P0.65_EP.yaml`, numbers in pad 1's
   note): top-row inner ends 650.23 / 650.32 / 650.41 (drawn 649.69), U4.1's outer end 622.54 (622.24); bottom-row inner
   ends 705.36 / 705.27 (705.99), outer 733.06 / 732.62 (733.44): each row 0.55 nearer the exposed pad, the part centre
   unchanged (677.76 vs 677.84). Stubs (vertical, inside the land, the run on its axis): TBW016 `[[32.8, 635.97], [53.429,
   635.97], U4.1]` (0.54 stub), TBW023 `[U4.4, [104.611, 719.715], [114.2, 719.715], ...]` (0.545 stub); TBW015, TBW019,
   TBW022 still meet their lands on their own axes.
2. **U4.7's bottom edge 697.84 -> 696.44** (pad-level: `at [-0.7, 0]`, `size [38.6, 63.5]`, mask 1.75 kept): every 2 mil
   along x 58-82 the edge reads 696.03-696.72 (n 13, mean 696.44; thresholds 150 / 170 the same within 0.2); at x 84-98
   the copper runs down into the pour's dip, at x 100-106 (697.3-697.5) it is the pour's own edge; the top edge reads as
   drawn (657.1-658.7, mean ~657.8). The corner cut by the clearance arc round VL069 stays undrawn.
3. **U3.5's top end 533.77 -> 534.45** (pad-level pts, local x 11.8 -> 11.12; `footprints/QFN8_2.5x1.2_P0.5.yaml`): across
   the land's flat middle (x 332.5-336.5) 534.24-534.79 (n 9, mean 534.45; medians at thresholds 150 / 166: 534.54 /
   534.71); the other top-row ends carry traces, the bottom row's free outer ends read as drawn. U3.5's top corners read
   clearly rounded: left undrawn.
4. **TBN013** `[VU034, [245.29, 214.39], [275.85, 214.39], [281.67, 220.21], [281.67, 238.34], U5.2]`: the vertical on its
   measured axis x 281.67 (cuts 281.50 / 281.61 / 281.70), the SE diagonal keeps x-y 61.46, a 0.2 stub inside U5.2; its
   off-45 NOTE is gone, no new NOTE.

Results (`--work la8 --drc`): 30 violations, 0 unconnected, 12 excluded: clearance 7, copper_edge 2, via_diameter 14,
annular_width 7 (the last two rf8's flats in progress); none from these four changes. Clearance left: C19.1 / TBM014 3.77,
C23.1 / TBW015 3.91, J3.22 / TBS003 3.61, L2.2 / VL036 3.61, R6.2 / TBW010 3.64, F.Cu GND track / via at (611.3, 173.6)
3.89, U2.G6 / VU053 3.55 (a ring matter, rf8's VU053). Copper edge: P1.S1 2.81, P1.S4 3.33. trackcheck F.Cu 108 / B.Cu 72
joined, 0 open, 0 extra joins, loose only the islands. maskcheck (shared 8a build vs la8): U3 (F, 255-355 x 525-605)
WHITE 329 -> 329, OPEN+ 116 -> 116; U4 (B, 35-125 x 615-745) WHITE 441 -> 487, OPEN+ 78 -> ~66 (U4.6's outer-end and U4.7's
corner blobs gone). The WHITE increase is under U4.7's new bottom edge ((92.0, 699.6) 6.9 -> 31.1 mil^2 where the pour's
dip copper runs down to ~701; (47.7, 699.5) 12.9 new): with the expansion kept, the opening's bottom moved up 1.4 (699.59
-> 698.19), while B.Mask still shows the opening lower (a mask decision: an asymmetric opening needs a mask graphic).
Crops `u4_after.png`, `u4_ep_bmask_after.png`, `u4_ep_bcu_after.png`. X1's numbering left as it is.

## Addendum 2 (la8: U4.7's opening kept where the photo has it)

GMB16 (`graphics/mask_bottom.yaml`), a B.Mask filled rect (45.52, 696.44) - (109.51, 699.65): bottom 699.65 from B.Mask
(`--ch s --thr 110`, design = photo + (0.57, 0.21)), profiled every 2 mil across x 52-84 and 96-106: 698.65-700.49 (n 21,
mean 699.65, median 699.66, sd 0.54); left end 45.52 = the land's own opening edge (the photo's left edge 45.20-45.38 at
y 690-697); right end 109.51 where the photo's edge pulls in at the corner cut round VL069 (112.21 / 110.17 / 109.51 /
101.90 at y 695 / 697 / 698 / 699); top 696.44 (the land's bottom: the opening's lower-left corner square; above 698.19
it lies inside the land's own opening). Not drawn: the dip to 701.0-702.85 at x 86-94 over the pour's copper dip between
U4.5 and U4.4 (one rect cannot follow it), the run-on into U4.6's opening at x 48-50 / 58. DRC unchanged by GMB16.
maskcheck (box 35-125 x 615-745): shared 8a WHITE 441 / OPEN+ 78; U4 changes before GMB16 487 / ~67; with GMB16 445 (37
blobs) / 67 (5 blobs): the two big WHITE blobs below the pad back to their 8a sizes ((92, 700) 6.9 again, (47.7, 699.5)
gone); the OPEN+ left is at the lands' ends (U4.4 / U4.5 bottom-row sides, U4.3's right side (111.7, 624.1), U4.2's inner
corner (73.8, 651.4)), not at GMB16.

## Addendum 3 (la8: review r8l W1 / W2)

- **W1, U3.1's foot corner: applied, with the photo's own outline** (not the proposed 45-degree 5 x 5 chamfer; pad-level pts
  in `footprints/QFN8_2.5x1.2_P0.5.yaml`, numbers in the note). The cut is real: F.Cu (threshold 158) top edge 579.55 /
  579.24 / 578.24 / 576.77 / 575.69 / 575.20 / 573.63 at x 267.5-270.5, left edge 269.54 / 268.79 / 268.67 / 268.11 / 266.15
  at y 576-580; diagonal inset 4.05 vs 1.68 at U3.4's matching corner and 1.33 at U3.8's (the etch baseline); F.Mask
  shows the same cut (left edge 270.12 -> 267.17 at y 575-580). Steeper than 45 deg (~3.85 wide in x, 6.3 tall in y):
  drawn through board (266.705, 579.95), (268.2, 579.1), (270.55, 573.61) (local [5.46, -8.525] / [6.31, -7.03] / [11.8,
  -4.68]); the 5 x 5 chamfer would sit up to 1.4 off at y 578. Consistent with U3's pin 1 (VBUS) marked by its land shape
  (as U5.1 / X1.3). Mask expansion 2.8 kept (the opening follows the cut). Crop `u3_1_after.png`.
- **W2, C25: both lands shorter: own land** `footprints/SMD0402_P39_C25.yaml`, `parts/bottom.yaml` C25's `fp` points to it
  (position unchanged). Lengths along the axis (B.Cu, fixed thresholds 145 / 152 / 160, 7 profiles per side): C25.1 19.31 /
  19.18 / 19.10 (outer end ~0.5 inside, inner ~0.35 inside, centre 347.71); C25.2 18.86 / 18.75 / 18.64 (outer ~0.9, inner
  ~0.45 inside, centre 386.87); C3.1 / C3.2 / C24.2 measured the same way 19.66-20.27 (the type's 20.05). New land: length
  18.97 (mean of both at 152), pitch 39.16 (pads at +-19.58); width 19.9 and mask 2.35 kept (the two lands disagree on
  width: C25.1 ~19.65, C25.2 ~19.2, both next to the via necks). r8l's 18.9 x 19.9 at 39.15 agrees within 0.1-0.2.
- DRC 8, 0 unconnected, 12 excluded: clearance 6 (C19.1 / TBM014, C23.1 / TBW015, J3.22 / TBS003, L2.2 / VL036, R6.2 /
  TBW010, F.Cu GND track vs the via at (611.3, 173.6)), copper_edge 2 (P1.S1 2.81, P1.S4 3.33). NOTE: TBN005's existing
  off-45 link to C25.1 17.30 -> 17.75 deg (C25.1's centre moved 0.17); no new NOTE. trackcheck F.Cu 108 / B.Cu 72 joined,
  0 open, 0 extra joins. maskcheck (8a -> la8): U3 (F, 255-355 x 525-605) WHITE 329 -> 329, OPEN+ 116 -> 92 (the blob at
  U3.1's corner (266.2, 573.9) 23.9 mil^2 gone); C25 (B, 330-405 x 60-105) WHITE 81 -> 81, OPEN+ 0 -> 0.

## Addendum 4 (la8: step 8c, the clearance spots)

All five spots cleared, plus a sixth pair my U5.1 move had made; DRC 2 violations (the two P1 edge findings), 0
unconnected, 12 excluded, readback 0, no PROBLEM line. Check "no new pair below 3.97": kicad-cli DRC on a copy of the
build with the net class clearance at 3.97 (custom rules and the saved fills kept): 0 pairs below 3.97 (the same check
on the shared 8b build: 7).

| # | spot | photo (centreline cuts) | move | drawn gap |
|---|---|---|---|---|
| 1 | C19.1 / TBM014 | x+y 734.21-734.64 beside C19.1 (x 285-320, n 9, ~734.43); lower half 733.43-733.84 (x 215-260); gap at the etch-rounded corner 5.30 | the long SW run x+y 734.02 -> 734.31 (0.205 perpendicular); corners (334.57, 399.74) / (210.87, 523.44) | 3.77 -> 3.97 |
| 2 | C23.1 / TBW015 | x+y 686.18 / 686.03 / 685.99 / 686.12 / 686.32 (mean 686.13); corner gap 4.57 | SW run 686.15 -> 686.24 (0.06) | 3.91 -> 3.97 |
| 3 | J3.22 / TBS003 | x+y 852.40 / 852.28 / 851.87; centreline from the edges along J3.22's corner diagonal 852.50; gap 4.43 | SW run 852.15 -> 852.66 (0.36); corners (264.397, 588.263) / (254.42, 598.24); the stub in J3.20 0.51 longer | 3.61 -> 3.97 |
| 4 | R6.2 / TBW010 | x 41.82 / 41.62 / 41.29 / 41.58 / 41.69 / 41.76 / 41.63 (y 340-366, mean 41.63); gap ~3.9 | vertical x 41.91 -> 41.57 (onto its measured axis); 0.34 stub inside R7.1; SE leg on R6.1's line, bend (41.57, 373.72) | 3.64 -> 3.98 |
| 5 | VU029 / TGF002 (F.Cu) | x 625.56 / 625.45 / 625.38 / 625.49 / 625.75 / 625.34 / 625.64 (y 164-184, mean 625.52) | x 625.45 -> 625.54 | 3.89 -> 3.98 |
| 6 | U5.1 / TBN015 | y 303.63 / 303.63 / 303.58; photo gap to U5.1 3.52-4.55 (median 3.82) | the run under U5.1 y 303.60 -> 303.64 (corners keep x-y -42.03 / x+y 605.19) | 3.94 -> 3.98 |

Neighbours along the moved runs: VL035 (spot 1) limits TBM014: its drawn gap 4.19 -> 3.98 at x+y 734.31 (photo 4.99);
its B.Cu ring reads 7.35 toward the trace (7.84 elsewhere); the run's lower half reads 0.4-0.6 NW of the single drawn
axis (one 45-degree run kept, as the drafter did). VU074 (spot 4) 4.80 -> 4.46 drawn, photo 4.98 (its ring ~0.5 flat
toward the trace). RESET_N under U5.1 (spot 6) 4.25 -> 4.21 (photo 3.30-4.25). Files: tracks/B.Cu/mid.yaml (TBM014),
west.yaml (TBW015, TBW010), south.yaml (TBS003), north.yaml (TBN015), tracks/F.Cu/gnd6.yaml (TGF002). trackcheck F.Cu
108 / B.Cu 72 joined, 0 open, 0 extra joins.

## Addendum 5 (la8: TBM014 refit, TBW010 checked)

- **TBM014: two 45-degree pieces with the photo's step, not one line.** 45-degree cuts every 4 (0.5-1 round x 266-282):
  lower part x 216-272 centreline x+y 733.66 (sd 0.12, n 19), upper part x 276-328 734.48 (sd 0.16, n 17); a step between x
  273 and 275.5 (733.56 -> 734.48), not a slope: both edges step (NW 731.1 -> 732.1, SE 736.4 -> 737.0), visible on the
  crop, the pour edges beside it do not step. One best-fit line through all 29 cuts (0.296 deg off 45, rms 0.167, max
  0.38) keeps the step in its residuals and leaves C19.1 at 3.926 (< 3.937): not used. Drawn: upper x+y 734.48 from
  (334.57, 399.91) to (274.18, 460.3), a 0.82 horizontal step to (273.36, 460.3), lower x+y 733.66 to (210.87, 522.79);
  ends join the vertical runs as before (crop `tbm014_jog_after.png`). Drawn gaps: C19.1 (square corner) 4.09 (photo 5.30
  at the etch-rounded corner); VL035's round pad r 7.25 5.10 (photo 4.99: ring edge 7.35, trace edge 12.34 from the
  centre), its fill (PZB_VL035, RB35) 5.05.
- **TBW010: no change.** One line at x 41.57 fits: beside R6.2 / VU074 (y 346-370) 41.62 / 41.29 / 41.58 / 41.69 / 41.76 /
  41.63 / 41.42 (mean 41.57); below R7.1 (y 334-342) 41.85-42.07 is the flare into that land. VU074 has a smaller round pad
  on B.Cu (r 7.25) plus its pad zone cut by RB05: drawn 5.12 to the pad, 4.95 to the fill vs the photo 4.97-5.00 (ring edge
  7.30-7.43, trace edge 12.27-12.55); the 4.46 quoted before was to a full ring not drawn there.
- Checks: DRC 0 violations, 0 unconnected (the P1 edge findings now under the orchestrator's exception rule); readback 0;
  the 3.97 test: 0 pairs below 3.97; trackcheck F.Cu 108 / B.Cu 72 joined, 0 open, 0 extra joins. Only
  tracks/B.Cu/mid.yaml changed in this round.
