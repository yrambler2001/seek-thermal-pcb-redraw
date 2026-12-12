# Step 4b X-ray reader xs206h, S206_half (2026-12-02)

Brief: the orchestrator's `S_x_common.md` + `S_x_xs206h.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). File `S206_half\netlist\xray\Inner.yaml` (16 entries: 2 paths, 2 planes, 12 blind areas); crops
`work\S206_half\views\xs206h\`. Blind to the user's numbers; no git.

**No inner trace could be traced via to via end to end with high certainty.** The X-ray shows inner copper under the fan
region with clear rings (anti-pads) round nearly every via, and two low-certainty inner line features.

**What the X-ray can and cannot show**
- x_8055 (the registered one) read from its 16-bit PNG without the local contrast boost; `_origin.raw` used to check
  levels. Polarity: bright = absorbing; holes and the outside black; the solder joints of X1, R1, C11, U3 white.
- The PNG is stretched hard and clips at the top. Calibrated on known outer copper: 0 copper layers ~0-10k, 1 layer
  ~25-35k, 2 layers ~50-56k, 3+ clip near 65k.
- Both faces are mostly pour: where both pours overlap the image saturates, so inner copper is readable only where both
  faces are bare, and in the rings round vias.
- Each via is smeared ~+-6 mil in x by the oblique beam: only its north and south sides are informative.
- Visual reading; outer copper from the F and B photos shifted by the measured face offsets (F +6.1 / -0.7, B -4.5 / +0.6
  mil). Open doubt: the olive area on the sensor side assumed copper (the X-ray saturates there).

**Paths: 0 high, 0 medium, 2 low**
- x01, TH1 -> V006 (low): a dark band 8-10 wide from TH1's ring up-right to V006's ring, on neither face; the tilted
  x_0c79 splits it into two thin dark lines ~5 apart into TH1's ring (an inner trace with clearance on both sides inside
  a plane?), or a two-edged slot in the plane. V006's front-face trace goes to the die's top bond lands, so a
  shutter-lead connection to V006 would be electrically odd.
- x02, no via at either end (low): a grey band right of the die, vertical at x ~505 from y ~340 up to ~205, then
  diagonal toward (592, 110); matches a soft lighter stripe in the front-face olive area: a slot in an inner plane.

**Planes**
- p01, the fan region [195, 200, 320, 420] (medium): where both faces are bare, the background between vias reads ~1.5-2
  copper layers; every via there sits in a black ring of outer radius 15-17 (in the raw file too: not sharpening), so
  none connects to this copper. Off: V011, V012, V013, V016, V017, V021, V022, V026, V028, V031, V032, V034, V035.
- p02, board-wide, from the via rings (low): off 36 vias (all layers bare at radius 12 north and south; list in the
  YAML); possibly on 5 (V008, V049, V001, V043, V048: ~one copper layer reaches each where both faces are bare: a spoke
  or an inner trace; B copper under the potting at V008 unknown); unreadable 8 (V002, V003, V004, V009, V010, V036,
  V037, V038). All 49 classified once.

**Blind areas (n01-n12)**: the die; the potting over X1 / C11 / R1; P3; U3; the left pours and capacitor column; the U2
group; R3; U4 / R6 / R7; H1; H2; TH2 (no inner path can be followed from it); the top-left pours (boxes in the YAML).

**Side finding**: R1's two lands show bright solder blobs at ~(341, 200) and (380, 200), like the fitted parts (bears on
R1's provisional DNP).

**Second angle**: x_0c79 is tilted, not registered; its only gain was resolving x01 into a line pair; registering it on
the vias could separate the inner layers' anti-pads by depth (the next thing to try). x_6b42 = the same projection from
the other side; x_1861 cut off by the image border.

For netcheck: the brief's `on:` / `off:` keys load as `True` / `False` in PyYAML.

Crops (`work\S206_half\views\xs206h\`): x01 `x01_TH1_V006.png`, `x01_bandA_xray_outlines.png`, `x01_bandA_profiles.png`,
`x01_second_angle_0c79_zoom.png`; x02 `x02_right_of_die_xray_F_B.png`, `r2_tr.png`; p01 `p01_fan_plane_xray_F_B.png`,
`p01_fan_plane_xray_outlines_pred_res.png`, `t_rawcmp_V021.png`; p02 `p02_via_annuli_sheet1..3.png`,
`p02_via_annuli_table.txt`; `n_blind_areas_and_paths_overview.png`; overviews `whole_raw.png`, `whole_res.png`,
`w_top_pred.png`, `w_bot_pred.png`, `holes_sheet.png`, `src_all4.png`.

## The orchestrator (2026-12-02)
- The X-ray gives the inner layers' **planes and clearances** (which vias are off an inner copper area), not traces: for
  the layer-count trial (4c). x01 / x02: low certainty, compared with the numbers in 4c.
- The `on:` / `off:` keys: the brief for the other X-ray readers now says `joined:` / `cleared:`; this file is read with
  that in mind (PyYAML's True / False keys).
- R1's solder blobs: solder on bare lands looks the same; R1 stays not fitted (the user's 2a) unless 4c's nets say
  otherwise.
