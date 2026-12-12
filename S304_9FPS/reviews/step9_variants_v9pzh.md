# Board S304_half step 9: pour / plane variant drafter v9pzh (2026-12-03)

Opus variant drafter for S304_half's pours and planes, both fabs. Files `S304_half/decisions/variants/jlcpcb.zones.yaml`
and `pcbway.zones.yaml`: 10 `add_rules` each, every one with a note; the two files carry the same entries (ids `jlc_*` /
`pw_*`): the copper findings of the two fabs are the same on this board (the survey g5m304), PCBWay only adds its 0.25 mm
edge pull-back, which is accepted (5a) without an entry. No `zones` entries, no change to the global files. Units mil;
positions board coordinates.

## Builds (private: faithful reference `v9pzhf`, JLCPCB `v9pzhj`, PCBWay `v9pzhp`; `--no-photos --drc`)

Built with the tracks drafter's part files present (`<fab>.tracks.yaml`: the L3 nudges, TF006, the In2 moves, H1's land);
the mask drafter's files were not there yet.

| build | readback | PROBLEM | DRC | trackcheck F.Cu / B.Cu | innercheck |
|---|---|---|---|---|---|
| v9pzhf (faithful) | 0 | 0 | 0 / 0 | 19 joined / 60 joined, 1 extra join (the faithful's own: C11.1, X1.1, X1.4, V050) | 19 joined, 0 open, 0 EXTRA |
| v9pzhj (JLCPCB) | 0 | 0 | **0 / 0** | the same as faithful | the same |
| v9pzhp (PCBWay) | 0 | 0 | **0 / 0** | the same as faithful | the same |

The probe's one connection-width warning (B.Cu ZB01 0.0961 mm) is gone in both; no DRC item comes from these entries.
`cwidth.py` (the survey's connection-width locator) finds no GND or +2V8 copper narrower than 4 on any layer of either
build (the probe: B.Cu 3.78 and 3.99 x 3, In1 the piece's neck).

## Fill against the faithful build (mil^2)

| layer | probe g5phj (JLCPCB) | v9pzhj (JLCPCB) | v9pzhp (PCBWay) |
|---|---|---|---|
| F.Cu | -144 | -126 (lost 126, gained 1) | -129 (+ the 2.9 edge pull-back) |
| In1.Cu | -2,419 | -105 (lost 156, gained 50) | -105 |
| B.Cu | -1,320 | -210 (lost 453, gained 243) | -210 |
| total | -3,882 | **-442** | **-444** |

What is still lost is tapers and crumbs only (below); every gain sits at an eased item listed below (the pour 0.1-0.7
nearer it).

## What changed (both fabs, the same values)

1. **The pull along the widened tracks (2a, as B's `jlc_pour_w4` / `pw_pour_w4`)**: `*_pour_w4_F` 6.1 -> 5.6, `*_pour_w4_B`
   6.0 -> 5.5, `*_pour_w4_In1` 6.0 -> 5.5 for tracks narrower than 4.13 (0.105 mm: only the 83 tracks min_track widens 3 ->
   4; the 4.72 / 7 / 9 classes are wider), so the pour keeps its faithful edge along them. The probe's 2,184 mil^2 of pull
   (In1 1,555, B.Cu 584, F.Cu 46) drops to 171 mil^2 of small tapers at the track ends and bends (B 89, In1 53, F 29).
2. **In1 piece at (563, 265), 764 mil^2 (2a): restored.** The supposed plane's lobe between V016 / V017 / V020's anti-pads
   and the FPA_EN island TJ003 (no via in it: no join depends on it) hangs on one neck between V017's (SCLK) and V020's
   (DATA0) anti-pads: 3.43 on the line of centres (plane_via_hole_In1 12.65, anti-pad r 15.7; centres 34.93 apart). The raw
   X-ray shows a light bridge 4.99 wide between the two dark rings on that line (measure.py cut XRayRaw at (542.9, 253.5),
   86.4 deg), so the drawing is the tighter one: `*_neck_01` V017 / V020 12.65 -> 12.3 for the plane (anti-pad r 15.35) ->
   neck **4.13**. A first try at 12.4 (nominal 4.03) filled at 3.93: KiCad's fill of two arcs loses ~0.1, so circle-to-circle
   necks need that margin. Crop `c01`.
3. **B.Cu ZB01 strip right of V064, 243 mil^2 (2a)**: a dead-end strip (x 420-431, y 522-561) between V064's ring and
   TB062/5, hung on a 3.11 neck at (428.5, 554.5) between U4.5's right side (426.97) and TB062/5 (430.08). The photo's
   strip there is the original's own thin neck (2.47-2.75 raw, measure.py cuts at y 552.5 / 554 / 556). Split between both
   sides: `*_neck_02` U4.5 5.9 -> 5.4, `*_neck_03` TB062/5 and TB062/6 (the segments starting at x 437.6: /6's round end
   pinches the same neck) 5.5 -> 5.0 -> neck **4.11**. Crop `c02`.
4. **B.Cu ZB01 finger under C5, 138 mil^2 (3a)**: a dead-end finger (x 75-120, y 484-494) 2.66 wide over x 96-117 between
   C5.1 (CAM_VCC2) and TB057/4 (U3_VCC, 7 wide), joined at its east end; the photo's finger is as thin (2.51-2.78 raw at x
   100 / 105 / 110). Widened about its centre line: `*_neck_04` C5.1 5.9 -> 5.2, `*_neck_05` TB057/4 and TB057/5 (the
   segments starting at y 503.59: /5's round end pinches the joint) 6.0 -> 5.3 -> **4.06** (4.15 at the joint); the pour on
   the far side of TB057/4-5 also comes 0.7 nearer. Its curved west tip (x 75-82, 19 mil^2) stays a taper. Crop `c03`.
5. **The connection-width item (2a)**: ZB01's strip between V065 (SCLK) and V066 (MOSI) at (318.1, 539.0), 3.78 (KiCad
   0.0961 mm), the original's own thin neck (photo 2.41 raw): `*_neck_06` V065 / V066 6.0 -> 5.85 -> **4.08**. Crop `c04`.
6. **The survey's "3.99 at (197.5, 562 / 576)"** (KiCad passed it; 0.01 short of 4): ZB01's strip x 195.5-199.5 between
   C10.2's relief keep-out pieces (joins file) and TB059/1 (U3_VCC, 7 wide); the photo's strip is wider (4.85 / 4.58 raw).
   `*_neck_07` TB059/1 6.0 -> 5.9 -> **4.09**. Crop `c05`.

All eased values stay >= 5.0 from other-net copper (>= the 4-mil spacing) and the In1 anti-pads >= JLCPCB's 7.87 /
PCBWay's 7 from the via holes. Conditions are by zone name, footprint pad, net and segment start (KiCad page mm); each
matches only the named items (checked in the fill: the gains lie only there).

## Left as they are (accepted)

- **Tapers and crumbs at the 4-mil zone minimum (4a)**, both fabs: B.Cu 185 tapers / 363 mil^2 + 36 / 89 at widened-track
  ends + 1,617 crumbs / 1.3; F.Cu 38 / 97 + 4 / 29 + crumbs 0.3; In1 43 / 103 + 37 / 53 + crumbs 0.1. The largest: B.Cu
  (693.7, 37.4) 40, (80.7, 514.5) 27, the top-edge strips over U2's relief pockets (612.8, 15.2) / (628.1, 15.2) 27 each,
  (623.8, 81.9) 23, (576.4, 94.5) 19; F.Cu (668.7, 205.3) 30, (198.4, 236.5) 23, (183.7, 334.6) 19; In1 (203.7, 258.4) 19.
  No dead-end finger among them, no piece cut off (every lost part touches one remaining piece).
- **Two loop bands over V065 / V066** (B.Cu (302.4, 524.4) 25 and (333.9, 524.4) 24): the pour's 2.7 / 2.9 band between
  TB062/3 (U3_CS_N) and each via's clearance; at 4 it opens, but the pour stays one piece round it (the strip of item 5
  and the band's ends join the same pour), so no join is lost. Restoring it would pull the via clearances in by 1.35 or
  ease 180 mil of TB062/3: not done (4a).
- **PCBWay's edge pull-back (5a)**: the F pour's top-left corner arc next to H1 (faithful 9.63 from the edge) pulls back 0.21
  to PCBWay's 0.25 mm, 2.9 mil^2 at (31.6, 28.5); JLCPCB's 0.2 mm keeps it. Crop `c06`.

## For the others

- DRC items left for the other drafters of this board: none in these builds (the tracks drafter's files were present;
  the mask drafter's were not, so its items were not seen here).
- The tracks drafter's H1 land growth (PCBWay `pad MH_PTH_59.1_64.0.1: size replaced`) changes no pour: H1 is GND, solid in
  the F / B GND pours, and In1's plane keeps its own hole r 41.5 round it.
- TH1 / TH2's In1 teardrops are gone in the faithful build (the land types' `teardrops: false`, commit f3dff0d); the In1
  plane fill is the same as the probe's faithful one (344,986.9 mil^2), so nothing of this file depends on them.
- The global `via_drill` entries were already re-noted for 1.0 mm by another hand (no via hole changes on either fab); not
  touched here.

## Crops (`work/S304_half/views/v9pzh/`, photo | faithful | variant, a cross on the spot)

`c01_in1_piece_V017_V020.png` (In1 over the raw X-ray), `c02_b_strip_U4_TB062.png`, `c03_b_finger_C5.png`,
`c04_b_cwidth_V065_V066.png`, `c05_b_strip_C10_TB059.png`, `c06_f_edge_corner_pcbway.png` (PCBWay). Helpers in
`work/sensors/g5v/v9pzh/`: `bld.sh` (both builds + fills), `neck.py` (the neck a lost piece hung on), `att.py`, `spots.py`
(the fill chords at each eased spot), `crop3.py`; logs `build_*_fin.log`, `fills_*_fin.txt`.
