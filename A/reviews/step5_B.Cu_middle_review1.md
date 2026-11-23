# Step 5 review: B.Cu tracks, middle band (reviewer rbm, review 1)

Area: B.Cu, box x 0-645, y 250-520 mil (R25 / R26 / C12, R19 / C23, C19, R22, R3, R4, the TDI / TDO / CLK0 /
RESET_N column, the J1 side). Checked against photo 3BottomNoMask on the shared build, using view.py (overlay
auto, --labels), items.py, measure.py (cut / width / edges / circle) and trackcheck.py only. I did not read the
track decision files, the drafters' reports or the netlist readings.

B.Cu numbers below are **raw** photo readings unless marked "design". Design width = raw - 0.4; a gap reads 0.4
narrower than designed, so design gap = raw gap + 0.4.

## Result in short

- **wrong: 0, doubtful: 0, ok: 8** (the four DRC places and four notes; details below).
- Completeness: no missing plain trace and no extra track found in the box.
- trackcheck `A B.Cu --box 0 250 645 520`: 21 groups joined, 0 EXTRA JOIN, 0 loose. The two open groups (the GND
  pour g01 and the lower-right pour g03) and g02 (not drawn) are pour / area matters for the zones step.
- All 81 drawn segments in the box sit on the photo's centreline within noise (302 batched perpendicular cuts plus
  about 120 targeted ones; worst steady offset 0.3-0.5 mil, see note 8).

## The four DRC places

**1. J3_18 diagonal (TBM016/4) vs via VL031 (USB_DM_CONN, 296.1, 545.5): ok.**
Photo: `measure.py cut B.Cu` at 45 deg (across the diagonal, through the via centre and neighbouring lines), dark
plateaus: gap **4.42 raw** on the line through the via centre (neighbours 4.15 / 4.46 / 4.66), so ~4.8 design.
Trace axis measured x+y 821.07 (drawn 821.2); VL031 ring fit (`circle`) centre (296.16, 545.71) r 8.56. Drawn
gap 4.67 matches the photo within 0.15. The photo gap itself is below 5 mil. No change.

**2. TDI (y 273.3) vs RESET_N (y 265.7), x 475-490: ok.**
`measure.py width B.Cu --dark --len 4 --angle 90` at x 477-489 (9 spots): gap 4.08-4.52 raw (median 4.25; one
3.60 at x 480 where TDI reads 4.4 wide, a local stain), so ~4.65 design. Centres (`cut`, x 476-488): RESET_N y
265.34-265.66, TDI y 273.01-273.51 (both within 0.3 of the drawing). Drawn gap 4.60 = photo. The original has
this gap below 5 mil. No change.

**3. TMS_SWDIO diagonal (TBM005/1) vs RESET_N corner and diagonal (TBM001/14-15), around (591-598, 345-352): ok.**
The two diagonals are parallel there (x-y 240.6 and 251.6). `cut ... --angle -45 --dark` at x+y 938.9-944.7:
gap 4.14 / 4.33 / 4.44 / 4.59 / 5.01 raw (~4.5-5.0 design). Light plateaus: TMS axis x-y 240.5-240.8 (drawn
240.6); RESET_N reads 3.7-4.4 wide at the bend (flare), axis x-y 251.8-252.5 (drawn 251.6). Drawn gap 4.78 matches
the photo. No change.

**4. Via VU071 (GND, 202.4, 318.3) vs VSSA diagonal (TBM020/3) near (209-214, 302-307): ok for the track; optional
0.1-mil shift.**
`edges B.Cu 202.4 318.3 216.5 304.2` (the line through the via centre, square to the diagonal): ring edge to
trace edge **4.86 raw**, so ~5.26 design: on the photo the original keeps 5 mil here. The track is on its
centreline: diagonal axis measured x-y -92.52 / -92.73 (drawn -92.6), width 6.8-7.4 raw. The drawn gap is
smaller (4.93) because of the via, not the track: `circle B.Cu 202.4 318.3` fits the B.Cu ring at
(202.19, 318.58), r 8.53, i.e. 0.35 mil farther from the trace than the drawn via centre (the drill fits at
(203.1, 318.1): ring and drill are not concentric). Suggested (optional, within the 0.2-mil rule): move the
diagonal 0.1 mil away from the via, corners (209.15, 301.75) -> (209.29, 301.75) and (219.3, 311.9) ->
(219.3, 311.76) (x-y -92.46); drawn gap becomes 5.03.

## Notes (all ok)

**5. VSSA path TBM019 / TBM020 (C12.1 to VU080): ok.** Real jogs confirmed: the diagonal from (209.15, 301.75)
measures x-y -92.5 / -92.7 / -93.1 and the next one x-y -97.3 / -97.3 / -97.5 / -97.4 (cuts at 135 deg), with the
short vertical between them at x 219.2-219.4 (cuts at 0 deg, y 313.5-315.2); drawn -92.6 / -97.4 / x 219.3. The
horizontal run reads y 301.6-302.1 (`width --len 10`, 6 spots, drawn 301.75); vertical into VU080 x 233.7-233.8
(drawn 233.9). Width over 11 spots 6.71-7.35 raw, mean 7.01, design 6.61: drawn 6.6 fits. Link R26.2-C12.1:
narrowest 6.98-7.00 raw at x 122-125 (`edges`, vertical), 8.2 at the ends (flare), centre y 302.3-302.6 (drawn
~302.54).

**6. VDDA link R25.2-C12.2 (TBM021, w 6.2) vs the rest of VDDA (TBM022, w 8.5): ok, with a remark.**
`edges` vertical at x 120 / 122 / 123.5 / 125 / 127: 7.73 / 6.65 / 6.38 / 6.88 / 7.74 raw (necked: narrowest in
the middle, flaring to both lands), mean of the middle three 6.64 raw = 6.2 design, as drawn; centre y
341.4-341.7 (drawn ~341.77). TBM022 reads 9.07-9.16 raw on its straight run (8.7 design), wide is right. Remark:
the two mirror-image C12 links read nearly alike (VSSA 7.0 raw, VDDA 6.4-6.9 raw); 6.2 vs 6.6 is near the noise,
so one shared width would also fit the photo. Not visible at 1x; no change needed.

**7. Off-45 segments (centre-to-centre links between two lands): ok.** draw.py will list these; each is a
single segment between two named centres that are not exactly aligned, and none is shifted from its measured
axis by more than ~0.5 mil:
TBM015 USB0_RREF VU072-R22.1 0.79 deg (photo trace vertical at x 359.5-359.7, 2.9-3.0 raw at the waist; drawn
359.6 -> 359.18); TBM026 +2V8 U5.8-VU055 1.55 deg (neck narrowest 9.46 raw, design 9.1 = wide; centre y
249.9-250.2 vs drawn 249.7-249.8); TBM027 GND VU068-R26.1 0.64 deg (very short link, 4.6-mil gap, narrowest
11.0 raw -> wide, centre 302.33 vs drawn 302.41); TBM021 0.45 deg; TBM025 0.51 deg; TBM023 VDD VU075-R25.1
0.25 deg (9.0-9.6 raw = wide, centre y 341.4-341.5 vs drawn ~341.74); TBM004 DBGEN 0.18 deg (x 582.8-583.1);
TBS004 / TBM024 0.15 deg; TBM019 0.05 deg.

**8. Pad-to-pad links R19-C23 and small steady offsets: ok.** BUCK_FB R19.1-C23.1 (TBS004): narrowest 9.08-9.49
raw at y 488-490 (`edges`, horizontal) = wide; photo centre x 200.53-200.77 vs drawn ~200.28, i.e. 0.3-0.5 right,
because the drawn link joins the two pad centres (200.335 / 200.235); within the end rule. VDD R19.2-C23.2
(TBM024): narrowest 9.31 raw = wide, centre 239.69-239.85 (drawn 239.65). J3_18 run at y 518 (TBM016/3, 20 cuts):
offsets drift from -0.4 at x ~455 to +0.5 at x ~310 (photo centre 518.4 -> 517.5); TDI at y 287.4 and J3_22 at
y 471 show the same slight tilt, so it is in the photo, and the drawn horizontals sit on the mean. J3_18 neck below
R4.2: photo x 470.5-470.7 vs drawn 470.31 (7-mil neck, drawn at the pad centre).

## Checked and found right

Path (perpendicular cuts every ~8 mil on every segment, 4 mil clear of corners and ~11 mil clear of land
centres; offsets all within 0.5 except the single cuts that fall on flares / junctions, re-checked by hand):
RESET_N TBM001/3-19 (incl. the T to C19.1, TBM002, and the 1.3-mil jog at the R3.6 junction: above x 597.9-598.1,
below x 596.6-596.8, both as drawn), TBM003; TMS_SWDIO TBM005, TBM018; TCK_SWCLK TBM006; VDD TBM007-010 (R3 VDD
links read 3.1 raw, centre x 559.25-559.3, drawn 558.98); CLK0 TBM011; TDO_SWO TBM012; TDI TBM013 (end inside
VL016's ring on its axis, x-y 100.4-100.9: right for B.Cu); VBUS TBM014; J3_18 TBM016; SPIFI_CS TBM017/2 (x+y
552.5); P2_2 TBN008/8 (x+y 615.3-615.7); J3_22 TBS016; BUCK_FB TBS005 (x+y 694.1-694.8, 9.1-9.8 raw); VSSA, VDDA,
VDD / GND links as above. Corners: every 45-degree diagonal's own x+y / x-y measured within 0.3 of the drawing,
so the bends sit where the photo's are.

Width: all `w: 3` tracks read 2.6-3.9 raw on straight runs (local 4.4-5.6 only at via / pad flares and junctions);
wide and own-width tracks as in notes 5-8.

Ends and joins: every track ends in the land or via the photo shows it entering; the two branches (TBM002 on the
RESET_N trunk at (280.77, 267), TBM003 at (596.7, 328.89)) end on the trunk's centreline.

## Undrawn pours / areas / islands (for the zones step)

Seen on the photo, not drawn (as expected). Connections by eye at zoom 8-16; "unsure" where not clear.

- **Left GND pour** (x ~18-280, y 250-520, around R25 / R26 / C12, H1, R19 / C23): VU068 (thermal, plus the
  drawn link to R26.1), R26.1 (in a dark frame; joined through the VU068 link, own spokes unsure), VL001
  (thermal), VL009 (spokes), H1.1 (dark ring with one spoke at the top, ~(96, 405)), VL013 (thermal), VU057 (spoke
  at its bottom, ~(174, 265)), VL002 (thermal), VU078 (joined at its bottom, unsure), VU063 (solid neck at its
  bottom, ~(265, 297)), C19.2 (four spokes), VL014 (joined). A long GND finger runs at y ~310-327 from x ~85 to
  ~190 (between the VSSA and VDDA rows).
- **Middle GND pour** (x ~285-445, y ~295-470, around C19.2 / R22, both sides of VBUS): VL012 (thermal), VU081
  (thermal), R22.2 (thermal frame), VU073 (neck to the left, ~(446, 319)); and the strip at y ~478-488 between
  J3_22 and the J3 via row (VL020-VL023 sit in its dark clearance).
- **Lower-right pour** (x ~475-640, y ~450-520, around R4 and VL019): VL019 (thermal).
- Vias with only a ring on B.Cu (dark all round): VU071 (GND), VU059 (GND), VU070 / VU077 (GND, no pour on the
  right side), VU060 / VU064 / VU069 (VDD), VL010, VL005, VL008, VL003, VU082, VU083, VL011, VL015, VL025,
  VL020-VL023.
- No broad odd-shaped land-to-via necks in this box besides the short links drawn as tracks (VU068-R26.1,
  U5.8-VU055).
