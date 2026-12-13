# Step 8 (the user's review): the outline at the board's end, mirror-symmetric (drafter o9, 2026-11-25)

Brief: the user's finding 6 ("edge cuts e.g. 115.4303 mm 121.31294 mm XY is placed over the pcb instead of the pcb
edge, it should be symmetrical where possible and follow the pcb edge"). Saved by the orchestrator from the drafter's
final report.

I rewrote the lower outline at the board's real edge and made it one mirror-symmetric shape about x 320.27. The
private build passes: no PROBLEM line, `readback check: 0 differences`, and DRC shows 0 violations and 0 unconnected,
with 12 more excluded as decided. Only `D\decisions\outline.yaml` changed: still 30 entries with the same ids, closed
and tangent, all joints within 0.001 mil. Units are mil.

## How the board's end was read

- **Edge definition:** light falls from the top right, so the board casts a dark band on the background. That band is
  0.5-1 mil wide on edges facing right or up, and up to about 2.5 mil in the lower-left concave corners. On F.Cu the
  laminate ends where the band starts, within about 0.5 of where F.Mask's laminate ends. So the edge is taken at the
  start of that band (the 50 % point between the board level and the band minimum), or where the background texture
  starts if there is no band.
- **Rays:** profiles along the outward normal every 1-1.5 mil, using measure.py's sampling. Two passes, the second
  seeded on the first pass's fit. Outliers beyond 3 MAD dropped. Every ray reading checked on crops with the points
  marked (`m_*`, `m2_*`).
- **Edge-averaged profiles:** for straight edges, the profile also averaged along the whole straight stretch, so the
  background texture averages out.
- **Excluded readings:** on mask edges facing down (right step, right outer corner), the F.Mask and B.Mask rays stop
  at the mask's bright rim, about 0.8-1 mil inside the edge. Those readings are not used there.
- **Value per segment:** mean of F.Mask and B.Mask; F.Cu and B.Cu are cross-checks. Corner radii from fits tangent to
  the symmetric lines, then one mean per left / right pair.

## Mirror axis

- **Axis x 320.27:** the mean of the notch-side pair (320.165) and the tongue-side pair (320.38).
- **Per layer:** F.Mask 320.54 / 320.66, B.Mask 319.79 / 320.10, F.Cu 320.37 / 320.81 (notch / tongue). The dents'
  deepest points give 320.08.
- **Comparison:** 0.67 right of P1's finger centre (319.6), 0.43 left of the old tongue centre (320.7).
- **Body sides not in the mirror:** their centre is 319.25 drawn (319.51 from the F.Mask cut), about 1 mil off the
  axis. Mirroring them would move a side more than 1 mil against its reading and take the left edge off the
  bounding-box origin. So the bottom corners share one radius, each tangent to its own side.

## Per segment (old R / L -> new)

| Segment | Old | New | Readings R / L (F.Mask, B.Mask) [F.Cu] |
|---|---|---|---|
| Body sides | x 638.5 / 0 | kept; lower ends 695.9 / 692 -> 697.371 | at the black cut: F.Mask 638.48 / 0.54 inside, F.Cu 638.41 / 0.95 outside; within the cuts' +-1 scatter |
| Body bottom corners | r 63.7 c(574.8, 695.9) / r 68.6 c(68.6, 692) | r 66.51, c (571.99, 697.371) / (66.51, 697.371) | R 65.99 (rms 1.35), 65.52 (1.20); L 69.20 (1.20), 65.32 (0.73) [66.89 / 68.17] |
| Flats | y 759.6 / 760.6 | y 763.88 | R 764.10, 764.45 [764.29]; L 763.37, 763.58 [763.81] |
| Notch inner corners | r 16.5 c(561, 776.1) / r 19 c(77.8, 779.6) | r 24.38, c (568.59, 788.26) / (71.95, 788.26) | R 24.05 (0.72), 22.63 (0.66); L 25.03 (0.32), 25.80 (0.95) [25.56 / 25.20] |
| Notch sides | x 544.5 / 96.8 | x 544.21 / 96.33 (half-width 223.94) | R 544.35, 543.85 [544.19]; L 96.73, 95.73 [96.56] |
| Notch outer corners | r 8 / r 9.9 | r 9.23, c (534.98, 823.59) / (105.56, 823.59) | R F.Cu 7.43 (0.77); L F.Mask 10.72 (0.26), F.Cu 11.35 (0.38) |
| Steps | y 832.7 / 833.3 | y 832.82 | R 832.85 (edge-averaged), 832.92 [833.07]; L 832.94, 832.55 [833.05] |
| Shoulders | r 23 c(508.2, 855.7) / r 25.5 c(130.7, 858.8) | r 26.07, c (510.84, 858.89) / (129.70, 858.89) | R 26.24 (0.54), 24.69 (0.57); L 26.86 (0.37), 26.49 (0.84) [26.69 / 27.36] |
| Tongue sides | x 485.2 / 156.2 | x 484.77 / 155.77 (width 329.0 unchanged) | R 485.09, 484.66 [485.51]; L 156.23, 155.54 [156.10] |
| Dents | r 25.5, 3.0 deep, y 884-908 | r 12.80, 1.94 deep, y 889.84-903.38, c (495.63, 896.61) / (144.91, 896.61) | joint fit of both sides, 62 points, rms 0.55; depth R 1.84 / 2.03, L 1.63 / 1.46 |
| Tip corners, tip | r 22, y 957.9 | kept (hidden by the black cut); centres move with the tongue to 462.77 / 177.77 | - |
| Top, top-right, chamfer and its blends | - | kept | photos scatter +-0.1-1.5 about the drawn lines, no consistent difference |

Fit: the mean offset of the readings from the new outline is at most +-0.9 everywhere, most within +-0.5. Against
the old outline the readings sat +3 to +5 outside at the flats, notch corners and body corners, and +1.5 to +2.4 at
the dents.

## What moved more than 1 mil, and why

- **Notch inner corners:** up to 6.3 mil outward at the middle of the arc. The old arc followed the mask's end, and
  bare laminate runs on to the board's edge. At the user's point (544.5, 776.1) the edge is now at x 547.46, about 3
  mil further out.
- **Flats:** down 4.28 (right) and 3.28 (left), for the same reason: a 3-4 mil laminate band lies below the mask.
- **Body bottom corners:** on the visible part the old line was 1.5-3 mil inside the board. The hidden middles move
  1.9 (right) and 3.2 (left) outward and still lie beyond the black cut, which the board reaches.
- **Right shoulder:** the middle of the arc moves 1.1 outward.
- **Dents:** shallower and shorter. Each chord end moves 5-6 mil, and the left dent's deepest point moves 1.5.
- **Everything else** (notch sides, outer corners, steps, tongue sides) moves less than 1 mil. The tongue moves 0.43
  to the left.

## DRC findings

No new findings. No PROBLEM line in the build.
- **P1 end pads near the tip corners:** S1 3.15 (was 2.81) and S4 3.69 (was 3.33), so the `edge_P1_S1_S4` exception
  (min 2.75) still holds. S2 is now 4.20 (was 4.53) and S3 4.76 (was 5.10) against the edge rule of 4. S2 has only
  0.20 to spare.
- **Pours:** the closest fill to the new edge is 5.66 (In3, tongue tip left corner), so nothing is clipped by the edge
  rule. Fill areas differ from the shared build, including far from the outline (top edge, left side): that reflects
  p9's in-progress zone changes; no fill change attributed to the outline.

## Doubtful points

- **The dark band:** treated as the board's shadow. If it were really the board's side wall, edges facing left or
  down would move out by up to about 2 mil more (left notch side 1.8, corners up to 2.5).
- **Top vs bottom photos:** B.Mask and B.Cu read about 0.6 mil lower in x than F.Mask and F.Cu in the lower part,
  where there are no vias to register on. Averaging B.Mask in lowers the axis by about 0.3. On the F.Mask crops the
  tongue line therefore looks about 0.4 to the left of the edge.
- **Outer corners differ left and right:** right reads about 7.4, left about 11.0. The shared 9.23 is about 0.7 off on
  each side at the middle of the arc.
- **Right notch corner:** not quite circular. At y 776 the arc sits about 1 mil outside the readings (546.26 read,
  547.46 drawn).

## Crops (`work\D\views\o9\`)

- Old vs new pairs (`old_*.png` / `new_*.png`): `bodyflatR_fm`, `bodyflatL_fm`, `notchR_fm`, `notchL_fm`,
  `notchR_bm`, `notchL_bm`, `stepR_fm`, `stepL_fm`, `tongueR_fm`, `tongueL_fm`, `tipR_fm`, `tipL_fm`, `topleft_fm`,
  `topright_fm`.
- Whole board: `old_whole_fm.png` / `new_whole_fm.png`.
- Readings marked: `m_notchR_fm`, `m_notchL_fm`, `m_stepR_fm`, `m_stepL_fm`, `m_tongueR_fm`, `m_tongueL_fm`,
  `m2_stepR_fm`, `m2_stepR_fcu`, `m2_ocR_fm`, `m2_ocR_fcu`, `m2_ocR_bm`, `m2_ocL_fm`, `m2_ocL_bm`.
- High-zoom checks: the `z*` files.

Measuring scripts: the session scratchpad `o9\` (not kept), with a copy of the old outline, `outline_old.yaml`.
