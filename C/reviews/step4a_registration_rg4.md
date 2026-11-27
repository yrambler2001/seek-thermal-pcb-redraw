# Board C step 4a: per-layer photo registration rg4 -- 2026-11-27

Saved by the orchestrator (the agent returns text). Brief `C_rg4` + the via reviews' notes. Opus, report only;
outputs `work\C\views\rg4\layers.yaml` (the proposed `frame.yaml: layers:`) and `bottom_parts.yaml` (new positions).

Two differences from the brief: the written fields use via / hole ARTWORK only (drill holes reported, not fitted), and
only In4 is cubic (the others degree 2 padded to 10 coefficients).

**Measuring.** `measure.py circle` fits the k-th edge per ray; on the inner layers holes dark only in places shift that
count (few fits: anti-pads 35 on In1, pads 9 on In2, 2 on In3). So `ringwin.py` = measure.py's own circle code (same 72
rays, local threshold, robust fit) taking the first edge of the right polarity inside a radius window. On F.Cu / B.Cu
it matches plain `measure.py circle` (123 rings: median difference 0.003, p90 0.06, max 0.42). Design points = the F.Cu
ring centres; each H / TH feature against its own F.Cu ring.

**Windows (mil radius; kept: rms < 2.6 px, >= 28 rays, >= 80 % inliers):** F.Cu / B.Cu ring 7.3-8.9 (S, L), 8.7-9.9
(R: VW027, VE015-017); holes 2.3-3.9 (S), 3.2-4.8 (L, R). In1 / In4 anti-pad 11.6-13.4 (S), 12.7-14.4 (L, R); barrel
3.9-4.9 (S), 4.8-5.9 (L, R); reliefs not used (lens-shaped gaps). In2 / In3 pad 7.6-9.4 (R to 10.4); pour clearance
round a via 13.8-16.8; barrels as In1; inner hole blobs not used (<= 15 good per layer). H / TH: H1-H3 ring 46-51, H4 /
H5 26-31, TH 28.5-33; inner clearances H1-H3 36-41, H4 / H5 and TH 26-31 on In1 / In4; TH anti-pads 35-40, TH2's In2
pad 29-33, H4 / H5 pour clearances 27-32 on In2 / In3.

**Fits** (weighted robust, each kind weighted by its own noise; deg 1 / 2 / 3; "end check" = fit on vias only,
predicting the H / TH (and B.Cu FID) features):

| layer | points | rms | leave-one-out | end check | deg3 - deg2 max | dropped | written |
|---|---|---|---|---|---|---|---|
| B.Cu | 132 rings + 7 H/TH | .29/.29/.27 | .30/.30/.29 | .35/.35/.42 | 1.33 (top-right corner) | none | deg 2 |
| In1 | 104 anti-pads + 6 H/TH | .35/.33/.31 | .35/.34/.33 | .50/.59/.63 | 0.86 (left end) | none | deg 2 |
| In2 | 47 pads + 42 pour clearances + 4 | .52/.47/.45 | .54/.49/.50 (pads .45/.36/.37) | .90/.71/.79 | 1.41 | VE020 pad (-1.9, +0.2) | deg 2 |
| In3 | 36 pads + 33 pour clearances + 3 | .61/.55/.56 | .64/.59/.63 (pads .55/.48/.48) | .74/.79/1.17 | 2.09 | none | deg 2 |
| In4 | 114 anti-pads + 7 H/TH | .41/.34/.33 | .42/.36/.35 | .49/.43/.41 | 0.88 | VCW035 (-0.6, +2.2), merged anti-pad | **deg 3** |

Why: B.Cu's cubic gains 0.01 in leave-one-out but is wild at the ends ((+0.84, -2.67) at the top-right corner where
everything measured reads -1.1..-1.95 in y) and predicts H1 / FID1 worse; on the bottom pour edge (pull-back on both
faces) B-F reads -1.24 (mean of 7 segments, x 170-970), degree 2 gives -1.31, degree 3 -1.08. In1: the cubic runs to
-3.05 in y at the left end, end check worse. In2 / In3: the cubic overfits. In4: the cubic passes every test.

**Field sizes** on the copper (18 mil in from the outline):

| layer | dx | dy | max \|d\| |
|---|---|---|---|
| B.Cu | -0.16..+0.70 | -1.70..-1.14 | 1.70 |
| In1 | -1.39..+0.05 | -2.52..-1.91 | 2.73 (right end) |
| In2 | -0.76..+1.06 | -1.14..+0.06 | 1.43 (top-right corner) |
| In3 | -0.77..+0.35 | -0.33..+1.12 | 1.54 (top-right corner) |
| In4 | -1.71..-0.11 | -0.34..+0.77 | 1.82 (top-left arc) |

B.Cu's dy -1.70 at the top to -1.14 at the bottom: its artwork ~0.1 % longer in y (as r4s). In3's dy > +0.6 along the
top edge for x > 885 (VE001 / VE002 pads +0.7 / +0.8).

**Hole offsets** (drill - that layer's artwork, one constant per layer, report only): F.Cu (-0.79, -0.20) (S (-0.64,
-0.26), L (-0.87, -0.20), R (-1.05, +0.21)); B.Cu (-1.04, +1.35); In1 (+0.49, +2.21); In2 (-0.49, +0.49); In3 (-0.69,
-0.02); In4 (+0.53, -0.47). Hole / barrel rms 0.5-0.64; adding them never improved the artwork leave-one-out (B.Cu
0.30 either way, In1 0.38 vs 0.34); on B.Cu the drills do not follow the artwork's 0.1 % y stretch (a joint cubic
differs from the artwork-only one by up to 0.77) -> left out of the written fields.

**Board ends.** No vias at x 100-250 on any layer; x < 330 rests on VW014 / VW019 (x 40), H4 / H5, H1 (B.Cu also FID1 /
FID4). B.Cu: the via-only fit predicts H4's ring within 0.1, H5's within (-0.52, +0.23); the final field misses H5's ring
by (+0.44, -0.19); left pour edge B-F +0.08 measured vs +0.18 field (y 110-165), +0.51 vs +0.48 (y 235-335); the
bottom-left cut has no feature (field (+0.69, -1.39) there, good to ~±0.4). In1 / In4: H4 / H5 clearances within
0.2-0.25. In2 / In3: H4 / H5 pour clearances disagree (In2 +1.43 vs -0.17 in x): the left end of these two layers good
to ~±0.5-0.9.

**Bottom parts** (53: bottom_west, bottom_east, FID4-FID6): new = old - field (iterated). A near-uniform move down:
largest L5 (-0.11, +1.69), C11 / R9 / C20 (+0.07, +1.69), TP5 (-0.11, +1.68), X1, U6, ..., U2 (-0.15, +1.66); smallest
C19 (-0.30, +1.38), R1 (-0.50, +1.38), J1 (-0.26, +1.31); largest x C3 (-0.52, +1.49), TP1 (-0.52, +1.43). Rigid:
inside any part the field bends <= 0.07 deg and stretches y <= 0.21 % (<= 0.1 mil).

**Land re-checks** (field through a temporary frame copy `Ctmp` at the new positions; close to circular by construction
-- a re-placed part maps back to the same photo spot -- so it shows how well step 3 placed the free lands): within
0.0-0.13: TP1, TP5, TP9, TP8, FID4, FID5, FID6, L8.1, L8.2; within 0.21-0.34: C15.1, C3.1, R1.2. Not free: TP7 (bad fit
0.93), C2 (merged with the pour), several 0402 lands with traces.

**Odd places.** The flagged B.Cu rings: VCE008 (-0.10, -0.48), VCE001 (-0.06, -0.50), VCE002 (+0.30, -0.36), VE006
(+0.43, -0.60) stay in the robust fit, the field does not follow them; In4 / In2 agree with F.Cu there. VE011 (-0.49,
+0.47), VCE006 (+0.30, +0.51) similar. VW027 (R) on the field on B.Cu, In1, In4 within 0.2 (its In3 pad unusable, 26
rays). Unreliable: H1's In1 clearance (-0.83 in x); VE016's In2 anti-pad and VCE008's In3 pour clearance not used. The
top pour edges differ between F.Cu and B.Cu: only the bottom / left edges serve as a same-pull-back check.

**Via sizes** (all good fits on the 137 vias: median (IQR) n):

| face | type | ring outer d | visible hole d |
|---|---|---|---|
| F.Cu | S | 16.18 (16.09-16.28) n 30 | 6.48 (6.31-6.67) n 32 |
| F.Cu | L | 16.14 (15.95-16.26) n 89 | 8.32 (8.02-8.55) n 99 |
| F.Cu | R | 18.42 (18.38-18.46) n 4 | 8.41 (8.29-8.53) n 4 |
| B.Cu | S | 16.42 (16.28-16.57) n 30 | 5.95 (5.73-6.07) n 30 |
| B.Cu | L | 16.33 (16.21-16.44) n 87 | 7.79 (7.55-8.05) n 95 |
| B.Cu | R | 18.58 (18.53-18.59) n 4 | 7.57 (7.38-7.83) n 4 |

Clean rings only (>= 60 / 72 rays): F.Cu S / L 16.11 / 16.10 (n 16 / 54), B.Cu 16.43 / 16.34 (n 16 / 31). Inner barrel
d (In1 / In4): S 9.08 / 8.96, L 11.06 / 10.80. Types 32 S, 101 L, 4 R.

Files (`work\C\views\rg4\`): layers.yaml, bottom_parts.yaml, final.txt, ringwin.py, final.py, edges.py, landcheck.py,
landcheck2.py, sizes.py, Ctmp\.

Agent usage: ~334k tokens, 79 tool calls, ~28 min.
