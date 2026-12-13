# Step 5, B.Cu far east (box x 1100-1372, y 0-472): independent review 1 (reviewer rbf)

Board C, B.Cu, the shared build. Seen: the B.Cu photo and the drawing only (view.py, items.py, measure.py,
trackcheck.py; no decision files, no other reviews, no netlist readings). Units mil, board coordinates (x right,
y down, top view). Design width = raw - 0.1; design gap = raw + 0.1. Every number below comes from
`measure.py C cut|width|edgeline|circle B.Cu ...` (cuts with `--len 8`-`16`, Otsu threshold ~140-160 between
laminate ~75 and copper ~220); "offset" = photo centre minus drawn centreline, perpendicular to the run.

## Result

- **wrong: 0**
- **doubtful: 0**
- **ok: every drawn track in the box** (33 track entries / 61 segments, incl. the in-box ends of TBE015, TBE016,
  TBE017, TBE021 and TBE027 from the neighbouring area, and the whole VBUS run TBF005), the 3 DRC items, the
  trackcheck result, and every special question of the brief.
- One note for the orchestrator that is **not a track change**: U4.7's drawn pad corner sits over bare laminate
  (the photo's thermal-pad copper is chamfered there); this is what makes the BUCK_SW DRC item (see "Clearance").

About 650 profile cuts, plus edge lines and gap cuts; the box scanned in 100-mil tiles at zoom 7 and the dense
spots at zoom 10-24 (with and without the overlay).

## 1. Completeness

**Missing plain traces: none. Extra tracks (no copper under them): none.** Every plain trace in the box is drawn.

Undrawn copper (pours / areas, for the zones step; all GND unless said):

| # | Place | What the photo shows | Joins |
|---|---|---|---|
| Z1 | top pour, west piece, x ~1120-1278, y ~85-135 | pour wrapping the top of L1.2; two dead-end fingers: x ~1155-1163 from the pour up to y ~27 (between the R10/R11 columns), x ~1171-1186 down to y ~172 (between L1.1 and L1.2); clearance rings round VE004 (VDD), FID6, H2; not joined to L1.1, L1.2, R10, R11 (gaps) | VE006 (necks N and E) |
| Z2 | top pour, east piece, x ~1320-1352, y ~85-190 | strip along the right board edge, right of H2 and C1.2, ends near U4.4's top; **not joined to Z1**: under H2 (x 1278-1320, y 125-150) is laminate | VE010 (solid N / E necks between two dark pockets), and through the drawn link TBF012 C1.2 |
| Z3 | U4 GND area | U4.7's thermal pad area with U4.6 and VE019 / VE020 in it; the VE012 / VE013 area (x ~1233-1280, y ~165-190) joined to U4.7's top-left; U4.7's bottom-left corner chamfered (see "Clearance") | U4.7, U4.6, VE019, VE020, VE012, VE013 |
| Z4 | x ~1106-1131, y ~197-252 | irregular area 15-23 wide below VE014's ring, neck ~8 wide at (1122, 247) into VE018's ring: an area, not a trace | VE014, VE018 (and R24.1 through the drawn link TBF007) |
| Z5 | x ~1163-1168, y ~177-284 | a sliver between the land columns R24/R19/C23 .1 and .2, joined to R24.1's right side at y ~185-193 (x 1156-1163), dead end at the top (y ~177) and a blob at the bottom (1158-1180, 274-284) that does not touch TP7.1; width 3.3-4.6 raw at the top, 5.7-6.4 lower down (16 cuts): a pour bar of clearance width, not a track | R24.1 |
| Z6 | pour rows, x ~1145-1228, y ~300-386 | L4.1's east side joined by a neck (x 1156-1165, y ~341-348) to a column x ~1165-1177 (y ~310-385, foot at the bottom), a band y ~310-322 (x ~1145-1225) whose east end rises to y ~300 at x ~1205-1225; does not touch L4.2 or its link to VE028 | L4.1 (C6.2 and VE029 through the drawn links) |
| Z7 | bottom pour, x ~1150-1290, y ~360-455 | round H3, J1.9 / J1.10 and the USB links (gaps), the region x ~1225-1245, y ~360-400 | VE033 (E neck), VE036 (W / S and E necks) |
| Z8 | x ~1100-1128, y ~400-428 (continues west) | pour piece left of VE034 / VE038 | J1.8 (neck at its top, x ~1105-1115, y ~424-432) |

- **VE032 / VE035 (+2V8)** at (1191.3, 384.3) / (1191.3, 412.2): bare rings on B.Cu, dark all round, no copper
  between them or to anything else (crop at zoom 12).
- trackcheck lists two groups "not drawn yet" with members in the box (eastg55, 2 members; eastg61, 3); the
  reviewer cannot see the reading, so not mapped. The pads / vias of the box that no drawn copper touches are
  VE006 (Z1), VE033 / VE036 (Z7), J1.8 (Z8), VE032 / VE035 (bare), U4.6 / VE012 / VE013 / VE020 (Z3), VE018 (Z4).

## 2-4. Path, width, ends -- every drawn track (all ok)

Offsets are the means over the clean part of each run (corners, land and ring flares left out); widths are raw.

| Track | Net | Drawn | Photo (cuts) | Verdict |
|---|---|---|---|---|
| TBF005 L3.1 -> VE008 (incl. the part west of x 1100) | VBUS | w 4.5, 4 segments | path: horizontal y 193.62 (offsets -0.17..+0.05, 5 cuts), diagonal x+y 1280.79 (-0.16..+0.04, 8), vertical x 1099.95 (-0.14..+0.25, 10), last diagonal into VE008 on x+y 1259.1 = through the via centre; corners from the photo axes (1087.17, 193.62) / (1099.95, 180.84) vs drawn (1087.21, 193.65) / (1100, 180.86). Width: 22 cut readings raw 4.25-4.86, **mean 4.67 -> design 4.57**; 10 `width --len 10` readings raw 4.44-4.81, mean 4.65 -> 4.55 | ok: 4.5 is within 0.07 of my mean (4.6 to 0.1 mil would fit as well; the difference is noise). The survey's 4.63-4.97 reads higher than my readings |
| TBF006 VE008 -> L1.1 | VBUS | w 9, y 148.8 | link ~10 long, narrowest raw 8.62 (design 8.52) at x 1120.8, centre y 148.72 (-0.08) | ok (wide link) |
| TBF007 VE014 -> R24.1 | GND | w 9, y 189.7 | link ~6 long, all flare, narrowest raw 10.15 (design 10.05), centre -0.36..-0.49 at the narrowest 3 mil | ok (wide link; centre-to-centre, not a run) |
| TBF015 R24.2 -> R19.2 | BUCK_FB | w 9, x 1185.85 | narrowest raw 9.58-9.95 (y 204-208), centre -0.08..+0.16 | ok: a wide link with flared sides, not an area |
| TBF016 R19.2 -> C23.2 | BUCK_FB | w 9, x 1185.98 | narrowest raw 9.36-9.37 (y 241-243), centre -0.03..+0.09 | ok (same) |
| TBF014 R24.2 -> U4.3 | BUCK_FB | w 9 | horizontal y 189.4: offsets -0.01..+0.10 (x 1202-1208), raw 8.57-8.64; diagonal x-y 1024.45: -0.22..+0.35, mean 0.01, raw 8.46-8.76; horizontal y 198.38: +0.04..+0.30, raw 8.50-8.82 (flare toward U4.3 beyond x 1234); corners from the photo (1213.88, 189.43) / (1222.93, 198.48) | ok |
| TBF017 VE016 -> U4.2 | BUCK_MODE | w 3 | diagonal +0.12..-0.05 past the ring flare; horizontal y 223.36: -0.14..+0.04, raw 2.52-2.69 (x 1224-1234) | ok |
| TBF018 TP8.1 -> VE022 | VIN | w 9 | vertical x 1207.48: -0.15..+0.12, raw 8.43-8.97; diagonal beside C23.2: +0.02..+0.30 (mean +0.18 toward C23.2 = the drafter's 0.14 shift for 5.0), raw 8.68-8.77; the short diagonal out of TP8.1 (~4 mil outside the land): -0.8..-1.1 with raw ~10 = TP8.1's flare and the bend's fill; the drawn axis still passes 0.85 from TP8.1's centre (rule: within ~1) | ok |
| TBF013 U4.1 -> L8.2 | BUCK_SW | w 9 | horizontal y 268.28: -0.13..+0.06 (9 cuts), raw 8.45-8.97; diagonal x-y 1015.67: -0.04..+0.11 (6), raw 8.85-9.06; the 6-mil neck out of U4.1: centre ~0.2-0.5 right (+x), raw 9.8-10 (flare); end in L8.2 at the axis point nearest its centre (1320.86, 305.19), correct | ok |
| TBF008 L1.2 -> VE009 | VIN | w 9, y 148.5 | link ~9 long, narrowest raw 9.86 (design 9.76), centre +0.28..+0.49 (mean +0.36, photo y ~148.86) | ok (wide link, below 0.5) |
| TBF009 VE009 -> C1.1 | VIN | w 9, 45-deg step | an 8-mil neck, all flare, running at ~30 deg from the ring to the land; narrowest across it raw 10.0 (cut at 120 deg); vertical cuts give centres y 150.74 / 151.71 / 152.77 / 153.53 at x 1253 / 1254.5 / 1256 / 1257.5; the drawn 9-wide step lies inside the photo neck on both edges (drawn edges 157.86 / 146.64 vs photo 157.97 / 146.61) | ok (land-via link; teardrops fill the rest) |
| TBF010 C1.1 -> U4.4 | VIN | w 9, 6 segments | diagonal x-y 1129.7: -0.16..+0.32; vertical x 1288.4: -0.20..+0.20, raw 8.54-9.19; diagonal x-y 1119.4: -0.26..+0.05; horizontal y 174.2: -0.21..+0.20, mean -0.07 (photo 174.29), raw 8.46-8.91; last diagonal to U4.4: -0.03..-0.53 (mean -0.24); edge lines: lower edge at 45 deg, x-y 1139.9 +- 0.1 (axis ~0.3 off), upper edge 41 deg = the flare widening toward U4.4 (raw 8.5 -> 9.2); end in U4.4 at the axis point nearest its centre | ok: a plain wide trace (constant width, parallel edges, 45-deg bends), not a U4 area |
| TBF011 U4.4 -> U4.5 | VIN | w 9, x 1335.95 | neck with concave sides, narrowest raw 9.73 (design 9.63) at y 211.4, centre -0.09..+0.10 | ok (wide land-land link) |
| TBF012 VE010 -> C1.2 | GND | w 9, y 153.4 | narrowest raw 10.30 (design 10.2), centre +0.12..+0.14 | ok (wide link) |
| TBF026 C6.1 -> VE026 | VDD | w 9, y 307.6 | 4-mil link, raw 10.8-11.0, centre -0.2..-0.3 | ok |
| TBF027 VE026 -> TP7.1 | VDD | w 9 | horizontal y 307.6: -0.12..-0.26 (photo ~307.44), raw 8.72-8.90; diagonal: -0.25..+0.22, raw 8.57-8.96; horizontal y 300.45: -0.01..-0.07 (x 1153-1155), raw 9.45-9.52, then TP7.1's flare | ok |
| TBF028 R19.1 -> C23.1, TBF029 C23.1 -> trunk | VDD | w 9, x 1146.5 | TBF028 narrowest raw 8.69 (design 8.59), centre -0.09..+0.15; TBF029 raw 8.48-9.10 over 25 mil, centre -0.16..+0.06; the branch ends on the trunk's centreline (1146.5, 300.45) | ok: a plain wide trace, not a spread |
| TBF030 TP7.1 -> L8.1 | VDD | w 9 | horizontal y 300.45: -0.16..+0.15, raw 8.91-9.32; diagonal x+y 1507.86: -0.11..+0.25, raw 8.62-9.08; horizontal y 288.65: -0.07..+0.11 before L8.1's flare | ok: a plain wide trace |
| TBF034 C6.2 -> L4.1 | GND | w 9, y 346.93 | 13-mil link, narrowest raw 9.56 (design 9.46), centre -0.07..+0.06 | ok |
| TBF035 L4.1 -> VE029 | GND | w 9 | 2.7-mil gap land to ring, raw >= 12.2, centre within +-0.35 | ok (wide link) |
| TBF036 L4.2 -> VE028 | USB_GND_CONN | w 9 | horizontal y 344.27: -0.07..+0.15, raw 8.57-9.30; the short diagonal lies in VE028's flare, drawn copper inside the photo copper (crop) | ok |
| TBF037 VE034 -> J1.9, TBF038 VE038 -> J1.10 | USB_DP_CONN / USB_DM_CONN | w 3 | diagonals on their axes (-0.17..+0.09 / -0.18..+0.06), narrowest raw 2.99 / 2.91; both diagonals pass exactly through the J1 land centres | ok |
| TBF003 R10.2 -> R11.2 | VDD | w 3, x 1180.9 | raw 2.49-2.64 in the middle, centre -0.29..+0.19 | ok |
| TBF004 R11.2 -> VE004 | VDD | w 3, x 1181.1 | 6-mil link, all flare, narrowest raw 5.30 (design 5.2 -> thin by the rule), centre 0.3-0.67 to the left over its narrowest 4 mil; the drawn 3-mil track lies inside the 5.3-6 wide neck | ok (link, not a run) |
| TBF001 / TBF002 U6.6 -> R11.1 (in-box part) | I2C0_SCL | w 3 | the short horizontal is U6.6's flare; diagonal: edge lines give the axis x-y ~1055.3 vs drawn 1055.8 (0.35), raw ~2.5-2.8 | ok |
| TBE017 end -> R10.1 | I2C0_SDA | w 3 | horizontal y 31.86 (x 1100-1122): -0.11..+0.20, raw 2.44-2.63; diagonal -0.11..+0.04 before R10.1's flare | ok |
| TBE021 end -> VE021 | USB0_ID | w 3, y 281.5 | -0.09..+0.07, raw 2.49-2.92 up to the ring flare; ends at VE021's centre | ok |
| TBE015 (in-box part, U6.8's bottom) | VDD | w 3 | raw 3.18-3.44 at its narrowest, centre +0.04..+0.15 | ok |
| TBE016 / TBF001 / TBE027 ends | CP_RST / SCL / VBUS | -- | the in-box parts lie inside U6.7 / U6.6 / J1.7 | ok |

Corners: every drawn segment is exactly 0 / 45 / 90 deg (checked from the coordinates), and the photo shows those
angles everywhere (the one 41-deg edge above is a flare). Ends: every track ends in the pad / via the photo shows it
entering; the off-centre ends (TBF010 in U4.4, TBF013 in L8.2, TBF030 in TP7.1 / L8.1, TBF014 in R24.2) sit at the
axis point nearest the land centre, as the rules ask.

**trackcheck** (`trackcheck.py C B.Cu --box 1100 0 1372 472`): 19 groups joined, 2 open (eastg44 [R24.1, VE014] +
VE018 = Z4; eastg47 [U4.7, VE019] + U4.6, VE012, VE013, VE020 = Z3), 2 not drawn yet (see section 1), **0 EXTRA
JOIN, 0 loose**. The photo supports both open groups: what is missing there is area / pour copper, not traces.

## The brief's special questions

- **VBUS L3.1 -> VE008 own width:** my mean design width 4.57 (22 cuts) / 4.55 (10 width readings); drawn 4.5: ok.
- **BUCK_FB column R24.2-R19.2-C23.2 (x ~1178-1193):** tracks (wide links, narrowest design 9.3-9.5), not an area.
- **C1.2 - VE010:** wide link (narrowest design 10.2): ok.
- **The BUCK_MODE trace (VE016-U4.2) and TP8.1 at (1220, 226.5):** no copper between them; photo gap 5.77 raw
  (5.87 design) at x 1220, 6.1-6.5 either side (`cut --dark`); drawn gap 5.13 (at the bend's round end).
- **eastg45 (L1.2-VE009-C1.1 -> U4.4-U4.5):** tracks: the C1.1 -> U4.4 run is a constant-width wide trace with
  45-deg bends (raw 8.46-9.2 over ~70 mil); L1.2-VE009, VE009-C1.1, U4.4-U4.5 are wide links. Not an area.
- **eastg52 (VE026 -> TP7.1 -> L8.1, the C23.1 strip with R19.1-C23.1):** tracks: constant raw 8.5-9.3, parallel
  edges, 45-deg bends. Not a pour.
- **VE014 - VE018 region (1106-1137, 200-245):** area (Z4). **The strip at x ~1163-1169:** pour bar (Z5). Both
  correctly left undrawn.

## 5. Clearance (the DRC items in the box)

1. **BUCK_SW vs U4.7 (2 items, drawn 3.40):** **the track is on its axis** (horizontal y 268.28 within +-0.06,
   diagonal within +-0.05). The photo's thermal-pad copper has a **45-deg chamfer at its bottom-left corner**:
   edge line from (1280.5, 250.5) to (1300.9, 270.1), x-y = 1030.0-1030.8, 43.9 deg, rms 0.19 (15 points); its
   left edge measures x 1275.7-1276.0 (drawn 1276.13). A vertical dark cut at x 1277 finds no copper from y 246.8
   to 263.9 (x 1280: 249.9-263.9; x 1283: 253.0-264.1), so the drawn rectangle's corner -- the triangle from
   (1276.1, ~245.8) to (~1290.6, 260.4) to (1276.1, 260.4) -- lies over bare laminate. **Photo gap BUCK_SW to the
   chamfer edge: 5.95 / 5.87 / 5.92 raw at x+y 1552 / 1558 / 1564 (design 5.97-6.05)**; further down (x+y 1570 /
   1576) a scratch splits the dark gap into 1.1-1.3 + 4.9-5.2. The drafter's 5.9 raw is confirmed. Not a track change: **the drawn pad's
   corner is a footprint (or zones) question for the orchestrator** (e.g. a chamfered thermal pad, as U1's corner
   lands are custom polygons, or a smaller real land with the rest as the U4 GND area).
2. **Via VIN VE022 vs C23.2, 4.79 drawn** (the known item): along the line from C23.2's corner to the via centre
   the photo gap is 5.02-5.17 raw (**5.1-5.3 design**; `cut --dark --angle 83.7`); the via ring fits at (1196.56,
   281.35) r 8.18 (drawn (1196.4, 281.3) r 8.125). The drawn gap is smaller than the photo's because the drawn land
   corner is square and the photo's is rounded. A pad-shape question (step 8), not a track item.
3. **The VIN diagonal beside C23.2 (1201, 275):** the photo gap across C23.2's corner is **5.36 raw (5.46 design)**
   (cuts at 45 deg through x-y 927; 6.2 either side); drawn 5.08. The drawn diagonal sits 0.18 (mean of 5 cuts) to
   0.24 (gap-cut centres, x+y 1476.66 vs 1477.0) off the photo axis, away from C23.2: the drafter's 0.14 shift for
   5.0 plus noise. ok.

No other B.Cu DRC item lies in the box (the shared drc.json: these 3 clearances, plus dangling vias and unconnected
items that wait for the pours / planes).
