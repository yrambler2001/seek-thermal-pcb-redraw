# Board C step 7a: mask-photo registration and the fab's mask / silk shifts (rgm, 2026-11-29)

Agent `rgm` (Opus), report only. No decision file and no `frame.yaml` were changed. The proposal (the exact
`layers:` lines for the five mask photos and the `fab_shift:` block) is `work\C\views\rgm\frame_mask_proposed.yaml`;
crops are in `work\C\views\rgm\`. F.Notes / B.Notes borrow F.Mask@3Top2 / B.Mask@4Bottom2, so they have no entries.

## Result in short

| photo | model | rings / holes / land axes | rms rings / holes (2-D) | rms lands x / y | leave-one-out rings / holes / lands | field over the board | land check (median) |
|---|---|---|---|---|---|---|---|
| F.Mask (5Top3) | W deg 1 | 102 / 120 / 32+34 | 0.23 / 0.44 | 0.16 / 0.21 | 0.24 / 0.45 / 0.18 | dx -0.00..+0.18, dy -0.23..+0.21 (max 0.27) | (+0.02, +0.01) |
| F.Mask@1Top | W deg 1 | 105 / 118 / 34+42 | 0.26 / 0.44 | 0.18 / 0.23 | 0.26 / 0.45 / 0.20 | dx -0.02..+0.13, dy -0.32..+0.46 (max 0.47) | (-0.06, +0.05) |
| F.Mask@3Top2 | W deg 1 | 103 / 118 / 31+36 | 0.23 / 0.43 | 0.16 / 0.21 | 0.24 / 0.43 / 0.18 | dx +0.00..+0.15, dy -0.19..+0.26 (max 0.29) | (-0.00, +0.03) |
| B.Mask (2Bottom) | B.Cu field + W deg 1 | 74 / 119 / 142+179 | 0.49 / 0.65 | 0.26 / 0.22 | 0.50 / 0.65 / 0.23 | dx -0.08..+0.58, dy -1.70..-1.35 (max 1.71) | (-0.04, -0.01) |
| B.Mask@4Bottom2 | B.Cu field + W deg 1 | 91 / 122 / 137+180 | 0.41 / 0.66 | 0.25 / 0.21 | 0.42 / 0.66 / 0.22 | dx -0.17..+0.53, dy -1.65..-1.35 (max 1.65) | (-0.04, +0.00) |

Field = where the photo shows a design point minus the design point (mil), written as degree 2 padded to 10
coefficients in frame.yaml's normalisation (centre / scale (685.92, 236.0)); "field over the board" = on a grid 18
mil inside the outline box. Counts are of 137 vias.

**Fab shifts (proposed `fab_shift:`):**
- **F.Mask: mask (-0.56, -1.18)** (35 openings of 17 parts; x n 30 sd 0.23, y n 19 sd 0.32); **silk: no reference on
  the top** (no body outline or box centred on a part), proposed (0, 0) = taken as printed.
- **B.Mask: mask (-1.54, +0.48)** (158 openings of 41 parts; x n 123 sd 0.29, y n 150 sd 0.43), but y depends on the
  part: U2's balls +0.27, every other opening +0.88 (below); **silk (-0.51, -0.33)** from the U2 body outline.

## 1. Measuring the vias

All 137 vias (F.Cu ring centres = the design points; types S 32 / L 101 / R 4) on seven photos. A small script uses
measure.py's own circle code (72 rays, same profile sampling, robust circle fit) but takes, per ray, the first crossing
of the right polarity inside a radius window, like step 4a's ring fits: drill hole = dark->light at r 2.0-4.6 (S) /
2.6-5.4 (L, R); ring = light->dark at r 7.0-9.4 (S, L) / 9.0-10.4 (R); threshold per via = midpoint of the local
levels. Kept: rms < 2.6 px, >= 28 rays, >= 80 % inliers, radius plausible (hole 2.3-4.0 / 3.0-5.0, ring 7.3-9.0 /
8.6-10.0).

Checks on the copper photos: F.Cu rings sit on the design points with rms 0.08 (132 rings), so the method matches the
step-4a positions; F.Cu drill - ring = (-0.76, -0.22) (S (-0.64, -0.26), L (-0.85, -0.21), R (-1.00, +0.23); step 4a
(-0.79, -0.20)); B.Cu (with its field) drill - ring = (-1.04, +1.32), with a y slope of -0.26 over the board's half
height (step 4a: (-1.04, +1.35), "the drills do not follow B's 0.1 % y stretch").

Through the mask, both sides look as the brief says: the ring is copper under the mask (cream / olive), the hole open
and dark. Holes found on 119-123 vias per photo, rings on 102-105 (top) but only 74 / 91 (bottom): on the bottom many
rings are joined to U2's dogbones or have rough edges through the mask (35 / 26 fail the rms limit).

## 2. What the holes and rings say, and the hole offset

**Top.** The top photos sit almost on the F.Cu frame already: rings (-0.02..+0.01, -0.04..-0.08), holes (relative to
the F.Cu drill offset) (+0.09..+0.10, -0.02..-0.04). The fixed and the free hole offset give the same field (free
extra (+0.08..+0.10, +0.01..+0.04)); the land check is good either way (+0.06 / +0.06 on F.Mask with the via-only fit).

**Bottom.** On B.Mask the holes sit where they sit on the top photos (the photo set is aligned on the drill holes):
hole - via point = (-0.76, -0.26) raw, while the rings sit at (+0.25, -1.38), i.e. where the B.Cu field puts B's
artwork (B's copper is ~1.5 mil off the drills in y, step 4a). So one constant hole offset at the via point cannot serve
both: the fixed offset (-0.79, -0.20) with rings and holes in one field gives rms 0.58-0.78 / 1.03-1.11 and lands off by up
to 1 mil; a free hole offset finds (-0.17..-0.22, +1.29..+1.38) = B's artwork-to-drill offset and fits (rms 0.46 /
0.67). The physically clean model: field = the B.Cu field (B's artwork) + W (the photo's own small misregistration),
the rings' target = the via point, the holes' target = the drill in design coordinates (via point + F.Cu's drill
offset per type, no free constant). W comes out small: holes (+0.04..+0.05, 0.00..+0.05), rings (+0.05..+0.06, +0.21..+0.32).

**The land check decides** (brief: take what puts the lands right). Silver centres of the lands in their openings
(the finish is the copper) against the drawn lands (U2's balls by circle fits, other lands by both sides of each axis;
lands whose silver size differs from the drawn size by > 2.5 not used):

| bottom variant (B.Mask / 4Bottom2) | lands, median offset |
|---|---|
| rings + holes, fixed hole offset in the B.Cu frame (W deg 1) | (-0.15, -0.18) / (-0.18, -0.19) |
| rings + holes, free hole offset | (-0.15, -0.27) / (-0.19, -0.31) |
| holes only (W deg 0 / 1) | (-0.12..-0.14, -0.06..-0.08) / (-0.14, -0.03..-0.04) |
| rings only (degree 2) | (-0.15, -0.32) / (-0.20, -0.31) |
| **proposed: rings (free constant) + holes (fixed) + lands, W deg 1** | **(-0.04, -0.01) / (-0.04, +0.00)** |

The rings seen through the bottom mask read (+0.12..+0.15, +0.28..+0.33) away from where the holes and the lands put
B's artwork (on the top only (-0.03..-0.09, -0.06..-0.10)). This looks like an optical effect of looking at the ring
edge through the mask, and it is the same on both bottom photos. Holes and lands agree within ~0.13. So the proposal
fits W to the holes and the lands and gives the rings one free constant. I used the same model on the top photos, so
all five entries are made the same way. On the top it changes the field by less than 0.1 compared with the via-only fit.

**Degree.** Via-only fits, leave-one-out of the rings for degree 0 / 1 / 2 / 3: F.Mask 0.26 / 0.24 / 0.24 / 0.24,
1Top 0.27 / 0.26 / 0.24 / 0.24, 3Top2 0.26 / 0.26 / 0.25 / 0.28, B.Mask 0.52 / 0.53 / 0.47 / 0.57, 4Bottom2
0.43 / 0.42 / 0.42 / 0.43. The cubic is never clearly better and runs to 0.6-1.7 (top) / 1.3-2.9 (bottom) at the
corners, so no cubic. For W in the proposed model, the lands' leave-one-out for degree 0 / 1 / 2 is: F.Mask 0.20 / 0.19 /
0.22, 1Top 0.24 / 0.21 / 0.23, 3Top2 0.21 / 0.19 / 0.21, B.Mask 0.27 / 0.24 / 0.24, 4Bottom2 0.25 / 0.23 / 0.23. So W
is degree 1. On the bottom the total is the B.Cu field (degree 2) + W (degree 1).

**Dropped points** (robust fit, > 3.5 sigma; each one looked at or explained):
- VCW035 hole (all photos, +0.95..+1.70 y): its drill sits (-0.06, +1.04) off the board's usual drill-to-ring offset
  on F.Cu too, so this is the via's own drill, not the photo.
- VE015 ring (F.Mask, 3Top2, +0.78 y) and VW027 ring (3Top2, +0.82 y): R-type rings joined by a trace (VE015: the
  trace leaves downward), so the ring edge is partly missing (crop `ve015.png`).
- VE005 hole (3Top2, -0.96 y): one photo only, so a measurement outlier (debris or reflection in the hole).
- C27.1, R22.1 (top, +0.56..+0.99 y), C16.1, C18.1, R2.6, C8.2 (bottom, +0.8..+1.3): exposed trace stubs inside the
  opening join the silver to the land, so one side of the land cannot be measured (crops `c27.png`, `c16.png`).
- U2.G8 (-1.0 x) and U2.E5 (+1.1 y): a dogbone stub inside the opening pulls the silver circle (crop `u2g8.png`).
- U3.2 / .12 / .14 / .21 / .23 (top, 0.6-0.9 on the 12.4-wide axis): exposed traces at the land ends in U3's window.

## 3. Land check (with the proposed fields)

Medians per group, x / y (n):
- F.Mask: 0402-type 2-land parts +0.02 / +0.02 (12 / 8), U5 / J2 / U1 / L +0.02 / -0.13 (15 / 4), U3's land row
  -0.11 / -0.00 (2 / 19), FIDs -0.02 / +0.13 (3 / 3). 1Top and 3Top2: within ±0.2 per group (U3's lands are visible
  on both, despite U3 being on).
- B.Mask: U2's balls -0.02 / -0.08 (91 / 91), 0402-type parts -0.15 / +0.07 (23 / 36), other lands -0.04 / +0.01
  (25 / 49), FIDs -0.04 / +0.03. 4Bottom2 the same within 0.04.
- Cross-check through fa.py's own mapping (the proposed entries put into a copy of the frame in memory): U2's balls
  on B.Mask median (-0.04, -0.05).

## 4. The fab's mask shift

Method: each land's opening edge = where the green mask starts. This is a crossing of the saturation channel (mask
S 145-185; silver finish S 10-40; bare laminate inside the opening S 45-90), at S 105 on the top and S 125 on the bottom,
on 7 profiles per side across both sides of an opening. Each side is the cluster of profiles within 0.6 of the median
(>= 3 profiles); a side that borders mask-over-copper (S ~70, no crossing) is dropped. U2's balls and the FIDs use
72-ray circle fits. Shift = opening centre (the photo's proposed field applied) - drawn land centre. Shared windows
are not used (U3's land row, X1). On the `--mark` crops (`l7_mark.png` top, `b_mark.png` bottom, `u2c3.png`) the
crossing sits on the outer edge of the thin light rim round each opening, where the green starts.

**Top (F.Mask): (-0.56, -1.18)**, x n 30, sd 0.23; y n 19, sd 0.32; 35 openings of 17 parts at x 558-1230 (0402s,
U5, J2, L6 / L7 / L27, FID2 / FID3). By part (x / y): 0402 C -0.61 / -1.26, R -0.48 / -0.82, L -0.71 / -1.25, U5
-0.49 / -0.99, J2 -0.51 / -1.12, FIDs -0.88 / -1.20. No trend over the board: a linear fit has terms <= 0.2 and leaves
the sd unchanged. Registration-free (opening - silver on the same photo) (-0.53, -1.15); F.Mask@3Top2 gives (-0.59,
-1.26). The left third (x < 450) has no usable land opening (only U3's window, and FID1's opening fit failed).

**Bottom (B.Mask): (-1.54, +0.48)**, x n 123, sd 0.29; y n 150, sd 0.43; 158 openings of 41 parts over x 118-1319.
**y depends on the part:** U2's 91 balls +0.27 (sd 0.23, the same in every row A-K: +0.15..+0.45 except K -0.03),
every other opening +0.88 (n 57, sd 0.32; 0402s +0.92, resistor arrays +0.95, TPs +1.15, FIDs +1.01, J1 +0.77, L
+0.65), including the 0402s and FID5 just below U2 (C24 / C26 +0.72..+1.06). x: U2 -1.50, others -1.66 (sd 0.16).
The registration-free values show the same split (U2 +0.36, all +0.52), and so does B.Mask@4Bottom2 (all
(-1.49, +0.42), U2 +0.19, others +0.8). So this is in the printed mask itself, not a fault of the registration.
Regions (y): x < 450 +1.00, centre (U2) +0.24..+0.34, x > 950 +0.65 / +0.90. The proposed constant is the mean over all
openings. It leaves U2's openings about -0.2 and the others about +0.4 in y, both well below maskcheck's 1.5
tolerance. A drafter who wants U2's openings exact could note that they sit ~0.6 higher (-y) than the rest relative
to their lands (see "Doubtful").

## 5. The fab's silk shift

**Bottom: (-0.51, -0.33), sure to about ±0.2.** U2's body outline is a 9.0 mm square of ink lines (between line
centres 354.8 x 353.8 mil = 9.01 x 8.99 mm; ink 4.9-5.4 wide). It is the package size, so it is centred on U2 by
design. Each side was measured by 50-59 profiles across the line (gray >= 190, the ink plateau of width 3-9), sd
0.13-0.21 per side: L 547.51, R 902.27, T 23.16, B 376.95 (corrected) give the centre (724.89, 200.06) against U2's
land centre (725.40, 200.39). B.Mask@4Bottom2 gives (-0.47, -0.37). The left side tilts by -0.0015 (0.45 mil over its
length); the other sides are straight.

**Top: no reference.** I looked round U3 (its large window: beige land, a light finish area round it, no silk
outline; only the "U3" text), U5 (lands only), U1 (lands, the "C7" text), J2 (lands only) and on the whole top. Only
designators, the board text, the fab marks and the "N27WP" box are printed, and none of them is centred on a part. So
the proposal gives silk (0, 0) (taken as printed, as the bottom of D). The top mask shift cannot stand in for it (the
silk is a separate print).

## Doubtful points and odd things

1. **U2's openings vs the rest (bottom, y):** +0.27 vs +0.88 (sd 0.23 / 0.32, reproduced on both photos and without
   the registration). This is either the original's BGA openings drawn ~0.6 higher (-y) than its copper, or a local
   print difference. It is not decidable from the photos; the bottom-mask drafter may want to look (e.g. U2.C3
   `u2c3.png`, C10.1 `b_mark.png`).
2. **Rings seen through the bottom mask** read ~(+0.13, +0.30) off the copper that the holes and the lands show. The
   proposal gives them a free constant; a field from the vias only would leave the lands at (-0.15, -0.18).
3. **Top-left (x < 450):** no vias at x 100-250 and no land opening; there the top field rests on VW014 / VW019 (x 40),
   U3's land row (x 313, 19-22 y values, median -0.00) and FID1's land. The field there is <= 0.3 (degree 1 keeps it
   flat).
4. **Across U2 in x** the field-corrected opening shift runs -1.83 (column 10, x 584) to -1.30 (column 1, x 867),
   while the registration-free values are flat (-1.36..-1.52). The proposed field leaves a ~±0.25 x slope over U2.
   This is below the noise per land and within the land rms 0.26.
5. B.Mask has only 74 usable rings (many dogbone-joined or rough through the mask); the holes (119) and the lands carry
   the fit.
6. The top's opening coverage is thinner than the bottom's (35 openings, 19 with y): the y value (-1.18) has a
   standard error of ~0.07.

Helper scripts (temporary, scratch folder `rgm`): `viafit.py` (via circle fits), `regfit.py` (via-only fits, degrees
0-3, hole-offset variants), `openings.py` (silver and mask edges per land), `landfit.py` / `final.py` (the joint fits,
leave-one-out, land check), `shift.py` (mask shift), `silk.py` (U2 outline), `propose.py` (writes the proposal and
checks it through fa.py).
