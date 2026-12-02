# Step 4c layer-count trial lt304, S304_half (2026-12-02)

Brief: `S_lt_common.md` + `S_lt304.md` (scratchpad). A sketch: the routes are my choice; the script
(`work\S304_full\views\lt304\scripts\lt_sketch.py`) only drew and measured (4 mil to another net's via / hole, 4 mil
between traces, 20 mil inside the outline; v4 vias). Routes: `work\S304_half\views\lt304\routes_lt304.yaml`;
measurements: `measure.txt` beside it.

## The inner joins (numbers vs `_nets_outer.txt`; names from `S304_half_names.yaml`)
| # | net | vias / holes (x, y) | trial layer, length (mil) |
|---|-----|---------------------|-------------|
| 1 | GND | V022 (658, 277) = P3.7 and V060 (334, 495) = U3.4 join GND only by the number | In1 plane (no trace) |
| 2 | +2V8 | V004 (569, 55) -> V040 (43, 366) (V040 + V055 joined on B) | In2, 799: die top, V009 / V010 gap, north of TH1, left edge |
| 4 | CAM_VCC19 | V015 (244, 210) -> V044 (111, 377) | In2, 219 |
| 5 | CAM_VCC21 | V010 (244, 175) -> V032 (87, 334) | In2, 248, east of TH1 |
| 6 | CAM_VCC2 | V050 (251, 423) -> V056 (88, 476) | In2, 183, under the fan |
| 7 | U3_VCC | V063 (209, 529), V059 (302, 495), V064 (410, 534) | In1, 105 + 126, between U3's two via rows |
| 8 | SCLK | V017 (542, 236) -> V065 (302, 539) | In2, 401, across the die, V059 / V060 gap |
| 9 | MOSI | V016 (558, 222) -> V066 (334, 539) | In2, 421, across the die, V060 / V061 gap |
| 10 | MISO | V030 (549, 331) -> V058 (271, 495) | In2, 500, round V064's south, under U3's lower row |
| 11 | CAM_ARESET_N | V019 (218, 268) -> V061 (389, 493) | In1, 296, across the die |
| 12 | nSS | V024 (534, 292) -> V053 (377, 453) | In2, 230 |
| 13 | VIN_LDO | V007 (679, 134) -> V047 (557, 402) | In2, 408, down the right edge |
| 14 | SHUTTER_A | TH1 (118, 237) -> V043 (562, 371) | In1, 527, over the fan top, across the die |
| 15 | SHUTTER_B | TH2 (79, 551) -> V039 (618, 355) | In1, 684, along the bottom, up between P3's rows |
| 16-19 | DATA3..DATA0 | V042 / V038 / V027 / V020 -> V036 / V031 / V029 / V025 | In2, 99-152 each, under P3's even row |
| 20 | FPA_EN | V006 (625, 114) -> V028 (562, 308) | In1, 220, down the strip east of the P3-left vias |
| 3, 21-32 | - | 13 single-via numbers (V008, the fan vias) | none |

19 groups need an inner join (20 route pieces: #7 has two) plus the two GND-only vias on the plane.

## Trial: 2 inner layers (4 copper) -- ROUTES (all joins, no crossing)
- In1 = GND plane (joins V022 / V060 and the stitching vias) with 6 islands (#7 x2, #11, #14, #15, #20); In2 = 14 routes.
- Measured: every piece ends on its own net, every group joined, no crossing, smallest clearance 4.5 mil (#10 to V038),
  4.6 (#8 to V060), 4.7 (#20 to V016); smallest edge distance 21 mil (#13 on the right edge). ALL OK.
- Layer reasons: on In2 the DATA routes box V028 in (so #20 on In1); #11 (fan -> V061) crosses the P3 -> U3 bundle
  (#8 / #9 / #10 / #12) on one layer (so #11 on In1); #7's link between U3's via rows blocks V065 / V066 from above (so #7
  on In1); TH1's join over the fan top would cross #5 / #4 on In2 (so #14 on In1); #10 starts south-east of #8 / #9 /
  #12 but ends west of them (V058), so it passes round V064's south and under U3's lower row.

## X-ray check (Inner.yaml, xs304h: two continuous inner copper layers, no inner path, no plane edge)
- **Planes**: 4 copper layers means both inner layers are the X-ray's two pours, so every route is an island channel in a
  pour. Measured outside the reader's blind boxes (die, fans, P3 fields, holes, X1 wire): **1194 mil of In1 islands and
  2405 mil of In2 routes**, mostly #15 (649, the bottom band), #2 (475, left edge), #10 (403, under U3), #13 (390, right
  edge). The reader looked at the double-pour areas (left x 15-180, top-right, bottom-right, below the die) and saw no
  channel, where the same reading showed them on S304_full / S304_full_27. **Does not match.**
- **p01 joined (12)**: all number 1: agree. **p02 weak rings**: GND V011 / V051 / V054 / V062 (joined on the In1 plane,
  cleared from the other pour) and V007 / V032 / V040 / V044 / V055 = the supply vias where #13 / #5 / #2 / #4 leave on In2
  (V055 has no inner route here): fits traces leaving on one layer, as sc304 says; not one supply plane.
- **V022 / V060** (GND by number only) read cleared from both pours: disagree with a plane join (sc304: P3.7 is GND on the
  connector table, U3.4 is the flash's VSS; a short inner trace or the ring tiers' doubt). V004 / V056 (route ends here)
  read fully cleared: weak rings expected.
- **6 copper layers** fit the X-ray: In1 = GND plane, In2 = this sketch's In1 routes, In3 = this sketch's In2 routes (no
  re-routing: two non-crossing sets already), In4 = the second pour (p02, or a split supply layer). Both planes stay whole
  (only anti-pads, ring depth 2 layers as read) and the signal layers are unpoured (no channels).

## Proposal
- **4 copper layers** by the user's rule (the fewest that join everything: the trial routes all 19 groups); the same stack
  as S304_full / S304_full_27: F / **In1 = GND plane** + islands #7, #11, #14, #15, #20 / **In2 = signal routes** (#2, #4,
  #5, #6, #8, #9, #10, #12, #13, #16-#19; a second pour if p02 is taken) / B. 20 route pieces (6 In1, 14 In2).
- **Leading doubt: the X-ray favours 6** (two whole pours, no channel anywhere readable, ~3.6 inches of channels a 4-layer
  stack needs). If the user weighs the X-ray over the fewest-layers rule: 6 as above, ready without new routing.
- Other doubts: V022 / V060 on the GND plane (X-ray: cleared); all routes unseen (no X-ray path on this board); #10's long
  detour round V064; #13 at 21 mil from the right edge.

## Sketches (`work\S304_half\views\lt304\`)
- `sketch_In1.png`: In1 over the X-ray (thick red), In2 thin blue, vias id:number.
- `sketch_In2.png`: In2 over B.Cu (thick blue), In1 thin red.
- `ov_B_labels.png`, `ov_X.png`: planning views.

## One stack for the S304 family
4 copper layers fit all three: F / In1 GND pour holding the shutter-terminal joins (and S304_full_27's +2V8 strip) as
islands / In2 signal routes / B. On S304_full and S304_full_27 the X-ray's channels sit in that pour; on S304_half the
same stack routes but the X-ray (no channels) points to 6 (In1 / In4 planes, In2 / In3 signals).

## The orchestrator (2026-12-02)
- To the S2 page: 4 by the user's "fewest that work" rule vs 6 by the X-ray (two unbroken inner pours, no channels); the 6-layer stack needs no re-routing (In1 ground, In2 / In3 the two route sets, In4 the second pour).
