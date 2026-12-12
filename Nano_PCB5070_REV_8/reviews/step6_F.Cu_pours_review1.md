# Board D step 6c: F.Cu pours, review 1 (reviewer `rdf`)

Judged from the F.Cu photo and the shared build `work\D` only (`view.py --overlay auto --fill`, `items.py`,
`measure.py`, `trackcheck.py`, `zonecheck.py`; netlist reading `D\netlist\team1\F.Cu.yaml`). No decision files, step-6
reports or board-A files opened. Crops and pictures: `work\D\views\rdf\`. Helper scripts (batch `measure.py edges`
across the drawn ZF01 outline at its own vertices; crops of the zonecheck picture for viewing) in the scratchpad
`rdf\` folder. All numbers in mil.

**Overall: the F.Cu pour is drawn very close to the photo.** Connectivity is right everywhere, every board-edge
segment sits on the photo's edge within 0.5, every relief / spoke checked matches within ~0.5, and the zonecheck
leaves no pour difference above 27 mil^2. Three small shape errors remain (W1-W3, all relief keep-outs drawn by
hand); W1 is the only one clearly visible.

## Findings

### W1 -- U3.8 relief (JF012) does not follow the photo's pockets (x 258-292, y 524-566)

Photo (`measure.py D edges / cut F.Cu`, crops `u38_bare.png`, `u38_ov.png`, `zcc_a.png`):
- upper-left pocket: W edge straight at x **262.4-262.7** (y 530 / 535 / 538) down to y **541.2**, top edge flat at
  y **524.5-525.2** (x 264 / 267 / 270), top-left corner nearly square (r ~2);
- W spoke y **541.2-548.9** (7.7 wide at x 263);
- lower-left pocket: W edge x **261.1-261.2** (y 552 / 554 / 560), from y 548.9 down to the U3.1 clearance;
- dark E of U3.8 (to U3.7): top edge flat at y **524.6-525.0** (x 282 / 285 / 289) from the N spoke out to x ~291;
- N spoke x 272.5-278.3 (5.8, centre 275.4) -- matches the drawing.

Drawing: the upper-left piece bulges out to x **258.7** (quarter disc from (262.9, 535.7) to (258.7, 542.1)) and has
an r ~8 corner at its top-left with its top at 525.8; the lower piece's W edge is at x **258.7**; the E side is an
r 8 arc from (279.6, 525.8) plus KiCad's round U3.7 clearance, so the fill comes down to y ~528.5 at x 285.
zonecheck: MISSING (260.3, 555.1) 27.3 mil^2 and (261.4, 539.9) 16.6; EXTRA (265.4, 527.0) 22.0 and (285.8, 526.0)
20.6 -- the largest pour differences on the layer.

Fix (JF012): upper-left pocket = box x 262.5 .. 272.2, y 525.0 .. 541.2 (corners r ~2, drop the bulge to 258.7);
W spoke 541.2 .. 548.9; lower-left pocket W edge x 261.2 (from y 548.9 down to where the U3.1 clearance takes over,
~565); E piece: top edge straight at y 524.8 from x 278.2 to ~291 (square corner), so it also covers the round U3.7
clearance corner there. N spoke unchanged.

### W2 -- U3.4 relief notches (JF014) ~2-3 too wide / too narrow on the E side (x 342-349, y 567-600), minor

Photo (`edges` at y 568 .. 603, x 336 .. 360; `u354_bare.png`):
- NE notch (between U3.5's relief and U3.4's E spoke): dark x 342.3-342.8 .. **347.3** (y 574 / 578), bottom at
  y **580.4** (x 344 / 346). Drawing: E edge **349.0**, bottom 581.5 -> zonecheck MISSING (348.0, 577.1) 18.8 mil^2.
- SE notch (below the E spoke): dark to x **346.9 / 347.2 / 348.0 / 347.8** at y 591 / 593 / 597 / 599. Drawing:
  after the corner arc the E edge is at x **344.8** for y 594-597 -> zonecheck EXTRA (346.5, 595.6) 10.6 mil^2.
- E spoke between them: photo light y ~581-590 at x 344-347 -- the drawing's opening (581.5-589.4) is right.

Fix (JF014): NE notch E edge 349.0 -> 347.3, bottom 581.5 -> 580.5; SE notch E edge 344.8 -> ~347.5 for y 591-599
(the VL048 clearance takes over below ~600).

### W3 -- notch between U2.A5's and A4's spokes ends ~3 too far W on its lower side (175-183, 297-302), minor

Photo (`edges F.Cu` horizontal at y 293 / 295 / 297 / 299 from x 160, vertical at x 177.5 / 179 / 181 / 183;
`a54_bare.png`): the dark notch between the A5 and A4 joins has a rounded tip at x **177.2-177.9** (y 293-297); its
lower edge (A4 spoke's upper edge) runs (177.5, **296.1**) -> (179, **298.5**) -> (181, **300.1**) -> (183, **301.3**);
its upper edge (177.5, 292.7) -> (179, 289.4) -> (181, 287.6) matches the drawing.
Drawing (JF016, A4): the spoke's upper wedge line runs (170.35, 298.51) -> (181.81, 302.50), i.e. y 301.0 / 301.5 /
302.2 at x 177.5 / 179 / 181: 4.9 / 3.0 / 2.1 below the photo's edge, so the drawn notch is too deep between x 176
and 183 (W of x ~177 it ends on VU058's ring, copper anyway). zonecheck MISSING (179.1, 300.1) 18.1 mil^2, thick 3.2.
Fix: let that edge follow the measured points (e.g. from VU058's ring at ~(177.3, 295.8) straight to (183, 301.3),
then along the relief's inner circle).
The other A-column teeth match within ~1 (only 4-6 mil^2 slivers at their tips: the photo tips are rounded r ~3, the
drawn ones sharp).

### D1 -- the floating island ZF02 (no net) lies inside ZF01's outline (GND), x 210-270, y 756-886

The fill is right (island x 222-258, y 770-883 as on the photo; trackcheck lists it as the only `loose` piece, as
intended), but the two zones of different nets overlap, so the island exists only by zone priority; DRAFTING says not
to overlap zones of different nets. Suggest a hole in ZF01 over ZF02's outline, or confirm ZF02's priority and a clean
DRC. (Same-net ZF03, the ribbon under VL021, also lies inside ZF01; that one is only a priority / `zones_intersect`
question for the DRC.)

### Outside the pours (for the orchestrator; not pour errors)

- **P1.S4** (left big finger, drawn bbox x 165.2-201.8, y 878.5-946.0): the drawn pad's lower part steps out to
  x ~162.9 below y ~911 and runs to y 946; the photo's finger ends at x **167.0-167.4** (y 900 / 930) and y **938.9**
  (x 183). zonecheck EXTRA (176.5, 937.7) **378 mil^2** (the largest blob on the layer). **P1.S3**: bottom 946.0 vs
  photo 944.4 (x 458), EXTRA (457.9, 945.5) 73 mil^2. Pad geometry (step 3) -- perhaps deliberate (finger to the
  bevel); please check.
- **U2.H1 -> VL025 track** (TFM010) near the ball: the photo's neck leaves H1 ~1.5-2 further NE than the drawn
  45-degree run (MISSING (412.1, 412.4) 13.4 + EXTRA (409.3, 414.9) 13.4 side by side); the run further SE matches.
  Track / teardrop matter.
- **U3's wide lands** read narrower / offset on the photo: U3.8 photo x 267.2-279.9 (y 554) vs drawn 268.8-281.7;
  U3.1 photo 270.0-279.1 (y 590); U3.4 photo 329.7-340.5 (y 590) vs drawn 328.0-340.9. The signal lands U3.2/3/6/7
  sit right (rect, within 0.3). Only noted because it shapes the U3.8 / U3.4 reliefs.

## Accepted differences (no change)

- **KiCad's round clearance corners** at square lands and between round clearances: EXTRA 10-14 mil^2, thick
  2.1-2.8, e.g. (67.7, 314.7), (107.2, 315.0), (132.9, 314.6), (96.1, 272.2), (136.4, 271.3), (103.3, 271.0),
  (92.4, 341.3), (132.5, 340.9), (85.2, 221.0), (85.6, 253.2), (78.4, 253.9), (63.2, 438.5), (44.5, 563.2),
  (135.1, 747.2), (138.3, 405.6), (606.7, 142.4), (435.8, 498.2), (436.3, 488.6), (552.3, 600.1) (blunted cusp),
  (567.3-567.8, 322-392) (C9.1 / C10.1 / C22.1 gap corners), (333.9, 744.0); and the inverse, where the photo's
  clearance corner is chamfered and KiCad's arc bulges out: MISSING (60.8, 309.9) 22.6, (140.1, 310.3) 13.9,
  (99.3, 307.7), (83.7, 312.0) around X1 / C21 (arc mid 2.25 outside the photo's 45-degree chamfer).
- **Relief outer corners tighter on the photo** than the r 9 relief arcs: R24.1 (photo 7.5-7.9 from the pad corner
  on the diagonal, drawn 9.0) and the VL059 pockets -> MISSING (133.1, 657.1) 16.4, (166.9, 657.5) 14.9,
  (168.4, 628.5) 8.7, (131.9, 628.5) 7.6, thick 1.4-1.8; C22.2's NE / SE blocks (photo 6.7-7.4 vs 9.0) -> (602.7,
  306.2) 17.8, (603.2, 271.7) 8.3, (574.3, 307.5) 7.6, thick 1.4-2.1. Not visible at 1x; could be tightened to r ~7
  in JF007 if cheap.
- **Teardrop flares / land edges**: (162.2, 732.8), (206.9, 601.2), (577.1, 237.0), (476, 351), (222.7, 210.8),
  (465.2, 112.5), (482.5, 243.1), (474.9, 454.1), (453.1, 722.4), (85.5, 277.6), (49.8, 231.9), (52.9, 225.7),
  (57.3 / 66.8, 105) -- slivers 4-8 mil^2 along lands / necks.
- **Photo effects**: (478.2, 879.3) and (472.9, 910.2): light streaks in the laminate beside the tongue (scratch).
- The many small green patches on GND balls / vias in the BGA are fill or teardrops inside the land / ring: no
  visible effect.

## Checked and found right

| What | How | Result |
|---|---|---|
| Connectivity | `trackcheck.py D F.Cu` | 108 groups joined, 0 open, 0 extra joins; 1 loose = ZF02 (floating island, intended) |
| Other-net items isolated | zonecheck (no EXTRA copper bridging), crops | yes; VU003, VU038, VU055 etc. in their dark rings |
| Left edge | `edgeline` x 10, 23 points y 125-680 | photo 10.7-10.8 (y 125-150) -> 9.9 (y 225+); drawn 10.60 -> 9.93, within 0.3 |
| Top edge | `edgeline` y 11, 16 points | fit 11.15 (x 125) -> 10.59 (x 560); drawn 11.03 -> 10.65 |
| Right edge | `edgeline` x 628, 21 points | fit 627.54 (y 80) -> 628.02 (y 690); drawn 627.55 / 627.77 / 628.05 |
| Chamfer | `edgeline` along x+y, 11 points | photo x+y = 123.69 (pull-back 13.80); drawn 123.70 |
| Left->chamfer, chamfer->top corners (own arcs r ~10.7) | probes at 11 vertices | -0.2 .. +0.5 |
| Top-right corner (arc c (562.4, 75.8) r 65.15) | probes at 21 vertices | -0.4 .. +0.75 |
| Bottom-right corner, flat_r, notch_r corner | probes at 36 vertices | -0.6 .. +0.6 |
| Bottom-left corner (traced, irregular) | probes at 25 vertices + crop `bl_ov.png` | -1.0 .. +0.6, follows the photo's wavy edge |
| Notch l / step l / step r / notch r / tongue l / tongue r / shoulders | `edgeline` 4-5 points each + vertex probes | 108.27 / 820.72 / 820.39 / 530.24 / 165.41 / 474.13 vs drawn 108.59 / 820.44 / 820.4-820.6 / 530.23 / 165.34 / 474.14; shoulder arcs within 0.45 |
| Pour above the fingers / island bottom | `edges` x 185-460 | 870.6 (S4 at 878.8 -> 8.2 gap; drawn by the 7.7 rule, 0.5); 881.9-882.7 elsewhere, matches |
| J1 ribbon under VL021 (ZF03) | `cut` x 480 / 490 / 500, crops | 3.85-4.3 wide, 5.6 from the TCK trace, tooth down to y 476 -- traced as on the photo |
| J1 strips TGF005-TGF009 | `cut` at 3-4 spots each | centrelines within 0.3, widths 2.3-4.5 (thin) |
| VL022 notch at the right edge | crop `vl022_*` | pour absent y 434-463 x 617-628, chamfered corner at (618-621, 463-466): as drawn |
| J1.6, J1.8, VL043, VL052, VL066, VL071, VU001, VU057/058, VL009/015, VL030/039/061/067, VL042 | crops | solid, as drawn |
| Top-right corner joins: diagonal neck TGF001 | `cut` at 4 spots | photo x 575.28 / 572.78 / 571.35 / 569.50 vs line 575.20 / 573.04 / 571.23 / 569.61; w ~3.0 perpendicular |
| Right-edge strip TGF002 (x 625.45, w 4.7) | `cut` y 165-225 | centre 625.3-625.7, w 4.5-4.8 |
| L5 centre band TGF004 + fill | `cut` y 150-240 | 8.7 wide (y 150-170, fill + track), centre 565.7-565.9 w 4.0-4.4 below |
| Line above VU055 TGF003, strip TGF014 | `cut` 3 spots each | y 243.44-243.47 (drawn 243.53); TGF014 within 0.15 |
| Diamonds along x 388 and at (419.5, 357.5) | crops `dia_*` | shapes and tips match (fill + TFE041 / TFE042) |
| Bottom BGA lobe + TGF013 | crops, `cut` / `edges` | x 324.9-325.1, y 388.8-388.95, end 348.49 (drawn 348.46); lobe outline matches |
| Strips C6.2/C26.2 TGF011, L8.1/L8.2 TGF010, R2.1/R2.2 TGF008, TGF006, TGF012 | `cut` 3-4 spots each | within 0.4; widths 2.7-4.1 |
| GND vias in the BGA (VU003, VU015, VU024, VU027, VU045, VU046, VU061, VU067, VL003, VL005) and VU038 | crops | photo: only their dogbones / necks (VU003, VU038: bare rings), no pour round them -- as drawn (keep-outs) |
| U2 A1-A5 joins | `edges` x 172 / 175 / 178, crops | wide W joins with dark teeth between, drawn as wedge-shaped openings; A3 spoke 6.07 at x 172 (drawn 6.6); teeth within ~1 except W3 |
| U2 A6-A10 | crops, zonecheck | isolated, pour cut by clearances as on the photo |
| GND balls J6, K6 (E neck: drawn opening ~243.6-251, photo ~243-250.5, read off the crop), J3, G5, B3, D4/D5 | crops | dark BGA field round them; joins only by dogbones / the K6 neck, as drawn |
| Spokes C8.1 N / C27.1 S | `cut` | 6.0-7.8 (flaring; mid 6.9) / 6.2-6.4; drawn 6.0 |
| E spokes C8.1, C6.1, C26.1, C27.1 | `cut` at x 76 | 6.31 / 6.11 / 5.77 / 5.98 |
| C13.1 S, C4.1 S | `cut` y 514 | 6.13 (c 252.14) / 5.72 (c 283.66); drawn 6.0 at 252.31 / 283.72 |
| C21.2 N / W / E | `cut` | 6.09 / 6.02 / 8.95; drawn 6.0 / 6.0 / 9.4 |
| C22.2 N / S, C9.2 N / W, C10.2 W / S | `cut` | 5.28 / 5.81, 6.11 / 5.99, 6.02 / 5.90; drawn 6.0, centres within 0.3 |
| R24.1 E / W | `cut` | 6.12 / 6.27 at y 642.0-642.3 |
| VL059 E / W joins | `cut` | 12.1-13.2 wide; drawing matches (no zonecheck blob) |
| FB2.2 N / S / E | `cut` | 5.77 / 6.24 / 5.46 |
| U7.3 E, U7.8 N neck | `cut` | 6.14 (c 734.06) / 5.90 (c 253.87) |
| U3.8 N spoke, U3.5 relief, FB6.1 W spoke + S side, C20.1 / VL018 | `cut`, crops, zonecheck | match |
| Pocket beside the VIN trace above VL068 | `edges` y 672-708 | pour edge 200.6 / 196.0 / 201.0 / 200.5 = KiCad's 8.8 / 7.7 clearances (VL068 arc 200.64 at y 700) |
| Pockets between C8.1-C27.1 and the VDD column; strip x 80-84 | crops, `cut` x 82.5 | strip 3.0-4.1 wide at x 81.6-82.0, drawn |
| Floating island ZF02 | crops, zonecheck box | outline and gaps match (only D1) |
| zonecheck whole layer | `zonecheck.py D F.Cu --png work\D\views\rdf\zc_F.Cu.png` | 40 MISSING (349 mil^2), 145 EXTRA (1637, of which 451 are the two P1 fingers): every blob > 4 mil^2 judged above |

## Orchestrator's decisions (2026-11-24)

- **W1 adopted** (re-measured: `cut F.Cu 268 Y --angle 0 --dark` at y 530 / 540 / 555: the pocket's outer edge raw 262.4 /
  262.7 / 261.0, drawn 258.7): U3.8's relief pockets as box shapes traced to the measured edges.
- **W2, W3 adopted** with W1 (same relief entries, small edits: U3.4's notches, the A5 / A4 wedge line).
- **D1**: the drafter's report lists a hole over the island's area in ZF01: confirm it is there (no change if so).
- Outside the pours, for step 8 (lands / tracks): P1.S4's drawn pad steps out to x 162.9 and runs to y 946 (photo: x 167,
  y 938.9; zonecheck's largest F.Cu blob, 378 mil^2), P1.S3's bottom 1.6 low; U2.H1's neck leaves the ball ~2 further NE
  (track / teardrop); U3.8 / U3.1 / U3.4 lands read narrower or offset.
- Accepted as the review says: KiCad's round clearance corners, the relief outer corners ~1.5-2 tighter on the photo,
  teardrop slivers, scratches.
- The fixes go back to the drafter `dzf` (re-measures each, confirms or says why not).
- Applied by dzf (2026-11-24), each re-measured and confirmed: W1 U3.8 joins solid (JF012) with its pockets drawn as three
  holes in ZF01 traced to the photo (outer edge 262.38-262.75 at y 528-540, 261.0-261.3 at y 550-566, tops 524.5-525.2; the
  fill between them forms the N / W spokes); W2 U3.4 solid (JF014) with the NE / SE notches traced as holes (E edge
  346.8-347.6, bottom 579.9-580.4; SE top 588.0-588.9, E edge 346.9-348.8); the solid joins filled strips the photo has dark,
  closed with traced holes (U3.8-U3.7 dark 279.1-291.1 at y 540-556; U3.3-U3.4 318.6-331.1 at y 575-595); W3 a second A4
  spoke strip at 225 deg, 12.0 wide (edge y = x + 118.64, within 0.5 of the photo points x 177.5-181.5); D1: ZF01 has the
  island hole (the readback items list only the outer contour). Self-check clean; zonecheck MISSING 351 -> 268, EXTRA 1639
  -> 1569 mil^2; trackcheck 108 joined, 0 open / extra.
