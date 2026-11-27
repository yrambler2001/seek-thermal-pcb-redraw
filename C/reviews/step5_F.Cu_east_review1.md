# Board C, step 5, F.Cu east -- review 1 (reviewer `re`)

Area: F.Cu, box x 900-1372, y 0-472 (mil): the JTAG / reset runs, J2's USB lines, L27, U1 and its capacitors.
Seen: the photos and the shared drawing only (`view.py`, `items.py`, `measure.py`, `trackcheck.py`; no decision
files, no other reviews, no netlist readings). Units mil; "raw" = photo reading, design = raw + 0.2 (gaps: raw - 0.2).
All centres and widths are from `measure.py C cut F.Cu X Y --angle A --len 5-14` (gaps with `--dark`), edges from
`measure.py C edges F.Cu`. Crops: `work/C/views/re/` (overview `ov_all.png`, tiles `t_*.png`, `tile_*.png`).

## Summary

| class | count | items |
|---|---|---|
| wrong | 1 | W1: TFE012 is a GND pour finger, not a trace |
| doubtful | 0 | |
| ok | everything else | all 13 tracks in the box re-measured (TFE001-TFE012, TFC021; ~260 cuts incl. 41 gap cuts); the 37 USB-pair DRC items are the photo's own tight pair; the L27.1-VE022 and both U1 bands are wide tracks (w 9); the U1.5-U1.2 bridge is a zone |

No missing plain trace in the box, no drawn track over bare laminate, every class right, every segment exactly 0 /
45 / 90 degrees where the photo shows that, every end in the pad / via the photo shows.

## Wrong

### W1 -- TFE012 (GND, w 6.8, (1160.2, 279.45) - (1177.0, 279.45)): part of the GND pour, not a trace

- **Photo:** a bar from the thin GND sliver N1 (x 1157-1158.5, y 245-313; sliver width 1.47-1.83 raw at y 250-310,
  centre x 1157.66-1157.84) east to x 1180.3, between L27.1 (above) and L27.2 (below). Width 6.48-6.73 raw at x 1163,
  1166, 1169, 1172, 1175, 1177 (design 6.7-6.9), centre y 279.42-279.51; top edge 276.1, bottom 282.8; round east end
  (edges at y 276.3-282.6: x 1178.0-1180.34, about a half circle of r 3.3); concave fillets r ~2 where it meets the
  sliver (crops `t_bar_bare.png`, `t_l27.png`).
- **Why pour:**
  - Its free sides sit at the pour's clearances: to VE022's ring 8.1-8.4 raw (dark cut at (1184.3, 279.5 / 280.5)),
    the same as the pour's clearance round VE022 on its east side (8.37) and round the other isolated vias of this
    pour (VE004 7.3-8.3, VE016 6.8-8.2, VE023 7.2-8.3, VE031 7.0-8.4); to L27.1 / L27.2 6.0-7.1 / 6.8-7.2 raw
    (pour-to-land elsewhere here 7.1-7.8).
  - It is centred in the 21-mil space between the two lands (279.45 against the lands' midpoint 279.5) and stops
    exactly where a pour must stop for VE022: what a pour fill makes, not a routed line.
  - Width design 6.9 fits neither class (3 / 9); a dead end that joins only the GND sliver (trackcheck: `loose`).
  - Pour fingers elsewhere in this box look the same: the GND finger between the USB_DP_CONN and USB0_ID traces
    below J2 (x 947.7-955.3, w 7.6 raw, 7.1 / 7.3 design from both traces = the pour-to-track clearance) also ends
    round (top y 227.3, corner r ~3.5; edges at x 948.5-954.5).
- **Drawing:** TFE012 as a 6.8-wide track, its west end 1.7 east of the sliver's edge (1158.5), so even with the
  sliver drawn as a zone later it would not touch it.
- **Suggested change:** delete TFE012. Zones step: draw the bar with the N1 sliver as one GND pour piece (finger
  y 276.1-282.8, from the sliver to x 1180.3, round east end r ~3.3). If the orchestrator keeps it as a track
  instead: start it in the sliver at (1157.7, 279.45) (not 1160.2), keep the east end (1177.0, 279.45) and w 6.8.

## Asked by the brief

### USB pair (TFE005 USB_DM_CONN, TFE006 USB_DP_CONN) -- the 37 DRC clearance items: ok (the photo's tight pair)

Each trace sits on its own measured centreline (offsets <= 0.15 on every run; diagonals by x-y / x+y), and the drawn
centre spacing equals the photo's within 0.12 on every run. The DRC's 4.60-4.96 comes from the 3-mil class being
0.1-0.4 wider than these traces read (raw 2.25-3.25, mostly 2.5-2.9); on the horizontal runs the photo's gap is
itself 4.4-4.6 design. Nothing to change (step 8 item, as the brief lists the pair among the original's tight spots).

| run (DM / DP drawn) | photo gap raw (spots) | design | drawn gap | centre spacing photo / drawn |
|---|---|---|---|---|
| vertical below J2, x 931.2 / 939.0, (935, 235-265) | 5.11-5.29 (4) | 4.91-5.09 | 4.80 | 7.82 / 7.80 |
| diagonal (961-978, 297-315) | 5.31-5.35 (3) | 5.11-5.15 | 5.13 | 8.09 / 8.13 |
| corner (989-993, 325-327) | 5.08-6.92 (4) | 4.88-6.72 | 4.65-5.13 | -- |
| horizontal y 331.3 / 323.65, (1000-1033, 327.5) | 4.62-4.79 (4) | 4.42-4.59 | 4.65 | 7.62 / 7.65 |
| diagonal (1047-1052, 337-343) | 5.50-5.84 (2) | 5.30-5.64 | 5.17 | 8.29 / 8.17 |
| vertical x 1056.35 / 1064.25, (1060.3, 353-403) | 5.07-5.66 (5) | 4.87-5.46 | 4.90 | 7.86 / 7.90 |
| diagonal (1063.5, 408) | 6.41 (1) | 6.21 | 5.75 | 8.70 / 8.75 |
| horizontal y 420.03 / 412.42, (1085-1115, 416.2) | 4.73-4.78 (3) | 4.53-4.58 | 4.61 | 7.57 / 7.61 |
| same, between VE034 / VE038, (1129-1141, 416.2) | 5.33-6.77 (5) | 5.13-6.57 | 4.61 | (rings' fillets) |
| diagonal (1156, 412) | 5.09 (1) | 4.89 | 4.92 | 7.90 / 7.92 |
| vertical x 1163.35 / 1155.55, (1159.4, 365-398) | 4.88-5.14 (3) | 4.68-4.94 | 4.80 | 7.84 / 7.80 |
| diagonal (1152.4, 350) | 5.34 (1) | 5.14 | 4.95 | 8.04 / 7.95 |
| vertical x 1148.35 / 1140.5, (1144.4, 238-330) | 4.84-5.36 (5) | 4.64-5.16 | 4.85 | 7.87 / 7.85 |
| diagonal (1137, 228) | 4.93 (1) | 4.73 | 4.92 | 7.90 / 7.92 |
| horizontal y 219.8 / 227.4, (1110-1131, 223.6) | 4.75-5.40 (4) | 4.55-5.20 | 4.60 | 7.60 / 7.60 |

### TFE012 -- the loose track: see W1 (pour)

### Track or zone, and which class

- **L27.1 - VE022 band (TFE009, VIN, w 9): ok, a wide track.** An L-shaped link of constant width: horizontal part
  9.0-9.4 raw (edges 255.0-255.6 / 264.4-264.9 at x 1186.5-1190.5), diagonal 8.58-8.63 (x-y 930.76-930.78, drawn
  930.5: 0.2 perpendicular), vertical part 8.67-8.85 (x 1196.23-1196.46, drawn 1196.4). Design 8.9-9.6 -> w 9. The
  horizontal piece reads 0.2-0.7 below its drawn y 259.5, but it is only ~5 mil long between the land and the bend
  (flare + bend), not a run: no change.
- **U1.1 - VE032 - VE035 - C7.1 (TFE010, +2V8, w 9): ok, a wide track.** Between VE032 and VE035 (y 395-402, 5
  cuts) x 1191.27-1191.39 (drawn 1191.3), width 8.68-8.94 raw = design 8.9-9.1, parallel straight edges; VE035-C7.1
  x 1191.05-1191.08, 8.99 (then flare 9.9-12.2 into C7.1); U1.1's land touches VE032's ring directly (12.7-13.0 at the
  junction). Not pour: a +2V8 pour would have filled toward U1.2's band (16 mil of bare laminate between them).
- **U1.2 - VE033 - VE036 - C7.2 (TFE011, GND, w 9): ok, a wide track.** Between VE033 and VE036 (5 cuts) x
  1216.72-1217.00 (drawn 1216.6; mean +0.27), width 8.92-9.80 raw; diagonal VE036-C7.2 x-y 805.25-805.85 (drawn 805.2;
  <= 0.45 / 1.41 = 0.3 perpendicular), width 8.54-9.33; the vertical stub into C7.2 x 1229.92-1230.18 (flare). Corner
  (1230.4, 425.2) matches the photo's outer edge (x ~1235 vertical) (crop `t_c72.png`).
- **U1.5's neck into U1.2 (GND): ok as not drawn -- a zone.** The photo fills the whole 4.7-mil gap between U1.5's
  SE edge and U1.2's NW chamfer: solid copper over 10.97 raw along the gap's midline (cut at (1211, 362.9) along -45:
  x-y 847.9-858.8, centre ~(1213.6, 360.3)), plus a fillet down to U1.2's left edge (lower edge y ~364.5 from x 1205 to
  1211) and a curved upper edge to (1221.5, 360) (crops `t_u15neck*.png`). No axis and no constant width: a small GND
  zone outlined to its photo shape (as B.Cu U1.4-U1.3), zones step. trackcheck shows it as `open g47` (U1.5 alone).
- **Not F.Cu:** VE022 vs C23.2 is a B.Cu item; not reviewed here.

## Checked and found right

Centreline (drawn vs measured), width class, corners, ends. "Ok" = offset <= 0.25 unless stated.

- **TFE005 USB_DM_CONN** (J2.2 -> VE038 pass-by -> VE015), ~60 cuts: start diagonal x-y 703.11-703.51 (703.4); x
  931.14-931.24 (931.2); x-y 657.23-657.76 (657.4); y 331.19-331.35 (331.3); x-y 703.53-703.78 (703.8); x
  1056.25-1056.51 (1056.35); x-y 649.15-649.21 (649.22); y 419.96-420.08 (420.03); x+y 1573.31-1573.59 (1573.4); x
  1163.33-1163.47 (1163.35); x-y 807.99-808.04 (808.0); x 1148.31-1148.41 (1148.35); x-y 914.05-914.37 (914.2); y
  219.74-219.83 (219.8); into VE015 x-y 883.33-883.98 (883.7). Width 2.25-3.21 raw -> w 3. Every corner at the
  intersection of the measured runs (e.g. (988.77, 331.29) vs drawn (988.7, 331.3); (1153.43, 420.02) vs (1153.37,
  420.03)). Start (922.4, 219.0) inside J2.2's land; passes VE038 with its vertex 7.37 from the centre, inside the
  ring, where the photo's trace merges with the ring.
- **TFE006 USB_DP_CONN** (J2.3 -> VE034 pass-by -> VE017), the same cuts: x+y 1166.18-1166.45 (1166.2); x
  938.90-939.08 (939.0); x-y 668.73-669.05 (668.9); y 323.59-323.76 (323.65); x-y 715.33-715.42 (715.35); x
  1064.18-1064.38 (1064.25); x-y 661.24-661.72 (661.6); y 412.41-412.50 (412.42); x+y 1561.98-1562.57 (1562.2); x
  1155.48-1155.63 (1155.55); x-y 796.49-796.80 (796.75); x 1140.36-1140.59 (1140.5); x-y 903.02-903.05 (903.0); y
  227.33-227.45 (227.4); into VE017 x+y 1328.94-1328.98 (1329.0). Width 2.42-3.25 raw -> w 3. Passes VE034 (vertex
  7.12 from the centre, inside the ring).
- **TFE007 USB0_ID** (J2.4 -> VE021), 17 cuts: x 964.04-964.10 (963.97; 0.1); x-y 699.45-699.54 (699.5); y
  281.34-281.61 (281.5). Width 2.44-2.76 -> w 3. Corners (964.04, 264.5) / (981.0, 281.5) as drawn.
- **TFE003 RESET_N** (VCE023 -> VE030), 12 cuts: y 321.51-321.68 (321.6); x-y 618.50-618.78 (618.6); y 373.41-373.69
  (373.6). Width 2.41-3.12 -> w 3.
- **TFE002 TMS_SWDIO** (VCE022 -> VCE035), 24 cuts: x+y 1220.51-1220.54 (1220.6); x 904.88-905.08 (904.95); x-y
  544.83-545.17 (545.0); y 369.36-369.49 (369.4); x-y 560.29-560.43 (560.2); x 940.01-940.16 (940.1); x+y
  1353.30-1353.34 (1353.3); the last 12.8 mil into VCE035 read y 424.94-425.15 (drawn 425.4) but lie in the via's flare
  (widths 3.6-5.1): no change. Width 2.14-2.73 -> w 3. Gaps to VCE023 / VCE027 / VCE029 rings 6.09 / 6.47 / 5.22-5.69
  raw (drawn 6.2 / 6.2 / 5.5).
- **TFE001/4 TDI** (into VCE029), part in the box, 3 cuts: y 391.31-391.72 (391.5), width 2.65-2.73.
- **TFC021 USB0_RREF** (R22.2 ->, part in the box), 9 cuts: x 964.59 below R22.2 (964.5); x+y 1057.79-1058.04
  (1057.88) at x 902-958. Width 2.29-2.69 -> w 3.
- **TFE004 VBUS J2.1 - VCE014** (w 9), 4 cuts: x 905.41-905.54 (905.45), width 9.50-10.31 raw -> wide.
- **TFE008 USB_GND_CONN J2.5 - VCE015** (w 9), 6 cuts: x 983.92-984.08 (984.1), width 8.49-9.26 raw -> wide.
- **Angles:** every drawn segment in the box is exactly 0 / 45 / 90 degrees (|dx| = |dy| checked on every diagonal
  segment), as the photo shows.
- **Ends:** every end in the pad / via the photo shows (centres, or inside the land: J2.2 / J2.3 starts at the lands'
  bottom corners, TFC021 0.7 W of R22.2's centre, TFE004 0.45 from VCE014's centre, TFE010 / TFE011 0.36-0.4 from
  U1.1's / U1.2's centres, TFE011 0.2 from VE033's centre).
- **Completeness** (tiles at zoom 5.5-12 over the whole box, overlay on; crops `ov_all.png`, `t_j2.png`, `t_jtag.png`,
  `tile_a` .. `tile_m.png`): no other plain trace on the photo. VCE027 (DBGEN), VE001-VE004, VE007-VE009, VE016,
  VE023-VE026 (VDD), VE028, VE031 sit in closed clearances on F.Cu, VE030 / VE021 / R22.2 carry only their drawn
  traces: nothing missing there.
- **trackcheck** (`trackcheck.py C F.Cu --box 900 0 1372 472`): 11 groups joined, 0 EXTRA JOIN; `loose` TFE012 (W1);
  `open g47` = U1.5 (the bridge, zones step); `not drawn yet` g02 (21), g44 (2), g46 (4) = pours / bands below.

## Undrawn copper for the zones step (seen in the box; places from crops and cuts)

- **The large GND pour**, almost all of the box's free area (pull-back: top edge y ~26, right edge x ~1352, bottom
  edge y ~453). Joins seen (by eye; spokes to be measured in step 6): R22.1 (relief with dark petals), VE005, VE006, VE010, VE011, VE012,
  VE013, VE014, VE018, VE019, VE020, VE037 (relief petals = spokes), VE027 (solid), C14.1 (spokes N, E, S), VCE016 (a
  solid S spoke, dark petals 7.5-7.8 at its SW / SE). Pockets / clearances: R22.2, FID3, H2, H3, J2.MP, VE001-VE004,
  VE007 / VE008 (one shared clearance), VE009 (shared with VE012's relief), VE016, VE021, VE022, VE023-VE026,
  VE028 (a bare field x ~1225-1260, y 330-460 round U1's east side), VE030, VE031, VCE021 (clearance ~5.9 raw).
- **N1 sliver** x 1157-1158.5, y 245-313 (1.47-1.83 raw) with the finger of W1 (y 276.1-282.8, to x 1180.3).
- **N3 band** y ~288-296 from x ~985 to ~1137 (between USB0_ID's clearance and VE023-VE026's), ~2 raw above
  VE023-VE025 (e.g. y 290.1-292.3 at x 1010.3), with fingers down between those vias; at its east end the **strip**
  x ~1131-1136 (between VE026's clearance and the DP trace) down to the **VE029 piece** inside the USB loop
  (x ~1070-1135, y ~320-405; VE029 with relief petals, VE031 isolated in it).
- **The x-y ~638 band** between the RESET_N and DM diagonals (x ~925-1000, y ~285-360) and the **N2 arc** round
  VCE022 at (932, 288).
- **The J2 pieces:** west of the pair (x 895-925, y 262-300, VCE016) and the finger between DP and USB0_ID
  (x 947.7-955.3, from y 227.3 down into the band).
- **The VIN_LDO area** L27.2 - C14.2 - U1.4 - U1.3 (x ~1170-1232, y ~290-340; crop `tile_g.png`).
- **The U1.5 - U1.2 bridge** (GND), above.
