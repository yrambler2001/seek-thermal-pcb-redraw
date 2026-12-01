# Board B, step 5: B.Cu review, box x 1100-1384 (far east) -- reviewer rbf

Frozen build `rv5b`; photos and drawing only (`view.py`, `items.py`, `measure.py`, `trackcheck.py`). Units mil, board
coordinates. Design width = raw + 0.2 (B.Cu), design gap = raw - 0.2. Unless said otherwise a cut is
`measure.py B cut B.Cu X Y --angle A --len 10..14` (angle across the trace), and "centre" is the copper plateau's centre
(x, y, or x+y / x-y on diagonals). Crops: `work/B/views/rbf/`.

**Result: 1 wrong, 1 doubtful, everything else ok.** No missing trace, no copper-less track, trackcheck clean (0 extra
joins, 0 loose). About 450 cuts in all.

## Findings

### W1 (wrong: extra track, the copper is pour) -- TBF011 VE012 - VE013, GND, (1251.8-1274.5, 170.6)

- Photo: the copper between the two rings is a bar as tall as the rings, straight top / bottom edges, and it does not
  end at VE013: it runs on east at full height to x ~1283 and turns down into the GND pour of U4.7 / U4.6 / VE021 /
  VE022 without any edge (crop `z_ve012.png`).
- Measured (vertical cuts, `--len 15`): x 1258 / 1260 / 1262 / 1263 / 1264 / 1266 / 1268: width 15.39 / 15.53 / 14.99 /
  14.91 / 14.87 / 14.86 / 15.00 raw (= 15.1-15.7 design, the ring diameter is 15.5), centre y 170.6-171.0. East of
  VE013: x 1280 17.7, x 1283 19.3, x 1286 25.7 (the pour widening into U4.7's area).
- Drawing: a wide track 9.84 at y 170.6 (5.3 narrower than the copper; no class fits a constant 15.3 and it is not a
  trace: no end on the east side).
- trackcheck agrees that these vias belong to the pour group: `eastg54` = [VE012, VE013] + U4.6 + U4.7 + VE021 + VE022.
- **Change:** delete TBF011. List the bar VE012 - VE013 (x ~1244-1283, y ~162.5-179) with the U4 GND pour for step 6
  (below, pour 3). (In copper terms the track is harmless -- the zone will cover it -- so if the orchestrator prefers
  to keep a join for step 5, leave it; but by the step-5 rules it is pour, not a track.)

### D1 (doubtful: width class) -- TBF020 J1.9 -> VE033 (USB_DP_CONN) and TBF021 J1.10 -> VE034 (USB_DM_CONN), thin 4.33

- Photo: both traces read narrower than the other thin traces of this box, constant along their runs.
- Measured, raw (`--len 7..9`): DP diagonal 3.73 / 3.96, DP horizontal (x 1190-1198) 3.95 / 3.57 / 3.65 / 3.69 / 3.98,
  DP stub to VE033 4.11; DM first diagonal 4.19 / 3.61 / 3.68, DM horizontal 4.09 / 3.95 / 3.86 / 3.78 / 3.79, DM second
  diagonal 3.87 / 3.78 / 3.67 / 3.60 / 3.92. Mean 3.82 raw = **4.02 design** (20 cuts). For comparison, other thin traces
  in this box measured with the same cuts: USB0_ID 3.98-4.58 (mean 4.22), BUCK_MODE 3.96-4.36 (4.16), R10.2-R11.2
  3.96-4.45 (4.10), I2C0_SCL 3.99-4.06.
- The gap between the two parallel runs (DP y 404.95 / DM y 413.66) on the photo, `cut ... --angle 90 --len 3 --dark`
  at x 1190 / 1192 / 1194 / 1196 / 1198: 5.09 / 4.92 / 4.90 / 4.92 / 4.97 raw = **4.70-4.89 design**. Drawn gap 4.38.
  The centrelines are right (photo c-c 8.82, drawn 8.71), so the drawn gap is narrower only because 4.33 is wider than
  the photo's ~4.0.
- 4.02 design lies between the neck-down class 3.94 and thin 4.33 (thin's raw band 4.11 +- 0.28 just reaches it). With
  **`w 3.94` (0.1 mm)** for both whole traces the width fits (0.08 off instead of 0.31) and the drawn gap becomes
  8.71 - 3.94 = 4.77, i.e. the photo's 4.7-4.9. The 3.94 class is defined for U2's escapes only, so this is the
  orchestrator's call.
- **Suggested change (if accepted):** TBF020 (all 4 segments) and TBF021 (all 3 segments) `w: 3.94`, paths unchanged.
  Otherwise keep thin and accept the DRC items below as the original's tight spot.

## Points of the brief

- **VBUS L3.1-VE008 (TBF001, own width 5.6): ok.** 30 cuts away from the flares: horizontal (x 1084-1092) 5.28-5.52 raw
  (mean 5.41), diagonal 5.00-5.56 (mean 5.33), vertical x 1107.45 (y 154-171) 4.97-5.52 (mean 5.20); all 30: mean
  5.30 raw = **5.50 design**. 5.6 is 0.1 above (noise); 0.14 mm = 5.51 would fit exactly if a metric value is wanted --
  not a finding. Centrelines: horizontal y 186.30-186.53 (drawn 186.54), diagonal x+y 1280.67-1280.89 (drawn 1280.81),
  vertical x 1107.42-1107.63 (drawn 1107.45), upper diagonal x+y 1258.98 / 1259.20 (drawn 1259.0); corners within 0.2
  of the measured line intersections.
- **VE028-L4.2 (TBF018, wide, (1199-1220, 308-328)): ok as a wide land-via link.** The wedge's NW edge is a straight
  45-degree edge: `edges` at y 310-315 give x+y 1520.31 / 1520.12 / 1520.13 / 1520.10 / 1520.14 / 1520.27 -- the drawn
  track's NW edge is x+y 1520.24 (axis 1527.2 - 4.92 x 1.414), i.e. within 0.1. Below y 316 the edge curves into
  L4.2's corner (x+y 1520.9-1521.7). The SE side is filled towards the pad with a vertical edge at x ~1218.5-1219.9 down
  to L4.2's top (horizontal cuts y 316-322: 15.0-19.6 wide): flare / teardrop side. Narrowest perpendicular reading
  ~12.7 raw (geometry of the two edges) -> wide. The ring-to-land gap is only ~7.9, so it is a short link; no zone
  needed (crops `z_ve028.png`, `z_ve028b.png`).
- **VE012-VE013:** zone, see W1.
- **VE032-J1.7 (TBF019, mid 7.48): ok.** Cuts x 1101-1107: 11.35 / 9.65 / 8.31 / **7.76** / 7.86 / 8.49 / 10.67 raw;
  narrowest 7.76 raw = 7.96 design -> mid (7.3-8.5). Centre y 384.24-384.39 (drawn 384.6: 0.3, noise for a 2-mil
  neck).
- **VE009-C1.1 (TBF008, y 146.0): ok.** The neck is sloped (both edges run down to the right, ~20-30 degrees). Angle
  sweep 70-120 deg through (1262-1266.5, 146.5-147): the narrowest sections are 10.41 raw at angle 115 through
  (1262.2, 146.0), 10.53 at 105 through (1263.5, 146.5), 10.72 at 90 (vertical) through (1265, 146.8). So the vertical
  cut's narrowest is centred at 146.8, but the true (perpendicular) narrowest is centred at 146.0-146.5: the drawn 146.0
  is within ~0.5 on a whole-length flare. Class wide (10.6 design). The 45-degree stub from VE009's centre ends at
  (1255.8, 146.0), inside the ring (5.8 from the centre).
- **J1.9 -> VE033 / J1.10 -> VE034:** see D1.
- **The capacitor rows (TBF024 VDD y 300.8, TBF028 GND y 340): ok** (most of both lies in the next box west; checked
  because the brief asked). Top row: every land and via centre is at y 300.7-300.9 (items.py), the land-via links are
  0.4-1.4 long and read 11.4-15 raw (all flare) -> wide, one straight track fits. Bottom row: links C9.2-C8.2 (x
  1047-1059) y 339.80-340.24, 9.27-9.85 raw; C8.2-C6.2 (x 1083-1095) y 339.94-340.12, 9.06-10.29 raw -> wide on y 340.
  The GND row pour above the bottom row (band y ~313-322 with fingers down between the lands) is not drawn (pour list,
  item 6).

## Clearance (the orchestrator's DRC items)

All three are the same pair, the parallel runs of TBF020 / TBF021 below J1.9 / J1.10:
- (1199.7, 405.0), (1188.7, 405.0), (1167.6, 383.8): USB_DP_CONN vs USB_DM_CONN, drawn 4.38.
- Photo gap (see D1): 4.90-5.09 raw = **4.70-4.89 design**; near the bends (x 1187-1189, cuts at 70 deg) the gap opens to
  6.1-7.9. Centrelines on the photo (DP horizontal y 404.64-404.99, mean 404.86, drawn 404.95; DM y 413.60-413.83, mean
  413.68, drawn 413.66). **ok**: the drawn gap is 0.3-0.5 narrower than the photo's because of the class width; it
  becomes 4.77 with w 3.94 (D1). Either way below the provisional 5-mil rule: the original's tight spot, for step 8.

## trackcheck (`trackcheck.py B B.Cu --work rv5b --box 1100 0 1384 473`)

23 groups joined, 2 open, 1 not drawn yet, **0 extra joins, 0 loose**. The open / undrawn ones are pours (photo):
- `eastg54` open in 5 pieces: [VE012, VE013] + U4.6 + U4.7 + VE021 + VE022: the U4 GND pour (pour 3). After W1 it is
  6 pieces.
- `eastg56` open: [R24.1, VE014] + VE018: VE018 joins through the GND pour west of x 1137 (pour 1).
- `eastg63` (3 members, one of them J1.8) not drawn yet: the GND pour by J1.6-J1.8 (pour 7).

## Checked and right (tracks, cuts, offsets)

Offsets are measured centre minus drawn centre, perpendicular; widths raw.
- TBF002 VE008-L1.1 (wide): 9 cuts x 1126-1134, centre y 141.69-141.82 (drawn 141.9), narrowest 10.15 raw (short
  link, wide).
- TBF003 L3.2 -> VE015 / TBF004 L3.3 -> VE017 (thin): 14 cuts; DM y 206.09-206.20 / diagonal x-y 879.08-879.22 (drawn
  879.15) / y 210.71-210.85 (drawn 210.75); DP y 225.71-225.93 / x+y 1310.69-1310.77 (drawn 1310.85) / y 221.04-221.23
  (drawn 221.14); widths 3.5-5.0 (the diagonal jogs 3.5-3.9: local, thin).
- TBF005 R10.2-R11.2 (thin): 6 cuts, x 1188.08-1188.39 (drawn 1188.215), 3.96-4.45. TBF006 R11.2-VE004 (thin): 5 cuts,
  x 1188.29-1188.42, narrowest 5.75 raw (whole-length flare, ring-to-land ~6.7: thin).
- TBF007 L1.2-VE009 (wide): 8 cuts x 1235-1242, y 141.76-142.06 (drawn 141.9), narrowest 10.87 raw.
- TBF031 C1.1 -> U4.4 (wide): 25 cuts; y 147.23-147.49 (drawn 147.27); x 1296.13-1296.39 (drawn 1296.35); diagonal
  x-y 1134.21 / 1134.35 (drawn 1134.30); y 166.97-167.14 (drawn 167.07); diagonal x-y 1159.75 / 1160.18 (drawn 1160.16);
  widths 9.19-9.78. The copper widens towards U4.4's top (x 1331-1349 at y 184): flare into the land, the drawn edges
  match the photo's NE and E edges.
- TBF009 U4.4-U4.5 (wide): 6 cuts, x 1343.46-1343.68 (drawn 1343.79), 8.88-9.36.
- TBF010 C1.2 -> J8.1 (wide): y 146.66-146.88 at x 1327-1329 (drawn 146.8), 9.69-9.78; the copper then flares up to
  VE010 / J8.
- TBF012 U4.1 -> L8.2 BUCK_SW (wide): 18 cuts; x 1261.25-1261.39 (drawn 1261.31), diagonal x-y 1005.55-1006.01 (drawn
  1005.80), y 261.40-261.71 (drawn 261.59), diagonal x-y 1029.46-1029.68 (drawn 1029.63); 9.06-9.97; corners on the
  measured intersections.
- TBF013 VE014-R24.1 (wide): 7 cuts, y 182.45-182.66 (drawn 182.66), narrowest 9.40.
- TBF014 R24.2-R19.2-C23.2 (wide): 10 cuts, x 1193.09-1193.24 (drawn 1193.27), 9.20-9.81.
- TBF015 R24.2 -> U4.3 (wide): 13 cuts, y 182.38-182.66 (drawn 182.66), diagonal x-y 1040.05-1040.23 (drawn 1040.20),
  y 192.00-192.04 (drawn 192.09); 9.08-9.53.
- TBF016 VE016 -> U4.2 (thin): 6 cuts, y 215.20-215.49 (drawn 215.45), 3.96-4.36; the 45-degree stub from VE016's
  centre leaves the ring ~2 mil before the bend (inside the flare; below noise).
- TBF017 TP8 -> VE019 (wide): x 1225.09-1225.44 (drawn 1225.34), diagonal x+y 1473.00-1473.18 (drawn 1473.20),
  9.59-10.0.
- TBF025 C6.1 -> VE027 -> R19.1 (wide): y 300.37-300.52 (drawn 300.4), diagonal x+y 1444.44-1444.59 (drawn 1444.55),
  vertical x 1153.21-1153.71, mean 1153.45 (drawn 1153.5), 11 cuts; 9.09-9.83.
- TBF026 / TBF027 -> TP7 -> L8.1 (wide): y 291.31-291.48 (drawn 291.44), diagonal x+y 1484.43-1484.83 (drawn 1484.55),
  y 282.01 at x 1210 and the top edge at y 277.26-277.41 all the way to L8.1 (drawn top edge 277.25); 9.01-9.81. East
  of x ~1213 the copper widens below the track into L8.1 (pour 4); the track runs on through it to L8.1's centre along
  the pour's top edge -- the same copper once the zone is drawn (strictly, "a trace leaving a pour ends ~3 inside it"
  would end it at x ~1211; no change suggested).
- TBF029 C6.2-L4.1 (wide): 7 cuts, y 338.97-339.25 (drawn 339.1); 10.70-10.89 raw over x 1118-1122 (= 10.9-11.1
  design, a 14-mil land-land link: wide by the short-link rule; it reads 1.2 above the wide band -- if a constant
  short bar should get an own width, 10.83 would fit; not a finding at 1x).
- TBF030 L4.1-VE031 (wide): 8 cuts, x 1145.36-1145.62 (drawn 1145.61), narrowest 12.37 raw.
- TBF019, TBF018, TBF001, TBF008, TBF020 / TBF021: above.
- Crossing tracks (parts inside x >= 1100): TBE022 I2C0_SDA y 24.76-25.11 (drawn 24.78; 3.29-4.16, the board-edge
  narrowing), diagonal x-y 1105.91 (drawn 1105.5, 0.29 perp.); TBE025 I2C0_SCL diagonal x-y 1069.62 / 1069.82 (drawn
  1069.90), 3.99-4.06; TBE027 VDD diagonal x+y 1218.97-1219.25 (drawn 1219.10), 4.17 / 4.44; TBE007/4 USB0_ID y
  274.17-274.45 (drawn 274.5), 3.98-4.58. TBE024 / TBE026 lie inside U6's lands here.
- Every track end lies in the land / ring the photo shows it entering. No drawn track without copper; no plain trace
  on the photo left undrawn (tiles of 104 mil at zoom 7 over the whole box, the dense spots at zoom 10-20).

## Undrawn pours / areas in the box (for step 6)

1. **GND pour west of VE014 / VE018** (x 1100-1137 and on west of the box, y ~175-288): joins VE014 and VE018 (group
   `eastg56` with R24.1 via TBF013); USB0_ID's VE023 sits in its own gap.
2. **GND sliver from R24.1** (like N1, a pour strip at the photo width): a bridge from R24.1's east side (x 1162-1170, y
   ~179.5-185.5, 5.8-6.1 raw), a vertical strip x ~1170.5-1176.5 from a pointed dead end at y ~166 down to y ~263
   (3.3-4.1 raw above y ~200, 5.6-5.9 below), ending in a blob (1166-1199, 263-281) just above TP7's VDD strip (dark gap
   ~3-4). It joins R24.1 only and keeps ~7.8-8.2 from the VDD / BUCK_FB lands on both sides (pour clearance). Not a
   trace (steps in width, pointed end, blob).
3. **U4 GND pour** (`eastg54`): the VE012 - VE013 bar (x ~1244-1283, y 162.5-179, 15 tall, W1) and the area round U4.7
   (x ~1283-1358, y ~160-265) with U4.6, VE021, VE022.
4. **VDD wedge at L8.1's west side** (x ~1208-1241, y 277-305): under TBF027/3; its lower edge is a curved clearance
   line round VE028 (x 1210 y 287.5 -> x 1230 y 293.5 -> x 1240 y 304).
5. **Big GND pour south / east of L4.1** (x ~1142-1290, y ~303-399): joined to L4.1 by a bridge on L4.1's east side (x
   1162-1168, y ~334-341, narrowest 5.8 raw at x 1166.5); a band (1142-1210, 303-320) ending in a round tip at (1205,
   303); a column x ~1167-1185 down to y ~375; a band under L4.2 (1175-1240, 355-372); a lobe west of H3 (1225-1290,
   335-390) with a pointed tip at (1290, 337); a finger between J1.9 and VE033 (1180-1198, 372-399) ending above the DP
   trace. It surrounds L4.2 / VE028 (USB_GND_CONN) with a clearance gap; it touches no via of its own.
6. **GND row pour of C6-C10** (brief): its east end in the box, a finger (1095-1123, 316-323) and its join to C6.2 at
   (1095-1102, 323-332).
7. **GND pour by J1.6-J1.8** (brief; `eastg63`, not drawn yet): x ~1050-1180, y ~398-441, bounded by the DP trace's
   clearance on the east.
