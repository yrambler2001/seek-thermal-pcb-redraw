# Board C step 6c batch 3: B.Cu pours, east part -- independent review 1 (`rzbe`)

Drawing reviewed: the combined build `rbx` (`work/C/drafts/rbx`), area `--box 1095 20 1372 472` (without the
centre reviewer's region x ~1045-1120, y ~395-435). Judged from the photo (B.Cu = 3BottomNoMask) and the drawing
only; the drafters' decision files and reports were not opened. Crops: `work/C/views/rzbe/` (`*_ov.png` = with
overlay, `*_bare.png` = bare photo). Reading offset B.Cu -0.1 applied in every comparison (a photo edge is 0.05 too
far out; a photo gap reads 0.1 narrow). Drawn widths / edges were read from the build's own copper
(`readback.json`: zone fills, tracks, teardrops, lands, via rings) along the same lines as the photo cuts, with a
small scratch script (`<scratchpad>/rzbe/dcut.py`, line / polygon intersection on the drawing only).

Summary: **0 connectivity errors, 1 wrong (latent), 2 doubtful.** `trackcheck.py C B.Cu --work rbx`: 119 groups
joined, 0 open, 0 EXTRA JOIN, 0 loose. Every GND via and land in the area has the photo's joins, spoke widths
6.7-7.2 design against the drawn 6.8 / 6.9, every edge on the photo within ~0.5 mil except the places below.

## Findings

### W1 (wrong, latent) -- U4.7's chamfered bottom-left corner: the GND fill is not cut back to the photo's chamfer

- Place: (1276-1291, 245-261), zone ZBE03 (the U4 area), B.Cu.
- Photo: the GND copper (U4.7 + pour) ends in a 45-degree edge **x - y = 1030.1-1030.3** from (1277, ~247) down
  to the bottom edge of the area (~(1304, 274)), parallel to the BUCK_SW diagonal (step 5's note: x - y ~1030.3).
  `measure.py C cut B.Cu 1283 253 --angle -45 --dark --thr 150`: dark from x - y 1010 to **1030.1** along
  x + y = 1536; `cut B.Cu 1285 250 --angle 0`: copper starts at x 1280.2 (x - y 1030.2); at y 254 at x ~1283.8.
  Left of that line, beside the horizontal part of the BUCK_SW track (TBF013/3, y 268.28), the gap is 10-17 mil:
  the chamfer there is a free edge (the original EP's shape), not a clearance.
- Drawing: ZBE03's outline runs (1320.86, 305.19) -> (1283.95, 268.28) -> (1276.13, 260.46) -> (1276.13, 192.6),
  i.e. along the BUCK_SW centreline, so only the track rule cuts the fill: the fill reaches x 1276.13 down to
  y 256.7 (fill extent read at y 248-256: from x 1276.13; at 256.5 from 1276.91). **57 mil^2 of fill lie beyond the
  photo's chamfer** (drawn fill minus the half-plane x - y > 1030.2). Today it is hidden under U4.7's square land
  (zonecheck EXTRA (1281.0, 255.8) 106.6 mil^2 = the land's corner: the step-5 footprint question, README "Step 5
  batch 3"); it shows as soon as the footprint gets its chamfer.
- Fix: trace the chamfer in ZBE03's outline: replace (1283.95, 268.28) (1276.13, 260.46) by (1306.0, 275.8)
  (1276.13, 245.93) (both on x - y = 1030.2; the BUCK_SW diagonal's rule edge, x - y 1032.07, and L8.2's land rule
  still cut it ~1.3 further in where they reach, as now). Crops `u4_ov.png`, `u4_bare.png`, `l82_ov.png`.

### D1 (doubtful: a rule difference beyond the known 1-2 mil) -- the GND band's top edge under C1.1

- Place: (1257-1280, 168-171.5), ZBE03 (the VE012 / VE013 band), against C1.1 (VIN).
- Photo: C1.1's bottom edge and the band's top edge are only **~4 mil** apart: `cut B.Cu X 167 --angle 90 --dark
  --thr 150` at x 1262 / 1266 / 1270 / 1274: dark 4.84 (163.98-168.82), 3.93 (164.78-168.71), 4.01
  (164.67-168.68), 6.00 (163.5-169.5, at C1.1's corner) raw -> **4.0-4.9 design**; band top at 168.7-168.8. A
  clean, constant gap (crop `c11gap_bare.png`), no scratch or stain.
- Drawing: the land rule 7.3 (pour_pad_B) with KiCad's round corners: band top at 171.35 (x 1262), 170.7-171.3
  across C1.1: **2.5 mil less copper** over ~20 mil (zonecheck MISSING (1261.0, 170.0) 16.0 mil^2 + (1273.0, 170.1)
  7.2 mil^2; VE013's ring top 169.3 still stands above the cut fill). No join is cut (the band is ~15-17 wide).
- The user's choice (one rule per layer and type, a local rule only where a join is cut) says: keep the rule.
  But this place is ~3 mil off the rule, more than the listed 1-2 mil known differences (L5BAR, H4 / H5, LCORN):
  **for the orchestrator**: add it to the known-differences list (my proposal) or give ZBE03 a local rule to C1.1
  (~4.1). Crop `band_ov.png`.

### D2 (doubtful, minor) -- TP7.1's teardrop pushes the band ZBE06's top edge ~1 mil down

- Place: (1158-1182, 312.8-315.4), ZBE06 (the band y ~312-322 of L4.1's piece) under TP7.1 (VDD, 1170.38, 298.49).
- Photo: band top edge 313.04 / 313.05 at x 1163 / 1178, 312.87 at 1158, 312.88 at 1185, 314.5 at 1170 (cuts
  `--angle 90 --thr 150` at those x). TP7.1's flare bottom 306.4 / 306.1 at x 1163 / 1178.
- Drawing: band top 314.67 / 314.63 at x 1163 / 1178 (1.6 low), 315.41 at 1170 (0.9 low: the pad rule, known type),
  313.46 at 1158, 312.84 at 1185. The pad rule alone would put the edge at 313.66 / 313.54 (r 9.57 + 7.3 round
  TP7.1); the drawn TP7.1 teardrop's flanks (bottom 307.36 / 307.30, ~1 mil below the photo's flare: the accepted
  teardrop difference "TP7.1's lower flank ~1.5 over laminate") add **~1.0 mil** more cut, zonecheck MISSING
  (1177.5, 314.1) 10.4 mil^2 + (1163.0, 314.0) 9.4 mil^2, thick 1.5. No join involved; zoom-level only
  (crop `tp7_ov.png`). Fix only if the TP7.1 teardrop class is revisited (a flare that leans up, or a shorter /
  narrower flank); otherwise accept.

## Rule differences of the known type seen (not findings: the photo's gap ~0.5-1.4 off the rule, no join cut)

| place | items | photo gap (design) | rule / drawn | effect |
|---|---|---|---|---|
| strip x 1171-1186 (VE006's piece), right edge, y 128-170 | L1.2 (VIN) | 5.95-6.16 (`cut --dark` y 145 / 155) | 7.3 | edge 1.45 in (drawn 1184.66 vs 1186.1); zonecheck MISSING (1185.7, 148.1) 44.2 mil^2, the largest blob of the area |
| band diagonal x+y 1452-1468 (VE013 -> U4.7) | VIN track TBF010/4-5 | 5.74-6.28 | 7.1 | MISSING (1282.2, 178.1) 9.1 |
| U4 area diagonal facing BUCK_SW (1288-1300, 262-273) | BUCK_SW TBF013/4 | 5.8-6.5 (one 5.0 at a scratch) | 7.1 | MISSING (1296.3, 264.9) 15.6 |
| U4 area bottom edge x 1312-1345, y ~273.5 | L8.2 (BUCK_SW) | 6.16-6.31 (cuts x 1320 / 1330 / 1338) | 7.3 | MISSING (1319.0, 273.5) 14.2 + (1330.6, 273.5) 7.1 |
| VE006 piece round VE004 (VDD), SE side | VE004 ring | clearance r 15.62 design, centred ~(-0.7, -0.8) off the ring | 7.5 | MISSING (1190.7, 108.2) 9.3 |
| VE010 piece along H2, 30-45 deg | H2 pad | 7.8-8.5 (wider) | 7.3 | ~0.5-0.85 more copper; EXTRA (1336.5, 120.9) 6.6 + (1327.2, 128.5) 4.8 |
| H3's clearance, W / SW of the bottom-right pour | H3 pad | 6.46-6.84 (a150-a200); 7.6-8.2 at a120-a135 | 7.3 | +-0.6-0.9 |
| VE015 / VE017 (R vias) E of the VE014 / VE018 piece | USB vias | 6.85-7.0 | 7.5 | 0.65 less copper |
| L4.2's corners (band end, strip / band junction, foot) | L4.2 land | -- | LCORN | EXTRA (1179.0, 365.4) 5.2, (1178.6, 323.4) 4.4, (1224.0, 322.1) 4.2 |

## Other zonecheck blobs (box 1095 20 1372 472: 17 MISSING 181 mil^2, 32 EXTRA 293 mil^2), not pour errors

- EXTRA (1281.0, 255.8) 106.6: U4.7's square land corner (footprint question, step 5; see W1 for the pour part).
- Lands / footprints: R24.2 reads ~1.7 taller and ~0.9 wider at its top-left than drawn (MISSING (1178.9, 179.3)
  5.4); R11.2's bottom corners (EXTRA (1173.5, 82.3), (1185.5, 83.0), (1189.8, 81.8)); C1.2 bottom corners
  ((1317.5, 163.5), (1301.8, 164.0)); U4.3 / U4.2 corners ((1265.6, 203.3), (1265.9, 229.2)); L1.2 corner
  (1226.1, 163.4); L8.2 corner (1341.3, 333.4).
- Other nets' tracks / teardrops / vias (not pour): VDD U6.8-VE007 flares ((1109.3, 111.8), (1117.3, 110.2),
  MISSING (1103.1, 112.0)); I2C0_SCL flare at R11.1 ((1131.5, 78.7), MISSING (1131.0, 71.0)); VBUS at VE008
  (1106.6, 152.8); VIN at VE009 (1241.9, 153.6); TP7.1's lower flank (1178.5, 306.8) and TP7.1 area MISSING
  (1159.7, 294.6), (1181.6, 294.8) (accepted in the teardrop step); VE028's ring vs its photo ring (1236.8, 355.1);
  VE012's drill (1240.3, 181.4).
- Photo effects: EXTRA (1260.6, 398.2): pits on H3's pad ring.
- Small shape rounding, 1-2 mil, zoom-level: VE006's relief NE / SE quadrants vs the photo's oval pockets
  (MISSING (1150.1, 110.8) 5.1, EXTRA (1150.6, 124.4) 6.1); the waist between VE033's and VE036's reliefs (photo
  rounded at x ~1229.5, drawn cusp ~1228: EXTRA (1230.1, 397.6) 7.2); the step in VE006's piece's bottom edge
  ((1232.9, 127.9) 6.5, (1235.4, 134.4) 5.1); the pour corner by VE028 / H3 (1247.5, 367.0) 6.2; the band ZBE06's
  west tip, lower corner ~1.8 squarer (1143.8, 318.9) 4.6; VE014's S-spoke fillet (1118.0, 205.9) 4.1; the VE006
  piece's NW corner (1126.0, 98.2) 4.0. EXTRA (1119.1, 408.7) 6.8 lies in the centre reviewer's region.

## Checked and found right

**Connectivity** (trackcheck + by eye): VE006's piece (ZBE01) alone (isolated VE006), apart from VE010's piece,
from U6.8 / VE007 / C18.2 (VDD) and VE004 (U-shaped clearance), and ~5-6 mil diagonally apart from the R24.1 strip
(ZBE05) at (1169-1172, 171-176), as on the photo (`split_*.png`); VE010's piece (g46, ZBE02) with C1.2 only;
the U4 area (g47, ZBE03): VE012, VE013, U4.7, U4.6, VE019, VE020; VE014 / R24.1 / VE018 (g44, ZBE04 / ZBE05);
L4.1 / VE029 with the strip, band and foot (g53, ZBE06); the bottom-right pour (g55, ZBE07) with VE033, VE036 and
the region between J1.9 and J1.10, joined at (1170-1180, 423-432); VE028 (USB_GND_CONN), VE032 / VE035 (+2V8)
not joined; no copper east of the U4 area / L8.2 or in the right corners.

**Joins** (photo raw -> design vs drawn; `cut --thr 150` across the middle of the gap, 2-3 radii each):

| item | photo | drawn |
|---|---|---|
| VE006 | N 6.78-7.08, E 6.91-7.45 (centre 114.5); NW / SW / SE closed | N + E 6.9 |
| VE010 | N 6.81-7.27, E 6.99-7.60; S closed; W = the 9-mil link to C1.2 (photo 11.83 / 10.69 / 10.28 at x 1320-1323, drawn with teardrops 11.97 / 10.58 / 10.01) | N + E 6.9 |
| VE014 | S neck 6.85-6.98; E = 9-mil track to R24.1 (photo 10.2-10.5, drawn 10.05-10.22 with teardrop); N / W free ring edge | S 6.9 |
| VE018 | N neck 6.76-7.16 (centre 1121.4); rest free ring edge | N 6.9 |
| R24.1 | E spoke to the strip 6.83-7.06 (centre 189.55) | E 6.8 |
| L4.1 | E neck 6.82-7.25 (centre 344.25); S = VE029's track, W = the C6.2 row | E 6.8 |
| VE033 | E 6.78-7.00; N / W / S closed | E 6.9 |
| VE036 | E 6.84-7.14, S 6.77-6.88; N / W closed | E + S 6.9 |
| VE012, VE013, VE019, VE020, U4.7, U4.6 | solid | solid |
| VE029 | ring + track to L4.1, no pour | same |
| L8.2 (BUCK_SW) | no flare at the track's entry (fillets < 0.5) | no teardrop in `rbx`: the README's L8.2 concern does not arise |

**Edges** (`edgeline --thr 150`, design = raw - 0.05 outward):

| piece / edge | photo | drawn |
|---|---|---|
| VE010's piece, right edge y 106-180 (10 points) | 1353.64 (rms 0.10): pull-back 18.20 | 1353.75 |
| U4 area, right edge y 242-268 (7 points; free edge, bare laminate to the board edge) | 1350.24 (rms 0.34): 21.60 | 1349.96 |
| bottom-right pour, bottom edge x 1190-1268 (13 points) | 453.23 (rms 0.08): pull-back 18.78 | 453.23 |
| VE006's piece, top strip end | 25.74 | 25.77 |
| right corners | no pour round H2 / H3 towards the corners | none |

**Free edges and other gaps** (photo vs drawn, within ~0.5 unless noted): VE006's piece: top strip x 1157.6-1164.7
(drawn 1157.63-1164.80; at y 75 0.5 in beside R11.1, rule), bottom edge above L1.1 / L1.2 (126.0 vs 125.66, the
step x 1225-1240, 137.2-137.8 at x 1255-1270), west edge x 1124.5, round FID6 (gap 7.9 / r 21.3-22.4 vs drawn
7.35 / 21.5-22.8), round H2 (7.5-7.7 on the SW side), strip x 1171-1186 left edge and its end 172.8 above R24.2;
VE010's piece: the H2 diagonal, cusp (1322, 132), tip (1351, 99.5), bottom wedge 178.9 / 183.3 / 185.4 at x 1342 /
1346 / 1350 (drawn 178.92 / 183.20 / 185.29), 6-7 above U4.4; U4 area: band west end 1234.4 (1234.55), band top
x 1236-1256 169.3 (free edge), band bottom 185.6-185.8 vs U4.3 (185.64), U4.7's top 186.85-186.93 (186.95) under
the VIN band, the channel to U4.4 / U4.5 (1316.2 vs 1316.15), U4.5's bottom gap 7.7-8.2 (drawn 7.31, 0.5 more
copper); VE014 piece: all edges incl. the widened part (1107-1130, 205-243); R24.1 strip x 1164-1169 and the blob
(1157-1180, 268-284), its bottom 6.7-7.4 above TP7.1 (drawn within 0.3); L4.1 piece: strip 1165.1-1177.0 (drawn
1165.15-1176.74), band x 1150 312.0-319.9 (312.13-319.87), band at x 1190 / 1210 bottom 321.9 (321.5), foot
1163.0-1182.0 (1163.0-1181.6), foot bottom 374.7 / 375.5 / 377.7 above J1.9 (374.64 / 375.17 / 378.11);
bottom-right pour: the region between J1.9 and J1.10 with its tip (1147, 416), the strip x 1225-1245, the waist and
pockets round VE033 / VE036, VE032 / VE035's clearances (photo 6.9-8.9 raw, drawn 7.5; one spot SE of VE035 1.3
more copper), the top corner by VE028 (1227-1248, 363-375), its end on H3's clearance at (1279.4, 453).

**Pockets**: VE006's and VE010's NE ovals and VE036's SE oval drawn as relief quadrants (1-2 mil rounding, above);
no other pocket on the photo, none extra in the drawing.

## Orchestrator's routing (2026-11-28)

- **W1** (U4.7's cut-off corner: ZBE03's outline follows BUCK_SW's centre line, 57 mil^2 past the photo's edge,
  hidden under U4.7's square land): fixer `fzb1` (the two outline points on the photo's edge), so that the step-8
  footprint fix does not uncover it.
- **D1** (the band's top under C1.1: photo gap 4.0-4.9 vs the 7.3 rule, 23 mil^2, no join cut): a known difference
  (one rule per layer and type), listed for the user's step-8 look at the tight spots, with a crop.
- **D2** (TP7.1's teardrop pushes ZBE06's top ~1 lower): zoom-level, accepted.
