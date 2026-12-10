# Board D step 4a: vias, lower part (y >= 350) -- drafter vl's report (2026-11-24)

Saved by the orchestrator from the drafter's final message. File: `D/decisions/vias/lower.yaml`, 79 vias
VL001-VL079.

## Result
- 79 vias, one type, all through; `drill: 5.7, dia: 15.9` in every entry; no `net` / `span`. Valid YAML, closest pair
  20.1 mil, no duplicates with `upper.yaml` (74 entries).
- No blind / buried via: every via shows its hole or barrel on all six layers (a few read light or faint on one
  layer: VL066 / VL078 on In3, VL070 / VL074 on In2 and In4).

## Via type (free rings)
- Ring outer d: F.Cu median 15.94 (IQR 15.80-16.03, range 15.42-16.37, n 35); B.Cu 15.79 (IQR 15.68-15.89, range
  15.25-16.22, n 35); dia 15.9 = mean of the medians (15.865). Unlike board A, F.Cu reads slightly larger than B.Cu.
- Finished hole: F.Cu median 5.24 (IQR 5.03-5.57, n 32), B.Cu 6.22 (IQR 5.98-6.49, n 33); drill 5.7 = the mean (the
  faces disagree by ~1 mil). Inner layers: dark hole 4.75-5.09, the plated barrel's outer edge (drilled hole) 8.9-9.1.
- Drill minus ring, the same everywhere: F.Cu (+0.63, +0.95) (IQR +-0.12), B.Cu (-0.71, +0.41).

## Inner layers
- Every inner pad / anti-pad / relief sits ~3 mil in -x from the drill: In1 (-3.16, +0.58), In2 (-3.51, +0.59), In3
  (-3.37, +1.33), In4 (-2.54, +0.49) (plain cuts confirm it). The drafter's advice: fit the registration on the inner
  holes / barrels, not the anti-pads, or this bias goes into the fit. (Orchestrator: the design is the artwork, so
  the fit is on the artwork, as on A; the holes enter with a constant offset.)
- In1 (plane): anti-pad d 23.8, no pad; 16 vias join it (those in the F.Cu / B.Cu pours, likely ground), all through
  thermal reliefs where looked at closely: four slots ~8 wide at N / E / S / W (inner d ~23.6, outer d ~39.6), copper
  spokes on the diagonals.
- In4 (split plane): anti-pad d 24.2; 7 vias join it with the same relief.
- In2 / In3: a pad (d 18.7 / 19.1) only where copper connects; unconnected vias in a pour have an anti-pad d 25.2 /
  24.7; in open laminate only the barrel. The likely-ground vias join the In2 / In3 pours.
- The file header has a 16-via sample table.

## Positions
- 63 vias: the F.Cu ring centre; cross-check against the F.Cu drill + the local offset: median difference 0.31 (max
  0.65).
- 1 via from the B.Cu ring: VL057 (256.1, 647.4), offset (-0.39, -1.72) = mean of VL049 / VL050 / VL054 / VL064 (the
  drill-based check gives (256.3, 647.4)).
- 15 vias from the F.Cu drill (ring hidden on both faces, or the B.Cu ring only partly free): VL007, VL009, VL018,
  VL026, VL030, VL039, VL041, VL042, VL043, VL052, VL059, VL061, VL066, VL067, VL071; each with the mean drill-to-ring
  offset of its 4 nearest F.Cu-ring vias (leave-one-out test of the method: median error 0.29, max 0.66).

## J1
Seven neck vias: VL022 (J1.2), VL029 (J1.3), VL031 (J1.4), VL040 (J1.5), VL044 (J1.7), VL051 (J1.9), VL055 (J1.10).
VL021 below J1.1 is on a trace ~5 mil from J1.1, not on a neck.

## Doubtful places
- VL028 (117.2, 492.0): lumpy F.Cu ring, light-filled hole: ~0.5 uncertain.
- VL043 (419.7, 595.1): the B.Cu ring is merged on one side and its fit sits off its own hole: not used (it would give
  (419.3, 594.8)).
- VL015, VL036, VL037, VL072, VL074: rings partly merged, fitted on their free arcs.
- VL018, VL026, VL030, VL039, VL067 (left edge): a check from the B.Cu holes differs by up to ~1.5 (the B.Cu photo's
  scale): the F.Cu drill method used.
- VL007 (599.9, 370.4): in land C10.2, placed from the drill.
- dia: 15.9 here vs 15.8 in upper.yaml (15.865 is on the rounding boundary): one value for both files needed.

## Rejected candidates
- (290.5, 468.2): no hole on any layer; on In2 the edge of a dark gap band between a trace and a pour, with a small
  bulge (the user's D7-c023 false detection).
- F.Cu-only blobs d 13-17 at (68.7, 435.1), (579.5, 386.4), (601.7, 386.1): laminate gaps between the C20 / C10 lands
  and the pour.
- (137.7, 653.0), (162.3, 652.9), both faces: gap shapes between lands, nothing on the inner layers.
- B.Cu-only blobs d 8-18 at (267.8, 417.7), (142.7, 420.0), (369.4, 437.3), (346.0, 437.3), (144.1, 442.4),
  (601.8, 663.4), (602.1, 686.1), (44.8, 707.2), (477.3, 708.9), (476.9, 730.7), (499.4, 730.7), (132.3, 391.8),
  (496.1, 703.7): laminate gaps between bottom lands.
- In1-only blobs: anti-pad fragments at (583, 366), (44.6, 515.2), (37.2, 515.5); the board edge at (635, 391),
  (633, 659).
- Near the line: the drill at (27.2, 347.0) has its ring at y ~346.1: VU074 in upper.yaml.

Crops: `work/D/views/vl/` (`c01..c80`: six-layer views of every candidate).
