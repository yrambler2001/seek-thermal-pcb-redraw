# Board B, step 5 -- F.Cu tracks, east box: review 1 (reviewer `re`)

Box x 900-1384, y 0-473 (mil): J2, J6, the USB pair (USB_DM_CONN / USB_DP_CONN), USB0_ID, VBUS and USB_GND_CONN
links, and the parts of the via-to-via traces TDI / TMS_SWDIO / RESET_N that lie in the box. Frozen build `rv5f`
(photos and drawing only). Units mil; design width = raw + (-0.2), design gap = raw + 0.2.

## Summary

| class | count |
|---|---|
| wrong | 2 (small: the 45-degree jogs where the USB pair enters J2.2 / J2.3) |
| doubtful | 0 |
| ok (with a note) | 4 |

All 15 tracks in the box (TFE001-TFE015, 84 segments) follow the photo's centreline within noise
(312 perpendicular cuts, almost all within +-0.25 mil), every class is right, every end is right, `trackcheck`
shows no EXTRA JOIN and no loose copper. Nothing is missing and nothing is extra. The only position errors are three
short jogs (5-8 mil long) beside the J2 lands.

## Wrong

### W1 -- the USB pair's jogs above J2.2 and J2.3 sit ~1.6 mil too low (TFE002, TFE005)

Place: (932-952, 169-177), F.Cu, between the top ends of J2.2 / J2.3 and the pair's verticals x 937.6 / 946.65.
Crop: `work/B/views/re/j2top_marks.png` (marks a-d = the proposed corner points), `j2top_ov.png`, `j2top_bare.png`.

- Photo: both traces leave their vertical at y ~169.4 and run at 45 degrees into the land tops (land top y ~177).
  - DM (TFE002/2, drawn diagonal x+y = 1109.12): `measure.py B cut F.Cu --angle 45 --len 4` at five points along the
    diagonal: x+y 1106.67 / 1106.68 / 1107.10 / 1107.11 (widths 3.9-4.4, clean trace; the fifth cut is in the land
    flare); horizontal cuts `cut --angle 0` at y 171 / 172 / 174: centres 935.60 / 934.60 / 933.22 (x+y 1106.6 /
    1106.6 / 1107.2). Mean x+y = 1106.9: the drawn diagonal is 2.2 off in x+y = **1.56 mil** perpendicular. The
    vertical reads x 937.38-937.74 (y 160-168), so the photo's bend is at y = 1106.9 - 937.6 = 169.3-169.4 (drawn
    171.515).
  - DP (TFE005/2, drawn x-y = 774.88): `cut --angle -45 --len 4` along the diagonal: x-y 777.55 / 777.31 / 777.06 /
    776.67 (widths 3.7-4.8); horizontal cuts y 171 / 172 / 174: x-y 777.41 / 777.31 / 776.92. Mean x-y = 777.2: the
    drawn diagonal is 2.3 off = **1.6 mil** perpendicular; the photo's bend is at y = 946.65 - 777.2 = 169.45 (drawn
    171.77).
- Drawing: TFE002 corners (937.6, 171.515) - (932.155, 176.96); TFE005 corners (946.65, 171.77) - (951.84, 176.96).
- **Change:**
  - TFE002: replace (937.6, 171.515) by **(937.6, 169.4)** and (932.155, 176.96) by **(932.155, 174.845)** (exact
    45: 5.445 / 5.445). The stub down to J2.2's centre and the rest of the path stay.
  - TFE005: replace (946.65, 171.77) by **(946.65, 169.45)** and (951.84, 176.96) by **(951.84, 174.64)** (exact 45:
    5.19 / 5.19).
  - No clearance change (the two diagonals diverge; the verticals stay at 9.05 centre to centre).

### W2 -- the DP jog below J2.3 sits ~0.9 mil too high (TFE006/2)

Place: (946-952, 213-220), between J2.3's bottom (y ~213) and the DP vertical x 946.83. Crop
`work/B/views/re/j2bot_marks.png` (marks e, f).

- Photo: `cut --angle 45 --len 4` along the diagonal: x+y 1166.25 / 1166.39 / 1166.64 (widths 4.0-4.2; two more
  cuts nearer the land read 1164.2-1164.3 at width 6.8 = land flare); horizontal cuts y 216-219: x+y 1166.25 /
  1166.44 / 1166.67 / 1166.98. Mean of the clean cuts x+y = 1166.4 vs drawn 1165.14: **0.9 mil** perpendicular
  (0.8-1.06 per cut). The DP vertical reaches x 946.8-947.0 only at y ~221-223.
- Drawing: TFE006 corners (951.84, 213.3) - (946.83, 218.31).
- **Change:** TFE006: (951.84, 213.3) -> **(951.84, 214.56)**, (946.83, 218.31) -> **(946.83, 219.57)** (exact 45:
  5.01 / 5.01).
- The DM twin below J2.2 (TFE003/2, drawn x-y 718.855) reads x-y 718.03 / 717.97 / 718.36 (`cut --angle -45`;
  the cut at the land flare 718.77): 0.53 mil, at the noise limit: **ok**. If the fixer moves it with W2 for symmetry:
  (932.155, 213.3) -> (932.155, 214.05), (938.2, 219.345) -> (938.2, 220.095) (6.045 / 6.045); not required.

## OK, with a note

1. **DM beside J2 reads narrower** (TFE003/3, x 938.2, y 219-273): `width F.Cu --angle 0 --len 10` (and the same with
   `--thr 158`) at y 230 / 240 / 250 / 260: raw 3.71 / 3.98 / 3.83 / 4.02 (design ~3.7), while DP alongside (x 946.83)
   reads 4.06 / 4.18 / 4.40 / 4.21 and DM elsewhere 4.1-4.8. No visible step, no neck shape; one trace of the pair
   only; within ~0.35 of its neighbours. Thin 4.33 kept (the USB pair is thin by the class table). Centreline right
   (offsets -0.12..+0.13, 6 cuts).
2. **The USB pair's clearance items** (provisional 5-mil rule): the photo's pair gap is below 5 mil all along; the
   drawn centrelines sit on the photo (pitch 8.6-9.15 centre to centre), so the drawn gap = pitch - 4.33 and differs
   from the photo's only by the photo's local width scatter. Measured photo gaps (`width F.Cu --dark --len 6`, across
   the gap):

   | place | drawn gap | photo raw | photo design |
   |---|---|---|---|
   | verticals beside J2, x 938.2 / 946.83, y 225-270 (7 cuts) | 4.30 | 4.43-4.96 (median 4.56) | 4.63-5.16 (4.76) |
   | diagonals TFE003/12 - TFE006/12, (1225-1265, 325-365) (5 cuts) | 4.40 | 3.78-4.25 | **3.98-4.45** (tightest on the photo; the traces read 4.4-4.7 design there) |
   | diagonals TFE003/6 - TFE006/6, (1044-1063, 331-349) (4) | 4.38 | 4.62-4.68 | 4.82-4.88 |
   | diagonals TFE002/6 - TFE005/6, (1064-1068, 146-150) (2) | 4.41 | 4.46-4.53 | 4.66-4.73 |
   | horizontals y 134.33 / 143.11, x 980-1040 (4) | 4.45 | 4.34-4.64 | 4.54-4.84 |
   | diagonals TFE002/4 - TFE005/4, (947-951, 144-148) (2) | 4.47 | 4.27-4.39 | 4.47-4.59 |
   | diagonals TFE003/4 - TFE006/4, (953-984, 282-312) (4) | 4.48 | 4.69-4.85 | 4.89-5.05 |
   | horizontals y 316.0 / 324.82, x 1000-1030 (3) | 4.49 | 4.67-4.83 | 4.87-5.03 |
   | horizontals y 406.33 / 415.18, x 1100-1180 (3) | 4.52 | 4.30-4.57 | 4.50-4.77 |
   | verticals x 1067.56 / 1076.46 (2) | 4.57 | 4.64-4.78 | 4.84-4.98 |
   | verticals x 1069.2 / 1078.2 (2) | 4.67 | 4.67-4.92 | 4.87-5.12 |
   | verticals x 1269.12 / 1278.17 (3) | 4.72 | 4.34-4.65 | 4.54-4.85 |

   The original's pair gap is ~0.1-0.12 mm (step 8). No change.
3. **USB vias VE033 / VE034**: the DP trunk (x 1211.9) and the DM trunk (x 1221.05) pass over the right / left part of
   their via rings, with stubs TFE007 / TFE004 to the centres. Photo: DP above / below the ring at x 1211.9-1212.06
   (y 372-376, 401), DM at 1220.9-1221.1 (y 376-380, 406) (`cut --angle 0`); the cuts through the rings read the
   ring flare (offsets 2-3.5, widths 8-10) as expected. The photo's gap between them ~5.0 raw at y ~375. Right.
4. **TFE011 (VE008 - J6.1, mid 7.48)**: the drawn axis y 133.91; the neck's narrowest part (x 1140-1144) reads centre
   134.11-134.37, raw 8.16-8.28 (design 7.96-8.08: mid) (`cut --angle 90 --len 9`, 10 cuts x 1128-1146; nearer the
   ring the flare pulls the centre down to 135-136.5). Within 0.25-0.45 of the drawn axis where it is not flare: ok.

## Checked and right

Perpendicular cuts (`measure.py B cut F.Cu --angle <normal> --len 8`, batched at points spaced ~8 mil along every
drawn segment, 3 mil clear of its ends; plus the targeted cuts above). Offsets = photo centre - drawn centre.

| track | net | what | cuts | result |
|---|---|---|---|---|
| TFE002 | USB_DM_CONN | J2.2 up, y 134.33, down x 1078.2, to VE015 | 30 | -0.14..+0.09 except W1 |
| TFE003 | USB_DM_CONN | J2.2 down, x 938.2, y 324.82, x 1067.56, y 415.18, x 1221.05, x 1278.17, to J6.2 | 83 | -0.16..+0.25 (ring / land flares excluded); W2 note |
| TFE004 | USB_DM_CONN | VE034 stub | -- | inside the ring, ok |
| TFE005 | USB_DP_CONN | J2.3 up, y 143.11, x 1069.2, to VE017 | 26 | -0.13..+0.19 except W1 |
| TFE006 | USB_DP_CONN | J2.3 down, x 946.83, y 316.0, x 1076.46, y 406.33, x 1211.9, x 1269.12, to J6.3 | 81 | -0.17..+0.23 except W2 |
| TFE007 | USB_DP_CONN | VE033 stub | 1 | inside the ring, ok |
| TFE008 | USB0_ID | J2.4 down, diagonal, y 272.08 to VE023 | 25 | -0.12..+0.26 (ring flare at x > 1112 excluded) |
| TFE009 | USB0_ID | VE023 - J6.4 | 7 | the thin part x 1139-1145 at y 281.17-281.59 (drawn 281.55), raw 4.27-4.66 |
| TFE001 | VBUS | J2.1 - VCE013, mid 7.48 | 3 + 6 | centre 912.33-912.57 (drawn 912.47); narrowest raw 7.86 (design 7.66): mid |
| TFE010 | USB_GND_CONN | J2.5 - VCE014, mid 7.48 | 3 + 6 | centre 991.26-991.40 (drawn 991.3); narrowest raw 7.94 (7.74): mid |
| TFE011 | VBUS | VE008 - J6.1, mid 7.48 | 8 + 10 | see note 4 |
| TFE012 | USB_GND_CONN | VE028 - J6.5, wide 9.84 | 2 + 8 | centre 1218.45-1218.82 (y 315-318; drawn 1218.7); narrowest raw 10.40 (10.2): wide, as the brief |
| TFE013 (x >= 900) | TDI | y 384.9 into VCE030 | 9 | -0.25..-0.05 (photo y ~384.7: noise) |
| TFE014 | TMS_SWDIO | VCE021 - VCE036 | 17 | -0.15..+0.21 |
| TFE015 | RESET_N | VCE023 - VE030 | 17 | -0.22..+0.12 |

- **Widths**: every signal trace reads raw 3.7-4.9 (design 3.5-4.7): thin 4.33 right (USB pair west part ~3.9-4.2
  design, east part 4.2-4.7; ID 3.9-4.9; TDI / TMS / RESET_N 3.8-4.4). The four links: mid / mid / mid / wide as
  measured above. No trace is clearly wider or narrower along its run (note 1).
- **Corners**: every segment is exactly 0 / 45 / 90 (TFE011/2, TFE009/2, TFE003/17 differ by 0.003-0.005 over 40-60
  mil: rounding); every corner lies on the intersection of two measured centrelines except W1 / W2. The short
  segments (TFE008/3-4, TFE006/8, /10, TFE002/8-10, TFE005/8-10) read -0.03..+0.19.
- **Ends**: J2.1-J2.5 and J6.1-J6.5 entered from the sides the photo shows (J2.2 / J2.3 top and bottom, J2.1 / J2.4 /
  J2.5 bottom, J6.1 / J6.4 / J6.5 left or top-right, J6.2 / J6.3 at their right ends' corners); VE015 / VE017 at 45
  degrees from the lower-left / upper-left; VE023 by the ID run on its axis 2.4 off centre (inside the ring, as the
  "Ends" rule); VCE013 / VCE014 / VE008 / VE028 / VCE021 / VCE023 / VCE030 / VCE036 / VE030 at their centres.
- **trackcheck** (`trackcheck.py B F.Cu --work rv5f --box 900 0 1384 473`): 10 groups joined, g17 open (the big ring
  pour: only U5.4 - VCE032 drawn; VE001 / 005 / 010-014 / 018 / 021 / 022 / 035 / 036 and the others are pour members,
  zones step), g38 not drawn yet (VCE016 + VE031: a pour strip, see below), **0 EXTRA JOIN, 0 loose**. The photo
  supports all of it.
- **Completeness**: tiles of 112 x 112 at zoom 7 over x 899-1311, y 99-481 (16 tiles), the top band y 0-110 and the
  right column x 1290-1384 at zoom 3.5, plus zoom 12-22 crops at J2, VE033 / VE034, VE023, J6.1, J6.2 / J6.3,
  VE020, VE029, VCE015. No plain trace on the photo is undrawn and every drawn track has copper under it. Vias alone
  on F.Cu (dark all round, no trace): VE002, VE003, VE004, VE006, VE007, VE009, VE016, VE019, VE024-VE027, VE032,
  VCE026; FID3 and H2 / H3 / J2.MP no net, isolated.

## Undrawn pours / areas / islands seen (for the zones step)

1. **Big ring pour (GND, g17)**: the top band (x ~905-1235, y ~25-130; VE005 three spokes, VE001 solid / partial
   spokes), around H2 and down the right side (x ~1285-1360; VE010, VE012 / VE013, VE021 / VE022 with spokes), along
   the bottom edge (y ~418-442, x ~950-1260; VE035 spokes, VE036 solid), the region inside the USB loop (x ~1000-1065,
   y ~150-265; VE011 three spokes, J2.MP in its own clearance) joined under VE017 to the region x ~1080-1145, y
   ~100-265 (VE014 spokes, VE018; the N2 hairline at (1114.4, 239.8) there), and the region right of the pair's east
   verticals (x ~1225-1300, y ~360-430) around H3.
2. **g38 (GND, VCE016 + VE031)**: a strip from VCE016 (964.2, 249.2) down between the DP diagonal and the ID run, the
   band y ~277-292 between the ID run and the VDD vias VE024-VE027 (x ~1000-1140), down x ~1080-1140 (y ~300-360)
   and the area x ~1080-1200, y ~355-400 with VE031 (spokes).
3. **VE020 island (GND, alone)**: x ~1243-1262, y ~220-345 inside the pair's east loop, joined only to VE020
   (1239.4, 259.9) by one east spoke (relief lobes above and below).
4. **VE029 island (GND, alone)**: x ~958-1010, y ~328-360 between the DM run (y 324.8) and RESET_N (y 366.3), joined
   to VE029 (1016.6, 340.0) by a neck on its west side (x ~1003-1010, y ~336-344).
5. **VCE015 piece (GND)**: x ~900-935, y ~257-290 (continues west of x 900, not checked there), joined to VCE015
   (914.6, 249.4) by a wide neck at its south side; clear of VCE021.
6. The J6 field (x ~1140-1235, y ~110-355) is bare laminate around the lands: no copper.
