# Board C step 4a: registration review rr4a -- 2026-11-27

Saved by the orchestrator (the agent returns text). Independent reviewer (photos + drawing only), the shared build
after the registration (commit 9684141). Opus.

**Verdict:** the registration holds on all five layers and the 53 bottom parts sit on their photo lands; nothing
wrong. Two outline points doubtful (left end, bottom edge); the brief's `--thr 50` edge method does not work on
these photos.

Method: `measure.py C circle LAYER --rmax 18 --at <137 drawn vias>`, picking the artwork edge (ring / pad / anti-pad /
relief slot, or the d 26-35 pour clearance), fits with >= 25-30 rays and rms < 3.5-5 px; barrel-only vias on In2 /
In3 skipped. Scripts and PNGs in `work\C\views\rr4a\`.

## 1. Via residuals (artwork centre - drawn via centre, mil, fields applied)

| layer | n | mean (dx, dy) | rms | max | linear trend over the board |
|---|---|---|---|---|---|
| F.Cu (reference) | 124 | (-0.01, 0.00) | 0.10 | 0.34 | none |
| B.Cu ring | 124 | (-0.01, 0.00) | 0.34 | 1.02 | <= 0.05 |
| In1 anti-pad / relief | 49 | (-0.04, -0.04) | 0.35 | 0.80 | <= 0.08 |
| In2 pad / clearance | 31 | (-0.10, -0.02) | 0.44 | 0.86 | <= 0.07 |
| In3 pad / clearance | 26 | (-0.06, +0.02) | 0.46 | 1.04 | dx -0.19·u (~0.2 end to end) |
| In4 anti-pad / relief | 81 | (-0.02, +0.04) | 0.31 | 0.78 | <= 0.03 |

- Left / middle / right and top / bottom bins: means within ±0.15 (In3's 700-1000 bin -0.13 / +0.11, n 4). Left end
  (x < 330): only VW014 / VW019, within 0.31 on every layer (In3 no usable fit there).
- B.Cu: H1-H5 and TH1 / TH2 rings within 0.46, mean (+0.07, +0.06); H4 / H5 pour clearances (d 75) within 0.12.
- Inner hole clearances / pads: In1 H1 (-0.77, 0.0), H2 (+0.57, 0.0), H3 (+0.29, +0.49) (few rays, 29-35 of 41-42: the
  1.3 x difference H1 vs H2 doubtful; the In1 vias show no x trend); In2 H4 (+0.52, +0.49), TH2 pad (-0.26, -0.25); In3
  TH2 (+0.33, -0.14); In4 H1 (-0.02, +0.25), H5 (+0.27, -0.26), TH2 (-0.39, +0.12).
- Drills vs artwork (as expected): B.Cu drills ~(-1.0, +1.6) from the rings (F.Cu ~(-0.8, +0.3)); In1 ~(-0.5, +2.3).
- Outliers, all fit artifacts (checked on crops): In4 VCW035 (698.7, 402.2) +2.16 in y (anti-pad merged with a void
  below; top / left / right edges agree by eye); In2 VW008 (a false d 22 edge, excluded).

## 2. Bottom parts on B.Cu

- U2: 97 clean ball lands, mean (+0.00, -0.03), rms 0.36, max 0.75; rigid fit rotation +0.03 deg (~0.15 mil across
  U2); affine x +0.15 %, y -0.21 % (±0.3 at the outer rows) = the known photo anisotropy (the user's one-scale
  choice), not a registration error; E5 / G8 read +1.1 (in a pour: artifact).
- Rectangular lands (free sides only, spread <= 1.2): x mean 0.00, sd 0.27 (n 63); y mean +0.02, sd 0.40 (n 72). U6
  (+0.02, -0.04); L2 / L5 / R2 / R3 within 0.16; X1 (-0.18, +0.09); L3 centres within 0.13 (corner lands with feet:
  rect sizes differ); J1: a cut across J1.3 width 26.12 vs 26.19 drawn, centre -0.28; the oblong lands match.
- Round lands: TP1-5, TP8, TP9 within 0.23 (TP7 in a pour, no fit); FID4-6 within 0.01.
- Worst: U4 x +0.42 (U4.4 pair +0.19; U4.6 one side only +0.70): doubtful, about the noise.
- Crops at zoom 8-10 (U2's A1 corner, U2's middle, J1): the drawn lands sit on the photo lands everywhere.

## 3. Outline against the photos

- `--thr 50` does not work: the black outside the board is exactly 0 on every layer (the pipeline's convex-hull
  cut-out, not photographed background; on In1 / In3 / In4 / F.Cu it cuts across the board face 3-10 mil inside the
  drawn edge at the bottom-left cut and the top-left arc); on B.Cu / F.Cu the laminate is ~40-65 grey (threshold 50
  catches copper and texture: the B.Cu top edge reads -7.6 = the copper pull-back).
- Used instead: median brightness profiles across the edge (`measure.py level` batched along it); board end = start
  of the edge band, at the half level between laminate and band.
- Bottom edge (+ = outside the drawn 472.01):

| x range | F.Cu | In1 | In2 | In3 | In4 | B.Cu |
|---|---|---|---|---|---|---|
| 600-760, after field | 0.0 to +1.3 (light rim, then cut-out) | +0.7 | +1.1 | +1.3 | +1.2 | +1.9 |
| 600-760, before field | same | -1.4 | +0.15 | +1.6 | +2.1 | +0.6 |
| 1000-1160, after field | +0.4 | +3.0? | +0.3 | +2.4? | -0.5 | +1.0 |
| 1000-1160, before field | same | +0.8 | -0.5 | +2.7 | +0.3 | -0.2 |

  At x 600-760 the layers agree better (spread 3.6 -> 1.9; In2 / In3 / In4 within 0.2, vs 2.0 before); at x 1000-1160
  not (3.2 -> 3.5; gradual bands, In1's laminate runs on to ~474.5; "?" = ±1).
- Left end (y 170-270, drawn x = 0): In2's face (the step-2 reference) at x ~-1.8 after the field vs -0.7 before (the
  In2 field moves it 1.1 outward); In3's face ~-2.4; F.Cu / B.Cu only a dark rim from x ~+1.2 / +1.5, then shadow; In1
  / In4 only the cut-out (+0.4 / +1.6, no evidence).
- Top-left arc and bottom-left cut: In2's edge band starts on the drawn arc / cut (eye estimate on the crops); B.Cu's
  laminate reaches the drawn bottom-left cut; the other layers show only the cut-out there.

## 4. Findings

- ok: via registration on B.Cu and In1-In4 (means <= 0.1, rms 0.31-0.46, no spatial trend, incl. the left end and the
  corners).
- ok: bottom parts (U2, rectangular lands, TP, FID, hole rings: means <= 0.05, sd 0.27-0.40).
- ok (artifacts, no change): In4 VCW035; U2.E5 / G8; In2 VW008; TP7 (no fit).
- doubtful: U4 x +0.42 (mostly one side of U4.6), below ~0.5: leave.
- doubtful: left edge. In2's face re-read with the In2 field puts the board end ~1.1 further left (x ~-1..-2; In3
  -2.4); depends on where the edge band is taken to start. Suggestion: the orchestrator re-reads it and decides
  whether to move E_left / E_tl / E_bl by ~1 mil (-x) (the origin convention would then shift everything by +1).
- doubtful: bottom edge. After-field board ends +0.3..+1.9 outside (inner-layer mean ~+1 at x 600-760); F.Cu (the
  reference) 0..+0.4. If anything down by 0.5-1, within the ±1 reading uncertainty. Suggestion: keep.
- Nothing else where the drawing and a photo disagree by > 1 mil.

PNGs (`work\C\views\rr4a\`): bcu_u2_A1.png, bcu_u2_E5_G8.png, in1_left.png, in4_left.png, m_bot700.png, m_left.png,
m_tl.png, m_bl.png; data holes.txt, prof_bottom.txt, prof_bottom2.txt, prof_left.txt.

Orchestrator's decision (2026-11-27): the outline stays. The left-edge shift (~1.1 mil) rests on In2's field
extrapolated past the last vias (x ~40; rg4: In2 / In3's left end good only to ~±0.5-0.9) and on where the edge band
starts; In2's arc and the bottom-left cut still start on the drawn outline; moving the left edge would shift every
coordinate on the board by +1 (bounding-box origin). The bottom edge: within the reading uncertainty (F.Cu, the
reference, 0..+0.4). U4: below the noise.

Agent usage: ~222k tokens, 65 tool calls, ~16 min.
