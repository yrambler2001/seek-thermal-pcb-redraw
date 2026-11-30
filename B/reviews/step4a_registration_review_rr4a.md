# Board B step 4a: review rr4a of the registration fields and the re-placed bottom parts (2026-11-30)

Opus; ~237k tokens, 95 tool calls. The reviewer's final report, saved by the orchestrator. Shared build after rg4's
fields and the bottom-part moves; scratch `work\B\views\rr4a\`. **The fields hold**: on every layer the via artwork sits
on the drawn via centres (means within 0.12, no trend left / right, top / bottom, at the left end or near the edges); all
61 bottom parts on their B.Cu lands. Three doubtful items, none wrong.

## 1. Via artwork, fields applied (residual = photo artwork centre - drawn via)

| layer | edge measured | n | mean (dx, dy) | rms | max | trend |
|---|---|---|---|---|---|---|
| F.Cu (reference) | ring, d 15.78 | 113 | (-0.01, -0.00) | 0.08 | 0.28 | none |
| B.Cu | ring, d 15.53 | 103 | (+0.01, +0.02) | 0.33 | 0.90 | all bands within +-0.06; x < 330 n 11, rms 0.35 |
| In1.Cu | anti-pad, d 24.45 | 72 | (+0.01, -0.01) | 0.34 | 0.90 | x < 330 n 4 (-0.01, +0.02) |
| In2.Cu | pad, extent 19.25 | 23 | (-0.08, -0.04) | 0.69 | 1.74 | x >= 1000 and y < 160 ~(-0.3, -0.2), within noise |
| In3.Cu | pad, extent 19.19 | 25 | (+0.12, -0.03) | 0.58 | 1.11 | none; no pads at x < 330 |
| In4.Cu | anti-pad, d 24.29 | 87 | (+0.00, -0.02) | 0.42 | 1.64 | x < 330 n 13 (+0.04, +0.01), rms 0.40 |

- F, B, In1, In4: `measure.py B circle LAYER --rmax 13/16 --at ...` at every drawn via, the ring / anti-pad edge kept
  with fit rms <= 3 px and >= 43 / 72 rays. In2, In3: `measure.py B cut LAYER --ch r --len 13` in four directions (pad
  outer extent; directions blocked by a trace dropped). Scripts `viares.py`, `stats.py`, `cutvia.py`. In2 ~23
  measurable free pads (a relaxed run gives the same mean (-0.18, -0.05)). Caveat: the circle readings are the kind the
  fields were fitted on (means ~0 expected); the In2 / In3 cuts are a separate method.
- Near the edges (B / In1 / In4): y < 50 and y > 415 all within 0.26. Left end on In1: most vias joined to the plane
  (few anti-pads; VW003 4 spokes, VW014 / VW017 partial reliefs).
- Holes (ring / clearance centres): F.Cu H1-H5 within 0.11, TH2 +0.30; B.Cu H1 (+0.02, +0.33), H2 (+0.62, +0.15), H3
  (+0.27, +0.16), H4 (-0.05, -0.08), H5 (+0.58, +0.02), TH2 (+0.02, -0.12); In1 / In4 clearances (H1, H3, H4, TH1,
  TH2) all <= 0.67. ok.

## 2. Bottom parts on B.Cu

- U2: 90 / 100 ball lands fitted: mean (-0.10, -0.14), rotation +0.0026 deg (none), residual rms 0.34, max 0.69 (J1,
  E1, A1); land d 15.41 vs 15.45 drawn.
- FID4-FID6 at (0.00, 0.00); against F.Cu: FID5 within 0.21 of FID2, FID6 within 0.43 of FID3, FID4 within ~0.4 of FID1
  (FID1's top eroded on F.Cu: vertical width 25.6 vs 27.5; its bottom edge gives y 35.5).
- TP1, TP3, TP4, TP7, TP8, TP9 within 0.06 (TP2 no fit).
- Lands with both opposite edges free (`rect --hint`, side spread <= 1): x n 20, mean +0.04, sd 0.12 (worst C5 +0.38);
  y n 42, mean 0.00, sd 0.10 (-0.29..+0.22); U4, U6, X1, L3, L8, R2, R3, Q1, J5 / J7 / J9, the 0402s all in range.
- One-sided outliers = measurement artefacts: U4.6 -6.1 (inside the EP copper), L3.1 / 4 / 5 +-1-2 (the outer feet's
  tab in the land's box), C20.2 +2.45 (copper at one end), C6 / C8 +-0.5 opposite signs on the two lands (land length);
  largest genuine one-sided readings R11.1 -0.69, U1.2 +0.62.
- Crops zoom 8-10 (U2 corner, L3, U4, J1, U1 / R2): drawn lands on the photo lands. ok.

## 3. Outline against the photos

- Method: the black cut-out is not the board's end (~5 outside on the F.Cu top and B.Cu bottom, on the drawn arc at the
  bottom-left corner on B.Cu: hue / black-boundary reading failed). Grey profiles normal to the edge (`edgeline --ch gray
  --rising up --pick last --len 6`), threshold 0.72 x the laminate level 7 mil inside (where the in-focus laminate
  starts); scatter ~+-1-1.5 (a 2-7 mil blur band along the edges; `outline.py`).
- Straight sides (+ = photo board past the drawn edge): F.Cu top 0.0..+0.5, left +1.0 (scattered), right -0.1, bottom
  -1.95 / +1.5 / +1.25 (left / middle / right part; inconsistent); B.Cu top +0.1..-0.75, left -0.9, right -0.5, bottom
  -1.3..-2.0. No straight side with a consistent > 1 mil difference on both F and B: none should move.
- Inner layers: the edge appears 1-2 off, mostly as the fields imply if the edge follows the drills (In1 top +1.4..+1.8
  (predicted +0.9), right +1.5 (+1.15); In4 bottom -0.8..-1.3 (-2.3..-3.1); In3 top +1.2..+1.8, bottom -1.5..-1.9).
  Expected.
- Left arcs, all six layers: the end reads inside the drawn arc: top-left at 190 deg F -3.2, B -2.85; 205 deg F -2.1,
  B -1.6; ~0 by 245-260 deg. Bottom-left at 100-135 deg F -1.2..-2.1, B -1.9..-2.9; ~0 at 170 deg. Crops
  `TL205_F.png`, `BL115_B.png`: the drawn arc runs on the outer side of a 2-3 mil blur band.
- Right corners (R 9.7): F.Cu 45-deg points +0.9 / +1.0 against their sides (a slightly smaller radius); B.Cu TR
  -1.5..-2.2 (a larger radius); F and B disagree, both blurred at the right end.

## 4. Findings

1. ok: all five fields (means <= 0.12, rms 0.33-0.69, no spatial trend incl. the left end and near the edges).
2. ok: all bottom-part lands on B.Cu (mean offset <= 0.14; U2 no rotation).
3. doubtful: In4.Cu VCW028 (700.5, 350.2) anti-pad eccentric by (+1.57, +0.63) (`circle` d 24.28 rms 0.6 px; `cut
   --dark` extents 24.28 x 23.98); barrel at the drawn centre; F, B, In1, In2 fine there; its In4 neighbour VCW033
   (-0.12, -0.24): local In4 artwork, not the field. No change in 4a; note for the planes step.
4. doubtful: In2.Cu VE002 (1077.8, 59.6) (-1.14, -1.31) and VE016 (1219.5, 207.8) (+1.38, -0.03): pads with a trace,
   not round on the see-through In2; neighbours fine: measurement noise, no change.
5. doubtful: the left arcs: by the 72 %-laminate rule the board's end sits 1.5-3.5 inside the top-left arc near its
   lower tangent and inside the bottom-left arc in its middle, on F.Cu and B.Cu (the same rule reads ~0 on the F.Cu top
   side). If the blur band is not board, the arcs are slightly too large there. Suggestion: re-read both left arcs and
   their adjoining sides with one edge rule before changing the user's TL R 158.9 / BL R 125.05.
6. ok: keep R 9.7 on the right corners (no consistent F / B evidence).
7. ok: the 1-2 mil apparent edge offsets on the inner layers are the fields' expected effect.

PNGs (`work\B\views\rr4a\`): `u2_corner_Bcu.png`, `in1_leftend.png`, `in4_leftend_antipads.png`, `in4_VCW028.png`,
`TR_F.png`, `TR_B.png`, `BR_F.png`, `BR_B.png`, `TL205_F.png`, `BL115_B.png`, `l3_full_Bcu.png`, `j1_Bcu.png`,
`u1r2_Bcu.png`.
