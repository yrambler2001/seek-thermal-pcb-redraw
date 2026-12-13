# G3 method survey, the S304 family (S304_full, S304_half, S304_full_27) -- agent g3m304 (2026-12-02)

Report only: nothing in the board files was changed, drawn or committed. Brief: `S_g3m_common.md` + the g3m304 points.
Scripts (they only batch `tools/measure.py` / `tools/view.py` at points I chose, or sample a photo along a line I chose):
`work/sensors/g3m/g3m304/` (`reg.py` B.Cu residuals, `widths.py` cuts, `pullback.py` edge pull-back, `relief.py`,
`xprof.py` / `xrad.py` X-ray profiles, `circ.py`, `tiles.py` crops; the spec files beside them). Crops:
`work/sensors/views/g3m/S304_*.png` (list at the end). Overlays from the shared S2 builds (`--work s2`).

All numbers are mil. "raw" = as read on the photo with Otsu (or the stated threshold), no layer offset applied; the
5a width surveyors set the offsets. B.Cu is the sanded component side on all three; **F.Cu is read through the mask on
all three** (no sanded sensor side).

---------------------------------------------------------------------------------------------------------------------

## S304_full (PCB2436 REV3, + A = C)

### 1. Routing inventory (agreed reading)
- **F.Cu 18 groups**: 1 pour (F1, 33 members: the GND pour incl. the cream / gold die field; 15 vias with spokes, 6 necks
  from the x 166 via column, 7 field vias solid; U3.1 / U3.18 / U3.20 via the strip beside the die) + **17 two-member
  traces** (the die fan U3.x -> V0xx). 28 objects isolated.
- **B.Cu 46 groups**: 1 pour (B1, 42 members), **24 two-member** (12 fan traces V0xx -> L1-L3, 9 P3 stubs / lollipops,
  V012-R1.1, ...), **21 multi-member** of 3-6 (the TP chains Lx -> TPn -> P3.y (12), the cap pairs + via + R2 B41-B43, the
  R2 +2V8 column B44, the GND comb B2, the U2 groups B3-B5).
- **Widths (B.Cu raw)**: thin **2.2-2.9, median ~2.5** (n 25: fan x 290 / x 340, V012-R1.1 2.38, TP3 down 2.64, P3
  verticals 2.9-3.0); a mid group **2.9-3.8** (the L3 -> P3 U-traces 2.85 / 3.32 / 3.78 / 3.15) and 4.48 (TP3 right);
  wide **7.0-9.4** (B41 band 7.05, R2.8-V058 8.52, U2.4-TP6 8.7 by the reader, V018's band 9.4). Three, maybe four
  distinct widths. **F.Cu** (mask on, `--thr 95` = the outer copper edge as for the rings): the fan's straight runs at
  x 255 read 5.1-5.6; the rings read 1.75 larger on F than on B (17.26 / 15.51, vias.yaml), so ~3.4-3.8 design if the
  same bias holds for traces (to be settled by 5a).
- **Gaps (B.Cu raw)**: trace-trace 8.6 / 11.4 (U-traces), trace-pour 8.1 (fan bottom), 8.6-10.3 (U-traces); via ring to
  pour 8.5 (V062) / 9.4 (V057).
- **Thin necks**: R1.2-TP3 2.7 (reader); U2.2 to the band 2-3 at (619, 84); U2.5 joins the left pour at a corner only;
  the GND comb's P3.4 -> P3.6 link reads **2.6 raw = the thin class** (cuts y 251 / 253), i.e. a plain thin trace, not
  a sliver (see 5).
- **Teardrops**: **yes at vias and round TPs on B.Cu** (V023 / V027 / V032 / TP9-TP12 flares, crop `S304_full_outer`);
  **no** at the L1-L3 array lands, the P3 lands (vias merge into them) and the die lands; F.Cu fan traces join their
  vias with smooth flares too. Bends: 45 deg with slightly rounded corners.

### 2. B.Cu registration
F ring vs B ring (through the current `canvas_B` (+0.01, +0.19)) on the 46 vias with a ring on both faces (via notes;
spot check V046 re-measured: B ring (185.58, 386.65) = the note):

| | rms | worst | x / y rms |
|---|---|---|---|
| constant `canvas_B` (as now) | **0.32** | 0.70 (V058) | 0.19 / 0.26 |
| + similarity (scale +0.02 %, rot -0.018 deg) | 0.30 | 0.73 | 0.19 / 0.23 |
| + full affine | **0.29** | 0.73 | 0.19 / 0.22 |

The affine part is at most 0.22 at the board corners. **Not worth it**: at 1x (the review page, ~2 px per mil) 0.3 mil
is under a pixel; even a 4-mil track would not show it. Keep the constant. Plot `S304_full_bcu_residual.png`.

### 3. Inner layers
- **X-ray** (xs304f): both faces nearly full pours, so the X-ray shows gaps. Two inner traces in clearance channels:
  **x01** from TH1 (y ~553, then 45 deg, lost at (500, 495)) and **x02** from V062 (y ~521, lost at (490, 465));
  **x03** a dark band at y ~146 (TP2's end -> H2); splits at x ~280 / ~330 / **~377** in the bottom-left pour; thermal
  vias with bright spokes (p04) vs ring vias cleared.
- **My profiles** (`xprof.py`, averaged along 100 mil): x01 = gap ~7 | copper ~3.5 (a peak at 63 % of the pour level:
  narrower than the ~3 mil blur) | gap ~7, **channel ~18**; x02 the same (~3 copper, gaps 6.5-10). **x03 has no copper
  peak**: one flat dark band ~11 wide (half depth) -- a split or a pour edge, **not a trace channel** (a 3-4 mil trace
  in two 7-mil gaps would be ~18 wide with a central peak, as x01 / x02). The trial's **#4 (CAM_VCC21, V010 -> V034) as
  an In1 island along x03 is therefore not supported**; try it on In2 (crop `S304_full_xray_channels`).
- **Plane edge**: the X-ray's outermost copper sits 19.3 (top) / 25.4 (left) / 22.6 (right) / 24.1 (bottom) in = the
  outer layers' pull-back (sec. 4): the planes pull back like F / B.
- **Trial lt304** (sketch `work/S304_full/views/lt304/sketch_In1.png`, routes yaml already TH-swapped; the PNGs still
  show the old TH1 / TH2 labels): In1 = GND pour with islands #8 (x01, TH1 -> V042), #5 (x02, V062 -> V045), #4 (x03),
  #7, #14; In2 = #2, #5a (TH2 -> V062), #6, #10-#13, #15; 13 pieces, 4.5 mil smallest clearance. S2 changed nothing
  here except the names (6a, 1a); 7a (SPI pins on GND) is outer copper.
- **Proposal**: In1 = the GND pour (pull-back as the outer layers), islands #8 / #5 on x01 / x02 **at the X-ray's
  geometry** (centreline from the profiles, width = the thin class, channel gap ~7 = In1's track rule) up to the lost
  points, then the trial's paths (supposed); #7 / #14 islands as the trial; **#4 moved to In2** if it routes (else an
  island noted "no X-ray support"). The splits x ~280 / 330 / 377 have no other-net cause: **filled by the rules** and
  listed with a crop (B's choice 3). In2 = plain traces, **no pour** (the top band p03 shows no inner line where #2
  crosses: fits an unpoured In2).

### 4. Pours and planes
- **F.Cu**: one GND pour = the teal (under mask) + the cream / gold field round the die (mask opening, same copper);
  olive = bare laminate edge strip. **B.Cu**: one GND pour (top, left strip down past the caps, bottom) + small own-net
  areas in the U2 corner.
- **Pull-back** (from the drawn outline): B.Cu **top 19.6** (19.4-19.8), left 25.3-26.1, right 24.1, bottom 25.7-27.0;
  F.Cu (highlight onset) top 18.4, left 25.0, right 21.7, bottom 25.6; X-ray 19.3 / 25.4 / 22.6 / 24.1. So **~19.5 top,
  ~24-25 elsewhere** on every layer (the copper sits ~3 high of the board's middle, as on B); own corner arcs (TL large,
  BR ~R 30 on the cream field). Crop `S304_full_pours`.
- **Reliefs**: B.Cu vias **4 spokes at 0 / 90 deg** where copper lies beyond (V021 0/90/270, V025 90/180/270, V061 /
  V064 all four), **spokes 4.2-5.4 raw**, relief outer d ~38-39.5 (S via gap ~11, L via ~10.3), lens-shaped petals. F.Cu
  the same pattern (crops: V014 / V064 orthogonal spokes, F spokes 6.6-7.7 at thr 95 = ~5-6 after the mask bias).
  Field vias (V001-V003, V060 / V063 / V065 / V066) solid; P3.MP tabs merge with their vias; the left caps' pad 2 in
  relief pockets with slots.
- **Pockets without a cause**: none large on F / B seen at 1x; the In1 splits above.
- One rule set for the family? **No** (sec. 7): pull-back 19.5 / 25 here vs 13-17.6 (S304_half) vs 8-10 (S304_full_27).

### 5. Hidden copper / special joins
- No S2 inferred join on this board. **The GND comb (7a)**: V018's ring merges into P3.2 and (a ~9.4-wide band = the
  ring's chord + neck) P3.4; P3.4 -> P3.6 a thin vertical link (2.6 raw, x ~574); P3.6's right end -> a thin trace x
  621.9 (2.7-3.2 raw) down to P3.14, touching P3.10's right end. All of it is **thin-class tracks + via / land merges**,
  no pour (crop `S304_full_outer`, top left).
- **The die strip** (reference for S304_full_27): U3.1 / U3.18 / U3.20 run on past x 284 to a 6-wide strip x
  292.6-298.5 along the die's left edge (continuous y 191.5-419.8) into the band under the die's bottom edge; the other
  lands stop at 284 with an 8.6 olive gap. Draw: the strip as a GND track of its constant width (or the cream field's
  zone edge by rule), the three lands joined by land-width (~4) tracks (crop `S304_full_27_die_lands`, bottom left).
- V057 (number 3, U3.4) and V067 (number 9) are single numbered vias: dangling in G3 (no partner), to note at S3b.

### 6. What does not fit B / C
F.Cu only through the mask (offsets per photo from the rings); the gold field is copper (one pour, two mask states);
the GND comb's thin link is just a thin track; x03 is no trace; the In1 splits (no cause).

---------------------------------------------------------------------------------------------------------------------

## S304_half (PCB1887 REV3, + A = C)

### 1. Routing inventory
- **F.Cu 19 groups**: F1 the outer GND pour (13 members), **F19 the die pad** (U5.1 / U5.18 / U5.20, V009, V054;
  inferred from the X-ray and the stubs), **17 two-member** fan traces. 42 objects isolated (most vias inside the round
  mask opening sit on bare laminate: rings only).
- **B.Cu 60 groups**: B1 the GND pour (32 members), **45 two-member**, 14 multi-member of 3-7 (U2 / C8 / C3 groups,
  the X1 groups B5 / B6, the R2 / cap chains B46-B50, the flash / U4 groups).
- **Widths (B.Cu raw)**: thin **2.7-3.3, median ~3.0** (n 17: fan x 330, nested P3 traces top 2.8-3.2 / bottom
  3.0-3.15, U3.1-U4.4 2.88, B56 3.27); mid **4.4-4.7** (X1.1 -> V050, CAM_VCC2); wide **6.8-8.9** (R2.8 6.84, V032-R2.5
  8.90). F.Cu through the mask: the "tube" of two highlight lines; Otsu picks the highlights (0.5-1.5 plateaus): not
  measurable with a plain cut, 5a needs the highlight-pair method.
- **Gaps (B.Cu raw)**: nested traces 6.7-8.8 apart, trace-pour 5.8; fan 7.3-9.4.
- **Teardrops**: **yes at vias** (fan vias, crop `S304_half_outer`), **no** at the L1-L3 lands. Bends: 45 deg chamfered
  runs with rounded inner corners.

### 2. B.Cu registration
53 vias free on both faces (F ring by the edge line / green annulus, B ring sanded; `canvas_B` (+0.68, +0.63)):
constant **rms 0.28, worst 0.56**; similarity 0.24 / 0.55; affine **0.24 / 0.51**, linear part <= 0.16 at the corners.
**Not worth it** (sub-pixel at 1x). Plot `S304_half_bcu_residual.png`.

### 3. Inner layers (the user's 8a: 4 layers although the X-ray points to 6)
- **X-ray** (xs304h): **no inner trace anywhere**; two inner copper layers (ring depth at isolated vias), no plane edge,
  12 vias joined (no ring: V001, V002, V003, V005, V012, V023, V033, V046, V052, V057, V067, V068), 56 cleared, p02 weak
  rings (one layer deep) at V007 / V011 / V032 / V040 / V044 / V051 / V054 / V055 / V062 = where supply routes leave.
  V022 / V060 (GND by number only) read cleared from both pours (doubt).
- **Trial lt304**: In1 GND plane + islands #7 (x2), #11, #14, #15, #20 (6 pieces, ~1194 mil outside the blind boxes);
  In2 14 routes (~2405 mil outside the blind boxes). The X-ray shows no channel in the double-pour areas (left x 15-180,
  top-right, bottom-right, below the die): **a 4-layer stack cannot match it** (two route layers are needed for the
  crossings, and every route layer that is also a pour would show channels).
- **How In1 / In2 should look with 4 layers (proposal)**: **In1 = the GND plane drawn whole as the X-ray shows**
  (anti-pads at the cleared vias, joins at the 12, pull-back ~12-13 left / top / right, ~16.5 bottom = the X-ray's
  outermost copper), carrying **only the islands that cannot go on In2, re-routed through the X-ray's blind boxes**
  (n01 die, n02 left fan, n03 / n04 P3 fields, n09 potting) so the visible double-pour areas stay unbroken: the trial's
  #15 (649 mil along the bottom band) and #14 (over the fan top) are the ones to move or re-route first. **In2 = the
  routes as plain traces, no pour** (the X-ray's second pour is not drawn: a listed deviation; the p02 weak rings fit
  traces leaving on one layer). Alternative for the user: In2 also a GND pour with the routes in channels (matches the
  X-ray's depth, contradicts its "no channels" twice as much).
- S2 5a / 3a change nothing inner; 8a fixes 4 layers.

### 4. Pours and planes
- **F.Cu**: the outer GND pour round the board (teal under the mask, cream in openings), **cut by a round copper-free
  area R ~245 (centre ~(412, 352); a rough 14-ray fit, rms 8.6: the 6a surveyor fits it on the cream / olive edge)**
  under the shutter: inside it only the fan traces, via rings, bond lands and the die pad. Draw it as a **copper
  keep-out rule area** (the original's own construct, as B's J6 field), not as a traced pocket. Vias on its edge lose
  spokes (V001: 3 spokes, crop `S304_half_outer`).
- **B.Cu**: one GND pour round the board; the potting area (x 290-470, y 25-230) hides whether its top strip is
  continuous (B1's doubt): by the rules it fills there anyway.
- **Pull-back**: B.Cu top ~13 (12.2-13.7; 16.5 at x 60 is the corner arc), left 15.6-17.0, right 14.3-14.6, bottom
  17.4-18.2; F.Cu left 13.2-14.2, right / bottom cream strips 13.9 / 17.2; X-ray 12.4 / 12.6 / 12-16.5 / 16.5. ~2.3 mil
  higher than centred (top + bottom = left + right).
- **Reliefs**: B.Cu vias **0 / 90 spokes ~7.2-7.4** (wider than S304_full's ~5), relief outer d 37.4-39.4 (gap
  10.2-11.6); F.Cu vias 4 orthogonal spokes with rounded-triangle petals (V023), 2-3 at the circle's edge.
- **Burnt H1** (top-left): the F ring torn; the pour edges come from the rules round the drawn pad (64.0), nothing to
  trace.

### 5. Hidden copper (S2 5a, the die pad)
- **X1.4 / C11.1 (5a)**: on this unit C11.1 -> X1.1 and X1.1 -> X1.4 are a hand-made wire (B.Cu, B.Mask@Parts and X-ray
  show the wire's U loop at X1.4; the X-ray shows **no copper land at X1.4**: torn off in the rework). The sister
  S206_half's copper (user's screenshot, fx3c) has C11.1 -> X1.1 a 45-deg diagonal, X1.1 -> X1.4 straight down the
  left column (x ~328.7), X1.4 -> a via. **Minimal supposed copper (B.Cu, CAM_VCC2)**: (a) **C11.1 -> X1.1 = the mirror of
  this board's own C11.2 -> X1.2 trace** about X1's axis x 363.27 (that trace is a 45-deg diagonal, axis x - y = 317.5,
  thin class ~3: raw 2.9-4.3 through the potting residue), and (b) **X1.1 -> X1.4 one straight vertical thin track on
  x 327.77** (the land centres) bridging the 18-mil gap between the lands; X1.4's land drawn as designed (step 3). No
  via at X1.4 (S304_half's own copper has none there; S206_half's is its own layout). Crop `S304_half_X1_hidden`.
- **The die pad (GND, lands 1 / 18 / 20, V009, V054)**: the X-ray shows a bright rectangle ~(285-480) x (185-420) under
  the die (die pad or silver attach); V009's trace ends in a cream stub entering the cavity at (316-325, 180-183), V054's
  at (463, 422); lands 1 / 18 / 20 run on to x ~291-294 (the attach edge line ~290). **Proposal (F.Cu, GND,
  supposed)**: a die-pad zone from the attach edge x ~290 to the X-ray rectangle's other edges (or the die outline
  minus the pad clearance -- one rule, no traced shape), the three lands joined by land-width tracks to x ~292, the V009
  / V054 traces drawn into it as their visible stubs show. Crop `S304_half_die_pad`.

### 6. What does not fit B / C
The X-ray vs 4 layers (above); the round keep-out on F.Cu; the potting and the rework wire; the torn X1.4 land; the
burnt H1; F.Cu only through the mask; the die pad known only from the X-ray (low certainty in 4b).

---------------------------------------------------------------------------------------------------------------------

## S304_full_27 (PCB5103 REV1, + D = C)

### 1. Routing inventory
- **F.Cu 17 groups**: F1 the one pour over the sensor side (29 members: the 3 x 7 grid, V054-V058, V002 / V003 solid
  in it, U3.1 by a W spoke) + **16 two-member** fan traces (U3.x -> V004-V019, V014's long run). 26 objects isolated
  (P3-side vias in their own clearance rings, TH1 / TH2, lands 3 / 4 / 18 / 20 / 22 / 23).
- **B.Cu 42 groups**: B1 the pour (34 members, the grid vias solid), **36 two-member** (the 12-trace fan bundle, the
  U1 / U2 -> via stubs, the L3 -> P3 U-traces, the 10 P3 via-land merges), 5 multi (the R2 +2V8 arch with V001, the cap
  chains B3-B6). Plus **three floating no-net copper islands** (x 382-460 y 266-297 + strip; x 405-461 y 355-390; x
  525-554 y 341-404: the reader).
- **Widths (B.Cu raw)**: thin **3.4-3.8, median ~3.6** (n 13: bundle 3.5-3.9, bottom traces 3.4-3.7, T_U14 3.37,
  R1.2-P3.8 3.36, V023-U1.1 3.51; the bundle's 4.6-4.9 at y 400 are 45-deg runs cut horizontally = 3.4 x 1.41); supply
  **5.3** (R2.5-C2.1). Two widths, maybe a wider supply class. F.Cu: the "tube" highlights, ~4-5 between highlight
  centres; not measurable with a plain cut.
- **Gaps (B.Cu raw)**: the bottom bundle 4.5-4.9 (pitch ~8.5), the fan 5.6-9.2; trace-pour 6.8; V014's ring to pour 6.9.
- **Teardrops**: **strong at every via on B.Cu** (crop `S304_full_27_outer`; they bias the B ring fits, vias.yaml), F.Cu
  vias joined by rounded flares, **F lands taper (funnel) into their traces**. Bends: **rounded** 45-deg S-bends (more
  visible than on the other two).

### 2. B.Cu registration
The F rings are hidden by the mask (vias = drill + ring offset (+0.32, +0.81)). Residual = free B ring - drawn via on the
21 free rings + the 5 holes (frame.yaml's B.Cu readings): constant **rms 0.72, worst 1.24** (V036); similarity 0.72 /
1.17; affine **0.69 / 1.21**, linear part <= 0.65 at the corners (poorly constrained: the vias sit in a band x
240-570). The scatter is the B pads' own eccentricity (V013 / V036: drill 1.0-1.2 off-centre in the B pad, vias.yaml)
and the teardrops, not a field: **keep the constant**. A 1.2-mil via offset is ~2 px at 1x, only at those two vias.
Plot `S304_full_27_bcu_residual.png`.

### 3. Inner layers
- **X-ray** (xs27): one plane holding two isolated strips: **x01** from TH1 (FLAG-) and **x02** from V001 (+2V8); the
  grid vias and V002 / V003 / V054-V058 joined (no ring), the P3-left column cleared (dark ring ~30 across), the right
  column undecided (n03).
- **My profiles**: x01 = gap 8.0 | **copper ~6.2** | gap 8.0 (channel ~22); x02 = gap 7.0 | **copper ~14.3** | gap 7.9
  (channel ~29). Crop `S304_full_27_xray_strips`.
- **Trial lt304**: In1 = the plane with #4 (x01 -> V042) and #2 (x02 -> V049); In2 = #3 (TH2 -> V047) + the seven
  U1 / U2 -> P3 pairs; 10 routes, 5.4 smallest clearance. S2 3a is F.Cu only (sec. 5).
- **Proposal**: In1 = GND plane (pull-back ~= outer: X-ray 9.6 / 7.3 / 8.4 / 10.2), **solid joins** at the grid and
  the GND vias (no ring on the X-ray, solid on F and B), anti-pads d ~30 at the cleared vias; x01 at **6** and x02 at
  **14** (own widths from the X-ray), gaps ~7.5, followed to the lost points, then the trial's paths (supposed). In2 =
  plain traces, no pour (#3's leg under R2 / C4 fits an unpoured In2).

### 4. Pours and planes
- **F.Cu**: one GND pour over the whole sensor side, mask on; vias = only dimples. **B.Cu**: one GND pour round the
  board.
- **Pull-back**: B.Cu top 9.6-10.8, left 8.1-8.9, right 8.7-9.0, bottom 9.4-10.7; F.Cu (highlight) 8.6 / 7.9 / 7.2 /
  9.0; X-ray 9.6 / 7.3 / 8.4 / 10.2. **~8-10, the smallest of the three.**
- **Joins**: **no via reliefs** (grid vias and V054-V058 solid on both faces); pads by **one spoke** (C6.1 / C7.1 W, C2.2 /
  C1.2 E, U3.1 W on F), pad pockets with rounded corners, pad-pour gap ~5-6.
- **No-net islands** (B.Cu, three): as C's no-net zones (the user kept them on C) -- to the user at S3c.
- The R2 +2V8 "arch" (bar + V001, clearance all round): a small own-net piece: a wide track bar (C's R2 strip at an own
  width) or a zone by rule -- 5a decides by its shape.

### 5. Hidden copper (S2 3a: U3.18 / U3.20 on GND under the die)
- **What the photos show**: lands 18 (396.9) and 20 (415.8) carry bright copper tails past the land end (y 279.8) to
  y ~284 (tapered); the other lands end at 279.8 with olive (bare laminate in the opening) up to the die edge at y
  ~287. The X-ray at the lands is bond wires and land copper only (crop `S304_full_27_die_lands`, top).
- **What the sister / C show**: **S304_full**: lands 1 / 18 / 20 run across an 8.6 gap to a 6-wide GND strip along the
  die's edge that continues into the pour under the die's bottom edge (the die sits in the GND / gold field).
  **C**: U3.18 / U3.20 run on as **3-mil bridges** across a dark column into the GND pour beside the lands (TFW020 /
  TFW021). S304_half: lands 1 / 18 / 20 run on into the die pad (X-ray). In all three the GND lands of the die join a
  GND copper area right beside / under the die.
- **Minimal supposed copper (F.Cu, GND)**: **the F pour continued under the die** (the zone outline through the die
  area; one pad-clearance rule makes its edge facing the land row -- with the board's ~6-7 clearances (B: pad 5-6,
  trace / via 6.8-6.9) it falls at y ~286-287, i.e. at the die's edge, where the photo shows bare laminate up to it), and **U3.18 / U3.20 joined by straight
  tracks of the tail's width (~4, 5a measures it) from the land end into it** (as S304_full's ~4-mil joins and C's
  bridges). U3.1 keeps its visible W spoke. Mark the zone part under the die and the two bridges "supposed (hidden
  under the die; S2 3a)". The other lands (3, 4, 22, 23) stay unjoined.

### 6. What does not fit B / C
F.Cu fully masked (vias = drill + offset; traces read on the highlight tubes; F edges on the highlight onset); the
rounded bends; strong via teardrops on B (they bias ring fits); solid via joins (no relief) on every layer; the no-net
islands; the smallest pull-back of the family.

---------------------------------------------------------------------------------------------------------------------

## 7. Proposals for the G3 method (the 304 trio)

**One method, rules per board.** The three boards are three different artworks / fabs: pull-back 19.5 / 25 (S304_full)
vs 13-17.6 (S304_half) vs 8-10 (S304_full_27); via spokes ~5 / ~7.3 / none (solid); thin traces 2.5 / 3.0 / 3.6 raw;
trace-pour 8-10 / 6-7 / 7. So **width classes and pour rules per board** (one surveyor may serve the trio for a
consistent method). C's 3 / 9 mil is a fair hypothesis for S304_full (thin 2.5 raw + sanding, wide 7-9.4) and S304_half
(3.0 / 6.8-8.9); S304_full_27 looks metric-ish (3.6 raw ~ 0.09 mm, supply 5.3) -- the surveyor decides; round metric or
mil per board, whichever fits.

**Constant `canvas_B` on all three** (the linear term gains 0.02-0.04 rms; nothing shows at 1x).

**S3a, outer layers** (all Opus; small batches):
- 5a: **2 surveyors for the trio**: `wso304` outer widths / gaps / necks / teardrop presence with **per-photo offsets
  for F.Cu through the mask** (the ring bias: S304_full F ring +1.75 at thr 95, S304_half edge line +1.37 / green
  annulus -0.88, S304_full_27 inner edge line -1.3 vs B; the highlight-pair centreline for the 27 / half fans) and B.Cu;
  `wsi304` inner: X-ray channel widths (as my profiles) and via artwork (inner pads = the outer ring where joined, plane
  anti-pad d ~30) -> orchestrator decides classes per board.
- Drafters: **F.Cu one per board (3)** (17-19 groups each, all the die fan + the pour); **B.Cu 7 areas**: S304_full 2
  (west: fan / caps / R2; east: P3 field / U2 / TPs, ~23 groups each), S304_half 3 (west fan / R2 / X1; east P3 field /
  U2; bottom flash / U4, ~20 each), S304_full_27 2 (fan bundle + caps / R2; P3 field / U1 / U2 / L3 U-traces, ~21
  each). The GND comb (S304_full) and the X1 supposed tracks (S304_half, 5a) go with their areas.
- Reviewers one per area (10), fixers ~5 findings each (~3), one re-reviewer per board on changed spots (3).
  **~21 agents + 2 surveyors.**

**S3b, inner layers**: one inner drafter per board (In1 islands + In2 routes: 13 / 20 / 10 pieces), with the X-ray
overlay; one reviewer per board (X-ray + joins with trackcheck); fixers 1-2; **~8 agents.** Points in the briefs:
S304_full #4 off x03 (try In2); S304_half islands re-placed into the blind boxes, In2 unpoured; S304_full_27 x01 / x02
at their X-ray widths (6 / 14).

**S3c, teardrops / planes / pours**: teardrop classes fitted per board (one agent for the trio is enough: vias, TPs,
the 27 lands' funnels; arrays / P3 lands without), a reviewer; pour-rule surveyors per board (3: F + B + the X-ray
plane edge); In1 planes (one drafter for the trio: three simple whole planes); pours F (3, one per board) and B (3-4);
reviewers per area (~7), fixers (~3), re-reviewers (~2). **~25 agents.** Items for the user at S3c: S304_half's round
keep-out (rule area), S304_full's In1 splits (filled), 27's no-net islands, the die-area supposed zones.

**Rough total G3 for the trio: ~55-60 Opus agents** (B alone took ~45 for steps 5-6).

## Points the user should decide
1. **Rules and width classes per board** (not one set per family), one surveyor for the trio.
2. **S304_half inner layers with 4 layers**: In1 whole GND plane (X-ray) with only unavoidable islands routed through
   the X-ray's blind areas, In2 unpoured routes (the X-ray's second pour not drawn) -- or In2 poured with channels.
3. **Supposed copper under the die / under the wire**: 27: F pour continued under the die + land-width bridges for
   18 / 20; S304_half: a die-pad zone + bridges for 1 / 18 / 20 + V009 / V054 stubs; S304_half X1: C11.1 -> X1.1 as the
   mirror of C11.2 -> X1.2, X1.1 -> X1.4 straight on x 327.77.
4. **S304_full x03 is no trace** (no copper peak): route #4 on In2 instead of an In1 island; the In1 splits x
   ~280 / 330 / 377 filled by the rules (listed).
5. **Rounded bends** on the outer traces (27 most): straight 45-deg segments (C's way, invisible at 1x) vs KiCad arcs;
   and S304_half's **round F.Cu keep-out** as a rule area.

## Crops (`work/sensors/views/g3m/`)
- `S304_full_outer.png` -- B.Cu GND comb (V018-P3.2/4/6/10/14, the thin link), B.Cu teardrops at vias / TPs, F.Cu fan
  through the mask, the V021 / V025 reliefs on B and F (0 / 90 spokes).
- `S304_full_pours.png` -- pull-back at the TL corner on B.Cu / F.Cu / X-ray (19.5 top, 25 left), the cream field = the
  GND pour at BR, the solid field vias.
- `S304_full_xray_channels.png` -- X-ray x01 / x02 channels (3-4 copper in ~18), the x ~378 split; x03 a plain band (no
  trace); S304_half's left double-pour area for comparison.
- `S304_full_bcu_residual.png` -- B - F ring residuals, constant vs affine (0.32 / 0.29 rms).
- `S304_half_outer.png` -- B.Cu teardrops / rounded bends / nested traces, V023 relief (~7.2 spokes), F.Cu round
  keep-out cutting the pour, V001's 3-spoke relief on the circle.
- `S304_half_X1_hidden.png` -- X1 / C11 under the potting: B.Cu, B.Mask@Parts, X-ray (the wire loop, no X1.4 land) and
  S206_half's designed copper.
- `S304_half_die_pad.png` -- the die area on F.Cu and the X-ray rectangle, lands 18 / 20 / 1 running on, V009's stub.
- `S304_half_pours.png` -- left edge / TH1: pull-back B 16 / F 13.5 / X-ray 12.6.
- `S304_half_bcu_residual.png` -- residuals (0.28 / 0.24 rms).
- `S304_full_27_outer.png` -- B.Cu fan with teardrops and rounded bends, C6.1 / C7.1 one-spoke joins, the solid grid
  vias on B and F, the F edge (~8).
- `S304_full_27_die_lands.png` -- lands 18 / 20 tails under the die edge (F.Cu, X-ray), S304_full's strip, C's 3-mil
  bridges.
- `S304_full_27_xray_strips.png` -- x01 (TH1, ~6 copper) and x02 (V001, ~14) in the In1 plane.
- `S304_full_27_bcu_residual.png` -- residuals (0.72 / 0.69 rms; per-via pad eccentricity).
- Existing, not copied: the layer-trial sketches `work/<board>/views/lt304/sketch_In1.png` / `sketch_In2.png` (TH labels
  before the S2 6a swap).
