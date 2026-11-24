# Board D, step 5: B.Cu tracks, north area (U5 and its traces, the top row of small parts, the pour islands) -- independent review (reviewer rcn, 2026-11-24)

Shared build only (`items.py`, `view.py`, `measure.py`, `trackcheck.py`; no `--work`, no `draw.py`). I did not open
the track decision files, the drafters' reports or the netlist readings. Box: x 198-645, y 0-310. Units mil; B.Cu
offset 0, so raw = design for widths and gaps. "Offset" = photo centre minus drawn centre, measured across the track
(`measure.py D cut B.Cu X Y --angle A --len 6..16`, Otsu threshold of the surroundings, levels ~78 / ~230). For the
path check I batched the same `cut` profile (same code, +-8 mil) at points I chose every 2 mil along every drawn
segment, skipping the parts inside lands and via rings (1002 cuts), plus ~250 single cuts at bends, ends, necks and
gaps. Directions from an object's centre: 0 = E (+x), 90 = S (+y, down), -90 = N, 180 = W.

Drawn in the box (B.Cu): 72 segments of 17 tracks: TBN001-TBN016 (TBN009 / TBN010 / TBN011 / TBN012 / TBN013 run in
from the west), and the parts of TBM001 (RESET_N), TBM005 (DBGEN) and TBM014 (J3_19) that lie above y 310.

## Verdict

| question | result |
|---|---|
| missing plain traces | **none** |
| extra copper (drawn track over bare laminate) | **none** (every cut found the copper plateau within 0.6 mil, except the two bends below) |
| centrelines | within noise everywhere (per-segment medians -0.1..+0.25; single cuts <= 0.56 at flares, a notch and one land exit) **except two RESET_N bends beside VU059** (W1, W2: 2.4-2.5 mil off over 5-8 mil) |
| widths | every class right: thin runs raw 2.5-4.4 (medians 2.6-3.7), the six land-to-via links solid 9.2-15 at the narrowest (wide) |
| corners / angles | exact 0 / 45 / 90 where the photo bends so; the only off-45 segments are the six land-to-via links (on the neck axis) |
| ends / joins | every end in the pad / via the photo shows; `trackcheck.py D B.Cu --box 198 0 645 310`: 19 groups joined, 1 open (g01, the GND pour), 2 not drawn yet (g20, g21: the pour islands), **0 EXTRA JOIN, 0 loose** |
| (a) six wide links | **solid links, wide class right, on the neck axis** (offsets -0.24..+0.36) |
| (b) C25.2-VU003 | **no waist / no link**: the ring overlaps the land's bottom-left corner; nothing to draw |
| (c) jog at x ~249 / dip under VU028 | **both real copper** (neighbouring traces do not step; VU028's ring sits where drawn) |
| (d) long run y ~111 | **straight is right** (175 cuts, -0.37..+0.45; drift < 0.35 over 345 mil) |
| (e) neck to VU061, fingers at x 210 / 247 / 282 | all **pour** (slivers between other-net clearances), report only |
| (f) trace under U5.1 | the trace is on its centreline; the photo gap 3.5-3.9 (drawn 4.44) because U5.1's bottom edge reads 0.5-1.0 lower than drawn: step 8, not the track |

Findings: **2 wrong** (W1, W2, both on RESET_N round VU059), **0 doubtful**, the rest **ok** (O1-O9 below, plus the
tables).

## Findings

### W1 (wrong) -- RESET_N S-bend west of VU059, corner (220.44, 281.10): the photo trace bulges 2.4 mil east

- Place: B.Cu, x 219-224, y 281-289 (track TBM001, segments /3 -> /4).
- Photo: the diagonal from VU041 (x-y = -60.66 drawn) runs on past the drawn corner to ~(222.5, 283.2), the trace
  then stands near x 222.6-222.9 for y 284-286 and swings back SW to the vertical at x 220.4 by y ~289; it follows
  the round of VU059 (radial cuts from VU059 at 200-225 deg: trace inner edge 12.6-12.97 from the via centre, i.e.
  concentric, gap 5.2-5.6 to the photo ring). Bare-photo crop at zoom 20 shows it clearly.
- Measured (`measure.py D cut B.Cu 220 Y --angle 0 --len 10` and the 2-mil batch; trace centre x):
  y 281 220.17, 282 221.17, 283 222.10, 284 ~222.6, 285 **222.89**, 286 222.37, 287 221.97, 288 221.35, 289 220.73,
  290 220.49, 291-299 220.14-220.44. Diagonal part x-y: -60.53 (y 278) .. -60.91 (y 283). Widths 3.3-4.4 (the bend).
- Drawing: corner (220.44, 281.10), then vertical x 220.44: offsets -0.64 (y 288.3), -1.61 (286.8), **-2.43
  (285.2)**, -2.05 (283.6).
- Suggested: replace the corner by `[222.70, 283.36]` (on the diagonal's axis, x-y = -60.66), `[222.70, 286.40]`,
  `[220.44, 288.66]`, then on down x 220.44 as drawn. Check against the photo: y 286 -0.33, 287 +0.03, 288 +0.35,
  289 +0.29. Drawn gap to VU059's ring then 4.3-4.5 (photo 5.2-5.6: the ring reads 0.6-0.8 small on that side).

### W2 (wrong) -- RESET_N hump at x 238-252 before it steps down to y 311.35

- Place: B.Cu, x 238-253, y 303-312 (TBM001/6 -> /7 -> /8, below VU059 / U5.1).
- Photo: the trace does not stay at y 308.15 up to x 248: from x ~239 both edges rise (top 306.3 -> 303.3, bottom
  309.8 -> 308.0) to an apex at x ~244, then the trace falls at ~38 deg to y ~310.5 at x 250 and flattens to ~310.9
  by x 252. Real copper (both edges move, constant width across the trace; neighbouring VU059, the SDA trace at
  y 303.6 and the TMS diagonal show no shift, so no seam). Zoom-20 bare crop.
- Measured (vertical cuts `measure.py D cut B.Cu X 308 --angle 90 --len 5`; centre / width):
  x 239 308.05 / 3.55, 240 307.67 / 3.71, 241 306.86, 242 306.35, 243 305.87, **244 305.64 / 4.73**, 245 305.99,
  246 306.86, 247 307.77, 248 308.67, 249 309.45, 250 310.26, 251 310.53, 252 310.86, 253 310.90.
  (Vertical cuts across a slanted run read wider: 3.5 / cos 27-38 deg = 3.9-4.5, as measured.)
- Drawing: horizontal y 308.15 to (247.95, 308.15), 45-deg down to (251.15, 311.35): offsets -0.73 (x 240.6),
  -1.94 (242.2), **-2.50 (243.8)**, -1.81 (245.4); the 45-deg leg is 0.5-0.8 below the photo too.
- Suggested: TBM001/6 to `[238.6, 308.15]`, then `[244.0, 305.55]`, then `[251.5, 311.35]` joining TBM001/8
  (drops TBM001/7). Two off-45 segments (25.7 / 37.7 deg) because the photo clearly shows those slopes; checked:
  x 240 -0.20, 242 +0.16, 243 +0.16, 245 +0.41, 247 +0.10, 249 -0.03, 250 -0.07, 251 +0.43. If exact 45-deg
  segments are preferred, `[240.6, 308.15]`, `[242.85, 305.90]`, `[244.4, 305.90]`, `[249.85, 311.35]` keeps the
  rise within 0.3 but the fall 0.5-1.1 below the photo. (TBM001/8 itself reads 310.86-310.90 at x 252-253, 0.45 above
  its drawn 311.35: the mid area's reviewer will see it.) New gaps: the apex lies 14.6 from VU059's centre (drawn gap
  to the ring 5.0; photo 5.3 along 50 deg from VU059); the closest approach to VU059 stays the existing 3.89 at the
  TBM001/5-/6 bend; U5.1 stays 19 away, the SDA trace TBN015/1-2 > 7 (edge to edge).

### O1 (ok) -- (a) the six wide land-to-via links: solid, wide, on the neck axis

Cut across the waist between land and ring (`measure.py D cut B.Cu X Y --angle A --len 16`; A across the link):

| link (track) | angle off 45 | narrowest photo width at the waist | photo centre vs drawn axis | class |
|---|---|---|---|---|
| C24.2-VU004 (TBN001) | 0.8 | 14.9-15.2 (y 92-93) | +0.14 / +0.20 | wide right |
| R9.1-VU005 (TBN002) | 6.5 | 15.1-15.3 (y 93-94) | 0.0 / -0.24 | wide right |
| R9.2-VU006 (TBN003) | 6.0 | 15.1 (y 93) | +0.26 | wide right |
| C25.1-VU007 (TBN005) | 17.3 | 10.9-11.9 (4 cuts at -27.7 deg) | +0.12..+0.36 | wide right |
| R8.1-VU008 (TBN006) | 9.0 | 14.8-15.0 (y 92.5-93.5) | +0.11 / +0.28 | wide right |
| U5.8-VU064 (TBN016) | 7.2 | **9.2-10.0** (x 516-520.5, at 97.2 deg) | -0.17..+0.27 | wide right |

The four vertical ones are really land and ring overlapping (land bottom 91.0-92.4, ring top 88.8-89.4): the waist
is the flare between them; the drawn track lies wholly inside land + ring. U5.8-VU064 is a real neck (9.23 at its
narrowest, as the survey's 9.2), drawn 9.4: overhangs the photo by < 0.1 per side, noise.

### O2 (ok) -- (b) C25.2-VU003: no link to draw

VU003's ring overlaps C25.2's bottom-left corner (via centre 1.7 below the land's bottom edge and 3.8 inside its left
edge). Vertical cuts (`... cut B.Cu X 88 --angle 90 --len 14`): copper ends at 91.0 at x 390 (land), 96.1 at x 388,
98.55 at x 386 (ring: drawn 95.8 / 98.35); horizontal cuts at y 91-95 show only the ring around the drill. A small
fillet where the ring meets the land's bottom edge (x ~388.5, y ~90.5), no waist, no neck. Land + ring are one piece
on the photo and in the drawing; the pair is isolated from the pours by dark all round (see the pour list).

### O3 (ok) -- (c) the 3.4-mil jog in SPIFI_SIO2 (VU033 -> U5.3) at x ~249 is real copper

Vertical cuts every 1-4 mil (`cut B.Cu X 186.6 --angle 90 --len 8`): the trace centre is 184.6-185.0 for x 232-246,
185.3 (247), 185.8 (248), 186.5 (249), 187.2 (250), 187.9 (251), 188.1-188.4 for x 252-262: a 45-deg step of ~3.4
between x 246.5 and 252. Drawn 184.9 -> 45 deg (247.85..251.27) -> 188.32: within 0.3. At the same x the SIO3 trace
reads 153.2-153.5 and the MISO trace 214.3-214.6 (no step): not a seam.

### O4 (ok) -- (c) the 1.2-mil dip in SPIFI_SIO3 under VU028 is real copper

Vertical cuts (`cut B.Cu X 184 --angle 90 --len 14`): centre 182.84-183.15 for x 395-413, 184.1-184.5 for x 416-427,
183.15-183.4 for x 429-432 (drawn 183.05 / 184.26 / 183.05). The trace steps down under VU028 to keep its gap to the
ring. VU028's ring fits at (421.89, 170.24), r 7.66 (`circle B.Cu 422 170.4`): 0.2 from the drawn centre, so the
photo is not shifted there. Zoom-14 crop shows both steps.

### O5 (ok) -- (d) the long TMS_SWDIO run at y ~111.2 (VU012 -> VU066) is straight

175 cuts along TBN009/2 (x 198-547): offsets -0.37..+0.45, median +0.03; a linear fit gives y 111.37 at x 200 and
111.04 at x 545 (0.33 over 345 mil, inside noise). The parallel SCK run at y 119.0 reads 119.01-119.04 (fit). No
step, no bow. Width 2.7-3.9 (median 3.3): thin.

### O6 (ok, pour -- report only) -- (e) the neck down to VU061 and the three fingers from the top band

- Neck x ~339.5-341.4, y 222-275: horizontal cuts (`cut B.Cu 340.5 Y --angle 0 --len 8`) 3.42 (y 225), 2.88 (232),
  4.21 (240), 2.97 (255), 3.13 (262), 3.17 (268), 4.38 (272); a cross band at y ~243-250 (14.5 wide). Its edges follow
  the rounded-square anti-pads of VU043 / VU044 (above) and VU051 / VU052 (below): the web of the GND island left
  between other-net clearances, joining the island round VU045 / VU046 to VU061's area (VU061 solid in it). **Pour**,
  not a plain trace (no constant width, edges are clearance outlines). It carries VU061's connection: zones step,
  min_width <= ~2.8 so it stays.
- Fingers (`cut B.Cu X Y --angle 0 --len 7`, y 70-99):
  - x 210.3: 2.6-3.3 wide (3.25 / 3.26 / 3.06 at y 86 / 92 / 96), from the top band down to a strip at y ~100-103 that
    runs west under C24.1; at y ~78-85 it widens (6.2) into a spoke into C24.1's right side (C24.1, GND, is joined to
    the pour by spokes: right, and on its west side outside the box).
  - x 247.2: 2.7-3.3 wide (2.87 / 2.83 / 3.33 / 2.93 / 2.66), dead end at y ~97 between C24.2-VU004 and R9.1-VU005.
  - x 281.9: 2.5-3.6 wide, widening to 5.4 at its dead end y ~99 between R9.1 and R9.2.
  All three are the pour filling the space between the lands' clearances (each sits mid-way in the land-to-land gap);
  **pour**, zones step (min_width <= ~2.5 to keep them; only x 210.3 + the y ~101 strip touch a pad, C24.1).

### O7 (ok) -- (f) the I2C0_SDA trace under U5.1 (TBN015/3, y 303.6)

Vertical cuts at 9 x positions (`cut B.Cu X 300 --angle 90 --len 9`, and `--dark`): trace centre 303.53-303.99
(median 303.62, drawn 303.6), width 3.2-4.0; U5.1's bottom edge 297.67-298.40 (drawn 297.41: +0.26..+0.99, median
+0.67); photo gap 3.52-4.55, median 3.82 (drawn 4.44). `rect B.Cu 281.5 288.36 --hint 33.65,18.1`: U5.1 reads top
279.66 / bottom 298.09 (centre y 288.88, 18.43 tall) where U5.2 / U5.3 / U5.6 / U5.7 read within 0.2 of their drawn
centres: U5.1's land on the photo sits ~0.5 lower than drawn. The track is right; for step 8 (land / part).

### O8 (ok) -- RESET_N vertical / diagonal pair and the J3_8 stub out of R9.2

- TBN004/1 (J3_8, from R9.2 east at y 81.15 to the corner (316.75, 81.15)): the ~7 mil visible outside the land reads
  80.65-80.69 (x 312-314, `cut B.Cu X 81 --angle 90 --len 8`), 0.46-0.50 above the drawn line through R9.2's centre.
  At the noise limit and a run under ~10 mil aiming at the land's centre (DRAFTING "Ends"): no change.
- TBM005/3 (DBGEN diagonal) one cut -0.56 at (555.6, 277.9): a small notch in the trace's upper edge (zoom-10 bare
  crop), local; the diagonal's x-y reads 277.71-278.01 at its lower corner (drawn 277.71), the vertical 586.35-586.52
  (drawn 586.41).

### O9 (ok) -- everything else checked and right

Per track (2-mil batch, cuts outside lands / rings; offset range over all cuts, width = mean raw (range)):

| track | net | segments in box | cuts | offset range | width raw |
|---|---|---|---|---|---|
| TBN004 | J3_8 | 4 | 107 | -0.56..+0.47 (O8) | 3.07 (2.54-3.65) |
| TBN007 | J3_6 | 1 | 4 (+7 single) | -0.10..+0.04 | 2.98 (2.87-3.36) |
| TBN008 | J3_6 | 6 | 32 | -0.17..+0.37 | 3.17 (2.46-3.73) |
| TBN009 | TMS_SWDIO | 5 | 195 | -0.37..+0.45 | 3.31 (2.68-3.91) |
| TBN010 | SPIFI_SCK | 2 | 159 | -0.18..+0.35 | 3.40 (2.86-4.16) |
| TBN011 | SPIFI_SIO3 | 11 | 161 | -0.46..+0.25 | 3.31 (2.81-4.36) |
| TBN012 | SPIFI_SIO2 | 4 | 30 | -0.26..+0.22 | 3.31 (3.03-3.85) |
| TBN013 | SPIFI_MISO | 4 | 28 | -0.17..+0.23 | 3.27 (2.88-3.52) |
| TBN014 | SPIFI_CS | 1 | 2 (+4 single) | -0.16..+0.04 | 3.3-4.2 |
| TBN015 | I2C0_SDA | 6 | 53 | -0.30..+0.39 | 3.47 (2.95-4.23) |
| TBM001 | RESET_N | 16 | 165 | -0.37..+0.33 outside W1 / W2 | 3.39 (2.77-4.75) |
| TBM005 | DBGEN | 2 | 41 | -0.56..+0.44 (O8) | 3.48 (3.03-4.54) |
| TBM014 | J3_19 | 2 | 25 | -0.29..+0.22 | 3.39 (2.94-4.06) |
| six links | various | 6 | 21 single | see O1 | 9.2-15.3 |

- Widths: every plain trace is thin (raw medians 2.6-3.7; the J3_6 diagonal into VU002 and the J3_8 run at y 63 read
  the narrowest, 2.5-2.8, still thin); no trace changes class along its run; local wide readings (4.2-4.4) are bends,
  flares at lands / vias and the DBGEN notch.
- Ends: each end lies in the land / via the photo shows the trace entering: VU002, VU012, C3.1, C3.2, R8.2, R9.2,
  U5.1 (SPIFI_CS from the north at x 294.1; photo 293.94-294.14), U5.2, U5.3, U5.6, U5.7 (axis 5.5 off its centre:
  ends on the axis point nearest the centre, inside the land), VU023, VU033, VU034, VU041, VU050, VU051, VU055 (axis
  0.9 off: aimed at the centre), VU059, VU062, VU066 (just outside the box: axis 2.7 off, end inside the ring). Crops
  at zoom 10-14 of every end.
- Corners: every bend at the photo's bend (cuts within 1-3 mil of each corner), except W1 / W2.
- Completeness: tiles of 115 x 100 at zoom 7 over the whole box with the overlay, plus zoom 10-20 crops at every
  close spot: no undrawn plain trace, no drawn track without copper.
- `trackcheck.py D B.Cu --box 198 0 645 310`: 19 joined, g01 open in 30 pieces (pour, every listed piece is a pour
  member with no copper drawn yet), g20 / g21 not drawn yet (the two islands), 0 EXTRA JOIN, 0 loose.

## Lands and via rings beside the tracks (drawn gap under ~5.5)

Vias: cut through the via centre towards the closest point of the track (`cut B.Cu VX VY --angle DIR --len 16..24`);
"photo / drawn edge" = the ring's outer edge from the drawn centre; "shape" from radial cuts at DIR +-20 / +-40 / +-60
and the opposite side. Lands: cuts across the land edge at 7-10 positions (straight sides), or one cut along the
corner-to-track line (corners); for corners the column gives how far the photo corner lies inside the drawn one.

| object | net | direction | track | photo edge / drawn edge from centre | photo gap | drawn gap | shape |
|---|---|---|---|---|---|---|---|
| VU004 | VDD | 90 | TBN009/2 TMS | 7.74 / 7.91 | 5.04 | 4.87 | round as drawn (+-20: 7.97 / 7.78) |
| VU005 | P2_5 | 90 | TBN009/2 TMS | 7.19 / 7.91 | 4.78 | 4.47 | cut back flat ~0.7 (+-20: 7.69 / 7.50, +-40: 7.91 / 7.87) |
| VU006 | J3_8 | 90 | TBN009/2 TMS | 6.99 / 7.91 | 5.06 | 4.37 | cut back flat ~0.9 (+-20: 7.29 / 7.44) |
| VU007 | VDD | 90 | TBN009/2 TMS | 6.45 / 7.91 | 5.35 | 3.97 | cut back flat ~1.45 (+-20: 7.02 / 6.76, +-40: 7.37 / 7.38) |
| VU008 | P1_17 | 90 | TBN009/2 TMS | 7.25 / 7.91 | 5.15 | 4.67 | cut back flat ~0.65 (+-20: 7.68 / 7.52) |
| VU025 | I2C0_SCL | -45 | TBN011/3 SIO3 | 7.60 / 7.91 | 4.50 | 4.23 | reads ~0.3 small, round (+-20: 7.72 / 7.82) |
| VU026 | VDD | 90 | TBN011/6 SIO3 | 7.89 / 7.91 | 5.15 | 5.19 | round as drawn |
| VU027 | GND | 90 | TBN011/6 SIO3 | 7.90 / 7.91 | 5.05 | 5.09 | round as drawn |
| VU028 | J3_23 | 90 | TBN011/8 SIO3 | 7.10 / 7.91 | 5.11 | 4.20 | cut back flat ~0.8 (+-20: 7.48 / 7.55) |
| VU028 | J3_23 | 62 | TBN011/9-10 SIO3 | 7.48 / 7.91 | 5.77 | 4.73 | reads ~0.4 small |
| VU028 | J3_23 | 123 | TBN011/6-7 SIO3 | 7.36 / 7.91 | 6.07 | 5.47 | reads ~0.5 small |
| VU034 | SPIFI_MISO | -90 | TBN012/2 SIO2 | 8.14 / 7.91 | 5.40 | 5.44 | reads ~0.2-0.4 larger, round |
| VU048 | DBGEN | 0 | TBM001/2 RESET_N | 7.78 / 7.91 | 4.64 | 4.45 | round as drawn |
| VU048 | DBGEN | 135 | TBN009/5 TMS | 7.80 / 7.91 | 5.05 | 4.89 | round as drawn |
| VU059 | I2C0_SDA | 90 | TBM001/6 RESET_N | 6.99 / 7.91 | 5.11 | 3.89 | cut back 0.7-0.9 along the whole half facing RESET_N (-60..+90 from S: 6.95-7.34; N side 7.78) |
| VU059 | I2C0_SDA | 135 | TBM001/5 RESET_N | 7.09 / 7.91 | 4.99 | 4.19 | (same side) |
| VU059 | I2C0_SDA | 180 | TBM001/4 RESET_N | 7.13 / 7.91 | 4.89 | 4.20 | (same side) |
| VU061 | GND | 45 | TBM001/9 RESET_N | 7.79 / 7.91 | 5.02 | 4.98 | round as drawn |
| VU062 | J3_19 | -90 | TBM001/10 RESET_N | 6.95 / 7.91 | 5.02 | 4.04 | cut back ~1.0-1.3 over the N-NE quarter (-50 deg: 6.71) |
| VU062 | J3_19 | -45 | TBM001/11 RESET_N | 6.62 / 7.91 | 5.47 | 4.02 | (same) |
| VU063 | VDD | 90 | TBM001/12 RESET_N | 7.16 / 7.91 | 5.13 | 4.27 | cut back flat ~0.75 (+-20: 7.49 / 7.65) |
| VU064 | +2V8 | 90 | TBM001/16 RESET_N | 7.09 / 7.91 | 4.96 | 4.26 | cut back flat ~0.8 (+-20: 7.48 / 7.75) |
| VU064 | +2V8 | 128 | TBM001/14-15 RESET_N | 7.86 / 7.91 | 4.90 | 4.42 | round as drawn |
| VU073 | GND | 180 | TBM005/4 DBGEN | 7.66 / 7.91 | 4.69 | 4.43 | small flat ~0.4 (+-20: 8.12 / 8.15) |
| VL007 | GND | 180 | TBM005/4 DBGEN | 6.81 / 7.91 | 4.91 | 3.83 | cut back flat ~1.1 (+-20: 7.16 / 7.18) |
| VU071 | TDI | -135 | TBM014/2 J3_19 | 7.83 / 7.91 | 4.64 | 4.80 | round as drawn (DRC item, below the box) |
| VU068 | VDD | -90 | TBM001/8 RESET_N | 6.77 / 7.91 | 4.95 | 4.09 | cut back flat ~1.1 (just below the box) |
| VU067 | GND | -90 | TBM001/8 RESET_N | 7.59 / 7.91 | 5.04 | 4.79 | reads ~0.3 small (just below the box) |
| R8.1 top side | P1_17 | -90 | TBN004/3 J3_8 | 10.68 / 11.20 | 5.07 (4.60-5.72) | 4.51 | reads ~0.5 smaller along the whole side (rect: 19.4 x 26.2 incl. link) |
| R8.2 top side | J3_6 | -90 | TBN004/3 J3_8 | 10.80 / 11.20 | 5.14 (4.64-5.61) | 4.51 | reads ~0.4 smaller (rect 19.84 x 21.64 vs 19.8 x 22.4) |
| C3.2 bottom side | J3_8 | 90 | TBN008/5 J3_6 | 9.86 / 9.95 | 4.69 (4.49-4.71) | 4.60 | as drawn; ends rounded (-0.8 / -0.9 at x 521 / 539.5) |
| C3.2 bottom-left corner | J3_8 | 135 | TBN008/4 J3_6 | corner 1.0 inside | 5.36 | 4.19 | rounded corner |
| C3.2 bottom-right corner | J3_8 | 45 | TBN008/6 J3_6 | corner 1.3 inside | 7.33 | 5.46 | rounded corner |
| C3.2 left side | J3_8 | 180 | TBN008/3 J3_6 | 9.85 / 10.03 | 6.2-6.7 | 5.58 | as drawn (track reads a little narrow there) |
| U5.1 bottom side | SPIFI_CS | 90 | TBN015/3 SDA | 9.73 / 9.05 | 3.82 (3.52-4.55) | 4.44 | reads 0.5-1.0 larger: the land sits ~0.5 low on the photo (O7) |
| U5.1 bottom-left corner | SPIFI_CS | 135 | TBN015/2 SDA | corner 0.7 inside | 5.50 | 4.82 | rounded corner |
| U5.1 bottom-right corner | SPIFI_CS | 45 | TBN015/4 SDA | corner 0.3 inside | 5.25 | 4.94 | slightly rounded |
| U5.3 top-right corner | SPIFI_SIO2 | -45 | TBN011/5 SIO3 | corner 1.3 inside | 6.34 | 4.89 | rounded corner |
| U5.4 bottom-left corner | GND | 101 | TBN011/2-3 SIO3 | corner 2.5 inside | 7.25 | 4.30 | strongly rounded / chamfered (zoom-14 crop) |
| U5.8 bottom side | +2V8 | 90 | TBM001/14 RESET_N | 9.10 / 9.05 (middle x 494-506: 9.35-9.5) | 4.15 (3.50-4.98) | 4.27 | as drawn, ~0.3-0.4 larger in the middle, ends rounded |
| U5.8 bottom-left corner | +2V8 | 130 | TBM001/12-13 RESET_N | corner 1.8 inside | 5.78 | 3.34 | rounded corner |

The pattern: via rings read 0.6-1.45 small (flat) where a RESET_N / TMS / SIO3 / DBGEN track passes within ~4.5,
round elsewhere (as the F.Cu reviews found); U5's and C3's land corners are rounded (U5.4's most); R8's lands read
~0.4-0.5 smaller on the track side. All for step 8; no track change.

## Clearance (the orchestrator's DRC list)

B.Cu offset 0: photo gap raw = design.

| DRC item | drawn | photo gap (command) | verdict |
|---|---|---|---|
| R8.1 (P1_17) vs J3_8 track near (334.8, 63.1) | 4.51 | 5.07 (4.60-5.72, 7 cuts, `cut --dark ... --angle 90`) | photo wider: R8.1 reads ~0.5 smaller on that side; track right (offsets -0.12..+0.47) |
| R8.2 (J3_6) vs J3_8 track | 4.51 | 5.14 (4.64-5.61, 7 cuts) | photo wider: land reads ~0.4 smaller; track right |
| C3.2 (J3_8) vs J3_6 track near (513.0, 91.6), 2 spots | 4.19 | 5.36 at the land's bottom-left corner; 6.2-6.7 to its left side; 4.69 to its bottom side (drawn 4.60) | photo wider at the rounded corner; track right |
| TMS_SWDIO vs VU006 (J3_8) | 4.37 | 5.06 | ring cut back ~0.9 |
| TMS_SWDIO vs VU008 (P1_17) | 4.67 | 5.15 | ring cut back ~0.65 |
| TMS_SWDIO vs VU005 (P2_5) | 4.47 | 4.78 | ring cut back ~0.7 |
| TMS_SWDIO vs VU004 (VDD) | 4.87 | 5.04 | ring as drawn |
| TMS_SWDIO vs VU007 (VDD) | 3.97 | 5.35 | ring cut back ~1.45 |
| U5.4 (GND) vs SPIFI_SIO3, 2 spots | 4.30 | 7.25 (corner-to-bend line) | photo much wider: U5.4's corner rounded |
| SPIFI_SIO3 vs VU025 (I2C0_SCL) | 4.24 | 4.50 | ring ~0.3 small |
| U5.3 (SPIFI_SIO2) vs SPIFI_SIO3 | 4.89 | 6.34 | rounded corner |
| SPIFI_SIO3 vs VU028 (J3_23), 3 spots | 4.20 | 5.11 (S), 5.77 (62 deg), 6.07 (123 deg) | ring 0.4-0.8 small on that side; the dip (O4) is real |
| RESET_N vs VU048 (DBGEN) | 4.45 | 4.64 | ring as drawn |
| RESET_N vs VU062 (J3_19), 2 spots | 4.02 | 5.02 (N), 5.47 (NE) | ring cut back 1.0-1.3 |
| I2C0_SDA vs RESET_N, 4 spots | 4.25 | 4.27 median (3.30-4.55, 10 cuts between y 303.6 and 311.35; 3.30 one spot at x 280); 4.60-5.90 at TBN015/4's bend | as drawn |
| J3_19 vs VU071 (TDI) | 4.80 | 4.64 | ring as drawn |
| U5.8 (+2V8) vs RESET_N, 3 spots | 3.33 | 5.78 at the land's bottom-left corner; 4.15 median (3.50-4.98) along its bottom side (drawn 4.27) | corner rounded; side as drawn |
| RESET_N vs VU063 (VDD) | 4.27 | 5.13 | ring cut back ~0.75 |
| RESET_N vs TMS_SWDIO, 6 spots | 4.49 | vertical pair (x 212.33 / 220.44) 4.22-4.79 (drawn 4.61); diagonal pair 4.32-4.51 (drawn 4.49); bend 4.75 (drawn 4.52); TMS end vs RESET 4.86-5.09 (drawn 4.64) | as drawn (W1 moves RESET_N away from TMS only above y 289, where TMS is not) |
| U5.1 (SPIFI_CS) vs I2C0_SDA, 3 spots | 4.44 | 3.82 (3.52-4.55) along the bottom side; 5.50 / 5.25 at the corners | photo narrower: U5.1 reads ~0.5 low (O7); track right |
| RESET_N vs VU064 (+2V8), 3 spots | 4.26 | 4.96 (S), 4.90 (128 deg) | ring cut back ~0.8 below |
| RESET_N vs VU059 (I2C0_SDA), 3 spots | 3.89 | 5.11 (S), 4.99 (SW), 4.89 (W) | ring 0.7-0.9 small on that half |
| DBGEN vs VL007 (GND) | 3.83 | 4.91 | ring cut back ~1.1 |
| DBGEN vs VU073 (GND) | 4.43 | 4.69 | ring ~0.25 small |

Also measured (not in the list): SPIFI_SCK (y 119.0) vs TMS_SWDIO (y 111.23), drawn 4.27: photo 4.23 median
(3.54-4.72, 20 cuts x 200-428) -- as drawn.

## Undrawn copper for the zones step

1. **Main GND pour (g01)**: the top band across the whole box (y 0 to ~58, its lower edge the clearance of the J3_8
   run at y 63 and of the top-row lands); the right region x ~530-640, y 0-310 with anti-pads round VU002, VU012,
   VU017 (J3_7), VU029 (J3_5), VU037 (J3_1), VU047 (J3_3), VU035 (P2_2), VU021 (U0_RXD); VU065 joined solid, VU038
   joined at the pour's west edge; the strip wrapping U5.5 west to the SCK diagonal (x ~445-540, y ~120-175); the
   area east of the SIO3 diagonal between U5.6 and U5.7 (anti-pad round VU036, P1_15), joined to VU038; the area east
   of the DBGEN diagonal (x ~545-600, y ~255-310); the three fingers x 210.3 / 247.2 / 281.9 (O6) and C24.1's spoke at
   y ~78-85 with the strip at y ~100-103.
2. **North island (U5.4)**: from U5.4's east side (x ~299) to x ~490, y ~122-180, between SCK (TBN010) and SIO3
   (TBN011/6); U5.4 joined along its east side; VU015 and VU027 joined solid; anti-pads round VU018 (P1_16), VU026
   (VDD), VU028 (J3_23). U5.4's bottom-left corner reads strongly rounded.
3. **South island (VU045 / VU046 / VU061)**: below SIO3 and above RESET_N, x ~248-515, y ~190-300: the finger between
   U5.3 and U5.2 (x ~247-310, y ~195-210), the strip east of U5.2 (x ~302-315, y ~215-252), the web and neck round
   VU043 / VU044 / VU051 / VU052 down to VU061 (O6), the area between U5.7 and U5.8 (x ~480-515, y ~250-270); VU045,
   VU046, VU061 joined solid; anti-pads round VU043 (J3_21), VU044 (U0_RXD), VU051 (I2C0_SDA), VU052 (VDD), VU053
   (BUCK_MODE), VU054 (J3_10), VU060 (P2_2), VU063 (VDD).
4. **C25.2 + VU003** (GND): one piece (ring overlapping the land), dark all round on B.Cu: no zone needed.

Bare rings with no copper joined on B.Cu in the box: VU014, VU024 (GND), VU042 (VDD), VU025, VU026 (in the island's
anti-pad), VU036, VU043, VU044, VU053, VU054 and the J3_x vias in the pour's anti-pads.

## For step 8

U5.1's land sits ~0.5 lower on the photo than drawn (O7); U5's land corners rounded (U5.4 by ~2.5 along the
diagonal, U5.8 1.8, U5.3 1.3, U5.1 0.3-0.7), C3.2's 1.0-1.3; R8.1 / R8.2 read ~0.4-0.8 smaller than the R-type land;
via rings cut back flat 0.6-1.45 beside close tracks (table above).

## Orchestrator's decisions (2026-11-24)

- **W1 adopted** after re-measuring (horizontal cuts at x 221: y 283 / 285 / 287 / 290 centres 222.10 / 222.89 / 221.97 /
  220.49): TBM001 (RESET_N) bulges round VU059's ring: corner points (222.70, 283.36), (222.70, 286.40), (220.44, 288.66).
- **W2 adopted** (found by both rcn and rcm; re-measured: vertical cuts at y 308, x 239.5-250, centres 307.80 ... 305.65
  ... 310.26): the reviewer's off-45 version (238.6, 308.15) -> (244.0, 305.55) -> (251.5, 311.35) fits within 0.33; the
  all-45 flat-top version (rcm) is up to 0.57 off.
- Rings flat / small beside tracks (0.6-1.45), U5.1's land ~0.5 low, rounded U5 / C3 corners: step 8. The undrawn neck to
  VU061 and the top-band fingers: pour, step 6.
