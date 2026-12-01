# Board B, step 6c: B.Cu pours, review of the box x 1080-1384, y 0-473 (reviewer rbe2)

Independent review against the photos and the frozen build `rbx` only (view / items / trackcheck / zonecheck with
`--work rbx`, measure on the photos). Design values: B.Cu offset +0.2 on a copper width, -0.2 on a gap (a copper
edge moves outward by 0.1). Crops: the reviewer's view folder `rbe2` (`*_none` = bare photo, `*_fill` = drawing).

**Summary: 2 wrong (small), 4 doubtful (all step-5 track items, not pours), 1 pour_gap mark (the J1.6-J1.8 band),
the rest ok.** trackcheck (box): 26 groups joined, 0 open, 0 extra joins, 0 loose. DRC of the build in the box: only
the original's USB-pair track clearances (routed copper), no marker involving a zone.

## pour_gap marks

| track | segments | G | joins kept by | pocket it removes |
|---|---|---|---|---|
| **new GND track J1.6-J1.8 band** (replaces J1.6's E and J1.8's W wide spokes): path `[[1079.62, 434.19], [1104.87, 434.19]]` (J1.6's E apex to J1.8's W apex), `w: 9.84` | the one segment | **7.0** (measured 7.35 / 7.37) | J1.6 N / NW spokes (+ VE035's SE link), J1.8 N / E spokes; the track itself joins J1.6-J1.8 | K_J1BAND: 87 mil^2 above the band (x 1085-1100, y 421-430) + 21 mil^2 below it (x 1086-1099, y 439-440.5) |

Details (finding P1 below). No other GND track in the box has a same-net channel: TBF013 (VE014 -> R24.1), TBF029
(C6.2 -> L4.1), TBF030 (L4.1 -> VE031) and TBF010 (C1.2 -> J8.1) lie in pad pockets / via reliefs / closed rings
that already make every bare area beside them (looked at on crops `ve014`, `band`, `l41`, `ve031`, `c12`).

## Findings

### P1 (pour_gap mark): the J1.6-J1.8 band is a GND track with a 7-mil channel (K_J1BAND)
- Place: x 1080-1105, y 420-441 (crops `J1_none` / `J1_fill`).
- Photo, the band between J1.6's E apex (1079.6) and J1.8's W apex (1104.9): `measure.py cut B.Cu` vertical at x
  1085 / 1090 / 1092 / 1095 / 1100: copper y 429.3-438.7, width raw 9.37 / 9.36 / 9.52 / 9.29 / 9.41 -> **9.49-9.72
  design (mean 9.57)**, axis y 434.01 / 434.00 / 434.12 / 434.10 / 434.06 (the lands' 434.19: -0.1, noise): a
  constant-width trace = the **wide class 9.84** (B.Cu's wide traces read 9.68 in step 5a).
- The channel above it (`cut --dark --len 10`, x 1088 / 1095): dark 421.9-429.45, raw 7.55 / 7.57 -> **7.35 / 7.37
  design**; at x 1085 / 1100 it widens to 8.57 / 8.94 (the oval pad pockets of J1.6 / J1.8 meet it there). Below
  the band the photo is bare down to the side line (zonecheck EXTRA (1092.4, 439.8) 21 mil^2): bare on both sides.
- Drawing: the band is J1.6's E + J1.8's W wide spokes; between the two pockets (x 1087.3-1097.2) the fill runs
  solid from y 421 to the side line 440.49: zonecheck EXTRA (1092.5, 425.6) 87 mil^2 + (1092.4, 439.8) 21 mil^2.
- Suggested change: draw the band as a GND track `path: [[1079.62, 434.19], [1104.87, 434.19]], w: 9.84,
  pour_gap: 7.0` (one value; 7.0 = the layer's track value, the photo's 7.36 is 0.36 more: ~9 mil^2 over the run;
  7.36 if the fixer prefers the measured value) and drop J1.6's E spoke and J1.8's W spoke from their joins
  (keep J1.6 N / NW, J1.8 N / E).
- **Round ends / spokes (checked by arithmetic):** end the track at the lands' apexes, **not** at the pad centres.
  With `path: [J1.6, J1.8]` the clearance band (w/2 + G = 11.92 each side, y 422.27-446.11 over x 1067-1117) covers
  the bottom 3 mil of both N spokes (x 1064.3-1070.2 and 1114.3-1120.2, between the land tops y 425.3 and 422.3):
  the N spokes would be cut off their lands. With the apex ends, the nearest spoke corners (1070.2, 425.3) and
  (1114.28, 425.3) are 12.94 / 12.95 from the segment ends: clear by ~1.0. The round ends (r 11.92 about the apexes)
  fall inside the oval pockets (r 18.72 about the semicircle centres) except along the band, where the channel is
  anyway: no artefact; the channel's top comes out at 422.27 vs the photo's ~421.9 (0.4, ~4 mil^2).
- Spokes measured for reference: J1.6 N 6.28-6.34 raw (y 418-421) -> 6.5 design, centre x 1067.07-1067.26; J1.8 N
  5.95-6.17 raw (y 418-420) -> 6.15-6.37, centre 1117.5; J1.8 E 6.00 raw at x 1135 -> 6.2, centre y 433.95. All the
  standard 5.91 within reading.

### W1 (wrong, 36 mil^2): the VE012-VE013 bar's W end is not drawn
- Place: x 1242.7-1251.8, y 162.9-178.3 (crops `bar_none` / `bar_fill`).
- Photo: the bar (GND, VE012 -> VE013 -> U4.7) is as wide as VE012's ring and ends 9 W of VE012's centre with a
  square end: `cut B.Cu` vertical at x 1247 / 1258 / 1266: copper 163.0-178.2, raw 15.14 / 15.43 / 14.90 -> 15.1-15.6
  design (top 162.94, bottom 178.28 design); horizontal at y 166 / 175: the W end at raw 1242.98 / 1242.8 -> **x
  1242.7-1242.9 design** (at y 170 the hole splits it, W piece from 1242.69). Nothing of another net within 7 of it
  (the BUCK_FB track's top 187.3, the VIN band's bottom 148.8 at x 1247): free edges.
- Drawing: ZBE01's outline starts at VE012's centre (W edge the line x 1251.8 from VE009's centre down to y
  192.09), so W of x 1251.8 only VE012's ring is copper: zonecheck MISSING (1244.8, 171.5) 35.9 mil^2.
- Suggested change (ZBE01): replace the point (1251.80, 170.40) by `(1251.80, 178.30) (1242.70, 178.30) (1242.70,
  162.90) (1251.80, 162.90)` (the outline then goes on to (1251.70, 141.90) as now). The W part's top and bottom are
  free edges at the photo's 162.9 / 178.3; E of x 1251.8 nothing changes (K_U4BAR stays filled, see below; the bar's
  bottom there is U4.3's land rule 178.97 vs the photo's 178.3, noise).

### W2 (wrong, 26 mil^2): the sliver x ~1173 runs ~2 too high and bulges E at its top
- Place: x 1172.5-1179, y 163-174 (crops `slvtop_none` / `slvtop_fill`).
- Photo: the strip's top is a narrow round-ended finger: `cut B.Cu` horizontal at y 170 / 175: 1172.78-1176.13 /
  1172.65-1176.18 raw (3.35 / 3.53 -> 3.55-3.73 design; W edge = R24.1's pocket 1172.6, E edge straight at x
  ~1176.3); vertical at x 1173.3: the tip at raw 166.45 -> ~166.3 design. Nothing of another net causes the top
  (L1.1's land ends at y 156.4, R24.2 starts at 173.8): a free end.
- Drawing: ZBE03's free edge runs diagonally (1170.65, 156.39) -> (1184.42, 173.81), so above R24.2 (y < 173.8) the
  fill widens E to ~1178.5 and reaches up to L1.1's land rule (~164.3): zonecheck EXTRA (1176.2, 166.5) 25.7 mil^2.
- Suggested change (ZBE03): replace `(1170.65, 156.39) (1184.42, 173.81)` by `(1172.00, 166.00) (1176.30, 166.00)
  (1176.30, 173.81)` (flat top at the photo's tip, straight E edge down to R24.2's top-left corner; R24.1's pocket keeps
  making the W edge 1172.6, R24.2's land rule the E edge below 173.8; R24.1's E spoke at y ~180-185 is untouched).

### D1-D4 (doubtful; not pour items: step-5 tracks, for the track owner / orchestrator)
zonecheck blobs > 20 mil^2 in the box that come from tracks, not from the pours:
- **D1 TBF010 (C1.2 -> J8.1)**, x 1326-1342, y 133-152 (crops `c12_none` / `c12_fill`): on the photo the link leaves
  C1.2's top-right and rises NE into J8.1 above y ~148 (a dark notch x 1336-1342, y 148-158 under it); the track is
  drawn horizontal at y 146.8: MISSING (1336.1, 139.0) 43.8 + EXTRA (1336.9, 150.5) 20.5 mil^2. Suggest the owner
  re-reads the link's axis (it may be a NE diagonal or a broad neck: a small zone).
- **D2 the VIN track's bend** (C1.1 -> U4.4), (1327-1340, 175-188): the photo fills the inner side of the bend
  (copper x 1327-1340 left of the diagonal): MISSING (1333.9, 183.5) 40.4 mil^2. A track corner / neck question.
- **D3 TBF018 (VE028 -> L4.2, USB_GND_CONN)**, (1213-1220, 316-323): the link's right part (the drafter's own note
  calls it doubtful, "could be a small zone"): MISSING (1216.7, 320.9) 30.1 mil^2.
- **D4 TBE022/2 (I2C0_SDA) along the top**, x 1080-1105, y 22.8-24.8: the photo's trace reads only 2.4-3.3 raw wide
  (centre y 25.3-25.6) where the 4.33 track is drawn at 24.78: EXTRA 20.2 + 12.7 mil^2 (edge wear at the board's
  top? the owner's call).

## Points of the brief

- **U4 pour's E edge x 1356.6: right side or the lands' ends? -> the lands' end line; drawn right (ok).** Photo
  (`cut` / `edgeline --thr 155`): the pour's E edge at y 237 / 247 / 250 / 252 / 257 / 262 / 264 raw 1356.02-1356.66
  -> **1356.45 design (range 1356.1-1356.8, n 8)**; the U4 lands' ends: U4.4 1357.2, U4.5 1355.9, U4.6 1357.25
  (drawn 1356.6). Nothing else of B.Cu reaches the right edge (J8.1's E end 1357.5-1357.9 is a land; H2 / H3 rings
  and L8.2 end at <= 1351.7), so the photo cannot separate a side line from "flush with U4.4-U4.6". As a side its
  pull-back would be 1383.89 - 1356.45 = 27.4, 1.1 off F.Cu's right side (28.5) while B.Cu's top / left / bottom
  match F.Cu within 0.2-0.4: it reads as the pour drawn flush with U4's land ends, not as a board-edge pull-back.
  Copper is the same either way; suggest recording "B.Cu: no right side; the U4 pour's E edge = U4.4-U4.6's land
  ends x 1356.6 (free edge)".
  Minor, no change needed: E of L8.2 (x 1348.4-1356.6) the drawn SE corner hangs down to ~271 (outline to y 274.04)
  where the photo's bottom stays at 266.0: EXTRA (1355.0, 266.9) 14.9 mil^2; if touched, put the SE corner at
  (1356.6, 266.0). The pour's bottom along L8.1 / L8.2: photo 266.06 / 266.26 / 265.97 design at x 1330 / 1345 / 1353
  vs the land rule 266.17: ok.
- **K_U4BAR ((1258, 161), 56 mil^2): no GND track and no via in it** (it lies between the bar's flat top edge 162.9
  and the VIN band; VE012 is solid in the bar, no ring round it): **stays filled, as listed** (EXTRA (1257.7, 160.8)
  55.8). With W1 the bar's new W part keeps its own top at 162.9.
- **U4.7's sides (known, confirmed):** EXTRA (1284.4, 224.4) 279.9 and (1319.7, 197.6) 178.8 mil^2 = the listed 280
  + 178. The E blob also holds the strip under the VIN track at y 179-181 (photo gap 8.68 / 9.56 design at x 1310 /
  1318 vs the track rule 7.0; the VIN track centre 167.11 vs drawn 167.07).
- U4.5 S: EXTRA (1345.6, 231.9) 38.0 = the known 36. **Solid joins** VE012, VE013, VE021, VE022, U4.6, U4.7: no
  relief on the photo (crops `bar_none`, `redge_none`): ok.
- **VE014 (S spoke) / VE018 (N spoke):** VE014 S spoke raw 5.56-5.87 (y 191.5-195) -> 5.76-6.07, centre x 1129.5;
  the relief edge SW at x 1122: 198.9 design vs the drawn 11.0 relief 199.7; VE018 N spoke raw 5.80-6.01 (y 238-242)
  -> 6.0-6.2, centre 1128.4: ok. E of VE014 the TBF013 link, the dark areas N and S of it = VE014's relief + R24.1's
  pocket: ok.
- **R24.1's E spoke:** raw 5.75-5.99 at x 1166-1168 -> 5.95-6.2, centre y 182.43 (R24.1 182.66): ok.
- **The sliver x ~1173:** where lands bound it (y 217 / 252) raw 5.71 / 5.86 -> 5.9-6.1 design vs the drawn 5.91
  (R19 / C23 pocket and land rules); y 235 / 265 raw 5.71 / 5.94; y 186 4.59; y 170-175 3.35-3.53 (top, W2). The
  bulges where tracks run between the lands, EXTRA (1178.4, 200.2) 35.0, (1178.3, 235.0) 34.9, (1168.8, 234.8) 28.8,
  (1138.5, 233.7) 32.9 = the known "R19 / C23 / R24 land gaps where tracks run". Still joining: R24.1 -> strip -> the
  blob above TP7 (trackcheck joined).
- **The blob above TP7** (ZBE03's foot): edges as the photo; small land-corner slivers EXTRA (1168.1, 276.9) 12.6,
  (1178.4, 266.8) 11.7, (1168.3, 267.6) 11.2: ok.
- **ZBE02 body** rule edges sampled: W edge to VE017 / VE015 (L rings) photo 8.36 / 8.43 design vs 8.27; E edge to
  R19.1 8.60 vs 7.87 (0.7 more copper drawn over ~17 mil: below the threshold): ok.
- **The band y 317.6-321.5, E part:** photo raw 3.46 / 3.56 / 3.67 at x 1085 / 1095 / 1112 -> 3.66-3.87 design;
  drawn top ~0.85 higher at x 1082-1094 (VE026's via rule 8.27 vs the photo's ~9.1): EXTRA (1088.4, 317.3) 13.3
  mil^2, below the threshold; E end photo 1118.6 vs L4.1's pocket edge 1119.26: ok. C6.2's N spoke raw 5.48-6.07 at y
  326-328 -> 5.7-6.3, centre 1105.66; no S spoke on the photo (bare at y 353-355), none drawn: ok.
- **L4.1's bridge pour round L4.2 / VE028:** L4.1's E spoke raw 5.75-6.30 (x 1165-1169) -> 5.95-6.5, centre y 337.6:
  ok. L4.2's pocket (USB_GND_CONN land, rule 7.87): W 7.99, E 7.39, S 7.84 / 7.99 / 8.01 design: ok. The pour's top
  under L8.1: 8.27-8.29 design at x 1250 / 1265 / 1275 vs 7.87 (0.4: noise). The tip at (1290, 335) as the photo.
  L4.2's corners EXTRA (1186.4, 357.9) 18.0, (1186.6, 317.3) 17.6, (1187.9, 379.0) 16.4, (1231.4, 358.7) 14.1,
  (1235.7, 335.0) 14.0 = the known "L4.2's corners".
- **The VDD wedge ZBE07:** it shares exactly one edge with ZBE05 (the diagonal (1202.38, 282.17) - VE028's centre),
  so the priority changes no copper; nowhere do the VDD and GND fills face each other closer than the VE028 / track
  rules, so no separate zone-to-zone gap shows on the photo. Its lower edge round VE028: photo 287.75 / 294.5 / 299.3
  design at x 1215 / 1230 / 1236 (9.0-12.6 from VE028's ring, not a circle) vs the drawn 8.27 arc: EXTRA (1214.4,
  290.1) 68.8 + (1236.7, 302.7) 46.2 = the known "VE028's VDD-side gap (69 + 46)": confirmed, no change.
- **The J1 pour:** besides P1: **VE035 -> J1.6 link** (crops `J16_none` / `J16_fill`): photo width across 45 deg raw
  10.59 / 10.26 / 11.05 at (1052.4, 420.6) / (1055.0, 423.0) / (1057.4, 425.6) -> 10.5-11.25 design, axis x - y
  631.8-632.1 (VE035's centre 631.3, J1.6's 633.05): the whole 9.5-long link is inside the flares, so it reads as a
  **wide 9.84 trace + teardrops**. The drawing (VE035's SE 9.84 spoke + J1.6's NW spoke + fill) gives the photo's
  copper: zonecheck x 1030-1080, y 390-445: 0 MISSING, 1 EXTRA 4.6 mil^2; VE035's relief edge (the lobe W of J1.6) at
  y 414.9 / 410: 1064.34 / 1063.78 design vs the 11.0 relief 1064.95 / 1064.3. **Ok as drawn.** If the orchestrator
  wants it as a track for uniformity: `path: [VE035, [1065.49, 434.19]]` (45 deg through VE035's centre, ending on
  J1.6's axis), `w: 9.84`, VE035 `join: none, gap: 11.0`, J1.6's NW spoke dropped, **no pour_gap** (the segment runs
  into J1.6: a 7.0 gap would cut J1.6's N spoke, whose W edge is 5.4 from the segment; the NE notch is already made by
  VE035's ring gap and J1.6's pocket; its measured width 6.92 design at (1061.7, 417.3)).
- **The fingers up to y 381 at x 1138-1146:** photo x 1137.73-1147.03 design at y 388 vs the land rules from J1.7 /
  J1.9 1137.49-1147.0; the tip rounded (381.5 at x 1142, 383.8 at x 1145.6) vs the drawn arc of VE031's ring gap
  (380.9-382.6): within ~1, a few mil^2: ok.
- **VE031, closed ring:** dark all round except the N link TBF030 (crops `ve031_*`); the drawn keep-out r 18.75 (gap
  11.0); the nearest copper (the finger's tip) is 10.9-12.15 from the ring on the photo: ok.
- **The bottom side y 440.49:** in this box no pour reaches it on the photo (the band's bottom 438.8; the arm E of
  J1.8 ends at 439.65 / 438.45 design at x 1141 / 1146: EXTRA 7.9 + 6.9 mil^2, no change). The top side: no pour in
  this box. No corner arcs in this box.

## Checked and found right (no change)
trackcheck (box) all 26 groups joined, no extra join, no loose; no zone DRC marker in the box; the U4 pour's E edge,
S edge, solid joins; K_U4BAR stays filled; the VE014 / VE018 / R24.1 / L4.1 / C6.2 / J1.6 / J1.8 spokes (all 5.7-6.5
design for the standard 5.91); ZBE02's rule edges; the sliver x 1173's land-bounded width; the band y 319's width and
E end; L4.2's pocket and the bridge pour's tip; ZBE07 (priority irrelevant; its EXTRA is the known VE028 place); the
VE035 link's copper; the J1 fingers; VE031's closed ring. Every zonecheck blob >= 20 mil^2 in the box is accounted
for: known places (U4.7 280 + 179, VE028 69 + 46, U4.5 S 38, R19 / C23 / R24 gaps 29-35 x 4), the listed pockets
(K_U4BAR 56, K_J1BAND 87 + 21 -> P1), W1, W2 and the track items D1-D4.
