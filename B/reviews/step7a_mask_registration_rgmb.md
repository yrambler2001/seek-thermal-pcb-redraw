# Board B step 7a: mask-photo registration and the fab's mask / silk shifts (rgmb, 2026-12-01)

Agent `rgmb` (Opus), report only. No decision file and no `frame.yaml` were changed. The proposal (the exact
`layers:` lines for the five mask photos and the `fab_shift:` block) is `work\B\views\rgmb\frame_mask_proposed.yaml`;
crops are in `work\B\views\rgmb\`. F.Notes / B.Notes borrow F.Mask@3Top2 / B.Mask@4Bottom2, so they have no entries.

## Result in short

| photo | model | holes / rings / land axes used | rms holes / rings (2-D) | rms lands x / y | leave-one-out holes / rings / lands | field over the board | land check (median) |
|---|---|---|---|---|---|---|---|
| F.Mask (5Top3) | W deg 2 | 120 / 39 / 31+39 | 0.15 / 0.27 | 0.20 / 0.17 | 0.16 / 0.28 / 0.19 | dx -0.10..+0.69, dy -0.31..+0.38 (max 0.79) | (-0.06, +0.01) |
| F.Mask@1Top | W deg 2 | 121 / 33 / 27+33 | 0.18 / 0.22 | 0.18 / 0.15 | 0.19 / 0.24 / 0.17 | dx -0.48..-0.10, dy +0.04..+0.51 (max 0.58) | (-0.03, +0.00) |
| F.Mask@3Top2 | W deg 2 | 119 / 37 / 30+31 | 0.15 / 0.26 | 0.21 / 0.21 | 0.16 / 0.27 / 0.21 | dx -0.09..+0.73, dy -0.23..+0.43 (max 0.76) | (-0.05, +0.03) |
| B.Mask (2Bottom) | B.Cu field + W deg 2 | 119 / 64 / 140+148 | 0.20 / 0.34 | 0.26 / 0.23 | 0.21 / 0.35 / 0.26 | dx -0.75..-0.05, dy +0.41..+1.99 (W -1.41..-0.06 / -1.27..-0.14) | (-0.02, +0.00) |
| B.Mask@4Bottom2 | B.Cu field + W deg 2 | 115 / 45 / 130+144 | 0.16 / 0.36 | 0.29 / 0.20 | 0.17 / 0.37 / 0.25 | dx -0.40..+0.47, dy +0.69..+2.72 (W -0.35..-0.06 / -0.12..+0.15) | (-0.07, +0.02) |

Field = where the photo shows a design point minus the design point (mil), written as degree 2 padded to 10 in
frame.yaml's normalisation (centre / scale (691.945, 236.195)); "field over the board" = on a grid 18 mil inside the
outline box. Counts of vias are of 138. Checked through fa.py's own mapping with the entries put into a copy of the frame
in memory: the polynomials agree within 0.0001; U2's balls on B.Mask median (-0.13, -0.13) (U2's drawn lands sit about
that far from their copper, see 3).

**Fab shifts (proposed `fab_shift:`):**
- **F.Mask: mask (-0.20, +0.63)** (28 openings of 14 parts; x n 16 sd 0.21, y n 26 sd 0.32); **silk: no reference on
  the top**, proposed (0, 0) = taken as printed.
- **B.Mask: mask (-1.29, +0.22)** (187 openings of 53 parts; x n 159 sd 0.27, y n 160 sd 0.24); **silk (-2.22, +3.44)**
  from the U2 body outline (see 5 and "Doubtful").

## 1. Measuring the vias

All 138 vias (F.Cu ring centres = the design points; N 127 ring 15.5, L 11 ring 17.6, one drill 7.1) on seven photos, with
rgm's method from board C: measure.py's circle code (72 rays, same profile sampling, robust circle fit), but per ray the
first crossing of the right polarity inside a radius window: hole = dark->light at r 2.4-4.8; ring = light->dark at r
6.8-8.8 (N) / 8.0-9.8 (L); threshold per via = the midpoint of the local levels. Kept: holes rms < 2.6 px, >= 28 rays,
>= 80 % inliers, r 3.0-4.7; rings rms < 2.2 px (see below), r 7.2-8.3 (N) / 8.3-9.4 (L); the six L vias inside J3-J9's
contact lands give no free ring and are not used for rings.

Copper photos (method check and the hole targets):
- F.Cu rings sit on the design points: (-0.00, -0.00), sd 0.06 (118 rings).
- **F.Cu drill - ring: (-0.97, +1.01)**, sd (0.33, 0.31), n 134 (N (-0.94, +1.05), L (-1.08, +0.96)); no trend over the
  board (degree 1 rms 0.44 vs constant 0.46). Step 4a: (-0.95, +1.02).
- B.Cu (its field applied) drill - ring: (-0.92, -0.30), sd 0.48 (step 4a (-0.92, -0.32)).
- The drill's exit on the bottom (B.Cu hole, raw frame) sits (-0.07, -0.20) from its entry on the top (F.Cu hole), sd
  (0.29, 0.36), n 131: the drills wander a little through the 1.2 mm board.

Through the mask, both sides look as the brief says: the ring is copper under the green mask (lighter green), the hole
open and dark with a bright rim (crops `top_vias.png`, `bot_vias.png`). Holes found on 115-121 vias per photo. The rings
are weak through the mask: their edge is soft and many fits catch the hole's bright rim instead (those drift towards the
hole, by up to 1 mil); with rms < 2.2 px only 33-42 rings (top) and 45-64 (bottom) are usable; the 2.2-2.6 px band (10-20
more per photo) scatters 0.5-0.7 in y and is left out. VW009 / VW028-VW031 (in U3's window) and VW007 (own opening) give
holes on all three top photos (even with U3 on) but no ring (silver ring in an opening).

## 2. The hole target, the rings, and what puts the lands right

**Hole target.** With the brief's model (hole target = the via point + F.Cu's constant drill offset (-0.97, +1.01)) the
holes scatter 0.46-0.50 (top) and 0.73-0.82 (bottom, 2-D rms), because each drill sits differently in its ring (sd 0.33 on
F.Cu itself, and the bottom exit wanders again). Measuring **the same hole on the same side's copper photo** (top: F.Cu;
bottom: B.Cu with its field, in the raw frame) and using that as the target removes this: hole - same hole on the copper
photo scatters only 0.11-0.20 per axis (0.15-0.20 2-D after the fit). This is a per-via version of the drill offset
(its mean is F.Cu's (-0.97, +1.01) on the top); on the bottom it also avoids the -0.2 y bias of using the top's entry for
the bottom's exit. The bottom's model is otherwise C's: rings target B's artwork (via point + the B.Cu field), holes the
drills (now as B.Cu sees them), lands the drawn land + the B.Cu field; W = the mask photo's own misregistration.

**Rings, holes and lands disagree by 0.1-0.3** (medians of W per kind):

| photo | holes | rings | lands |
|---|---|---|---|
| F.Mask | (+0.14, -0.29) | (+0.21, -0.31) | (+0.09, -0.14) |
| F.Mask@1Top | (-0.03, -0.07) | (-0.03, +0.15) | (-0.16, +0.11) |
| F.Mask@3Top2 | (+0.14, -0.27) | (+0.20, -0.35) | (+0.09, -0.08) |
| B.Mask | (-0.02, -0.14) | (+0.01, -0.13) | (-0.25, -0.25) |
| B.Mask@4Bottom2 | (+0.10, +0.03) | (+0.24, +0.35) | (-0.15, -0.05) |

The lands are drawn right: on the copper photos the same measurement gives F.Cu lands - drawn (+0.01, -0.03) (30 / 35
axes) and B.Cu (-0.06, -0.06) (138 / 156; U2 (-0.14, -0.12)). Land on the mask photo minus the same land on the copper
photo: F.Mask (+0.11, -0.20), 1Top (-0.09, +0.12), 3Top2 (+0.10, -0.12), B.Mask (-0.15, -0.16), 4Bottom2 (-0.01, +0.02),
i.e. within 0.1-0.2 of what the holes say. **The land check decides** (brief: take what puts the lands right; as on C,
the bottom needs the lands):

| photo | via-only fit (holes + rings, W deg 2), lands at | holes at F.Cu's constant offset, lands at | proposed (lands set the constant) |
|---|---|---|---|
| F.Mask | (-0.09, +0.14) | (-0.07, +0.09) | (-0.06, +0.01) |
| F.Mask@1Top | (-0.17, +0.18) | (-0.16, +0.07) | (-0.03, +0.00) |
| F.Mask@3Top2 | (-0.06, +0.21) | (-0.07, +0.19) | (-0.05, +0.03) |
| B.Mask | (-0.30, -0.17) | (-0.26, -0.06) | (-0.02, +0.00) |
| B.Mask@4Bottom2 | (-0.29, -0.10) | (-0.34, -0.22) | (-0.07, +0.02) |

So the proposal fits W to the holes (per-via targets, one free constant), the rings (one free constant) and the lands:
the lands set W's constant, the holes (spread over the whole board, 115-121 per photo) its shape. Free constants:
holes (+0.01..+0.30, -0.23..+0.18), rings (+0.06..+0.36, -0.24..+0.46) (the rings seen through the bottom mask again read
+0.2..+0.5 off, as on C).

**Degree.** Leave-one-out (2-D for vias, per axis for lands) of W degree 0 / 1 / 2 / 3, and a leave-a-band-out check
(the board cut into six x bands, each predicted from the other five; per axis):

| photo | holes | rings | lands | band-out holes | band-out lands |
|---|---|---|---|---|---|
| F.Mask | .21 / .21 / **.16** / .16 | .36 / .34 / .28 / .28 | .21 / .19 / .19 / .19 | .15 / .17 / .12 / .13 | .21 / .20 / .20 / .21 |
| F.Mask@1Top | .23 / .20 / **.19** / .18 | .23 / .25 / .24 / .23 | .17 / .18 / .17 / .15 | .16 / .15 / .14 / .14 | .18 / .19 / .19 / .17 |
| F.Mask@3Top2 | .22 / .22 / **.16** / .15 | .32 / .31 / .27 / .27 | .27 / .24 / .21 / .21 | .16 / .18 / .13 / .13 | .26 / .24 / .22 / .23 |
| B.Mask | .33 / .28 / **.21** / .20 | .39 / .37 / .35 / .34 | .30 / .27 / .26 / .25 | .25 / .22 / .17 / .16 | .31 / .28 / .28 / .27 |
| B.Mask@4Bottom2 | .17 / .17 / **.17** / .17 | .39 / .39 / .37 / .40 | .26 / .26 / .25 / .25 | .12 / .12 / .13 / .12 | .28 / .28 / .27 / .26 |

Degree 2 is clearly better than 1 on F.Mask, 3Top2 and B.Mask (holes 0.21-0.28 -> 0.16-0.21), slightly on 1Top, and equal
on 4Bottom2 (holes 0.17 for all degrees, rings / lands slightly better at 2). The cubic is never clearly better (1Top's
lands 0.15 vs 0.17 on 27 / 33 axes only), so **W degree 2 on all five photos** (C needed only degree 1: with C's constant
drill offset the holes were too noisy to show the curvature). The photo-to-photo check agrees: B.Mask's holes minus
4Bottom2's (raw) need degree 2 (rms 0.31 / 0.24 / 0.15 for degree 0 / 1 / 2; difference (-1.08, -1.35) at the bottom-right
corner, (-0.70, -0.56) top-left), while F.Mask and 3Top2 are the same picture geometrically (holes 0.09-0.10 rms apart at
any degree).

**Dropped points** (robust fit, > 3.5 sigma per kind; hole sigma is ~0.16, so a hole goes at ~0.35):
- Lands: J2.1 / J2.5 (top, +0.87..+1.33 y): J2 sits in one shared window (bare laminate round and between its five lands,
  crop `j2.png`) and the traces leaving the lands are exposed in it, so the silver runs on past the land end. J6.1 (top,
  -0.59..-0.84 y, all three photos): its silver top edge reads 1.4 above the copper's top edge on F.Cu (which matches the
  drawn land within 0.2) - light at the opening edge, not the drawing (crop `j6_1.png`). C22.1 (top, -0.70..-0.74 y): an
  exposed neck at the land's top-left corner (crop `c22_1.png`). FID1.1 (F.Mask only, +0.58 y). U6.1 (bottom, +0.77..+0.86
  x, both photos): exposed copper at the land's right end (crop `u6_1.png`). U2.B10 / U2.H3 / U2.A5, C24.2 (one photo each,
  0.74-0.97).
- Rings: VE021 (top, +1.60..+1.81 y): a trace leaves the ring, so its edge is partly missing (crop `ve021.png`); VE022,
  VCW007, VCW014 (top), VCW008, VCE002, VCE020 (bottom): one photo each, 0.65-0.92.
- Holes: VCW028 (all top photos, +0.36..+0.48 x), VCW017 (both bottom photos, +0.54..+0.81 x), VE022 (+0.49..+0.54 x, two
  top photos), VW014 / VW033 / VCE008 / VCE029 (two top photos, 0.35-0.73) - the same via on several photos of a side,
  so probably the copper photo's hole fit (the shared target); the rest (VE001, VE010, VW018, VCW012, VE004, VE024,
  VCW026 / 027, VW010 / 017 / 021 / 027) one photo each, 0.35-0.9 (debris or a reflection in the hole).

## 3. Land check (with the proposed fields)

Medians per group, x / y (n), lands seen in their openings (silver centres) minus the drawn lands:
- F.Mask: 0402s -0.08 / +0.07 (9 / 9), U3's bond fingers -0.05 / -0.03 (4 / 18), U5 -0.06 / +0.03 (5 / 6), J2 -0.05 /
  +0.15 (6 / 1), J6 +0.15 / -0.22 (4 / 3), FIDs -0.11 / +0.06 (3 / 2).
- F.Mask@1Top and @3Top2: within +-0.16 per group except J6 (-0.16..+0.14 / -0.18..-0.26); U3's fingers are seen on
  both (U3 on): -0.04..-0.15 / -0.04..-0.05 (3-4 / 9-15).
- B.Mask: U2's balls -0.11 / -0.11 (80 / 82), 0402s +0.07 / +0.06 (33 / 29), other lands +0.08 / +0.11 (24 / 34), FIDs
  -0.15 / +0.12 (3 / 3). B.Mask@4Bottom2: U2 -0.13 / -0.09, 0402s +0.03 / +0.14, others +0.06 / +0.11.
- U2's -0.1 is in the drawing: on B.Cu itself U2's copper - drawn is (-0.11, -0.14) (the step-4a review's (-0.10,
  -0.14)), so with the lands' median at 0 U2 reads -0.1 and the rest +0.1. Also, U2's balls on every bottom photo (B.Cu
  too) are about 0.2 % wider apart in x than drawn (slope +0.47..+0.57 over U2's 283 mil; y -0.12..-0.17): the photo's
  local scale at U2 (step 4a: "U2's x / y 0.3 % is local; one scale kept"). The holes and rings in U2's box show no slope.

## 4. The fab's mask shift

Method: per land, 7 profiles across each side from the land outward; the silver edge (gray 175) first, then the mask
edge = the first saturation crossing of **S 160** within 7 mil beyond it. B's green mask is more saturated than C's: mask
over laminate S 200-230, mask over copper S 110-180, bare laminate in the opening S 55-145 with a purple fringe (S ~135)
next to the silver, so C's S 105 / 125 would have caught the fringe. A side bordering mask over copper gives no crossing
and is dropped; each side = the cluster of profiles within 0.6 of their median (>= 3); both sides of an axis needed.
U2's balls and the FIDs by 72-ray circle fits. On the `--mark` crops (`mark_c12_1.png` top, `mark_u2f5.png` bottom) the
crossing sits on the outer edge of the thin light rim round each opening, where the full green starts. Shift = opening
centre (the photo's proposed field applied) - drawn land centre. Shared windows not used: U3 and J2 on the top; X1, L3,
R2, R3, U1, U4 on the bottom.

**Top (F.Mask): (-0.20, +0.63)**; x n 16, sd 0.21; y n 26, sd 0.32; 28 openings of 14 parts at x 279-1225 (C12, C13,
C22, C25, R1, R25, R26, L6, L7, U5, J6, FID1-FID3). By part, y: 0402 C +0.42 / R +0.43, FIDs +0.58, U5 +0.65, J6 +0.71,
L6 / L7 +0.83; x: U5 -0.25, C -0.14, FIDs -0.17. Over the board: linear terms +0.24 (x, per half board) / none (y), sd
unchanged; regions (y) x 450-700 +0.43, x 700-950 +0.83, x > 950 +0.66. The left third has only FID1 (U3's window
fills it). Registration-free (opening - silver on the same photo) (-0.14, +0.64). F.Mask@3Top2 (-0.19, +0.59),
F.Mask@1Top (-0.04, +0.67). The top's sample is small: standard error ~0.05 (x) / 0.06 (y).

**Bottom (B.Mask): (-1.29, +0.22)**; x n 159, sd 0.27; y n 160, sd 0.24; 187 openings of 53 parts over x 72-1349 (U2's 99
balls, the 0402s, J1, J4 / J5 / J7 / J8 / J9, six TPs, L1 / L4 / L8 / L27, Q1, U6, FID4-FID6). No trend over the board (linear terms <= 0.18).
By part: U2's balls (-1.34, +0.15), the other openings (-1.21, +0.35) (y: 0402 C +0.40, R +0.45, J +0.33, TP +0.53, FIDs
+0.38). Registration-free (-1.33, +0.21), and there U2 +0.20 vs the others +0.22 in y: **unlike C, the bottom mask has no
U2 / rest split of its own**; the 0.2 split against the drawn lands is U2's drawn lands sitting ~0.1 off their copper (see
3). Across U2's columns the field-corrected x runs -1.00 (column 1) to -1.71 (column 10) while the registration-free
values are flat (-1.15..-1.44): U2's 0.2 % local scale (see 3); the mean is unaffected. B.Mask@4Bottom2: (-1.40, +0.16)
(U2 (-1.44, +0.06), others (-1.32, +0.31)). Outliers: C19.2 (+1.34 y), J4.1 (-0.82 y), J1.9 (-0.38 x).

## 5. The fab's silk shift

**Bottom: (-2.22, +3.44), from the U2 body outline; see "Doubtful" 2.** The outline is a square of ink lines, 355.1 x
353.2 mil between line centres (9.02 x 8.97 mm: the 9 mm package), ink 3.9-5.4 wide. Each side measured by 24-30
profiles across the line (gray >= 190, the ink plateau 3-9 wide), sd 0.34-0.42 per side, straight (slopes <= 0.0009):
L 552.66, R 907.77, T 20.21, B 373.42 (the proposed field applied; crops `u2silk_tl.png`, `u2silk_br.png`, overview
`u2_outline.png`). Centre (730.21, 196.82) against U2's land centre (732.43, 193.38) (the mean of the 100 drawn balls).
B.Mask@4Bottom2 gives (-2.41, +3.48). Taking the outline minus U2's silver centre in the raw photo instead gives (-2.17,
+3.81) / (-2.38, +4.07): the 0.4 in y is the field's curvature between U2's centre and the outline's far-apart lines
(the B.Cu field's y-squared term), so y is good to about +-0.4, x to +-0.2.

**Top: no reference.** B prints no designators. The silk circle near the RESET_N via is centred at (724.3, 103.5), d 59.2
(180-ray fit of the ink ring, rms 0.6; the same on 3Top2): 9.3 from VCW012 (732.3, 98.8) and on no other via or part, so
it is not a reference. The rest of the top silk is the board text, the MyRsky logo and the fab marks (crops
`top_overview_w.png`, `top_overview_e.png`). So the proposal gives silk (0, 0) (taken as printed, as on C).

## Doubtful points and odd things

1. **B.Mask (2Bottom) is curved against the other bottom photos**: W reaches (-1.41, -1.27) at the bottom-right corner
   and (-1.11, -0.61) at the top-left (B.Mask minus 4Bottom2's holes directly: (-1.08, -1.35) / (-0.70, -0.56)). The
   corner values are past the last via (vias x 48-1348, y 31-434), so they are extrapolated; near the board's
   bottom-right corner (x > 1300, y > 400) compare with B.Mask@4Bottom2, whose W stays within 0.35.
2. **The bottom silk shift (-2.22, +3.44) is 4 times C's (-0.51, -0.33)** and rests on one feature plus the assumption
   that the outline is centred on the balls (the package outline: its size matches within 0.03 mm). Nothing else on the
   bottom silk is centred on a part to confirm it. The bottom silk drafter should look at it against the other bottom
   silk before using it.
3. **Vias and lands disagree by 0.1-0.3** on every photo (table in 2); the lands decide (they are what the openings are
   compared with). The cause is not clear (the bright rim of a tented hole may be lit from one side; the silver edge
   inside an opening may be shaded on one side).
4. **The top mask shift rests on 28 openings** (16 with x), most at x 450-1225, with a spread by part in y from +0.42
   (0402s) to +0.83 (L6 / L7); U3's and J2's windows cannot be used.
5. **J2's five lands sit in one shared window** (bare laminate between them, crop `j2.png`): for the top mask drafter
   this is a traced window like U3's, not five land openings.
6. U2's 0.2 % local x scale (on B.Cu too) leaves +-0.35 x across U2's columns between the drawn lands and both the silver
   and the openings; within the land rms.
7. The top rings seen through the mask are poor (a third usable); the holes carry the top fits.
8. Method differences from C, for whoever compares the two boards: per-via hole targets (same hole on the same side's
   copper photo) instead of a constant drill offset, a free hole constant besides the free ring constant, W degree 2
   instead of 1, the mask edge at S 160 instead of S 105 / 125.

Helper scripts (temporary, scratch folder `rgmb`): `viafit.py` (via circle fits), `fit.py` (fit variants, hole targets,
degrees 0-3), `final.py` (the chosen model, leave-one-out, leave-a-band-out, land check), `openings.py` (silver and mask
edges per land), `landcmp.py` (lands on the copper vs mask photos), `shift.py` (mask shift), `silk.py` (U2 outline),
`silkcircle.py` (the top circle), `propose.py` (writes the proposal and checks it through fa.py).
