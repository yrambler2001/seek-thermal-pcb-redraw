# Step 5 review: B.Cu tracks, south-west (U4, L27, R1, TP7, J3 west of x 330) -- review 1 (rbs)

Reviewer (independent): photos + drawing only, with `view.py` (overlay on), `items.py`, `measure.py` and
`trackcheck.py`, all on the shared build. Not opened: the decision files under `A/decisions/tracks/`, the
drafters' reports, the netlist readings in `A/netlist/`. Crops: `work\A\views\rbs\`.

Area: box x 0-330, y 520-725 (mil). Traces that cross the box border (BUCK_FB and J3_22 / J3_18 / USB_DM to the
north, USB_DP and J3_12 at x 330, VDD into VL027) were checked on the part inside plus their ends.

Conventions: an offset is "photo centre minus drawn centreline", perpendicular to the track, in mil. For
diagonals the cut reports x+y (for up-right runs) or x-y (for down-right runs); a difference d in x+y or x-y
is d / 1.41 mil perpendicular. "raw" = the photo reading; design width = raw - 0.4 on B.Cu. Centrelines and
widths come from `measure.py A cut B.Cu X Y --angle <across> --len 8|10` (batched at chosen points, 4-12 per
track, plus cuts at bends, ends and via exits), widths also from `measure.py A width B.Cu ... --len 10`, edges
from `measure.py A edges`.

## Result in short

| check | result |
|---|---|
| drawn B.Cu tracks checked | 27 tracks (TBS001-003, TBS005-023, TBM016, TBM025, TBM029, TBR001, TBR002; in-box parts), ~250 cuts |
| missing traces (plain trace on the photo, not drawn) | **0** clear ones; one short neck J3.24 - GND pour not drawn (D2) |
| extra tracks (drawn, no copper under it) | **0** |
| width class | **all right**: thin tracks read 2.8-3.9 raw along their runs (4-5 only in flares); wide tracks / links read 7.2-9.7 raw at their narrowest (7.2 only at the curved TP7 neck, O5); the VIN / VIN_LDO own-width tracks read 6.6-7.6 raw (design 6.2-7.2) |
| centreline | every run within 0.5 of the photo except the USB_DP piece just outside VL032 (W1); mean offsets per track 0.0-0.35 |
| corners / angles | every bend at the photo's bend (both neighbouring segments within 0.3); one off-45 segment (TBS003, L27.2 - VL068, a broad merge, D1) |
| ends | all ends in the pad / via the photo shows; four end inside a via ring at the axis point nearest the centre (J3_19 at VL053, J3_15 at VL057, J3_16 at VL044, J3_12 at VL045), as the photo shows |
| trackcheck `--box 0 520 330 725` | 22 groups joined, 1 open (g01, the GND pour group: its undrawn members are the pour pieces listed below), **0 EXTRA JOIN, 0 loose** |
| DRC items in the box | none listed by the orchestrator |
| **wrong** | **1** (W1, at the box border) |
| **doubtful** | **2** (D1, D2) |
| **ok, noted** | **6** (O1-O6) |

## Wrong

### W1. USB_DP (TBR002/1) leaves VL032 about 2.5 mil too far down-right (x 327-334, y 534-539; box border)

- Photo: the trace leaves the VL032 ring up-left of the via centre and turns horizontal at about x 331. Cuts
  across the short diagonal (angle 45): (330, 537) centre x+y **865.18** (w 3.89 raw), (331, 537.7) **865.16**
  (w 3.89), (332, 536.7) **865.11** (w 4.14); `edges` along (325, 532)-(335, 542): copper 327.72..330.46 ->
  centre x+y 865.2; along (326, 531)-(336, 541): 328.62..331.53 -> 865.2. Narrow readings (3.9-4.1 raw), so it
  is the trace, not the ring flare. Vertical cuts: x 332 centre y 534.34, x 333 534.27 (the horizontal has
  already started there).
- Drawing: diagonal VL032 (323.8, 544.9) -> (334.1, 534.6), x+y **868.7**: offset **-2.5 mil** perpendicular;
  the drawn corner is ~3.2 mil east of the photo's. On a 12x crop the drawn diagonal's lower edge lies over dark
  laminate.
- Horizontal after the corner (outside my box, checked for the join): y 534.20-534.43 at x 333-350 (drawn
  534.6, -0.2..-0.4, fine).
- Suggested change: diagonal on x+y = 865.2, corner at about (330.9, 534.35) (y from the horizontal readings),
  then east as now (y 534.35 or keep 534.6). The axis passes 2.5 mil from the VL032 centre, so end on the axis
  at the point nearest the centre, (322.1, 543.2), or add a short stub from there to the centre (DRAFTING
  "Ends"). Most of this lies in the neighbouring area (x > 330); its reviewer may report the same piece.

## Doubtful

### D1. L27.2 - VL068 (VIN, TBS003, w 8.5, off-45 centre-to-centre) is a broad merge (x 161-168, y 676-696)

- Photo: the VL068 ring runs straight into the L27.2 land's upper-right corner (land edge to ring edge ~2.6 mil
  on the drawing); the copper between them is solid and broad. Cuts across the drawn direction (angle 67.8):
  (161, 684.95) 15.6 raw, (163, 684.1) 14.3, (165, 683.3) 13.3; vertical cuts x 162: 17.5, x 164: 16.2. No
  narrow neck, no trace direction to read.
- Drawing: one 8.5 segment from the L27.2 centre to the VL068 centre at ~22 deg (off-45). It lies entirely on
  photo copper (upper edge ~0.5 below the photo's upper edge at x 161), so nothing is drawn where there is no
  copper.
- Why doubtful: by the short-link rule (raw >= ~7 -> 8.5 track, the rest teardrop) the track is right; but it
  looks just like the VU007 / VU008 land-to-ring merges that the brief lists as zones (checked on a crop of
  VU007 / VU008 for comparison). Orchestrator's choice: keep the track (fine as drawn) or leave the merge to the
  zones step for consistency.

### D2. J3.24 (GND) - GND pour neck not drawn (x 220-227, y 573-580)

- Photo: J3.24 is joined to the large GND pour on its west side by one short straight neck with parallel edges:
  cuts (angle 90) at x 222 / 224 / 226: centre y 576.73 / 577.09 / 576.92, width **7.11 / 7.09 / 7.14 raw**
  (design ~6.7); the neck is ~7 mil long, from the pour edge (x ~220) to the land edge (x ~227.3). Dark above
  (y 557-572) and below (y 581-595).
- Drawing: nothing (J3.24 has no copper drawn; trackcheck lists it under g01 as "no copper drawn").
- Either a single thermal spoke of the pour (zones step) or a short trace leaving the pour (then: horizontal at
  y ~576.9, from ~3 mil inside the pour edge, x ~217, into J3.24, w by the own-width rule ~6.7, or wide by the
  short-link rule). I lean to the zones step (it looks like a spoke), but the brief's "a trace leaving a pour is
  drawn" makes it a borderline case for the orchestrator.

## OK, noted

- **O1. TBM016/5 (J3_18 vertical, x 278.6, y 542.6-563)**: photo centre 278.52-279.13 over 8 cuts, mean
  **278.93** (+0.33). The J3.18 land itself reads 278.95 at y 575, so trace and land sit together; below the
  0.5 noise limit, no change. Similar small one-sided offsets: TBS014/1 (J3_14 vertical) mean 310.34 (+0.24),
  TBS016/10 (J3_22 vertical) mean 247.23 (+0.13).
- **O2. TBS001 (U4.5 - U4.4, VIN, w 6.6)**: centre 676.24-676.42 (drawn 676.35, fine). Width at x 94-98
  (`width --len 10`): 7.24 / 7.34 / 7.50 / 7.10 / 7.39 raw, mean 7.31 -> design **6.9**, 0.3 above the drawn 6.6
  (the 14-mil link widens to 8-12 raw into both lands). Within noise of the 6.6 used for the other VIN track
  (TBS002 reads 6.59-7.26 raw, mean ~6.95 -> 6.55); no change needed unless the orchestrator wants 6.9 here.
- **O3. TBS011 (VL058 - L27.1, VIN_LDO, w 6.6)**: a ~10-mil link. Diagonal cuts (angle 45) at x 134-138: centre
  x+y 789.18-789.25 (drawn 789.0, +0.15 perpendicular), width 8.51 (ring flare) / 7.46 / 7.09 / 6.94 / 6.91
  raw; the 2.5-mil horizontal into the land: y 649.74 / 649.75 (drawn 649.445, +0.3), 7.4-8.0 raw. Narrowest 6.9
  raw sits on the 7-raw line of the short-link rule (wide 8.5 vs own width); 6.6 fits the readings.
- **O4. TBS008 (U4.2 - VL036, BUCK_MODE, w 3)**: a 5-mil link (y 576-581). Narrowest 4.81 / 4.92 / 5.09 / 5.18
  raw (y 579-581), centre 82.62-83.06 (drawn 82.92). On the ~5-raw line of the short-link rule; thin matches
  the BUCK_MODE trace it belongs to (2.8-3.2 raw). OK.
- **O5. TBS010 (TP7.1 - VL035, VDD, w 8.5)**: curved, flare-dominated neck. Narrowest across the drawn diagonal
  (angle 117 / 135): 7.17-8.07 raw (design 6.8-7.7) -> wide by the short-link rule. Neck centre x-y -519.6 ..
  -520.2 vs drawn -520.47 (0.2-0.6 perpendicular); the horizontal piece into VL035 lies in the ring flare.
  Fine for a short link.
- **O6. Ends inside a via ring off the centre** (all on B.Cu, end inside the ring at the axis point nearest
  the centre, as the photo shows the trace entering the ring off-centre): TBS021 at VL053 (axis 3.9 from
  centre), TBS019 at VL057 (4.85, trace enters the ring's east side), TBS015 at VL044 (2.5), TBS013 at VL045
  (7.66; end 0.6 inside the drawn ring; the photo trace runs tangent into the ring's west side down to y ~617,
  a sliver of flare beyond the end cap, below 1x visibility).

## Checked and right

| track (net) | what was measured | result |
|---|---|---|
| TBS007 BUCK_MODE, VL036 -> R1.1, w 3 | 10 cuts | lower horizontal 567.57-567.96 at x 100-132 (drawn 567.7); 45 piece x+y 700.56 (drawn 700.61); upper horizontal 563.90-564.05 (drawn 563.79, +0.1..+0.26); bends at x 132.86 / 136.66 (drawn 132.91 / 136.82); width 2.8-3.2 raw (5.0-5.2 in the flares at VL036 / R1.1) |
| TBS009 BUCK_SW, VL041 -> U4.1, w 8.5 | 7 cuts | centre 594.41-594.81 (drawn 594.6); narrowest 8.39-8.42 raw |
| TBS006 BUCK_FB, U4.3 -> VL038, w 8.5 | 8 cuts | link centre 594.49-594.85 (drawn 594.43); narrowest 7.76 raw; 45 piece x+y 715.27 / 716.12 (drawn 715.80) |
| TBS005 BUCK_FB (in box), w 8.5 | 18 cuts | vertical x 177.07-177.17 at y 522-560 (drawn 177.1), 176.66 / 176.78 at y 570 / 575 (inner side of the bend); bend x+y 754.27-754.45 (drawn 754.4); horizontal y 583.10-583.49 at x 138-168 (drawn 583.3); width 8.9-9.7 raw (design 8.5-9.3) -> wide; ends inside VL038 (4.6 above centre), as the photo merges into the ring top |
| TBM029 GND, R1.2 -> VL046, w 8.5 | 6 cuts | centre 152.16-152.62 (drawn 152.4); narrowest 8.27 / 8.29 raw |
| TBS002 VIN, U4.4 -> L27.2, w 6.6 | 12 cuts | diagonal x-y -558.73..-559.45 (drawn -559.6, +0.1..+0.6 in x-y = +0.1..+0.4 perpendicular); horizontal 687.89-688.39 (drawn 688.2); corner x 129.05 vs 128.6 (along the run, fine); width 6.6-7.3 raw; starts inside U4.4 at the axis point nearest its centre |
| TBS012 J3_20, J3.20 -> VL033, w 8.5 | 7 cuts | the land runs straight into the ring: 7.9-9.2 raw at y 562-564 -> wide; centre 263.06-263.20 (the J3.20 land itself reads 263.09, drawn 262.85: land position, not a track matter) |
| TBS023 J3_23 | 10 cuts | horizontal 668.20-668.34 (drawn 668.2); diagonal x-y -448.16..-448.51 (drawn -448.3); width 2.9-3.6 raw |
| TBS022 J3_21 | 12 cuts | vertical 247.06; diagonal 1 x-y -430.54..-430.87 (drawn -430.8); horizontal 659.49-659.53 (drawn 659.5); diagonal 2 x-y -443.22..-443.65 (drawn -443.5); bends at x 228.75 / 216.05 (drawn 228.7 / 216.0); width 2.8-3.9 raw |
| TBS021 J3_19 | 10 cuts | vertical 262.94; diagonal x-y -414.75..-415.06 over 6 cuts (drawn -414.9); width 2.9-3.7 raw |
| TBS020 GND, J3.17 -> VL059 | 7 cuts | vertical 278.37-278.47 (drawn 278.6, -0.13..-0.23); diagonal x-y -393.88..-394.43 (drawn -394.0); width 3.4-3.7 raw |
| TBS019 J3_15 | 7 cuts | x 294.30-294.49 (drawn 294.35); width 3.1-3.4 raw |
| TBS018 J3_13 | 4 cuts | x 310.11-310.17 (drawn 310.1); width 3.1-3.4 raw |
| TBS017 J3_11 | 6 cuts | x 325.59-326.17, mean 325.8 (drawn 325.84); width 3.0-3.8 raw |
| TBS016 /10-/7 J3_22 | 17 cuts | vertical 247.04-247.38; diagonal x+y 790.81-791.21 (drawn 790.9); horizontal 524.38-524.64 (drawn 524.5); diagonal x+y 809.67-809.95 (drawn 809.8); width 2.95-3.65 raw |
| TBM016 /5-/4 J3_18 | 20 cuts | vertical see O1; diagonal x+y 821.01-821.34 (drawn 821.2); width 3.1-3.65 raw |
| TBS015 J3_16 | 7 cuts | vertical 294.38-294.54 (drawn 294.35); diagonal x+y 889.79-889.97 (drawn 889.8); width 2.9-3.4 raw |
| TBS014 J3_14 | 14 cuts | vertical see O1; diagonal x+y 922.06-922.39 (drawn 922.15); horizontal 634.86-635.23 (drawn 634.9); width 2.8-3.5 raw |
| TBS013 J3_12 | 7 cuts | x 325.85-326.00 (drawn 325.84); width 3.2-3.6 raw; end see O6 |
| TBR001 USB_DM (in box) | 9 cuts | 1.1-mil stub into VL031 (axis 0.78 from the centre); diagonal x+y 842.58-842.91 (drawn 842.7); horizontal 526.21-526.46 (drawn 526.6, mean -0.28); width 3.2-3.6 raw |
| TBM025 VDD (in box: last ~8 mil into VL027) | 4 cuts | 10-20 raw (ring flare / merge), ends at the VL027 centre; nothing to change |

Completeness scan: six 112 x 108 tiles at zoom 7 (overlay auto and none), plus zoom 9-24 crops at every link,
bend and via exit. No other plain trace in the box. VL026 (+2V8) and VL028 (GND) have isolated rings with no
B.Cu copper joined; VL053, VL054, VL055, VL057, VL059, VL060, VL061, VL068 are joined only by the drawn tracks
(checked for extra connections: none). No drawn track lies on laminate except the W1 piece.

## Undrawn pours / areas (for the zones step)

- **Z1. Large GND pour** (one piece on the photo): around U4.7 (the exposed pad merges into it), x ~18-145,
  y ~600-692; **U4.6** joined directly at its top (x 52-63, y 655-664); **VL048** with four thermal spokes
  (west, north, east, south; dark arcs between); **VL049** solid in the pour; **VL046** solid in the pour (R1.2
  joins it through the drawn link TBM029). A 5-15 mil wide finger runs north along the board edge (x 18-31, y
  ~556-690), dead-ending at y ~556 west of TP7 (it touches nothing there). East of VL046 the pour continues
  (x ~160-228, y ~545-665), bounded by the BUCK_FB trace's clearance on the west and the J3_19 / J3_21 / J3_23
  traces on the east, with the VL026, VL055, VL061 rings isolated inside; it wraps north of VL053 (x ~207-258,
  y ~595-650) and runs north as a ~16-mil strip at x ~212-228 past y 520 (between C23 and VL027, beyond my
  box). **J3.24** joins it through the neck in D2.
- **Z2. H1.1 ring** (GND): the large annular copper around the mounting hole at the top-left (x ~45-150, up to
  y ~550 in my box); no connection to anything inside my box.
- (If D1 goes to the zones step: the L27.2 - VL068 merge.)

Aside, not a track matter: on B.Cu the drill of VL046 reads at (153.21, 625.25) (`circle`, rms 2.65 px, ragged
hole in the pour), 1.25 mil from the drawn (152.4, 626.2); VL049 reads (128.21, 636.29), 0.55 off. Probably
the ragged B.Cu hole; for the via step only if the other layers agree.
