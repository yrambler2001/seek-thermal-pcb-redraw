# S206_half step 6 (S3c) draft: teardrops, pour rules, pours, the In1 plane, keep-outs -- drafter d3c206h (2026-12-02)

Opus, one drafter for all layers (the user's lean 1b). No git. Private builds `--work d3c206h` (~15). Helper scripts in the
scratchpad `d3c206h\` (they only measure at points I chose, fit circles / lines to my points, or batch builds):
`tdj.py` / `tde.py` / `trial.py` / `means.py` (teardrop junction cuts, B's tdb helpers adapted), `escan.py` (edges along a
short profile, gray or the F.Cu core r - b), `rays.py` (edges along rays from a point), `cfit.py` / `tarc.py` (circle /
tangent-arc fits), `sheet.py` (contact sheets of view.py crops). Crops `work\S206_half\views\d3c206h\`.

## Files and entries

| File | Entries |
|---|---|
| `decisions/board.yaml` `teardrops:` | 3 classes (via, round, rect) + note |
| `decisions/teardrops/main.yaml` | 27 (TD001-TD013 bond lands `false`; TD014-TD023 the 0402 lands with mid / wide bars; TD024-TD027 the mid lands) |
| `decisions/rules.yaml` | 10 zone-only rules (F 3, B 4, In1 3) |
| `decisions/zones/fcu.yaml` | ZF01 ring pour, ZF02 die-attach pad (supposed), ZF03 die-window keep-out, ZF04 H2 keep-out |
| `decisions/zones/bcu.yaml` | ZB01 pour (+ R3 pocket hole, free edge beside P3's right row), ZB02 potting-circle keep-out, ZB03 H2 keep-out |
| `decisions/zones/in1.yaml` | ZJ01 GND plane (supposed), ZJ02 H2 keep-out |
| `decisions/joins/fcu.yaml` | 12 (JF01-JF12, GND via reliefs) |
| `decisions/joins/bcu.yaml` | 40 (JB01-JB19 vias, JB20-JB39 lands, JB40 H1 ring) |
| `decisions/joins/in1.yaml` | 9 (JJ01-JJ09, plane reliefs of the vias the X-ray reads cleared) |
| `decisions/exclusions.yaml` | 1 (EX01, U5.15 unconnected) -- **the build cannot write it yet**, see "For the orchestrator" |

## Teardrops (first, before the pours)

135 junctions of a build without teardrops (F 27, B 108; the 8 under the potting unused), width cuts every 0.5 mil from
the drawn ring / land edge (B gray + 0.25, F copper core r - b + 0.5), 7 trial builds. Rms drawn - photo, all groups:
1.89 none -> **1.48**.
- **via** 7 long x 12 wide, curved (= board B's): B thin 7.6 / 6.4 / 5.4 / 4.7 at s 0 / 1 / 2 / 3 (photo) vs 7.4 / 5.9 /
  4.9 / 4.1; F fan 6.1 / 5.1 / 4.3 / 3.7 vs 7.3 / 6.4 / 4.7 / 4.1 (one class for both faces; F flares are smaller and
  uneven: V031 / V028 / V021 / V011 flare, V026 / V022 / V008 / V013 hardly). Straight teardrops far too fat (2.2 / 3.1).
- **rect** 4 x 11 (B thin lands 6.0 / 5.4 / 4.3 / 3.4 at s 0.5 / 1 / 2 / 3; P3's lands cap it); **round** 3 x 7 (TP1).
- Per pad: the bond lands **false** (no flare, the user's settled point); the 0402 lands with 7 / 9 bars or links (C1.1,
  C2.1, C4.1, C5.1, C6.1, C7.1, C9.1, C10.1, C13.1, R6.2) 6 x 17; the mid lands U3.7, U3.8, U4.5, R2.8 6 x 15 (photo 13-15
  wide at the land). **Land-type note:** the 0402 type (`SMD0402_19x19_P1.0mm`) would want its own class for its bars.

## Rules (`rules.yaml`, design)

| Rule | Value | Evidence |
|---|---|---|
| pour_pad_F | 5.65 | TH1 / TH2 (the only other-net pads in the F pour): pour edge r 36.70 / 36.09 raw (rays r - b) -> gap 5.95 / 5.35 |
| pour_track_F | 6.0 | no F track borders the F pour: B's value |
| pour_via_F | 6.6 | survey 7.1 raw n 5 |
| pour_pad_B | 5.85 | survey 6.1 raw n 13 |
| pour_TH_B | 6.3 | TH1 / TH2 pour edge r 36.98 / 36.91 raw (48 rays, sd 0.14-0.34) |
| pour_track_B | 6.0 | survey 6.25 raw n 39 |
| pour_via_B | 6.75 | survey 7.0 raw n 8 |
| plane_via_hole_In1 | 13.05 (anti-pad d 34) | X-ray rings (g3m206: half-rise r 17-18; xs206h r 15-17) |
| plane_TH_In1 | 15.85 (d 73.6) | X-ray dark ring at TH2 r ~38 = the outer clearance + blur: the outer faces' value |
| plane_track_In1 | 6.0 | no readable X-ray channel width: the outer pour-to-track value |

## Zones and keep-outs

- **F.Cu ZF01 (GND ring pour)**: pull-back L 14.27 / R 17.45 / T 16.12 / B 16.87 (survey raw - 0.25); corners **tangent
  arcs**, not concentric (my rays: TL / BL radius varies 61-64 along the arc): R 65 at TL, R 63 (1.6 mm) elsewhere, the
  same on B.Cu (fits rms 0.15-0.56). Inner edges traced where the pour meets the bare teal areas: the left pour's edge
  x 192.55, the bottom-left wedge (15.45 deg line, rms 0.05; its round tip = min_width 4), the bottom-right chamfer
  (52.8 deg, rms 0.05 -- not 45), the top-left block's convex corner arc. Broken at the bottom x 333-491 as the photo.
  Joins JF01-JF12: bare-band vias gap 9.4, masked left pour 9.0, spoke 7.0; the x 165 column E / W spokes (+N at V015,
  +S at V040), V048 / V010 / V038 4, V001 N / E / S, V004 N only. H1 joined solid.
- **F.Cu ZF03 (die window keep-out)**: the olive bare laminate, C-shaped round the die-attach pad, edges against copper
  measured: top y 67.8, top-left arc r 65.53 about (303.11, 133.33) (rms 0.12), top-right arc R 81.45 tangent to the right
  edge x 655.05 (rms 0.15), the chamfer, V003's teal square, V004's moat; the window really makes the pour edge (ZF01's
  inner path runs inside it). The fan's teal area and the lower-middle teal area are outside it (traced in ZF01 instead).
- **F.Cu ZF02 (die-attach pad, supposed)**: x 320-469.95, y 211.25-397 with 45-deg corners (the rim seen at the top
  y 211.25 and right x 469.95; left / bottom hidden under the die) + the tongue x 376.65-388.45 to y ~425 (V036's trace).
- **B.Cu ZB01**: pull-back L 14.54 / R 17.85 / T 16.46 / B 16.83, same arcs; a free edge x 706 beside P3's right row
  (y 203.6-436, no copper on the photo); a pocket hole over R3's field (x 482-504.3, y 248.33-338); min_width 2.5 (the
  band under the potting is 2.8 between the circle and TB022's channel -- photo 2.95 -- and carries the join of the left
  half; at 3 the pour fell in two). Joins: vias gap 9.7 / spoke 7.0 per photo; **GND lands with square pockets (gap 9 per
  side) and 7.0 spokes** (the photo's corner pockets reach ~9: C3.1, the C column, P3's tabs), the C column pairs joined
  by full-width bars, P3's tabs by T-bars 8.2, R7.2's diagonal bar to U4.3 a SE spoke; U2.5 solid.
- **B.Cu ZB02 (potting circle)**: centre (363.39, 131.90) r 119.2 (23 rays, rms 0.20) -- concentric with X1.
- **H2** keep-out d 91 on F, B, In1 (ZF04, ZB03, ZJ02).
- **In1 ZJ01 (supposed)**: one GND plane, pull-back = the outer faces' mean (the X-ray's border band hides the plane
  edge), same arcs. Joins: 11 GND vias solid; the **9 the X-ray reads cleared at N / S** (V013 V015 V020 V025 V030 V032
  V033 V035 V040) as plane reliefs with **diagonal spokes** (gap 8.05 = anti-pad d 34, spoke 7): the X-ray reads only N / S,
  spokes at 45 deg stay unseen; it keeps the GND number joined through the plane (a `join: none` ring left a d 16.9 copper
  island at each barrel; keep-out circles left V035 joined on B only). The FPA_EN stripe beyond its track ends: **not drawn**
  (the X-ray shows no clear split, low certainty). E1 past V019 / V014: the rules clear the plane there.

## Checks (build `--work d3c206h --drc`)

- **DRC: 3 violations, 1 unconnected.** Unconnected = U5.15 (TF015) vs GND (EX01, not yet applied). Violations: H1's
  annular width (known, step 8), track_dangling x 2 = the land 13 / 15 bare-gold stubs TF014 / TF015 (dead ends as the
  photo). No clearance / short / hole-clearance item involving a zone. Readback 0 differences; every zone filled.
  PROBLEM lines: only EX01's (below).
- **trackcheck**: F.Cu 13 joined, B.Cu 33 joined, 0 open / extra / loose (H1.1 isolated on B as the agreed reading: JB40).
- **innercheck --extra V006+V039,V001+V002,V001+H1.1**: 16 joined, 0 open, 0 loose; **1 EXTRA JOIN**: the plane holds
  the unnumbered GND items H1.1 and V002 (GND in nets.yaml; H1 not numbered by the user, V002 under the potting; the
  method survey joins V002) -- the tool flags any unnumbered item in a numbered piece.
- **zonecheck F.Cu** (--offset 0.5): EXTRA 26318 mil^2, of it 25960 the supposed die-attach pad under the black die; the
  rest slivers <= 65. MISSING 18129: the mask's white bevel band along the board edge, H2's bright ring, the bond wires on
  the die, the mask rims round the via clearances in the left pour (all not copper).
- **zonecheck B.Cu** (--offset 0.25): EXTRA 20836, of it ~16300 not real: the unsanded residue blobs round H1 (6359) and H2
  (4198 + 664), the supposed copper under the potting (~5500); the potting residue left of the dome (610) and at (290, 37)
  (187). MISSING 1246.

## Remaining differences for the reviewer (B.Cu, all small; not chased)

- Rule-killed photo slivers (would need zone-specific rules): the strip y ~162 into P3's middle band (photo 3.7, the
  rules leave 1.7; the band is joined by the tabs anyway) 94 mil^2; the sliver above TH1 (75-104, 517-528, photo gaps ~4-5)
  99; the strip under U4 at y ~515 66.
- U2 cluster: the frames round U2.1 / U2.4 / U2.3 are ~9-11 wide on their outer sides but ~6.5-7 between U2.1 / U2.4
  (the EP's W neck): EXTRA ~180 + 165 + 134 + 115 next to U2, MISSING (626.7, 67.5) 92 (V004's E side). U2.5's drawn EP
  (step 3) lies partly over dark photo there.
- R6 / R7 / U4: the GND strip between R6 / R7 and U4.2 drawn ~6 wider on its W side (EXTRA 207 + 104), R7.2's pocket E 93.
- C9.2 / C10.2 tongue over V048 (MISSING 43), U3.4's sides (23-38 each), pocket corners ~20-75 (rounded vs square).
- C1.2's top-left pocket overlaps its drawn land corner by ~5 x 6 (the photo is dark there): the land may sit lower
  (step 3; not my file).

## For the orchestrator

- **EX01 cannot be built**: `tools/decisions.py` EXCLUDABLE has no unconnected check, so the build prints two PROBLEM lines
  ("check must be one of ..." and "EX01: U5.15 not found"). KiCad's key would be `unconnected_items|x|y|uuid A|uuid B` with
  the two items it pairs: the F.Cu segments TF015/1 (U5.15's stub, marker at its end) and TF014/1 (U5.13's stub).
- V035 joins nothing on F; it is joined on In1 only by the supposed relief (otherwise a dangling via).
- In1's cleared-vs-relief reading and H1 isolated on B (the reading) are choices to confirm on the review page.

## Overview crops

`work\S206_half\views\d3c206h\ov_fcu.png`, `ov_bcu.png`, `ov_in1.png` (In1 over the X-ray); zonecheck pictures
`zc_fcu.png`, `zc_bcu.png`; detail crops `f_*.png`, `b_*.png`, `bb_*.png`, contact sheets `sh_f_vias.png`,
`sh_b_vias1/2.png`, `sh_b_lands1/2.png`.
