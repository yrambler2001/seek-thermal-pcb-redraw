# S304_half step 8 review 1 -- reviewer r8s304h (2026-12-03)

Frozen build `--work b8s304h` (the 8b drafter's changes + the 3D models), compared with `--work o8a` (before 8b).
Photos, X-ray and the drawing only (`view.py`, `items.py`, `measure.py`, `trackcheck.py`, `innercheck.py`,
`zonecheck.py`; `kicad-cli pcb render` / `export glb` of the frozen board into the views folder). Crops and renders:
`work/S304_half/views/r8s304h/`. Helper scripts (report only: a readback / zone-fill diff between the two builds, the
GLB reader, batches of `measure.py level` at points I chose): scratchpad `r8s304h/`.

**Result: 0 wrong, 1 doubtful (D1, an orchestrator decision), everything else ok.** No fixer change is needed for the
step-8 items themselves.

## 1. DRC

- `drc.json` of b8s304h: **0 violations, 0 unconnected**; S304_half has no `exclusions.yaml` and none is needed. The
  ignored checks are the project's usual five (courtyard, track-not-centred-on-via, tuning, footprint filters / type),
  the same as o8a. o8a had the 2 hole-clearance items of the brief (In2 DATA1 past V028 6.00, In2 +2V8 past V008 6.60):
  both gone. **ok**

## 2. Step 8a: rules, H1's ring rule, teardrop flags

Read in the build's `.kicad_pro` / `.kicad_dru` (identical to o8a's):

| rule | build | brief |
|---|---|---|
| clearance (board + net class) | 0.100076 mm = 3.94 | 3.94 |
| copper to edge | 0.24384 mm = 9.6 | 9.6 |
| hole to hole | 0.3937 mm = 15.5 | 15.5 |
| hole clearance | 0.1905 mm = 7.5 | 7.5 |
| silk text h / t | 0.4191 / 0.09906 mm = 16.5 / 3.9 | 16.5 / 3.9 |
| `ring_H1` | annular_width min 0.06096 mm = 2.4, condition `A.memberOfFootprint('H1')` only | 2.4, H1 only |

- H1's ring: pad 64.0 / hole 59.1 = 2.45, just above 2.4; TH1 / TH2 9.15 and the vias 4.8 stay under the board's 4.
  **ok**
- Edge 9.6 on the photo: the drawn minimum is the F.Cu pour's top-left corner arc (outline arc r 54 centred (69.7,
  66.65) vs the board's r 78.74 corner: 9.64 apart). On the F.Cu photo the pour's corner follows the drawn arc at 1x
  (`edge_TL_FCu.png`). **ok**
- **Teardrop flags** (L1-L3 `ARRAY0804_8P_L23`, U5 `SENSOR_23P_P0.24_S304H`): in the board file all 24 L-array pads and
  23 bond lands carry no teardrop (KiCad's default off), in o8a and b8s304h alike; none of the 175 teardrop polygons
  touches any of these 47 pads (polygon test on the readback). The copper is unchanged by the move from per-pad flags to
  the land types: zone / teardrop areas per layer equal in both builds (F.Cu teardrops -0.07 mil^2, rounding). **ok**

## 3. The supposed In2 tracks moved for the 7.5 hole clearance

Readback diff o8a -> b8s304h (`items.py`, my diff of every track / via / pad):

- **DATA1 TK016** (V027 -> V029): the run over V028 y 297.66 -> **295.00** (556.5 .. 580); the diagonal from V027 stays
  on its line x + y 851.5 (end 553.84 -> 556.5); the next 45-degree piece (580, 295) -> (592.87, 307.87), the last run
  y 307.87 to V029 unchanged. All corners exact 45 / 0 degrees.
  - Hole clearance to V028 (561.69, 308.21): **8.46** (diagonal) / **8.66** (the y 295 run), was 6.00. V024's In2 pad
    (nSS) 8.09 from the diagonal (unchanged line). **ok**
- **+2V8 TK001** (V004 -> V040 / V055): the run y 140 -> **138.00** (x 486.07 .. 162.0); both diagonals stay on their
  lines (x + y 624.07 and 300). Hole clearance to V008 (360.15, 151.15): **8.60**, was 6.60. **ok**
- **Joins**: `innercheck.py` identical on both builds: 19 numbers joined (incl. 18 = V027 + V029, 2 = V004 + V040 +
  V055, 14 = V043 + TH2.1, 15 = V039 + TH1.1), 0 open, 0 extra, 0 loose. **ok**
- **X-ray** (`xray_data1_*.png`, `xray_2v8_*.png`, `xray_v008_*.png`). This X-ray does resolve thin inner tracks where no
  other copper covers them: In2 DATA0 at (553, 271) reads a line of 160 between 2 / 2 (`measure.py level`, r 1), In1
  FLAG+ at (200, 230) 119 between 2 / 5, the F.Cu CAM_MCLK at (290, 150) 112.
  - DATA1: at the **old** y 297.66 (x 560-570) the X-ray reads 2-10 over y 296-300 (copper-free); the **new** y 295
    lies on the image of the B.Cu nSS track TB028 (y 292.43, seen at y ~294.3: 60-116), so it can be neither confirmed
    nor ruled out. The diagonal (e.g. (545, 306), (548, 303.5)) reads 2: the X-ray shows no DATA1 path here at all
    (unchanged by 8b).
  - +2V8: at x 260-365 the old y 140 sat in the copper-free band of the F pour's channel / V008's clear disc (y ~139.5 -
    146 reads 2-18); the new y 138 runs along that band's edge (y 136-138 reads 24-80 = the F pour's image, no separate
    line). Within the X-ray's 1-2 mil registration: no contradiction left.
  - Both moves keep the joins and take the tracks off X-ray-dark spots: **ok**. (Optional, not a finding: y <= 135 would
    clear V008's dark disc with margin.)

## 4. TH1 / TH2 inner pads, the planes' anti-pads

- **TH1** footprint = the base type (`MH_PTH_42.6_60.9` + the shutter model): pad layers F.Cu, B.Cu, **In2.Cu**,
  flashed on all three (o8a: flashed F / B only), d 60.9, hole 42.6; the In2 FLAG- track TK013 starts at its centre.
  **TH2** = the variant `MH_PTH_42.6_60.9_IN1`: F.Cu, B.Cu, **In1.Cu**, d 60.9; the In1 FLAG+ track TJ001 starts at its
  centre. `remove_unused_layers` kept. **ok**
- In1 plane (GND) round both: anti-pad r 37.4 by `plane_TH_hole_In1` (21.3 + 16.1), 6.95 outside TH2's new In1 pad
  (> 3.94); zone fills of every layer identical to o8a (area and shape), so the anti-pads did not change. The X-ray's
  copper-free ring (pad edge r 27.0 -> 36.7 at TH2, 26.9 -> 35.1 at TH1, `measure.py circle XRay`) is the outer layers'
  (F.Cu 34.3-35.1, B.Cu 36.6 at TH1): the In1 anti-pad (37.4) is hidden behind them, no contradiction. **ok**
- The inner teardrops at the TH pads (In1 TH2: 31 mil^2 outside the pad; In2 TH1: 22 mil^2) existed in o8a already
  (same areas). **ok**
- **The X-ray band east of TH2** (brief): confirmed as the In1 FLAG+ route: in the copper-free areas east of TH2 the
  X-ray shows a thin line at y ~230-232 (x 180: peak at y 230, 59; x 200: 119 at y 230; x 240: 120 at y 232), on the
  drawn y 231.93 within ~2 mil. The bright gap in TH2's dark ring itself (x 150-160) reads y 229-251 (merged with the
  pad / teardrop). **ok** (at its far end the line reads ~6 north of the drawn y 410 at x 500: supposed, not 8b's.)
- **TH1**: see **D1** below.

## 5. Nothing else moved

- Readback diff o8a -> b8s304h: only TH1 / TH2 (footprint types, inner pads), TK001/1-3 and TK016/2-5 (above), the 3D
  models of 24 footprints and the model-variant names of R5 / R6 / R7. No other pad, via, track, zone outline, label or
  graphic changed.
- Zone fills (`zdiff`, every layer and net): identical areas and shapes (B.Cu GND / +2V8 / teardrops, F.Cu GND /
  teardrops, In1 GND / teardrops, In2 teardrops).
- `trackcheck.py` F.Cu (19 joined) and B.Cu (60 joined; the one EXTRA JOIN is C11.1 / X1.1 / X1.4 / V050, the S2 5a
  supposed X1 copper, decided): identical output on both builds. `zonecheck.py` F.Cu / B.Cu in the box x 40-200, y
  190-600 (round TH1 / TH2): identical output on both builds. **ok**

## 6. 3D models (renders `r3d_top.png`, `r3d_bottom.png`, `r3d_front.png`, `r3d_angle.png`; GLB `all.glb` / `u5.glb`, parsed per body)

Every body sits on its own face (top bodies from H 1.595, bottom bodies to H -0.085 mm = the faces), centred on its
footprint within 0.05 mil:

| part | model | check |
|---|---|---|
| U5 (die) | user's `Sensor_COB_6.0x5.0mm_WireBond_23_P0.24mm` (C's) | 23 wires, stitch feet x 274.6-277.4 = centre **3.90 die-side of each land centre**, dy 0.00 on all 23 (pitch = the lands' 9.449): on the lands (land x 265.88-278.28), as the brief expects. Die body x 295.07-491.93, y 183.05-419.27 vs the photo's die 490.2 (right), 182.8 (top), 417.2 (bottom): within ~2 (`u5_die_corners.png`). **ok** |
| TH1 (+TH2) | user's `Shutter_PaddleCoil_10.0x4.9x5.5mm_P8.00mm` | pins (0.40 x 0.60 mm) centred (78.69, 551.76) / (117.70, 236.86): 0.27 from TH1 / TH2's centres, inside the 42.6 holes; frame on the board face (H 1.595) over x 1.5-194.9, y 197.3-591.2, nothing under it (no F-side part there); paddle 3.80-4.60 mm, 0.53 mm above U5's cap, its 146-mil square over the die with the aperture centred ~(405, 322) on the photo's. **ok** |
| P3 | Hirose DF40C-24DP-0.4V (own STEP) | 28 tails on the board face, each centred on its land in y within 0.01, x 579.4-594.1 / 681.6-696.3 inside the lands (571.8-609.4 / 666.3-703.9) incl. the 4 MP tabs; height 1.14 mm. **ok** |
| L1-L3 | `TaiyoYuden_BK20104M121-T` (local) | 4 electrode pairs at the lands' y (pitch 19.69), x inside the lands' inner halves, body 0.97 x 2.0 mm; symmetric (no pin-1 mark to match). **ok** |
| R2 | KiCad `R_Array_Convex_4x0402` | terminals on the 8 lands (x 39.4-49.3 / 69.0-78.8 in lands 27.5-47.5 / 70.8-90.8). **ok** |
| U2 | KiCad `OnSemi_XDFN4-1EP_1.0x1.0mm` (closest; KiCad has no TI X2SON-4) | terminals on the lands, pin-1 mark at U2.1 (top-left in top view: bottom render top-right). **ok** |
| U3 | KiCad `WSON-8_4x4mm_P0.8mm` scaled 0.75 x 1 x 0.67 = 4 x 3 x 0.55 mm | body y 470.1-588.3 between the land rows, pads on the lands; pin-1 mark at U3.1 (top-left), beside the printed dot. **ok** |
| U4 | KiCad `SOT-353_SC-70-5` | 3 leads on the U4.1-3 row, 2 on U4.4 / 5, feet inside the lands; pin-1 mark at U4.1. **ok** |
| X1 | KiCad `Oscillator_SMD_SeikoEpson_SG210-4Pin_2.5x2.0mm` | footprint pad order = KiCad's SG210 (1 bottom-left .. 4 top-left, local), model rot 0; pads on the lands; under the potting (not modelled). **ok** |
| C1-C5, C8, C10, C11, C13 / R5-R7 | KiCad `C_` / `R_0402_1005Metric` | body along the land pair (rot 0 / -90 as the parts), on the lands. **ok** |
| R1 (dnp) | `R_0402_1005Metric`, attr dnp + not in BOM / pos | hidden in the renders and in `export glb --no-dnp` (only its lands show under the potting): as C's DNP part. **ok** |
| TP1, H1, H2, TH2 | none | as B / C / D (TH2's pin is the shutter's). **ok** |

Known (not findings, zoom-level or the user's models):
- U5: the photo's stitch marks sit at x ~270 (`measure.py cut F.Mask`: the land splits at 269-271), the balls at x
  ~299.85 (die pads in the model 301.93); the model's wire spans 25.9 mil in plan, the photo's ~29.9, so the 3.9 drift
  is the model's geometry. A ~2-mil westward shift would put the model's pads on the balls and its right edge within 0.3
  of the photo's; invisible at 1x on the whole die (236 mil).
- Shutter: on the blurred shutter-on photo the paddle's square reads x 337.7-482.3, top 232.4 (`measure.py edges
  F.Mask@Shutter`), the model's 328.5-474.4, top 237.2 (~8 west, ~5 south); the frame's two holes read ~14-22 east of
  the model's. The part stands 4-8 mm above the board (parallax / blur on a photo registered at board level); the pins,
  the only fixed reference, are on TH1 / TH2 within 0.27. Not decidable from the photo.
- P3's housing is symmetric at 1x (pin 1 not distinguishable).

## Doubtful

**D1 -- In2 FLAG- (TK013, supposed, S3b): its exit from TH1 and its run do not follow the X-ray.** Layer In2; TH1
(78.72, 551.49) and the run to V039 (618.36, 355.41). Not an 8b change (8b only flashed TH1's In2 pad where TK013
leaves), but it is the check of brief item 3.
- TH1's copper-free ring on the X-ray (r 34, `measure.py level` every 15 deg, r 2): **bright due east** (0 deg 251,
  15 deg 217; band y 546-561 at x 113, peak 252 at y 551-554) like TH2's east side (235-236 at 0-15 deg), where the X-ray
  confirms the In1 FLAG+ exit; at the drawn **SE exit** (45 deg) 91 / 79 (30 deg), the same as TH2's SE side (147),
  where no track leaves. (`xray_th1_bare.png`, `xray_th1_in.png`)
- Along the drawn run, copper-free spots of the X-ray (normal profiles +-8, step 1; a thin inner track reads 120-160 on
  this X-ray): (166, 575) 2 from y 574 to 583; (275, 575) 2-8 over y 573-577; (436.5, 531.5) 2-3 over +-2; (486, 482)
  2 over +-4; (560, 385) **2 over the whole +-8**. (`xray_flagm_*.png`, `xray_south_*.png`)
- The X-ray shows no alternative continuous line I could follow (pours cover most of the south half).
- Suggested: the orchestrator decides (a) keep TK013 as supposed (the S3b routing had no review by the user's choice)
  and note it, or (b) re-trace TK013 on the X-ray by a drafter: start it due east from TH1.1 along y ~552 (the bright
  exit; TH1's In2 pad and teardrop then sit on the east side) and keep it off the five dark spots above. No fixer change
  without that decision.

## Checked and right (summary)

DRC 0 / 0; the 8a rule values and H1-only ring rule; no teardrops at L1-L3 / U5 (flags moved, copper identical); DATA1
and +2V8 moved with 45-degree geometry, hole clearance 8.46 / 8.60, joins unchanged, X-ray not contradicted; TH1 In2 /
TH2 In1 pads 60.9, the In1 anti-pads unchanged, the X-ray's In1 FLAG+ line east of TH2 on the drawn y; nothing else
moved (readback, zone fills, trackcheck, innercheck, zonecheck); every 3D body on its lands and face, pins 1 right, the
die's stitches 3.9 die-side on the lands, the shutter's pins in TH1 / TH2 with the paddle over the die, R1 hidden.
