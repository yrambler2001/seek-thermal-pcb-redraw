# Step 5 review: In3.Cu tracks, whole layer (reviewer r3, 2026-11-24)

Independent review of the drawn In3.Cu tracks of board D against the In3 photo (box x 0-640, y 0-960). I saw only
the photos and the shared build (`view.py`, `items.py`, `measure.py`, `trackcheck.py`); not the decision files, the
drafter's report or the netlist readings. All numbers in mil. **raw** = as the photo reads; In3 offset -0.7: design
width = raw - 0.7, design gap = raw + 0.7, design pad radius = raw edge - 0.35. Directions: 0 deg = +x (E), 90 = +y
(S, down), -90 = N, 180 = W.

## Summary

| class | count | what |
|---|---|---|
| **wrong** | 2 | W1: I2C0_SCL's last short leg into VL001 sits 1.2-1.5 left of the photo's. W2: 9 via pads are trimmed flat on the photo on 13 sides (0.6-1.7 inside the drawn round 18.2 pad); this, not the tracks, makes 9 of the 12 DRC pairs (the 11 items, VL048 counted twice). |
| **doubtful** | 2 | D1: VL065's pad is flat on its NE side with no close neighbour on the photo. D2: a floating pour strip between J3_20 and J3_16 that no via joins (zones step). |
| **ok** | everything else | The four places named in the brief, all 100 segments' paths (1649 + 600 cuts), all widths, all ends, the track-to-track DRC items. |

- **Completeness:** no missing trace, no extra track. Four undrawn pour pieces (zones step, list in section 1).
- **trackcheck** (`trackcheck.py D In3.Cu --box 0 0 640 960`): 15 groups joined, 0 open, 3 not drawn yet (g16 34,
  g17 3, g18 2 members: by their sizes the three GND pour pieces Z1-Z3 below, whose GND via counts are 34 / 3 / 2),
  **0 EXTRA JOIN, 0 loose**.
- **VL073 vs the wide trace (brief):** settled. The photo gap is **7.1-7.2 raw (7.8-7.9 design)**; the drawn gap is
  8.0. The 2.35 reading is not on the photo (section 7).

## 1. Completeness

Scan: 20 tiles of 165 x 165 at zoom 5 with the overlay (whole layer y 40-840), the tongue at zoom 3, the dense areas
(J3 via field 240-480 / 560-700, U2 field 300-500 / 250-470, VL022 area) at zoom 9-20 with and without the overlay.

- **Missing traces: none.** Every plain trace on the photo between pads / vias is drawn (15 traces, 100 segments).
- **Extra tracks: none.** Every drawn segment has copper under it (cut batch below: every cut found a copper plateau on
  the drawn axis, except where a scratch or the hole splits it).

**Undrawn pours / areas / islands (for the zones step).** All the copper not in tracks is GND pour; the In3 GND vias
join it **solid** (copper right up to the hole, no spokes, no ring); all other vias without a pad sit in an anti-pad
(d ~25 raw) or show only the barrel (d ~9) in a gap. All 39 GND vias were looked at on the crops.

| id | place | joins (solid) | notes |
|---|---|---|---|
| Z1 | main pour: the whole layer outside the trace channels, pulled back from the board edge, incl. the tongue (y 760-950) and the area round the wide USB_GND_CONN trace | 34 GND vias: VU001, VU003, VU010, VU015, VU019, VU024, VU027, VU030, VU038, VU039, VU045, VU046, VU057, VU058, VU061, VU067, VU074, VL003, VL005, VL009, VL015, VL018, VL026, VL030, VL039, VL042, VL043, VL052, VL057, VL059, VL061, VL066, VL067, VL071 | = reading group g16 (34) |
| Z2 | GND strip between J3_5 (x 564.9) and J3_1 (x 614.2): x ~570-607 from y ~186 (below J3_5's horizontal and VU029) down to y ~470, then a narrow 45-deg strip (~4.5 raw wide at (506, 551): `cut In3.Cu 500 545 --angle 45 --len 25`, plateau x+y 1057.48, w 4.53) between the two parallel diagonals down to ~(390-420, 628-650), closed there by VL058's anti-pad and the VL062 / VL065 gaps | VU065, VU073, VL007 | = g17 (3); VU047 (J3_3) in an anti-pad inside; the top end is closed by VU029's / VU037's gaps and TMS_SWDIO's channel (crop at (605, 192)) |
| Z3 | GND region enclosed by J3_10 (left / bottom), P1_15 (upper right), the VL020-VL023 pad pair, J3_20 (right) and VL049: from (378-414, 345-440) down to (255-440, 440-615) | VL012, VL041 | = g18 (2); VL033 (J3_8), VL034 (J3_6), VL036 (J3_15) in anti-pads inside; its top (round VU054 / VU063, (440-480, 255-300)) is all gap, no copper |
| Z4 | strip between J3_20 and J3_16: from (447-470, 478) (closed above by the gap round VL025) down-left between the two parallel diagonals to (335-350, 598) (closed by VL048's gap), ~20-30 wide | **none** | VL038 (J3_9) sits inside in an anti-pad (barrel ring separate, crop at (426, 537)). **D2:** copper that no via joins on In3 (dead copper on the original?). Not in the reading's groups. Decide in the zones step (GND with islands kept, or not drawn). |

Photo note: a mid-grey patch at (304-318, 608-618) in the gap between the J3_20 and J3_10 diagonals (stitching /
repair artefact); the tracks beside it measure normally.

## 2. Path

**Method.** A small script batched `measure.py cut`-style profiles at points I chose along every drawn segment,
perpendicular to it: pass 1 every 8 (+-10), pass 2 every 3 (+-7), skipping 12 around via pads and 3 at corners;
the copper plateau nearest the drawn axis gives the photo centreline's offset and the raw width. Pass 2: **1649
cuts**. Every segment is exactly 0 / 45 / 90 deg; every corner is a 45-deg turn (none of 90 deg or more).

| track | net | cuts | mean offset | median abs offset | cuts > 0.6 | raw width median |
|---|---|---|---|---|---|---|
| T3001 | J3_23 | 204 | +0.03 | 0.09 | 0 | 4.51 |
| T3002 | I2C0_SCL | 78 | -0.01 | 0.08 | 0 (+ W1) | 4.34 |
| T3003 | TMS_SWDIO | 111 | +0.06 | 0.19 | 6 | 4.15 |
| T3004 | J3_1 | 167 | -0.05 | 0.10 | 2 | 4.38 |
| T3005 | J3_5 | 194 | -0.02 | 0.12 | 0 | 4.32 |
| T3006 | P1_15 | 76 | -0.02 | 0.21 | 2 | 4.25 |
| T3007 | P1_16 | 116 | -0.09 | 0.11 | 2 | 4.30 |
| T3008 | J3_10 | 157 | +0.04 | 0.10 | 5 | 4.27 |
| T3009 | P1_1_BOOT0 | 18 (+ 19 jog cuts) | -0.07 | 0.11 | 1 | 4.15 |
| T3010 | J3_21 | 77 | +0.05 | 0.12 | 3 | 4.22 |
| T3011 | VBUS | 136 | -0.11 | 0.16 | 4 | 4.37 |
| T3012 | USB_GND_CONN | 66 | -0.07 | 0.10 | 0 | 10.09 |
| T3013 | J3_20 | 86 | +0.01 | 0.13 | 1 | 4.34 |
| T3014 | J3_16 | 100 | -0.02 | 0.10 | 1 | 4.39 |
| T3015 | BUCK_MODE | 63 | +0.19 | 0.21 | 1 | 4.17 |

All 28 cuts above 0.6 were looked at on crops: scratches across the trace (two plateaus, width 2.1-3.4: e.g.
(473.7, 160.6), (346.6, 329.3), (305.1, 348.4), (498.2, 414.8), (276.1, 261.5)), the flare where a trace meets a
pad (TMS_SWDIO at VU012 (567, 131) and into VL022 (622.8, 439.3), J3_21 into VL019 (214-216, 424-426), J3_10 into
VL048 (320.9, 614.1), J3_1 into VL062 (413, 659)), corner fill (P1_15 at (421-423, 337-339), J3_20 at (308-311,
612-614)) or single spots (VBUS x 209.7 at y 497 / 530 / 542: -0.7..-0.8, the run's mean -0.20). Teardrop flares
are not drawn (as decided), so these are ok.

**Places named in the brief (all ok):**
- **P1_16 bend at (476-482, 312)** (T3007/5-7: diagonal, 5.4-long horizontal, diagonal). Both diagonals are on
  their axes: upper x+y 793.6-793.9 at y 306 / 308 (drawn 793.8), lower 788.27 at y 316 (drawn 788.4)
  (`cut In3.Cu 479 Y --angle 0 --len 12`), so the photo does have a 3.8 offset between them. Vertical cuts at x
  472-484 (`cut In3.Cu X 312 --angle 90 --len 10`): the jog's lower edge at y 314.3-314.9 for x 477-482 (drawn
  314.1 + 0.35), its upper edge at 308.7-309.3 for x 478-480 (the inner-corner fill); the copper per row matches a
  horizontal jog at y ~312-312.5 between x ~476.4 and 481.8 within ~0.5. A scratch and a small dark notch sit on the
  jog's upper edge at (478-481, 303-311). **ok**.
- **P1_1_BOOT0 jog at x ~497, y 437-439** (T3009/2-4). Horizontal cuts (`cut In3.Cu 497.3 Y --angle 0 --len 8`):
  x 497.95-498.47 for y 420-436 (drawn 498.2), 496.3-496.6 for y 441-455 (drawn 496.4); the step is centred at y
  ~438.5 (y 437: 497.85, 438: 497.31, 439: 497.01, 440: 496.59), spread over ~4 mil. Drawn 45-deg step 437-438.8:
  within 0.35-0.6. **ok**.
- **J3_1 zig beside VL022 at (599-606, 443-467)** (T3004/3-7): first diagonal x+y 1042.06-1042.35 (drawn 1042.15);
  vertical x 599.30-599.88 at y 444-454 (drawn 599.4); diagonal x-y 144.54-144.82 (drawn 144.70, `--angle -45`);
  second vertical x 605.49-605.89 at y 462-466 (drawn 605.8); last diagonal x+y 1072.35 (pass 2, mean -0.05).
  **ok**.

**W1 (wrong, small): I2C0_SCL into VL001** (T3002/5-6). The drawing turns at (103.10, 339.95) and runs straight down
x 103.1 into VL001's centre. The photo's last leg is vertical at **x 104.3-104.7**: `edges In3.Cu 96 Y 112 Y` gives
copper 102.39-106.95 at y 340, 102.39-106.75 at y 341, 101.91-106.69 at y 342 (widths 4.4-4.8, i.e. a normal
trace, not a flare); the diagonal above is on its axis (x+y 443.16 at y 337; drawn 443.05) and VL001's photo pad is
centred on the drawn centre (circle fit offset (+0.03, -0.30)). So the drawn leg is 1.2-1.5 left of the photo's
and its left edge overhangs bare laminate by ~1.4 (crop `vl001_z50`). Visible length only ~3.5 (corner to the pad
edge at y 343.4). Suggest: corner at **(104.50, 338.55)** (on x+y 443.05), then vertical x 104.5 down to (104.50,
352.80), 1.4 from VL001's centre (inside the 4.6 join limit); or keep the end named VL001 with a short stub inside
the land.

Other notes (ok): VBUS T3011/1 (VU069 down-left) reads 0.38-0.49 mean towards +x+y (13 cuts every 2: -0.16..-0.95),
below the threshold; BUCK_MODE x 323.1 reads +0.21 mean towards -x (max 0.72 at y 423, a stain on the right edge).

## 3. Width

All thin tracks read 4.15-4.51 raw (median per track; design 3.45-3.81) -> **thin 3.5 right**. The wide USB_GND_CONN
(T3012) reads 10.00 / 10.05 / 10.50 at x 320 / 260 / 380 (`width In3.Cu X 739 --angle 90 --len 10`), 10.09 median of
66 cuts (design 9.39) -> **wide 9.4 right**. No trace is clearly wider or narrower along a run; local wider reads
(4.8-5.1 raw, design <= 4.4) on J3_10 / J3_20 / J3_16 at (284-320, 610-630) and on J3_10's diagonal into VL048 stay
thin.

## 4. Ends and joins

trackcheck: 0 EXTRA JOIN, 0 loose. Every track ends in the via the photo shows it entering (30 vias with a pad on
In3; no track leaves a pour, no dead end). Ends off a via centre, all on the measured axis and within the 4.6 join
limit: J3_1 (403.53, 668.82) 3.2 from VL062; P1_1_BOOT0 (496.4, 471.6) 1.5 from VL027; USB_GND_CONN (426.45,
752.15) 2.2 from VL074; J3_16 (305.1, 641.3) 2.7 from VL054. Stubs inside lands: VU018 0.8, VU043 0.95, VL019 5.9
(diagonal axis 4.2 from the centre), VL048 7.65 (diagonal axis 5.4 from the centre): consistent with the photo (the
traces meet these pads with broad flares).

## 5. Via pads: trimmed sides

Measured for every via with a pad on In3 and other-net copper within ~8 of the drawn 18.2 circle (`measure.py D cut
In3.Cu X Y --angle DEG --len 16`, and `--dark`; plus a batch of radial profiles from the drawn centre at the same
angle and +-10 / +-20 deg). "flat" = edge x cos(dev) stays constant over +-20 deg (a round pad of the drawn size
would read 8.88 / 9.31 / 9.45 / 9.31 / 8.88 raw). Drawn gap = from the round 18.2 pad.

| via | net | direction | neighbour | pad edge raw / design | gap raw / design | drawn gap | trimmed? |
|---|---|---|---|---|---|---|---|
| VL013 | J3_16 | W 180 | P1_16 track T3007/8 | 7.75 / 7.40 | 4.10-4.14 / 4.82 | 2.75 | **flat** (7.55-7.91) |
| VL016 | J3_20 | W 180 | P1_16 track T3007/8 | 7.72 / 7.37 | 3.53 / 4.23 | 2.85 | **flat** (7.73-7.92) |
| VL016 | J3_20 | E 0 | J3_16 track T3014/2 | 9.66 / 9.31 | 5.17 / 5.87 | 6.15 | round |
| VL020 | P1_15 | E 12.9 | VL023's pad (P1_16) | 9.07-9.11 / 8.74 | 3.34-3.35 / 4.05 | 3.75 | round (reads 0.3-0.5 flatter: noise level) |
| VL022 | TMS_SWDIO | NW -135 | J3_1 track T3004/3 | 8.54-8.61 / 8.22 | 3.22 / 3.92 | 3.26 | **flat** (8.03-8.61) |
| VL022 | TMS_SWDIO | W 180 | J3_1 track T3004/4 | 8.60 / 8.25 | 3.38 / 4.08 | 3.35 | **flat** (8.24-8.71) |
| VL022 | TMS_SWDIO | SW 135 | J3_1 track T3004/5 | 8.87 / 8.52 | 3.38 / 4.08 | 3.57 | **flat** (8.61-8.97) |
| VL023 | P1_16 | E 0 | J3_20 track T3013/3 | 8.66 / 8.31 | 3.02-3.03 / 3.73 | 3.25 | **flat** (8.34-8.83) |
| VL023 | P1_16 | W 192.9 | VL020's pad (P1_15) | 9.53-9.59 / 9.21 | 3.34 / 4.04 | 3.75 | round |
| VL023 | P1_16 | NW -135 | P1_15 track T3006/6 | 10.11 / 9.76 | 6.63 / 7.33 | 7.75 | round |
| VL024 | BUCK_MODE | SE 45 | J3_10 track T3008/5 | 9.25 / 8.90 | 4.60 / 5.30 | 5.41 | round |
| VL048 | J3_10 | NW -135 | J3_20 track T3013/4 | 7.94-8.02 / 7.63 | 3.66 / 4.36 | 3.29 | **flat** (7.99-8.16) |
| VL048 | J3_10 | S 90 | J3_16 track T3014/8 | 9.38 / 9.03 | 3.72-3.74 / 4.43 | 4.45 | round |
| VL048 | J3_10 | SE 45 | J3_16 track T3014/7 | 9.36 / 9.01 | 7.16 / 7.86 | 7.75 | round |
| VL049 | J3_20 | S 90 | J3_10 track T3008/8 | 7.91 / 7.56 | 3.89 / 4.59 | 2.95 | **flat** (7.69-7.91) |
| VL049 | J3_20 | SW 135 | J3_10 track T3008/7 | 7.71-7.78 / 7.40 | 4.40-4.42 / 5.11 | 3.15 | **flat** (7.67-7.92) |
| VL049 | J3_20 | SE 45 | J3_10 track T3008/9 | 9.39 / 9.04 | 5.56 / 6.26 | 5.98 | round |
| VL049 | J3_20 | W 180 | J3_10 track T3008/6 | 9.45 / 9.10 | 5.23 / 5.93 | 6.05 | round |
| VL054 | J3_16 | N -90 | J3_10 track T3008/10 | 7.93-7.94 / 7.59 | 3.67-3.68 / 4.37 | 3.10 | **flat** (7.84-7.95) |
| VL054 | J3_16 | NNE -65.4 | J3_10 track T3008/11 | 8.71 / 8.36 | 4.66 / 5.36 | 4.50 | end of the N flat |
| VL062 | J3_1 | NW -145 | VL058's barrel (J3_3) | 9.22 / 8.87 | 5.32 / 6.02 | (no pad drawn there) | round |
| VL065 | J3_5 | NE -45 | VL058's barrel (J3_3) | 8.71 / 8.36 | 11.32 / 12.02 | (no pad drawn there) | **flat** (8.45-8.71): D1 |
| VU029 | J3_5 | NE -45 | TMS_SWDIO track T3003/3 | 8.03-8.13 / 7.73 | 3.82-3.83 / 4.53 | 3.26 | **flat** (7.96-8.13) |
| VU029 | J3_5 | E 0 | TMS_SWDIO track T3003/4 | 8.58 / 8.23 | 3.56 / 4.26 | 3.70 | **flat** (8.06-8.58, continues the NE flat) |
| VU036 | P1_15 | E 0 | P1_16 track T3007/4 | 8.35-8.39 / 8.02 | 3.46-3.49 / 4.18 | 3.25 | **flat** (8.12-8.79) |
| VU037 | J3_1 | E 0 | TMS_SWDIO track T3003/4 | 9.66 / 9.31 | 5.68 / 6.38 | 6.50 | round |
| VU069 | VBUS | SE 45 | BUCK_MODE track T3015/2 | 9.25 / 8.90 | 4.48 / 5.18 | 5.00 | round |

**W2 (wrong vs the drawing, not a track error):** 9 pads (VL013, VL016, VL022, VL023, VL048, VL049, VL054, VU029,
VU036) are trimmed flat on 13 sides, where another net passes
at a drawn gap of 2.75-3.7: the photo keeps a raw gap of 3.0-4.4 (design 3.7-5.1) by cutting the pad back to
7.4-8.5 design from the centre (drawn 9.1). Pads with the neighbour at a drawn gap >= 4.45 are round. Suggest
(orchestrator): model the trims (custom inner pad shape) or accept them as step 8 DRC exceptions; either way the
tracks stay where they are.

**D1 (doubtful): VL065** is flat on its NE side (300-330 deg: 8.71-8.75 raw, design ~8.4, 0.7 inside the drawn
circle) although the nearest copper there is VL058's barrel 11.3 raw away. A trim for something not on this layer
(VL058's hole?) or a photo effect; cannot be decided from the photo. No track change.

**Pads whose free side differs from the drawn circle by > 0.6** (radial profiles every 5 deg on the sides with a gap
>= 5.5; circle fit per pad). Over all 30 pads the fitted free-side radius is 9.33-9.70 raw, median 9.51 (design
9.16, d 18.3: the drawn 18.2 is right). Runs of >= 2 neighbouring angles beyond 0.6:
- VL074: whole pad ~0.5-0.6 lower than drawn (fit centre (-0.28, +0.52), r 9.53): S side +0.7..+1.04 (60-120 deg),
  N / NE side -0.6..-0.8 (285-355 deg). A position offset at this via, not a size.
- VL022: SE side 50-85 deg +0.68..+0.86 (fit centre (+0.44, +0.47) on the free sides).
- VU043: SE side 20-50 deg -0.72..-0.92 (fit r 9.34, centre (-0.31, -0.03)).
- VU012: S side 85-105 deg -0.63..-0.77 (fit centre (+0.14, -0.17)).
- VL075: W side 160-190 deg +0.67..+0.83 (fit centre (-0.29, -0.20)).
- VU053 SW 145-160 deg +0.63..+1.02, VL001 NW 245-260 deg +0.60..+0.87, VL049 15-20 deg +0.63..+0.80, VU025 55-60
  deg +0.63..+0.81: next to a track's join (flares).
Single angles beyond 0.6 on other pads (VL013, VL014, VL016, VL020, VL023, VL027, VL048, VL068, VL073, VU013, VU018,
VU029, VU037, VU054, VU069) are scratches / noise. Registration residual on In3 is 0.3-0.6, so offsets of that size
are expected; none of this changes a track.

## 6. Clearance: the orchestrator's DRC items

All tracks involved are on their photo centrelines (sections 2, 5). Photo gaps:

| DRC item | drawn | photo raw | photo design | why the drawn gap is smaller |
|---|---|---|---|---|
| VL049 pad (J3_20) vs J3_10 at (266.3, 617.3) | 2.95 | 3.89 (`cut In3.Cu 266.3 617.3 --angle 90 --len 16 --dark`; J3_10 at y 631.09, drawn 631.1) | 4.59 | pad trimmed (W2) |
| J3_10 vs J3_20, parallel horizontals y 625.45 / 617.3, x 282-305 | 4.65 | 3.25-3.94 at x 284 / 288 / 292 / 296 / 300 / 303 (`cut In3.Cu X 621.4 --angle 90 --len 9 --dark`); centres y 617.14-617.47 and 624.91-625.71 | 3.95-4.64, mean 4.3 | traces read 4.1-4.8 raw here (locally wide); positions right |
| VL054 pad (J3_16) vs J3_10 | 3.10 | 3.67-3.68 (`cut In3.Cu 303.2 639.4 --angle 90 --len 16 --dark`) | 4.37 | pad trimmed (W2) |
| J3_10 vs J3_16, parallel diagonals x+y 935.05 / 946.4 near (309.6, 625.4) | 4.53 | 3.02-3.71 at 4 points (`cut ... --angle 45 --len 9 --dark`); centres x+y 934.91-935.34 / 946.36-946.56 | 3.7-4.4, mean 4.1 | traces read 4.1-5.1 raw here; positions right |
| VL048 pad (J3_10) vs J3_16 | 4.45 | 3.72-3.74 (`--angle 90`) | 4.43 | same as drawn |
| VL048 pad (J3_10) vs J3_20 | 3.29 | 3.66 (`cut In3.Cu 333.7 609.0 --angle 45 --len 16 --dark`) | 4.36 | pad trimmed (W2) |
| VL023 pad (P1_16) vs J3_20 at (425.2, 452.0) | 3.25 | 3.02-3.03 (`--angle 0`) | 3.73 | pad trimmed (W2) |
| VL013 pad (J3_16) vs P1_16 | 2.75 | 4.10-4.14 (`--angle 0`; P1_16 at x 437.02, drawn 437.2) | 4.82 | pad trimmed (W2) |
| VL016 pad (J3_20) vs P1_16 | 2.85 | 3.53-3.54 (`--angle 0`) | 4.23 | pad trimmed (W2) |
| VU036 pad (P1_15) vs P1_16 at (488.1, 209.2) | 3.25 | 3.46-3.49 (`--angle 0`) | 4.18 | pad trimmed (W2) |
| VU029 pad (J3_5) vs TMS_SWDIO | 3.26 | 3.82-3.83 (`--angle -45`) | 4.53 | pad trimmed (W2) |
| VL022 pad (TMS_SWDIO) vs J3_1 | 3.26 | 3.22 (`--angle 45`, NW side); W 3.38, SW 3.38 | 3.92 (W / SW 4.08) | pad trimmed (W2) |

So every one of these is the original's own tight spacing (photo 3.7-4.8 design, all below 5): for step 8. Moving a
track would not be faithful.

## 7. VL073's pad vs the wide USB_GND_CONN trace (settled)

Radial cuts from VL073's centre (`cut In3.Cu 209.7 722.9 --angle A --len 20 --dark`, A = 44-51): gap 7.82 / 7.37 /
7.25 / 7.16 / 7.12 / 7.22 / 7.45 raw, **minimum 7.12 at 49 deg (design 7.82)**; the pad edge at r 9.46-9.6 raw
(round, the light plateau through the centre is 19.19 wide), the trace's corner edge at ~16.6 from VL073's centre.
Drawn: 21.80 (centre to the trace's corner (224.35, 739.05)) - 9.1 - 4.7 = **8.0**: matches within 0.2 -> **ok**.
The low readings come from light specks inside the gap: `width In3.Cu 219.5 731.8 --dark --len 10` gives 5.66 with
one edge on a speck at (218.4, 730.7) (zoom-36 crop); a 2.35 reading is not supported anywhere along this gap. The
wide trace itself: horizontal run on its axis (mean -0.08 over 66 cuts), its top edge at ~734.0-734.6 near x 224-229.

## 8. What I checked and found right

- All 15 traces / 100 segments: path (1649 perpendicular cuts every 3 plus ~600 every 8; table in section 2), exact 0
  / 45 / 90 segments, every corner at the intersection of the two measured axes (both neighbouring segments on axis;
  short segments measured on their own: T3008/9 x+y 907.37-907.67 (drawn 907.4), T3014/3 jog x-y 12.08-12.79 (12.7)
  with the verticals x 467.81-468.31 / 471.39-471.64, T3007/9 x+y 877.16-877.35 (877.2), T3006/6 x+y 850.24-850.54
  (850.9), T3013/1 x 450.72-451.46 (450.9), T3013/2 x+y 890.84-891.13 (890.9), J3_21 horizontal y 231.38).
- Widths of all tracks (section 3); ends and joins of all 30 pads (section 4); trackcheck.
- All 30 In3 via pads: free-side radius and centre (section 5); 27 neighbour sides measured with flatness.
- All 11 DRC items (section 6); VL073's gap (section 7).
- Islands: every enclosed light region checked for closure on crops ((605, 192), (460, 275), (483, 425), (483, 470),
  (490, 260), (345, 595), (440, 500), (426, 537), (310, 655)); all 39 GND vias looked at.

Crops: `work\D\views\r3\` (tiles `tile_X_Y`, `bend_482_310`, `jog_497_438`, `zig_605_455`, `vl073_gap*`, `vl001*`,
`pad_*`, `isl_*`, `island4`, `strip_*`).

## Orchestrator's decisions (2026-11-24)

- **W1 adopted** (re-measured: cuts at y 340 / 342 put the leg's centre at x 104.67 / 104.30): T3002's last leg vertical
  at x 104.5, corner (104.5, 338.55) on the diagonal's axis, ending inside VL001's pad 1.4 mil from its centre.
- **W2 adopted** (the user's choice for trimmed pads): the 9 trimmed vias get a round In3 pad of 2 x their smallest
  trimmed edge distance (`dia_layers`): VL013 14.8, VL016 14.7, VL022 16.4, VL023 16.6, VL048 15.2, VL049 14.8, VL054
  15.1, VU029 15.4, VU036 16.0; the rest of each pad's d 18.2 copper is a pad zone in step 6 with clearance = the photo
  gap (in each via's note). Private build: the 9 pad / track gaps now 4.05-4.79 drawn (photo 3.73-4.82 design);
  trackcheck 15 joined, 0 extra, 0 loose.
- **D1 (VL065 flat NE side, no neighbour; 0.7 mil):** not drawn (the pad zone trims only against other-net copper; at
  noise level). **D2 (floating pour strip between J3_20 and J3_16):** for step 6 (zones), with Z1-Z3.
- Track-track items (4.5-4.65 drawn, 4.1-4.3 photo): the original's tight spacing, step 8.
