# Step 4b X-ray reader xs304h, S304_half (2026-12-02)

Brief: the orchestrator's `S_x_common.md` + `S_x_xs304h.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). File `S304_half\netlist\xray\Inner.yaml` (15 entries: 0 paths, 2 planes, 13 blind areas); crops
`work\S304_half\views\xs304h\`; crop / point-measurement scripts in the orchestrator's scratchpad (`xs304h\`). Blind to
the user's numbers.

**No inner traces on this board's X-ray**; it shows inner copper areas (planes) and which vias are cut out of them.

**How read**: the registered X-ray b6b336b3 from its 16-bit `_origin.raw` through registration.yaml's homography, the
machine's PNG beside it for shapes; in the raw bright = absorbing; noise ~60-150 counts, edge blur ~3 mil. One B copper
layer ~+1250 counts (across B's pour edge at y 100, x 470-490). F.Cu colours: blue and cream are copper (cream = shutter
tape residue over the pour; cream-blue edges give no X-ray step); olive (inside the shutter circle) is bare (olive-cream
edges +600..+1100). Reference levels: F bare + B bare 58800-59300; F bare + B copper 60150-60500; F + B copper
61000-61500.

**Paths: none.** The darkest areas (no copper on either face: the potting area, the gap between P3's land rows, below the
die) show only B lands and traces, the hand wire at X1, and the vias; the large areas with pours on both faces (left,
top-right, bottom-right) show no inner edge, split or channel.

**Planes**
- p01 (medium), the whole interior [10, 10, 715, 634]: round most signal vias the ring r 8-15 (read up / down, across the
  beam smear) is 1400-3300 counts darker than the bare-both-faces level: inner copper present elsewhere is cut away there
  (e.g. V053 56422 next to V054 58297; V008 56638 against 59100 round it in the potting area). No plane edge found (every
  bare-both-faces spot the same level). **Joined (12)**: V001, V002, V003, V005, V012, V023, V033, V046, V052, V057, V067,
  V068 (thermal petals on both faces, no X-ray ring: the pour net, probably GND). **Cleared (56)**: all others. The depth
  at isolated vias is ~two copper layers' worth: **two inner copper layers** suggested.
- p02 (low, a hypothesis): V007, V011, V032, V040, V044, V051, V054, V055, V062 have an F clearance ring but only a weak
  or broken X-ray ring (~one layer deep): they may join one inner plane and be cleared from the other (a supply plane?);
  they sit by the C1 / C4 / C5 2u2 column, the LDO U2 / C3, P3 and U4. The other 47 cleared from both. Whether p01's joined
  vias are cleared from p02 cannot be read (their F / B spokes hide a one-layer ring). Nets not given by the X-ray.

**Blind areas**: n01 [283, 176, 480, 422] under the die (die attach absorbs strongly, dispense streaks and voids; only B's
traces show through); n02 [175, 150, 265, 445] the left fan-out via field (rings merge, F's fan-out traces between); n03
[512, 190, 575, 420], n04 [625, 260, 672, 355] the P3 via fields; n05-n08 H1, TH1, TH2, H2 with pads and clearance rings;
n09 [315, 84, 346, 170] the hand-made wire loop at X1; n10-n13 a ~14-mil band along each edge.

**Second angle** (c263db42, the board turned over; registered by the agent: affine on the four large holes, then a
homography on all 68 barrels, mean residual 0.76 px ~0.6 mil): its beam smears the barrels diagonally (b6b along x), so
each halo changes shape; nothing else moves against the outer copper, no extra line; it confirms the same three-tier
ranking of the rings (~500-1500 shallower); no path. F and B ~3 mil apart in projection with ~3 mil blur: the two inner
layers cannot be told apart by depth. ded846a6 not used.

**Doubts**: ring depth also depends on neighbouring cut-outs, F / B copper along the ray and vignetting (+-300): the tiers
are a ranking. Joined / cleared clear on both X-rays; p02 low (V044, V032, V040 nearest the boundary); V009, V056, V060
moved from weak-ring to cleared on their visibly strong rings (cut-out depth 1400-1700).

Crops: `p01_joined_tier0.png`, `p01_cleared_tier2_sample.png`, `p01_reference_potting.png`, `p02_weakring_tier1.png`,
`n01_die.png`, `n03_left_fanout_and_left.png`, `n04_P3_viafield.png`, `x2_second_angle_P3.png`,
`overview_xray_minus_B.png`, `va_left.png`, `va_top.png`, `va_bot.png`.

## The orchestrator (2026-12-02)
For 4c: no traces to compare; the joined / cleared / weak-ring tiers are the layer-count trial's evidence (two inner
layers suggested: a ground plane and possibly a supply plane, the signal joins then routed on them or between them).
