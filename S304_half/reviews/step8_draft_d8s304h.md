# S304_half, step 8b draft -- drafter d8s304h (2026-12-03)

Start: the orchestrator's 8a build `o8a` (DRC 2 `hole_clearance`, 0 unconnected; H1's ring by `rules/step8.yaml ring_H1`).
My build: `--work d8s304h`. Crops: `work/S304_half/views/d8s304h/`.

## Files and entries changed

| File | Change |
|---|---|
| `decisions/tracks/In2.Cu/main.yaml` | 2 entries moved: TK001 (+2V8), TK016 (DATA1) |
| `decisions/footprints/MH_PTH_42.6_60.9.yaml` | 2 lines: the pad gets `In2.Cu` (TH1 still uses this type); `description` updated |
| `decisions/footprints/MH_PTH_42.6_60.9_IN1.yaml` | NEW: the same pad with `In1.Cu` (for TH2) |
| `decisions/parts/holes.yaml` | 1 entry: TH2 `fp:` -> `MH_PTH_42.6_60.9_IN1` |

Every changed entry has a `STEP 8 d8s304h (2026-12-03)` note. No rules, exclusions or teardrop entries added or changed.
I changed TH2's part line rather than TH1's, because the 3D-model drafter may be editing TH1's line at the same time.

## A. Hole clearance 7.5: the two supposed In2 tracks moved

On In2, the gap from the copper edge to the drill edge is the distance from the track's centreline to the via centre,
minus 1.5 (half of w 3) and minus 3.05 (half of the 6.1 drill). To pass 7.5 with a margin of 8 or more, the centreline
must stay at least 12.55 from another net's via centre. Both routes are supposed copper. The X-ray shows no inner trace at
either place (A1 is in P3's via field; at A2 the X-ray shows only V008's In1 anti-pad). So I made the smallest move that
keeps the board's 45-degree style: each corner slides along its own 45-degree line, and the via ends and the other
segments stay as they were. The distances below are arithmetic on the drawn points against the drawn vias, tracks and
holes.

- **A1, TK016 DATA1 (V027 -> V029)**: the run over V028 moves up 2.66, from y 297.66 to **y 295**. The NE diagonal from
  (536.63, 314.87) now runs on to (556.5, 295) along the same line, x+y 851.5. The SE diagonal now starts at (580, 295)
  and reaches y 307.87 at (592.87, 307.87).
  - V028 (FPA_EN): 10.55 -> 13.01 on the diagonal, a **hole gap of 8.46**. The y 295 run is 13.21 from it (8.66).
  - V024 (nSS, has an In2 pad): 17.44, pad gap 8.09.
  - V025 / V031: 15.70 / 16.07 (In2 pad gaps 6.35 / 6.72). These are on the unchanged y 307.87 run, as before.
  - Other tracks: MISO TK010 15.2, DATA0 TK017 15.7.
  - Crops: `A1_before_xray.png`, `A1_after_xray.png`.
- **A2, TK001 +2V8 (V004 -> V040)**: the long west run moves up 2, from y 140 to **y 138**. Its corners move from
  (484.07, 140) to (486.07, 138) on V004's diagonal (x+y 624.07), and from (160, 140) to (162, 138) on x+y 300.
  - V008 (CAM_MCLK): 11.15 -> 13.15, a **hole gap of 8.60**.
  - V023: 17.02 (hole gap 12.47). V009: 28.99. TH2: 38.75 (hole gap 15.95). CAM_VCC21 TK004: 32.7.
  - Crops: `A2_before_xray.png`, `A2_after_xray.png`.

In2 has no pour, so nothing else on In2 changes. The In1 plane does not depend on In2. As a check, I plotted In1 / In2
Gerbers from both builds' final boards with kicad-cli. In1 is identical: all 6435 sorted draw / flash lines are the same.
In2 differs only in the 10 moved track vertices.

## B. TH1 / TH2 inner pads

TH1 is FLAG- and its supposed track TK013 leaves on **In2**. TH2 is FLAG+ and its supposed track TJ001 leaves on **In1**,
as an island in the GND plane. The two need different inner layers, so I made two types:
- the base type `MH_PTH_42.6_60.9` (TH1) gets In2.Cu;
- the new variant `MH_PTH_42.6_60.9_IN1` (TH2) gets In1.Cu.

This follows C's `TH_PTH_41_61_IN2`: the same pad with the inner layer added.

**Size: the outer pad, d 60.9.** This board's inner pads are the outer ring size. Nothing needs a smaller pad:
- **In1 at TH2**: the plane keeps its hole rule `plane_TH_hole_In1`. That puts the plane edge at r 37.4, which is the
  outer edge of the X-ray's dark ring (36.8-39.1). The pad edge is at r 30.45, so the gap is 6.95, more than the 3.94
  clearance. No other In1 copper lies within 60 of TH2.
- **In2 at TH1**: In2 has no pour, and only TK013 lies within 60 of TH1.

Crops: `B_TH2_In1_before.png` / `_after.png`, `B_TH1_In2_before.png` / `_after.png`.

**Finding (for the orchestrator; it applies to every board): KiCad had already drawn these inner pads in the final
board.**
- KiCad 10 saves a plated pad as `"*.Cu"` with "remove unused layers" and "keep end layers". So a pad declared F.Cu /
  B.Cu only is still flashed at full size on any inner layer where a track ends in its barrel.
- The Gerbers of `o8a`'s final board already flash the 60.9 aperture at TH2 on In1 (104.589, -107.623 mm) and at TH1 on
  In2 (103.599, -115.608 mm).
- KiCad's teardrops at both were there in `o8a` too: In1 at about (146, 233), In2 at about (99, 572).
- The pad records in the saved `.kicad_pcb` are the same text in `o8a` and in my build.
- What changed: the decision files now say what KiCad builds. The readback, which is taken from the in-memory board
  before kicad-cli's save, now shows the pads (it showed `flashed: [F.Cu, B.Cu]` before), so the views and `innercheck`
  show them too. The final copper did not change.
- On other boards: an inner track that ends in an "outer-only" plated pad gives a full inner pad in the fab files that
  readback-based tools do not see.

## C. Teardrops after 8a

Nothing to do. Between `s4a` and `o8a`, this board's teardrop pieces are identical on all four layers. The only
difference is two In2 pieces at (308.5, 532.4) and (340.1, 532.6) that swap 91.76 / 91.69 mil^2, which is KiCad's two
ways of making the same flare into polygons. My build against `o8a` shows the same kind of 0.07 mil^2 swing on one F.Cu
piece at (224.7, 274.2), far from every change. That is not visible at 1x.

## Self-check

| | o8a (before) | d8s304h (after) |
|---|---|---|
| DRC violations | 2 `hole_clearance`: In2 DATA1 TK016 vs V028 6.00; In2 +2V8 TK001 vs V008 6.60 | **0** |
| Unconnected | 0 | **0** |
| Readback check | 0 differences | 0 differences; no PROBLEM line (only the usual NOTE lines: P3's MP pads, TB074 / TB075 off-45) |
| innercheck | 19 joined, 0 open, 13 single, 0 EXTRA JOIN, 0 loose | the same, line for line (14: V043 + TH2.1, 15: V039 + TH1.1) |
| trackcheck In1 / In2 | no reading for the inner layers (agreed has none): 0 / 0 | the same |
| In1 plane ZJ01 | - | fill area unchanged (readback), In1 Gerber identical |

Readback diff, `o8a` -> `d8s304h`: TH2's footprint name, TH1.1 flashed + In2, TH2.1 flashed + In1, TK001/1-3 and
TK016/2-5 moved. Nothing else, apart from the F.Cu teardrop's 0.07 mil^2.

## Doubtful places / for the reviewer

- At TH2 on In1, KiCad's teardrop (round class) starts inside the pad: TJ001's first 5.2-mil stub runs inside it, and
  the flare reaches x ~153 on y 231.9. At TH1 on In2 the flare runs along TK013's first diagonal, to about (100, 573).
  Both layers are supposed and both flares were already in `o8a`; I left them (crops `B_TH2_In1_after.png`,
  `B_TH1_In2_after.png`).
- An observation only, not acted on: east of TH2, at x 150-160, y ~232, the X-ray shows a light band crossing the dark
  anti-pad ring. That fits TJ001's In1 FLAG+ run leaving there.
- Overview for the reviewer: `overview_inner.png` (the X-ray with In1 + In2 and the four places marked).
