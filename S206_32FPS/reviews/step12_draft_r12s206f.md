# Board S206_full steps 1-2: drafter r12s206f (2026-12-01)

Opus; ~542k tokens, 214 tool calls. The drafter's final report (saved by the orchestrator).

Five sensor boards are being drafted in parallel; this is S206_full's report (agent r12s206f). Steps 1-2 are drafted
and the private build passes (readback 0 differences, DRC 0 violations / 0 unconnected). Five findings need a
decision:
1. P3 has 2 x 14 lands, not the 2 x 12 of the user's DF40C-24 reference.
2. The canvas reads x about 0.33 % larger than y, and the one-scale frame can't absorb that.
3. The board sides have 1-4 mil steps in their middles; I drew them straight.
4. Hole H2 is oval.
5. The phone photo's lens distortion leaves 26 um mean residual (fine for reading numbers, not for positions).

**Files written:** `S206_full/` README.md (CRLF), inputs.yaml, registration.yaml, frame_points.yaml,
decisions/frame.yaml, board.yaml, outline.yaml, parts/holes.yaml, footprints/MH_PTH_41_61 / MH_PTH_91_147 /
MH_PTH_OV62x68_90 / MH_PTH_60_84. Scratch scripts are in `work\S206_full\r12s206f\`, crops in
`work\S206_full\views\r12s206f\`, warped photos in `work\S206_full\inputs\`. No git; draw.py only with
`--work r12s206f`.

**Inputs**

| Layer | Source |
|---|---|
| F.Cu, F.Mask | 3_Top_No_Shutter (copper seen through the mask; bare gold areas saturate) |
| F.Mask@Shutter | 2_Top |
| B.Cu | 5_Bottom_No_Components_Sanded (bottom_flipped) |
| B.Mask / B.Mask@Parts | 4_Bottom_No_Components / 1_Bottom |
| B.Numbers | IMG_9523, warped |
| XRay / XRay@2 | x_8dbe... / x_499d..., warped |
| F.Mask@Unmasked, F.Mask@ShutterUnmasked, B.Cu@Unmasked, B.Mask@Unmasked, B.Mask@PartsUnmasked | The pipeline's unmasked stacks (`out_sensors/work/*_straight.jpg`) mapped onto the canvas (0.04-0.17 px rms) |
| Edge.Cuts | B.Mask@Unmasked |

The aligned photos are cut by the pipeline's convex mask, which runs inside the board at the corners. So I read the
edges on the unmasked stacks. The mapping script for those is scratch (`work\S206_full\r12s206f\reg_straight.py`); it
may belong in `tools/`. (Orchestrator: now `tools/sensor_inputs.py unmasked`, output reproduced exactly.)

**Frame**
- **P3:** 2 rows x 14 lands at 0.4 mm. The fitted part has 14 contacts per side, so 28 pins. Row spacing is 790 px =
  96.8 mil (land centres).
- **Scale:** 321.22 px/mm, the mean over the inner 24 lands (B.Cu 321.16 +- 0.12, B.Mask 321.28 +- 0.10). The end
  lands touch the pour; including them gives 321.38 / 321.44.
  - The ruler scan gives 320.56 (canvas y 320.03): 0.21 % low overall and 0.37 % low in y, the axis the pitch
    measures. That is about 6x the fit's uncertainty, so the pitch wins.
  - Cross-checks: 18 bond fingers at 0.2295 mm (board B's U3: 0.2293). The shutter pins TH1 -> TH2 are 8.048 mm apart
    (board B: 8.0455).
- **Anisotropy:** the canvas x reads 0.32-0.49 % larger than y. Scan +0.33 %; X-ray 499d +0.32 %; X-ray 8dbe +0.49 %,
  partly from its oblique view. In this frame, x lengths are therefore about 0.33 % long (up to ~2.4 mil over the
  width).
- **Rotation:** 0.009 deg, the mean of the four sides' tilts. P3's estimates fall within +-0.1 deg.
- **Origin:** px (254.50, 203.35), the outline's bounding-box top-left. The provisional origin was P3.L01; final =
  provisional + (593.82, 216.34).

**Registrations**

| Photo | Points | Residual mean / max | Mirrored | Worst points |
|---|---|---|---|---|
| B.Numbers | 22: 4 holes (circle fits), 6 vias + 12 lands (NCC) | 8.3 / 17.4 px = 26 / 54 um | yes | TH2 clearance, P3.R02, wide land (4433, 3504) |
| XRay (8dbe) | 28: 5 holes + 23 via barrels | 2.3 / 5.3 px = 7 / 17 um | yes | 3 vias |
| XRay@2 (499d) | 30: 5 holes + 25 via barrels | 2.2 / 5.9 px = 7 / 19 um | no | 3 vias |

- **Numbers photo:** the user's dots cover most vias, so I used lands as well. On 874 dense matches a homography
  leaves 9.6 px mean (30 um); a homography plus a cubic correction leaves 2.0 px. The phone lens distorts by up to
  +-25 px. A polynomial warp in `tools/sensor_inputs.py` would fix it; that tool change is the orchestrator's.
- **X-ray choice:** 8dbe is the sharper of the two and shows the whole board and the area under the die. I kept 499d
  as XRay@2 because it is seen from the other side with a different oblique beam, so features at different depths
  shift differently between the two (a depth cue for G2).
- **Face scales in the X-ray:** via spots are about 10 x 13 px. The two faces project about 3 X-ray px (~60 um) apart,
  so centroids are the barrel middles.
- **Overlay checks:** `reg_numbers_*`, `reg_xray_*`, `reg_xray499d_whole` and `xray_die_compare` crops.

**Outline: 730.91 x 646.73 mil (18.565 x 16.427 mm), one corner radius 80.18 mil**

Photo abbreviations: Fns = F.Mask@Unmasked, Fsh = F.Mask@ShutterUnmasked, Bm = B.Mask@Unmasked, Bp =
B.Mask@PartsUnmasked.

| Element | Readings (px, near the corners) | Middle part, not drawn |
|---|---|---|
| Top y=0 (px 203.83) | Fns 206.3/204.7, Fsh 206.7/204.0, Bm 202.0/202.6, Bp 201.2/203.1 | x 248-514 mil is 3.3-3.7 mil inward; scallop x 481-512 |
| Right x=730.91 (px 6217.6) | Fns 6214.5, Fsh 6215.1/6221.3, Bm 6219.7/6217.3; a glue band lies outside the edge on the component side | +-1 mil steps |
| Bottom y=646.73 (px 5480.48) | Fns 5476.3/5483.6, Fsh 5475.4/5483.8, Bm 5477.1/5481.2, Bp 5481.1/5485.3; right part 0.6 mil lower | x 232-502 mil is 2.2-2.7 mil inward |
| Left x=0 (px 254.10) | Fns 253.1/252.6, Fsh 255.4/251.8, Bm 255.0/256.3, Bp 253.1/255.5 | y 251-398 mil sticks out 3.3-3.9 mil (tab remnant); scallop y 177-226, 4.3-4.9 mil deep |
| Corners (tangent fits) | TL 78.80 (Fsh/Bm/Bp), TR 79.64, BL 81.97, BR 80.33 (Bm/Bp only) | Drawn as one radius = their mean, 80.18 |

These middle steps show on both faces. I read them as tab remnants and filing, and drew each side straight at the
level that runs into the corner arcs (the routed edge).

Damage decisions:
- **Sensor side, pale top-left:** a chipped mask patch, not the edge. The same face's shutter photo reads the corner
  cleanly.
- **Component side, red mark and glue (top-view bottom-right):** the corner is read from the component-side photos
  only; nothing shows the board itself damaged.
- **Component side, tape/glue (top-view right side):** the edge is where the green mask ends, matching the sensor
  side.

**Holes (all plated)**

| Ref | Position (mil) | Hole / pad | Edge distance (hole / pad) | User number | Notes |
|---|---|---|---|---|---|
| H1 | (485.11, 97.98) | 91.3 / 147.2 | top 52.3 / 24.4 | none | In the pour; the pad is the component side's gold annulus (its mask opening), whose centre sits (-0.1, -1.3) from the drill |
| H2 | (304.82, 148.86), rot -64.75 | oval 68.5 x 61.9 / oval 94.0 x 85.6 | top ~114.6 / ~101.9 | none | Oval on all photos, major axis toward H3 |
| H3 | (561.94, 544.91) | 60.4 / 84.2 | bottom 71.6 / 59.7 | none | Annulus centre (-0.3, -0.8) from the drill |
| TH1 | (118.31, 239.36), F.Cu ring centre | 40.8 / 60.6 | left 97.9 / 88.0 | 11 | Drill sits (-0.07, +1.41) from the ring; B ring (+0.87, +0.51); B.Cu clearance d 77.9 |
| TH2 | (78.99, 553.76) | 40.8 / 60.6 | left 58.6 / 48.7 | 10 | Drill (+0.22, +0.68); B ring (+0.96, +0.41); clearance d 78.0 |

- **H1-H3 positions** are the drill centres (mean of F.Cu and B.Cu), because neither face shows a copper ring of their
  own.
- **TH1/TH2 are the shutter terminals:** on the shutter-on photo the coil's two leads end on the frame's terminal
  posts. The posts appear about 30 mil to the right of the holes, which I read as parallax of the tall frame. On the
  parts-on photo the square pin ends show inside both holes. Footprint MH_PTH_41_61 (board B's TH2 is 60.1 / 41.3).

**Other features (not drawn)**
- **Shutter frame:** two more posts at about (38, 238) and (157, 555) mil after parallax, with no holes under them.
- **Vias:** the small dark dots in the sensor side's bare gold areas are vias (for G2).
- **Wide lands left of P3:** a column of 12 wider lands at about 0.5 mm pitch, between x ~4270 and 4600 px (for
  step 3).
- No fiducials and no slots other than H2.

**Open questions (crops in `work\S206_full\views\r12s206f\`)**
1. **Side steps** (`q_left_tab.png`, `q_left_tab_sensor.png`, `q_top_middle.png`, `q_bottom_middle.png`): recommended:
   straight sides at the corner-adjacent level (drawn). The alternative is to follow each side's middle level or
   steps.
2. **Corner radius** (`ov_corners.jpg`): recommended: one radius, 80.18 (drawn). Alternatives: per corner as measured,
   or exactly 80 mil (2.032 mm), which the evidence doesn't show to be a designed value.
3. **H2** (`q_h2_oval.png`, `q_h2_oval_fcu.png`): recommended: the oval as measured (a locating slot pointing at H3).
   The alternative is a round 65 mil hole, if the oval is wear.
4. **P3 has 28 lands, not the user's DF40C-24** (`q_p3_28lands.png`): step 3 or the user should confirm the part,
   likely a 28-pin DF40. This also conflicts with A's 24-pin J3.
5. **X/y scale** (numbers above, no crop): recommended: keep the pitch scale now and add a linear x term to each
   layer's registration in step 4a. The alternative is a mean scale of 321.75 px/mm; this is the orchestrator's call.
6. **Shutter terminals** (`q_shutter_terminals.png`): TH1/TH2 named by role as on B and C. G2 or step 3 should confirm
   which is which.

## Follow-up: the orchestrator's decisions applied (37 more tool calls, ~612k tokens in all)

Rebuild `--work r12s206f --drc`: readback 0, DRC 0 / 0.
- **Unmasked stacks**: `registration.yaml` `unmasked:` (Fns, Fsh, Bcu, Bm, Bp); `tools/sensor_inputs.py S206_full
  unmasked` output pixel-identical to the scratch script's.
- **Scale field**: `px_per_mm` 321.22 (P3 along y); `layers: canvas` centre [0, 0], scale [1000, 1000], dx [0, 3.3, 0,
  0, 0, 0], dy 0; all 14 photo layers `registration: canvas`. **No designed pitch runs along x on this board** (the
  bond fingers, P3's 0.4 mm lands, its 12 wider 0.5 mm lands and the 8-land arrays all run along y). **P3's row
  spacing is no design value either**: 2.46 mm (land spans 3.47 / 1.45 mm); it matches neither Hirose land pattern in
  the catalog (`datasheets/DF40C-24DS/DF40_series_catalog_EN.pdf`): receptacle DS 3.08 mm (spans 3.78 / 2.38), header
  DP 2.71 mm (spans 3.37 / 2.05). x/y readings (s_x / s_y - 1): scan +0.33 %, X-ray 499d +0.30 / +0.32 %, X-ray 8dbe
  +0.49 % (oblique beam along canvas x: the X-rays cannot separate their own foreshortening); **used the scan's
  +0.33 %** (B / C's BGA grids from the same pipeline read +0.30-0.32 %).
- **Outline 728.51 x 646.73 mil** (18.504 x 16.427 mm; was 730.91 wide); **one radius 80.03** (TL 78.68, TR 79.50, BL
  81.78, BR 80.16).
- **Holes** (sizes / 1.00165; H2 per axis, angle 64.75 -> 64.83 deg): H1 (483.52, 97.98) 91.1 / 147.0; H2 (303.82,
  148.86) rot -64.83 oval 68.4 x 61.8 / 94.0 x 85.4; H3 (560.09, 544.91) 60.3 / 84.1; TH1 (117.92, 239.36) 40.7 / 60.5;
  TH2 (78.73, 553.76) 40.7 / 60.5; TH1 -> TH2 8.047 mm. `frame_points.yaml`: the R row's nominal x 96.84 -> 96.52 mil.
- **Checks**: `check_field_corners.jpg` (outline on the edge at all four corners on B.Mask@Unmasked and
  F.Mask@ShutterUnmasked), `check_field_holes.jpg`; measure.py circles: H1 F.Cu (483.54, 97.96) d 91.0; H3 F.Cu
  (560.23, 545.01) / B.Cu (559.97, 544.75) d 60.2 / 60.8; TH1 / TH2 B.Cu hole 40.9 / 40.8, ring 60.5 / 60.4.
