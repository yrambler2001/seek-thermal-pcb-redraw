# Board B steps 1-2: frame, outline, holes -- research and draft (agent r12b, 2026-11-30)

Opus; ~510k tokens, 169 tool calls (too big for the small-batch rule: steps 1 and 2 in one agent). The drafter's final
report, saved by the orchestrator. Private build `draw.py B --work r12b --drc`: readback 0, DRC 0 violations / 0
unconnected. Files: `B/frame_points.yaml` (88 / 100 U2 lands), `B/decisions/frame.yaml` (origin moved to the outline's
bounding-box top-left), `B/decisions/outline.yaml` (8 elements), `B/decisions/footprints/MH_PTH_63_96.yaml`,
`B/decisions/parts/holes.yaml` (H1-H3). Scratch `work\B\r12b\`, crops `work\B\views\r12b\`. board.yaml: no change.

## Frame (step 1)
U2 lands: 88 / 100 circle fits on B.Cu (12 rejected: joined to pours / dogbones).

| Pattern | B.Cu (88) | B.Mask (85) | B.Mask@4Bottom2 (86) |
|---|---|---|---|
| exact 0.8 mm | **2.85 px** | **2.80** | **2.45** |
| C's 1-mil pattern (0, 31, 63 ... 283) | 4.40 | 4.42 | 3.97 |
| best of 100 1-mil phases | 3.30 | 3.37 | 3.11 |

- **B's BGA lands sit on an EXACT 0.8 mm grid, not C's 1-mil pattern**: with the exact grid the per-row / column mean
  residuals form a smooth bow (photo distortion); the 1-mil patterns leave a +-2-4 px alternation.
- Similarity on the exact grid: **8.13610 px/mil = 320.319 px/mm, rotation -0.0774 deg**; affine x/y ratio 0.99704
  (affine rms 2.41 px); the mask photos give 320.329 / 320.344 px/mm. U2 ball land d 15.4 mil.
- F.Cu cross-checks: **J2 ("59453-051110ECHLF") is a 0.5 mm-class row** (not 0.65 mm as the brief said): spacings
  19.89 / 19.46 / 19.89 / 19.80, span 79.03 mil (79 whole mil +0.04 %; 2.0 mm +0.37 %). **U3's wire-bond fingers: 18
  clear fingers at 9.026 mil (0.229 mm)**, not C's 0.24 mm (9.0 mil +0.29 %; 0.23 mm -0.32 %).
- Notes photos: both sit on their originals within 0.03 px (phase correlation, 7 windows + whole).

## Outline (step 2): 1383.89 x 472.39 mil (35.151 x 11.999 mm)
Edges parallel to the axes (photo tilts -0.05..+0.17 deg, mixed signs). Provisional frame (origin U2's top-left
ball) + (590.37, 52.50) = final.

| Element | Final geometry | Evidence (provisional frame) |
|---|---|---|
| top | y 0 (prov. -52.50) | masks (S): -52.48 / -52.61 / -52.57 / -52.84 / -52.50; B.Cu -51.99. Not used: In2 -53.14 (into its cut); F.Cu -55.0, In1 -54.8, In3 -57.0 (a brown band 2-5 beyond the laminate) |
| right | x 1383.89 (793.52) | F.Cu 793.35, In1 793.75, In2 793.89, In3 794.43, In4 793.74, B.Cu 793.55; F.Mask 793.40, @1Top 792.80, @3Top2 793.35, @4Bottom2 792.89 (B.Mask 791.99 not used: reflection band) |
| bottom | y 472.39 (419.89) | masks 419.90 / 419.18 / 419.90 / 420.12 / 420.53; F.Cu 419.58, In1 420.06, In3 419.82 (B.Cu 423.45 / In4 424.52 not used: dark ramp, as on C) |
| left | x 0 (-590.37) | In1 -591.51, In2 -590.06, In3 -589.71, In4 -590.03, B.Cu -589.79; laminate end F.Mask -591.10, @3Top2 -590.95, B.Mask -589.78 |
| top-left | tangent arc R 158.9 | median of all readings that see background (not the pipeline's black cut), rms 0.97; per photo 155.8-161.75 |
| bottom-left | tangent arc R 125.05 | same method, rms 0.73; per photo 122.0-130.3; a clean corner (no chip) |
| top-right / bottom-right | one R 9.7 | median of 8 per-photo fits with background beyond (TR 10.0 / 10.3 / 15.0; BR 9.3 / 8.9 / 10.4 / 9.4 / 8.5); most photos end in the cut here |

- **The mask is pulled back ~5 mil from the board edge at the left end** (all five mask photos: a bare-laminate band
  -590.5 .. -585.5): for step 7.
- The two left corners differ by 34 mil: drawn as measured, not one radius.

## Mounting holes H1-H3 (MH_PTH_63_96): plated, no net (F.Cu closed gap, B.Cu no copper touching); position = F.Cu ring centre

| Ref | at (final) | ring d F / B | hole d F / B | drill - F ring | B ring - F ring |
|---|---|---|---|---|---|
| H1 | (180.72, 74.11) | 96.21 / 95.24 | 62.28 / 62.01 | (-1.51, +1.47) | (0.00, +2.14) |
| H2 | (1303.53, 74.88) | 96.10 / 95.34 | 63.73 / 62.76 | (-0.04, +1.17) | (+0.47, +1.07) |
| H3 | (1303.81, 389.32) | 95.83 / 96.03 | 62.77 / 62.52 | (-0.49, +1.35) | (+0.57, +2.06) |

Footprint pad 95.8, hole 62.7; inner: In1 / In4 anti-pads ~81, In2 / In3 plated barrel only. Spacing 28.52 x 7.99 mm
(= C's mechanical pattern 28.50 x 8.00). **Only three large mounting holes** (not four as the first look said); the
other two ringed holes (L2, L5) are smaller (below).

## The 9 left-end holes (research only, not drawn)

| id | centre (final) | type | hole edge -> board edge |
|---|---|---|---|
| L1 | (67.2, 139.2) | NPTH | ~50 |
| L2 | ring (52.4, 194.0) | **plated**, hole ~39.4, ring 52.7 F / B | ring edge 26 |
| L3 | (29.9, 254.3) | NPTH | 14.9 |
| L4 | (28.9, 318.6) | NPTH | 13.9 |
| L5 | ring (51.8, 370.8) | **plated**, as L2 | ring edge 22 |
| B1 | (68.7, 426.9) | NPTH | 12.6 |
| B2 | (121.6, 444.2) | NPTH | 13.1 |
| B3 | (198.6, 444.2) | NPTH | 13.2 |
| B4 | (256.9, 443.7) | NPTH | 13.7 |

- The board edge cuts none of them. L2 / L5: closed gaps on F / B, no net, inner anti-pads ~61 / 65 (In1 / In4),
  exactly where C's H4 / H5 are; on the intact pcb1 photo gold rings, no solder.
- The 7 others: NPTH d ~29.5 (In2 28.0-31.5): no pads, no barrel on In2 (L2 / L5 show one), copper cleared to d ~55 on
  F / In1 / In4, mask openings d ~54 (bright rim round the hole); intact board: plain dark holes, no solder / wires.
- None of the nine joins any copper: mechanical.

## Other holes / lands (not drawn)
- Two netted plated holes = C's TH1 / TH2 positions (shutter-coil terminals): T1 (513.8, 48.0) hole 41.6 / 39.6, ring
  57.7 / 56.6, B.Cu ring joined to a trace; T2 ring (475.9, 361.8) hole ~40, ring 60.2 / 59.5, an In3 pad with a trace.
- One more NPTH M1 (299.4, 156.1), d ~29.5, by U3's top-right corner (same type as the seven).
- Three fiducial-like lands at (279.3, 35.5), (565.3, 418.9), (1224.9, 70.9): d 27.4-27.9 on both faces, mask
  openings d ~44; the same three positions as on C.

## Questions for the user (crops in `work\B\views\r12b\`: photo | photo + drawing (yellow) + alternative (cyan), red cross)
1. Left-end corners (`q1_top_left_corner.png`, `q1_bottom_left_corner.png`, `q_overview_leftend.png`): recommend TL R
   158.9 / BL R 125.05 as measured; alternative the outermost envelope R 155.8 / 121.05 (1.3 / 1.7 further out on the
   diagonal); one symmetric radius not supported.
2. Right corners (`q2_right_corner_top.png`, `q2_right_corner_bottom.png`, `tr60.png`, `br60.png`): recommend one R
   9.7; alternatives R 5.0 (first draft), C's R 5.9, per corner (TR 10.3 / BR 9.3).
3. Top edge (`q3_top_edge.png`): recommend y 0 (masks + B.Cu); alternative the outer end of the F.Cu / In1 / In3 brown
   band (2.5 higher), read as side wall / residue.
4. The 9 left-end holes + M1 (`q4_leftend_holes.png`, `intact_leftend.png`): recommend L2 / L5 as plated mounting
   holes, no net (as C's H4 / H5; own footprint hole ~39.4, pad 52.7); the other seven + M1 as NPTH d ~29.5, no net,
   mechanical; alternative: all as step-3 parts.
