# Step 4c layer-count trial lt304, S304_full (2026-12-02)

Brief: `S_lt_common.md` + `S_lt304.md` (scratchpad). A sketch, not a drawing: every route below is my choice; a script
(`work\S304_full\views\lt304\scripts\lt_sketch.py`) only drew the lines and measured clearances / crossings / the edge
(rules used: 4 mil to another net's via or hole, 4 mil between traces, 20 mil inside the outline; vias as drawn in v4).
Routes: `work\S304_full\views\lt304\routes_lt304.yaml`; measurements: `measure.txt` beside it.

## The inner joins (numbers vs `_nets_outer.txt`; names from `S304_full_names.yaml`)
| # | net | vias / holes (x, y) | outer state | trial route |
|---|-----|---------------------|-------------|-------------|
| 1 | GND | 21 vias | already one outer set (the pours) | none needed; In1 pour joins the thermal vias |
| 2 | +2V8 | V005 (586, 55) -> V033 (48, 325) / V056 (48, 455) | V033 + V056 joined on B (R2 bus) | In2, 861 mil, round H1, north of H2, down the left edge to V033 |
| 4 | CAM_VCC21 | V010 (256, 176) -> V034 (92, 333) | two sets | In1 island, 359 mil = **x03** (y 146), then round TH1's west side |
| 5 | SHUTTER_A | TH1 (122, 237), V062 (166, 510), V045 (552, 371) | three sets; V062 has no outer copper | In2 TH1 -> V062 (294, down the cap / fan channel); In1 V062 -> V045 = **x02** (461) |
| 6 | CAM_VCC19 | V013 (248, 208) -> V048 (92, 405) | two sets | In2, 379, out between V012 / V016, round TH1's north / west |
| 7 | CAM_VCC2 | V051 (233, 419) -> V058 (92, 476) | two sets | In1 island, 159, through the x166 column between V049 / V055 |
| 8 | SHUTTER_B | TH2 (83, 551) -> V042 (568, 356) | two sets | In1 island, 720, w 10 = **x01**, then round V052 / V053 into V042 from the east |
| 10-13 | DATA3..DATA0 | V038 / V032 / V027 / V023 -> V040 / V039 / V031 / V028 | two sets each | In2, 93-124 each, side by side under P3's even row |
| 14 | FPA_EN | V008 (630, 114) -> V030 (569, 308) | two sets | In1 island, 225 (V030 is boxed in by #11-#13 on In2) |
| 15 | VIN_LDO | V009 (685, 134) -> V047 (569, 387) | two sets | In2, 381, down the right edge, back west below #10 |
| 3 / 9 | - | V057 (U3.4) / V067 | one via each | none (no partner) |

12 groups need an inner join (13 route pieces, #5 in two via V062); #1 is joined by the outer pours anyway.

## Trial: 2 inner layers (4 copper) -- WORKS
- In1 = the GND pour (the X-ray's poured layer) with 5 islands (#4, #5 x02, #7, #8, #14); In2 = 8 signal routes.
- Measured: all 13 pieces end on vias / holes of their own net, every numbered group joined, no crossing on either layer,
  smallest clearance 4.5 mil (#11 to V030), 4.8 (#15 to V015, #4 to TH1's pad), smallest edge distance 23 mil (#2 on the
  left edge), ALL OK. No 6-layer trial needed.
- Why the split: on In2 the four DATA routes wall V030 in (V023 / V027 / V032 vias, #13 / #12 above, #11 below), so #14
  goes on In1; #7 crosses the cap channel where TH1 -> V062 runs on In2, so #7 goes on In1.

## X-ray check (Inner.yaml, xs304f)
- **x01** (TH2, ~10 wide, along y 553, 45 deg up-right, lost at (500, 493)): = #8 SHUTTER_B (TH2 <-> V042 = P3.18), followed
  exactly (432 mil on the path); the end round V052 / V053 lies in blind area n03, not seen.
- **x02** (from V062, ~7 wide, y 521): = #5 (V062 <-> V045 = P3.20), followed (333 mil), end in n03. It explains V062, a via
  with no outer copper: the layer change of TH1's join (TH1 -> V062 on In2, inside blind areas n05 / n02).
- **x03** (low, one band y ~146 from TP2's ring to H2's ring): used for #4: it turns down to V010 under H2's ring / V010's
  halo and down round TH1 inside TH1's B clearance ring (90 mil off the listed blind boxes, all inside that dark ring). The
  reader's other readings (TH1's own trace up its stem, or a plain split) are not needed by the numbers.
- **p04 halos**: the 12 thermal-spoke vias are all number 1 (joined to the In1 pour); the 12 ring vias are all numbered
  signal vias (2, 3, 4, 5, 6, 7, 9, 14, 15), cleared from the pour: **agree** (as sc304 found). p02 / p03 solid vias =
  outer GND: agree.
- **The splits** (x ~280, ~330, ~377 from the die top to the edge, y ~428): no numbered via sits in the islands they cut;
  they are pour partitions (In1, or a partial pour on In2), not joins: left to G3. x01 / x02 interrupting the x 377 split
  fits them sharing In1 with the split.
- **Top band** (p03, uniform, no inner line): #2 crosses it on In2 for 471 mil. Fits only if In2 has no pour there (a channel
  would show, as x01-x03 do); with In2 unpoured a 4-mil trace is not expected to show.

## Proposal
- **4 copper layers.** The fewest that route every join, and the X-ray's three traces all sit as channels in one pour.
- Stack: F / **In1 = GND pour** (joins the thermal GND vias; islands #8, #5 (x02), #4, #7, #14; splits as G3 reads them) /
  **In2 = signal routes** (#2, #5 TH1 -> V062, #6, #10-#13, #15; no pour at least in the top band) / B.
- Routes: 13 pieces for 12 groups (5 on In1, 8 on In2).
- Doubtful: #4 (x03 low, could be a split); #5's TH1 -> V062 leg (unseen, blind areas); #2 (unseen, long, In2 must be
  unpoured in the top band); #8 / #5 beyond the lost points (n03); #14 / #7 islands (blind areas); 3 / 9 (V057, V067)
  single vias with no partner.

One stack for the family: the same 4-layer stack fits S304_full_27 and routes S304_half (whose X-ray points to 6):
see `S304_half\reviews\step4c_layers_lt304.md`, last section.

## Sketches (`work\S304_full\views\lt304\`)
- `sketch_In1.png`: In1 over the X-ray (thick red), In2 thin blue, X-ray paths dotted yellow, vias id:number.
- `sketch_In2.png`: In2 over B.Cu (thick blue), In1 thin red.
- `ov_B_labels.png`, `ov_X.png`, `q_P3.png`: planning views.

## The orchestrator (2026-12-02)
- Accepted: proposal 4 layers (F / In1 ground pour with the shutter joins as islands / In2 routes / B), for the S2 page.
