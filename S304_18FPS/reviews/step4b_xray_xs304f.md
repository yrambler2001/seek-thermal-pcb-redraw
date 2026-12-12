# Step 4b X-ray reader xs304f, S304_full (2026-12-02)

Brief: the orchestrator's `S_x_common.md` + `S_x_xs304f.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). File `S304_full\netlist\xray\Inner.yaml` (13 entries: 3 paths, 4 planes, 6 blind areas; parses); crops
`work\S304_full\views\xs304f\`. Blind to the user's numbers.

Two clear inner traces, both lost before they reach a via: no complete via-to-via path.

**To fix elsewhere**: the X-ray's polarity is the opposite of `inputs.yaml`'s XRay note ("copper dark"): holes and air
are black, more copper is brighter (the B.Cu gaps round the TH1 / TH2 lollipops read dark). The step-1 registration
stands (via-halo centroids, concentric either way); only the wording is wrong.

**X-rays used**: one pose, four shots: ff10 (the registered layer), 84a9, d517, e69a (shifted < 0.15 px): the four PNGs
averaged for sharpness; levels from the unclipped raw frames of 84a9, d517, e69a (ff10's raw clipped). Second pose: 79b9
(the board turned over, slightly tilted), registered by the agent with a homography on the five big holes (residual < 1
canvas px).

**What it can show**: both faces are near-complete pours, so the picture is mostly gaps (dark lines) in full copper; every
dark line compared with F.Cu and B.Cu side by side and with the outer copper edges drawn on the X-ray; a line with no F or
B gap under it is inner. The inner copper is poured (planes with splits); its gaps show where F and B are both plain
pour: the bottom half (y > ~425) and the top band (y < ~140).

**Paths: 0 high, 2 medium, 1 low**
- x01 (medium): **TH2 leaves on an inner layer**: a trace ~10 wide in a clearance channel along y ~553, straight through
  the B lollipop and past TP17, to x ~440, then 45 deg up-right. TH2 -> (500, 495) high certainty in both poses; then it
  enters the P3 field's B traces and is lost.
- x02 (medium): from V062 (166, 510): ~7 wide along y ~521, parallel to x01, the same bend, lost at ~(490, 465); the
  visible part high certainty; that it starts at V062 (not passing its halo) the medium part.
- x03 (low): a single dark band at y ~146 from the end of TH1's lollipop (TP2) to H2: a narrow trace whose clearances blur
  together (mirroring x01 for TH1) or a plain split; past H2 not seen.

**Planes**
- p01 (bottom-left, x 25-377, y 425-625): a long split at x ~377 from the die top (y ~195) to the board edge; splits at
  x ~280 and ~330 make islands. V064 joined; V062, V067, V057, V051 cleared.
- p02 (bottom-right): V060, V063, V065, V066 without a clearance ring on any layer: solid in all copper.
- p03 (top band): V001, V002, V003 solid in all copper.
- p04 (board-wide halos, low): thermal-relief vias show bright spokes on the X-ray (the inner copper joins them at the
  same angles): V004, V007, V011, V014, V015, V018, V021, V025, V053, V054, V061, V064. Ring vias show no bright direction
  (cleared on the inner layers too): V005, V008, V009, V033, V034, V048, V051, V056, V057, V058, V062, V067. Undecided:
  V006, V055, V059 (one bright direction each), the crowded fans.

**Blind areas**: n01 the die and bond-wire field [270, 185, 500, 430] (only the x ~377 split followed through; a dark "+"
near the die centre: an inner cut-out or the die); n02 the left via fan [140, 160, 300, 520] (halos overlap); n03 the P3
field [490, 140, 720, 500] (every line matches a B or F edge; x01 / x02 lost on entering); n04 the top-right corner
[560, 20, 720, 240] (B pads and traces, F islands round V004-V015; only halos read); n05 the left cap column
[25, 270, 160, 500] (B's lines); n06 the edge band (both faces pulled back; only the x ~377 split).

**Second pose**: 79b9 shows the same x01, x02, x03 and splits (real); on long vertical lines B gaps shift +1.4 / +1.5
between the poses, the inner splits +1.8 / +2.7: within the noise: confirms the lines, cannot tell which inner layer, nor
2 vs 4 inner layers.

Crops (`work\S304_full\views\xs304f\`): `x01_start_TH2.png`, `x01_x02_both_poses.png`, `x01_x02_end_lost.png`,
`x02_start_V062.png`, `x03_TH1_line.png`, `area_A1..A7.png`, `p01_p02_splits.png`, `z_bottom_rawusm.png`,
`p03_top.png`, `n01_die.png`, `n02_n05_left_fan_caps.png`, `n03_P3_field_B_traces.png`, `z_right_c.png`,
`z_topright_c.png`, `overview_raw_narrow.png`, `full_mean.png`, `full_r79.png`.

## The orchestrator (2026-12-02)
- The polarity wording: corrected in `S304_full\inputs.yaml` and `S206_full\inputs.yaml` (descriptive only; no tool reads
  it).
- For 4c: x01 / x02 / x03 and the joined / cleared lists against the numbers; the shutter terminals leave on inner layers
  toward P3 on this board too (as on S304_full_27).
