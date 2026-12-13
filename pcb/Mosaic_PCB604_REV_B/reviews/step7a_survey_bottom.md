# Step 7a survey: bottom side mask and silkscreen (surveyor msb)

Photos: `B.Mask` (registered to the copper), `B.Cu`, `B.Notes` (texts only). All coordinates in mil, top view,
origin top-left, y down. Every number comes from `measure.py` (command and channel named) unless marked "by eye".
Helper scripts only batched `measure.py edgeline / edges / cut / circle / level` at points I chose; no region
extraction. Crops: `work/A/views/msb/`.

**Main findings in short**

- Land openings are about **2 mil per side** larger than the lands (0402 2.15, U4 pins 2.0, J3 1.7 x / 2.0 y,
  U5 1.5 x / 1.9 y, R3 1.7, TP7 2.0, H1 1.75), with slightly rounded corners. Every opening on this side is
  shifted the same way against the copper: **mask = copper + (+1.0, -0.6)** (fab registration, as the brief
  expected).
- **Vias are tented** (149 of 151): the ring shows through the mask as a khaki / olive / pale-yellow disc, and the
  white rim around it (d 18.0-19.4) is the shine of the mask over the copper edge, not an opening edge. Two vias
  next to same-net lands near U1 look **open**: VL066 and VL067.
- **No part outlines** on this side. The silkscreen has 20 designators, all in one size class, plus 3 pin-1
  dots (U1, U4, U5). J3, C2, C14 and H1 have no printed designator.
- Ink cap height (as printed, ink spread included) is 21.8 on average (range 20.1-23.2). Stroke width is 5.0 on
  vertical strokes and 6.0 on horizontal ones. The advance is about 16 per character.
- The mask runs right up to the board edge on all four sides (no pull-back). The U4 exposed-pad opening is the
  size of the pad and has a chamfered corner (details in item 6).

## 0. Appearances (for the compare tool)

Levels: `measure.py level B.Mask --r 0.8` (median), gray / s(aturation) / r g b.

| appearance | what it is | sample points (x, y) | gray | s | r g b (typ.) |
|---|---|---|---|---|---|
| dark green | mask over laminate | (515.0, 41.9) (549.0, 41.9) (466.0, 130.0) (250.0, 160.0) (600.0, 400.0) | 89-100 | 182-200 | 30 120 100 |
| light green / olive | mask over copper (pours, traces, spokes) | (420.0, 130.0) (380.0, 190.0) (30.0, 240.0) | 125-154 | 111-150 | 80-98 150-195 83-133 |
| tan / orange-green | mask over copper where the mask is thin or worn (right pour 500-600 x 470-640) | (560.0, 520.0) (545.0, 530.0) | 210-217 | 64-87 | 235 210 155-176 |
| silver-white | opening: finished copper | (533.5, 41.9) (494.2, 41.9) (285.0, 150.0) (82.9, 640.0) (97.25, 420.5) | 235-253 | 14-36 | 214-255 243-255 241-255 |
| grey-teal band, ~1-3 wide | bare laminate inside an opening, between the land edge and the mask edge | (544.8, 41.9) (533.5, 30.8) (481.2, 455.6) | 90-108 | 72-90 | 70-86 96-118 102-108 |
| white, blobby | silkscreen ink (b a little lower than silver) | (524.0, 60.8) (531.4, 70.0) (268.0, 318.0) (60.0, 270.0) | 231-241 | 33-47 | 201-219 245-254 227-236 |
| khaki / olive disc with a white rim (rim d 18-19.4), dark centre | tented via: ring seen through the mask | ring (454.2, 124.0) [pale, VU028] (391.1, 155.5) [VU037] (453.9, 344.5) [VU082] | 162-231 | 39-89 | 126-228 185-238 120-200 |
| dark disc d ~7.4-8.8 | via hole (tented over or open, cannot tell) | (454.0, 129.8) (391.1, 161.5) (233.9, 350.0) | 81-84 | 48-111 | 54-72 90-96 75-79 |
| bright white ring, no green | open via (only VL066, VL067) | ring (509.0, 673.0) (566.0, 668.0) | 245-254 | 4-19 | 220-255 238-255 210-255 |
| grey, textured | H1 plated hole wall | (97.25, 480.9) | 140 | 58 | 117 151 144 |
| black | outside the board | (320.0, -4.0) | 0 | 0 | 0 0 0 |
| white film with outlines | stain over the H1 ring and the nearby mask (damage) | (36.0, 452.0) (38.0, 462.0) | 231-233 | - | - |
| white / orange blotches | worn mask along the bottom edge (damage) | (480.0, 714.0) (422.0, 703.0) | 251 at (480, 714) | 12 | - |

Notes on the look: the opening edge is where the saturation jumps from ~85 (bare laminate in the opening) to
~180 (mask). A fixed s threshold of 115 finds it on laminate (checked against the Otsu thresholds 107-110 and
by marks on crops). Where the land continues into copper under the mask (pours, wide necks), the step goes from
silver (s ~30) to light green (s ~85-112) instead, and s = 115 overshoots. I left those sides out (listed per
type). Silver and ink are both white: ink is a little less blue (b 227-236 vs 241-255) and lies on green mask,
never on copper.

## 1. Mask openings per land type

Method: for each free side, `measure.py edgeline B.Mask` along two short bands at 22-36 % of the side length
from the side's middle (avoiding necks). Mask edge = s channel crossing at 115 (median of up to 12 points). Silver
edge = gray Otsu. Land = the drawn land. exp = opening edge minus land edge (outward +). Per axis: expansion =
(opening width - land width) / 2, offset = opening centre - land centre. The fab offset cancels in the per-axis
expansion. Checked with `--mark` crops: C3.2 (`c3_2_marks`), C12 (`c12_marks`), U4 EP (`u4ep_marks`), U1
(`u1_marks`).

### 0402 (19 x 19), 34 lands (C24 R9 C25 R8 C3 R26 R25 C12 C19 R22 R4 R19 C23 R1 L27 C2 C14)

| land | L | R | T | B | exp x | exp y | off x | off y |
|---|---|---|---|---|---|---|---|---|
| C14.2 | +0.90 | +3.40 | +2.86 | +4.40 | +2.15 | +3.63 | +1.25 | +0.78 |
| C14.1 | +0.76 | +3.90 | +3.20 | +2.38 | +2.33 | +2.79 | +1.57 | -0.41 |
| C2.2 | +1.67 | +4.21 | +2.05 | +2.99 | +2.94 | +2.53 | +1.27 | +0.47 |
| C2.1 | +1.40 | +2.63 | +1.88 | +2.60 | +2.01 | +2.24 | +0.62 | +0.36 |
| L27.2 | +1.20 | +4.38 | +3.03 | +1.27 | +2.79 | +2.15 | +1.59 | -0.88 |
| L27.1 | +0.35 | +3.98 | +2.58 | +2.03 | +2.16 | +2.31 | +1.81 | -0.28 |
| R1.2 | +0.64 | +3.25 | +3.43 | +2.33 | +1.94 | +2.88 | +1.31 | -0.54 |
| R1.1 | +0.84 | +3.39 | +2.17 | +1.80 | +2.11 | +1.99 | +1.28 | -0.18 |
| C23.2 | +1.03 | +3.04 | - | - | +2.03 | - | +1.02 | - |
| C23.1 | +2.90 | +3.30 | - | +2.01 | +3.10 | - | +0.19 | - |
| R19.2 | +1.12 | +2.87 | +2.86 | - | +2.00 | - | +0.88 | - |
| R19.1 | +0.72 | +3.15 | +3.13 | - | +1.94 | - | +1.21 | - |
| R4.2 | +0.99 | +3.29 | +2.12 | +1.86 | +2.14 | +1.99 | +1.15 | -0.12 |
| R4.1 | +0.87 | +2.70 | +2.50 | +1.35 | +1.78 | +1.93 | +0.92 | -0.57 |
| R22.2 | +0.58 | +2.71 | +3.42 | +1.12 | +1.64 | +2.26 | +1.06 | -1.16 |
| R22.1 | +0.41 | +2.64 | +2.71 | +1.78 | +1.53 | +2.24 | +1.11 | -0.47 |
| C19.2 | +1.22 | +3.00 | +3.63 | +1.06 | +2.11 | +2.34 | +0.89 | -1.28 |
| C19.1 | +1.69 | +2.65 | +2.86 | +1.66 | +2.17 | +2.26 | +0.48 | -0.59 |
| C12.2 | - | - | +3.38 | +0.22 | - | +1.80 | - | -1.57 |
| C12.1 | - | - | +2.09 | +1.42 | - | +1.76 | - | -0.33 |
| R25.2 | +0.97 | +3.02 | +3.09 | +1.60 | +2.00 | +2.34 | +1.03 | -0.75 |
| R25.1 | - | +3.11 | +2.96 | +1.33 | - | +2.15 | - | -0.81 |
| R26.2 | +1.95 | +2.14 | +2.68 | +1.33 | +2.05 | +2.00 | +0.11 | -0.68 |
| C3.2 | +0.50 | +3.09 | +2.95 | +0.97 | +1.79 | +1.96 | +1.29 | -0.99 |
| C3.1 | +0.52 | +3.31 | +3.05 | +0.92 | +1.91 | +1.98 | +1.40 | -1.06 |
| R8.2 | +0.64 | +3.51 | +2.81 | - | +2.07 | - | +1.43 | - |
| R8.1 | +0.92 | +2.96 | +2.19 | - | +1.94 | - | +1.01 | - |
| C25.2 | +0.52 | +2.89 | +3.04 | - | +1.71 | - | +1.18 | - |
| C25.1 | +0.40 | +3.13 | +3.10 | - | +1.76 | - | +1.36 | - |
| R9.2 | +0.94 | +3.10 | - | - | +2.02 | - | +1.07 | - |
| R9.1 | +0.83 | +3.11 | +3.25 | - | +1.97 | - | +1.13 | - |
| C24.2 | +1.01 | +2.66 | +3.15 | - | +1.84 | - | +0.83 | - |

Left out (side in a pour, neck or copper join under the mask, or fewer than 4 edge points): R26.1 and C24.1 (GND
pour, whole land), C12.1/.2 L and R (copper joins to R26 / R25), R25.1 L, the facing sides of the R19 / C23 block,
C25.1 B, R8.1 B, R8.2 B, R9.2 T and B, R9.1 B, C24.2 B.

- **Per axis: x +2.07 (n 29, sd 0.35, 1.53..3.10), y +2.26 (n 21, sd 0.42, 1.76..3.63); both +2.15 (median
  2.04, sd 0.39).**
- Offset (mask vs copper): x +1.08 (sd 0.37), y -0.53 (sd 0.56).
- The silver edge agrees with the drawn land within +-0.5 on most sides, so the land drawing fits the photo.
- High values (3.1-3.6: C23.1 x, C14.2 y, C2.2 x) are sides next to copper under the mask. They are probably
  the threshold effect above, not larger openings.

### U5 (WSON8, lands 33.5 x 17.5), all 8 lands

| land | L | R | T | B | exp x | exp y | off x | off y |
|---|---|---|---|---|---|---|---|---|
| U5.8 | -0.37 | - | +2.63 | +1.23 | - | +1.93 | - | -0.70 |
| U5.7 | -0.42 | +3.03 | +2.89 | +1.57 | +1.31 | +2.23 | +1.72 | -0.66 |
| U5.6 | -0.40 | +3.00 | +2.56 | +1.29 | +1.30 | +1.92 | +1.70 | -0.64 |
| U5.5 | -0.41 | +2.95 | +2.97 | +1.15 | +1.27 | +2.06 | +1.68 | -0.91 |
| U5.4 | +1.62 | +2.10 | - | +0.77 | +1.86 | - | +0.24 | - |
| U5.3 | +1.07 | +2.11 | +2.83 | +0.34 | +1.59 | +1.58 | +0.52 | -1.25 |
| U5.2 | +0.72 | +1.97 | +2.65 | +0.67 | +1.34 | +1.66 | +0.62 | -0.99 |
| U5.1 | +0.79 | +2.66 | +2.77 | +1.16 | +1.72 | +1.97 | +0.94 | -0.81 |

- **x +1.49 (n 7, sd 0.22, 1.27..1.86), y +1.91 (n 7, sd 0.21, 1.58..2.23); both 1.70.**
- Doubt (copper, not mask): the silver inner ends lie 0.6-1.7 inside the drawn inner ends. `rect B.Cu --hint
  33.5,17.5` puts the land centres at x 284.51 / 284.57 (drawn 285.01) and 500.77 / 500.97 (drawn 500.61). So the
  two columns may be ~0.8 farther apart than drawn. The x offsets differ per column (+0.5 vs +1.7) for the same
  reason. The expansion per land does not depend on this.

### J3 (DF40C, lands 8.2 x 28.4, 0.4 mm pitch), all 24 lands

- Every land has its own opening, with a mask web between neighbours (no shared opening).
- **x (L and R both free on all 24): +1.67 (sd 0.14, 1.46..2.00).** Per side L +0.74, R +2.60.
- **y (outer ends only):** top row T +2.16 (n 7, 1.79..2.47); bottom row B +1.79 (n 12, 0.11..2.82, scattered
  near the worn bottom band). Taking both rows together gives **e y = (T + B) / 2 = 1.98**, offset y -0.19.
- Offset x falls steadily from +1.41 (J3.24, x 231) to +0.41..+0.49 (J3.3 / J3.1, x 389-405). The mask
  registration is not perfectly uniform; across the other parts it stays within +0.5..+1.8.
- Per-land values (L / R / outer end): J3.24 +0.03/+2.87/-; .23 +0.40/+2.91/+0.83; .22 +0.22/+2.79/-; .21
  +0.68/+2.84/+1.21; .20 +0.54/+2.80/-; .19 +0.52/+2.73/+0.11; .18 +0.47/+2.73/-; .17 +0.68/+2.50/+1.47; .16
  +0.67/+2.69/+2.47; .15 +0.83/+2.80/+1.49; .14 +0.56/+2.73/+2.36; .13 +0.90/+2.45/+2.32; .12 +1.20/+2.50/+2.31;
  .11 +1.07/+2.74/+1.97; .10 +0.80/+2.40/+2.22; .9 +1.13/+2.50/+2.47; .8 +0.72/+2.54/+1.99; .7 +1.03/+2.13/+1.41;
  .6 +0.69/+2.34/+1.96; .5 +0.72/+3.29/+2.74; .4 +0.71/+2.40/-; .3 +1.44/+2.27/+2.82; .2 +0.67/+2.37/+1.79;
  .1 +1.20/+2.16/+2.70.

### R3 (array, lands 11 x 8.5), all 8 lands

- **x +1.71 (n 6, sd 0.22, 1.26..1.90), y +1.63 (n 8, sd 0.30, 1.24..2.20); both 1.67.**
- Offset (+1.02, -0.56). Separate openings (webs below).
- Values L/R/T/B: R3.8 +0.92/+2.65/+2.15/+2.25; R3.7 +1.01/+2.69/+2.00/+0.94; R3.6 +0.91/-/+2.46/+0.62; R3.5
  +0.82/+2.85/+2.14/+0.65; R3.4 +0.42/+3.37/+1.82/+1.23; R3.3 -/+2.83/+2.57/+1.51; R3.2 +0.08/+2.44/+2.13/+1.20;
  R3.1 +0.89/+2.35/+2.28/+0.20.

### U4 pins (WSON6, lands 11.5 x 26.5), 6 lands

- **x +2.00 (n 6, sd 0.23, 1.62..2.24).** Offset x +0.81.
- y outer ends: top row T +2.09 (U4.3) and +2.56 (U4.1); bottom row B +1.11, +0.85, +2.28. That gives **e y ~
  1.9**, offset y ~ -0.5. The inner ends carry traces.

### U4 exposed pad (pad 7, drawn 54 x 30, in the GND pour)

The copper continues under the mask on every side, so the silver area is the opening.

- `edgeline B.Mask` gray at thr 200 / 214 / 228: L 57.05 / 57.14 / 57.29, R 110.86 / 110.65 / 110.57, T
  620.52 / 620.64 / 620.70, B 649.65 / 649.56 / 649.45 (s channel thr 45-60 gives the same T / B: 620.4-620.5 /
  649.8-649.9).
- **Opening 53.6 x 28.9, centre (83.9, 635.1)**, i.e. 0.2 / 0.5 per side *smaller* than the drawn 54 x 30. Its
  offset (+1.0, -0.8) is the usual fab offset.
- **Corners:** top-left chamfered. Along the 45-degree line the silver ends 6.25 inside the corner, so the legs
  are 8.8 and the chamfer line is x + y = 686.6 (the drawn pad has legs 8 at the same corner). The other three
  corners are nearly sharp (insets 0.3 / 0.3 / 0.8, r <= 2).

### U1 (X2SON4)

Corner lands (12.5 x 17.5); only the outer sides are free:

| land | side | opening edge | exp vs drawn |
|---|---|---|---|
| U1.1 | L / T | 518.94 / 625.24 | +2.85 / +0.78 |
| U1.4 | L / B | 519.65 / 684.01 | +2.15 / +1.99 |
| U1.2 | R / T | 561.62 / 621.10 | +1.73 / +4.92 |
| U1.3 | R / B | 561.59 / 683.94 | +1.71 / +1.92 |

- Row spans give **x expansion 2.30 (top row) and 1.93 (bottom row)**, but an opening centre 0.6 / 0.2 *left*
  of the drawn centre, against +1.0 everywhere else. The right-hand lands are in copper and were placed by
  symmetry, so their drawn x may be off by ~1-1.5 (doubtful).
- The y values do not agree: U1.2's top lies in the GND pour, and U1.1's top touches the U1 pin-1 dot. They are
  not usable.

Diamond thermal pad: distance from the centre (540.84, 654.02) to the mask edge along the 4 normals (5
profiles each, `edges B.Mask --ch s --thr 115`):

| normal | mask edge distances | silver edge (drawn edge 11.0) |
|---|---|---|
| 45 deg | 13.92 13.95 13.86 13.92 (one 11.16) | ~10.9 |
| 225 deg | 12.84-13.10 | ~10.9 |
| 135 deg | 12.76-13.26 | ~11.4 |
| 315 deg | 14.73 / 15.65 (3 profiles failed: copper joins there) | - |

- **Expansion: (45 + 225) 2.45, (135 + 315) ~3.1 (doubtful).**
- Offset along the normals = (+1.1, -0.44), the usual fab offset again.

### TP7 (round, d 19)

- `circle B.Mask --ch s --thr 115`: **opening d 22.98** (rms 1.3 px, 54 / 63 rays), centre (38.13, 556.09).
  The copper is d 19.27 at (36.73, 557.12).
- **Expansion +1.99 / side**, offset (+1.4, -1.0).

### Corner shape of the openings

On 10 lands (0402) I measured the inset of the s = 115 crossing along the 45-degree line at each corner (39
corners): median **r ~4** (insets 0.4-2.5, i.e. r 1-6). The noise is large (blurred corners), so I can only say
that the corners are **rounded, r ~2-5**, not sharp. The U4 EP is the exception (above).

### Narrowest mask webs

Gap between neighbouring openings, from the measured opening edges:

| place (x, y) | between | web |
|---|---|---|
| (381.9, 694) | J3.5 / J3.3 | **2.8** |
| (318.7, 577.5) | J3.14 / J3.12 | 3.6 |
| (334.5, 694) | J3.11 / J3.9 | 3.7 |
| J3 typical | - | 3.9-4.5 (mean ~4.2) |
| (559, 320.4) | R3.4 / R3.3 | 3.45 |
| (559, 336.4) | R3.3 / R3.2 | 3.6 |
| (559, 352.0) | R3.2 / R3.1 | 3.8 |
| right column of R3 | - | 4.1-4.6 |
| (552.4, 643.3) | U1.2 / diamond | 3.2 |
| (530.2, 644.2) | U1.1 / diamond | 3.4 |
| (530.7, 663.3) | U1.4 / diamond | 4.3 |
| (550.9, 663.2) | U1.3 / diamond | 5.3 |

- U1 webs: `cut --ch s` Otsu. At s = 115 they read narrower (0.8-2.4) because of the blur, so the U1 webs are
  doubtful at the 1-2 mil level.
- No mask-defined land, and no row of fine-pitch lands sharing one opening.
- VL066 / VL067 openings touch or merge with neighbouring land openings (item 2).

## 2. Vias

**Method:**

- Colour of the ring area: `level B.Mask` at 8 points on r 6.8 (all 151 vias), plus contact sheets of every via
  (`vias12/sheet0-6.png`, zoom 12) and zoom-14 crops of the unusual ones (`vz_sheet.png`, `via_amb.png`,
  `via_bright.png`).
- Rim: `circle B.Mask --ch s --thr 115` on 24 vias.

**Result: tented** (149 of 151):

- The ring area is khaki / olive / pale yellow (median gray 128-220, s 38-114; a continuum, no gap). It is
  bounded by a white rim at d 18.0-19.4. Fits: 18.54 18.43 19.39 18.45 18.22 18.04 18.79 18.75 18.29 18.64 18.36
  18.44 18.65 18.73 18.32 18.44 on VL005 VL004 VL012 VL015 VU017 VU028 VU045 VU060 VU023 VU036 VU051 VL060 VL042
  VL020 VU002 VU029; rms 0.5-1.7 px.
- The rim is the mask shine at the copper edge, not an opening edge. Where a trace, teardrop or thermal spoke
  leaves the via (VU058, VL060, VL064, VL054, VU034, VU041, VL019...), the rim follows the trace edges without a
  break, and the spoke / trace copper has the same khaki colour as the disc.
- Silk ink is printed over the rings of VU003, VU011, VU063, VU072, VL036, VL041 and VL055, up to the hole.
- The khaki colour (b 120-200) differs from the silver of the finished lands (b 241-255).
- The palest rings (VU028 (454.0, 129.8), VU044, VU017, VU022, VU046, VL019, VL006) are the same kind: thinner
  mask. Orange-tinted rings (VL029 (544.9, 535.8), VL058 (127.9, 661.1)) lie in the thin / worn areas.

**Holes:** dark, d ~7.4-8.8 (`circle B.Mask` gray thr 200 on 7 vias: 7.36-8.82). Tented-over or open cannot be
told. A few show a bright speck in the hole (light through it): VL022 (417.1, 502.5), VL008 (410.5, 396.7),
VU080 (233.9, 350.0), VU077 (613.3, 337.8). No filled or plated-over holes.

**Differ from the majority (open):**

| via | ring | s ring median | opening fit (s 115) | notes |
|---|---|---|---|---|
| VL067 (505.5, 672.8) GND | bright white, no green | 4 | d 18.99, centre (506.24, 672.62) | its opening touches / merges with the C2.2 opening (C2.2 R edge 502.97, via opening L edge ~496.7) |
| VL066 (570.4, 670.3) VIN_LDO | bright white, orange tint on the left | 19 | d 18.87, centre (569.73, 670.62) | its opening meets the U1.3 opening (R 561.6) and the C14.2 opening (L 579.7) |

I classify these two as **open (ring bare and finished)**, opening d ~18.9 (+1.2 per side on ring 16.5). This is
**doubtful**: very thin or worn mask could look the same. Both sit next to same-net lands in the U1 / C2 / C14
group.

**H1** (plated mounting hole, B.Cu pad d 141):

- `circle B.Mask --ch s`: thr 115 **d 144.81** (rms 3.6 px, 70 / 72 rays), thr 90 d 143.43, thr 140 d 145.69.
  Centre (98.1, 480.2-480.4), i.e. pad centre + (+0.85, -0.6).
- **Opening d ~144.5 (+-1) = pad + 1.75 / side**, round.
- The ring is silver. The hole wall is grey (gray 140). A whitish stain covers part of the ring and the
  adjacent mask at (28-50, 437-475) (damage).

## 3. Other openings, board edge, damage

- **No other openings:** no bare copper areas, test spots or fiducials besides TP7, H1 and the two open vias.
- **Board edge:** the mask runs to the edge on all sides (s 158-209 within 1-4 mil of the edge; `edges B.Mask
  --ch s`). The photo edge is at y -1.0 (top), x -1.2 (left), x 646.2 (right) and y 722.0-722.9 (bottom). There
  is a lighter bevel / sanding band 1-3 wide along the edges. The side edges carry the mouse bites (panel
  features).
- **Damage / wear (not design):**
  - Worn band along the bottom edge, x ~400-560, y ~700-720: whitish and orange blotches, e.g. (480, 714),
    (422, 703).
  - White stain left of H1 (28-50, 437-475).
  - Thin / worn mask (orange-tan copper colour) over the right pour, ~(500-600, 470-640): (560, 520), (545, 530).
  - Small orange spots (copper colour) at (350, 56), (46, 300) at VU068, (575, 641) near VL052, and the VL029 /
    VL058 rings.
  - Orange tint on the trace under the mask at y ~81, x 445-460 (thin mask).
  - Scratches: a thin dark line across VU028; fine scratches over many land openings (silver).

## 4. Silkscreen inventory

- All texts are **horizontal, rotation 0, mirrored** (bottom silk: they read correctly from the bottom, and as
  mirrored text in the top-view photo). Each string was read from the glyph shapes and checked against `B.Notes`
  (the user's labels sit on the same spots) and the part list.
- **No part outlines, no board texts, no logos** on this side.
- Box = ink extents (`edges B.Mask` gray thr 200 on chosen scan lines). Values in brackets are less sure (a via
  or an opening at the box edge).

| kind | text | ink box x | ink box y | centre (x, y) | size (w x h) | note |
|---|---|---|---|---|---|---|
| designator | C24 | 185.4-235.2 | 58.2-81.4 | (210.3, 69.8) | 49.8 x 23.2 | ink over the VU003 ring |
| designator | R9 | 267.6-302.8 | 59.3-82.1 | (285.2, 70.7) | 35.2 x 22.8 | between the VU004 / VU005 rings |
| designator | C25 | 344.4-394.8 | 58.5-81.2 | (369.6, 69.9) | 50.4 x 22.7 | ink over the VU011 ring |
| designator | R8 | 423.6-458.2 | 59.7-82.4 | (440.9, 71.0) | 34.6 x 22.7 | |
| designator | C3 | 499.5-533.6 | 59.4-81.0 | (516.5, 70.2) | 34.1 x 21.6 | |
| designator | R26 | 12.2-61.8 | 256.2-278.9 | (37.0, 267.6) | 49.6 x 22.7 | |
| designator | C12 | 113.7-163.1 | 263.4-285.4 | (138.4, 274.4) | 49.4 x 22.0 | |
| designator | U5 | 240.0-275.5 | 268.3-289.2 | (257.8, 278.8) | 35.5 x 20.9 | the U's bottom stroke is broken by the VU063 hole |
| pin-1 dot | (U5) | 280.8-290.5 | 267.9-278.9 | (285.7, 273.4) | 9.7 x 11.0 | under the user's red dot; 8 below the U5.1 opening |
| designator | C19 | 256.0-306.5 | 310.2-331.6 | (281.3, 320.9) | 50.5 x 21.4 | |
| designator | R22 | 335.1-383.8 | 310.1-332.1 | (359.5, 321.1) | 48.7 x 22.0 | ink over the VU072 ring |
| designator | R3 | 565.8-599.1 | 283.2-305.0 | (582.5, 294.1) | 33.3 x 21.8 | above the R3 lands |
| designator | R25 | 13.3-61.9 | 363.0-385.4 | (37.6, 374.2) | 48.6 x 22.4 | |
| designator | R4 | 454.6-487.4 | 417.7-438.9 | (471.0, 428.3) | 32.8 x 21.2 | |
| designator | R19 | 256.5-306.1 | 460.0-481.0 | (281.3, 470.5) | 49.6 x 21.0 | right of the R19 / C23 block |
| designator | C23 | 255.7-304.4 | 495.3-516.9 | (280.0, 506.1) | 48.7 x 21.6 | |
| designator | R1 | 171.2-201.6 | 532.2-553.7 | (186.4, 543.0) | 30.4 x 21.5 | |
| designator | TP7 | (52.3)-99.7 | 554.6-576.1 | (76.0, 565.4) | 47.4 x 21.5 | ink over the VL036 ring |
| designator | U4 | 14.1-46.9 | 583.7-603.8 | (30.5, 593.8) | 32.8 x 20.1 | ink around the VL041 hole |
| pin-1 dot | (U4) | ~42.5-48 | 573.3-580.3 | (45.2, 576.8) | ~5.5 x 7.0 | up-left of U4.1, under the user's red mark |
| designator | L27 | 169.5-213.3 | 631.6-653.0 | (191.4, 642.3) | 43.8 x 21.4 | ink over the VL055 ring |
| designator | U1 | 492.3-522.7 | 593.2-614.1 | (507.5, 603.6) | 30.4 x 21.0 | |
| pin-1 dot | (U1) | 514.5-522.1 | 619.3-624.3 | (518.3, 621.8) | 7.6 x 5.0 | 0.9 above the U1.1 opening top |

- **No printed designator:** J3, C2, C14, H1. The user's labels for them in `B.Notes` are notes only; the mask
  photo has no ink there.
- **No pin-1 mark:** J3. The area right of J3.1 (418-430, 691-706) is worn mask, not ink (doubtful).

## 5. Silkscreen sizes

Ink spreads, so every value below is the **printed (ink) size**, larger than the drawn stroke.

**Cap height (ink, top to bottom of the whole text):**

| text | C24 | R9 | C25 | R8 | C3 | R26 | C12 | U5 | C19 | R22 |
|---|---|---|---|---|---|---|---|---|---|---|
| height | 23.2 | 22.8 | 22.7 | 22.7 | 21.6 | 22.7 | 22.0 | 20.9 | 21.4 | 22.0 |

| text | R3 | R25 | R4 | R19 | C23 | R1 | TP7 | U4 | L27 | U1 |
|---|---|---|---|---|---|---|---|---|---|---|
| height | 21.8 | 22.4 | 21.2 | 21.0 | 21.6 | 21.5 | 21.5 | 20.1 | 21.4 | 21.0 |

- **Mean 21.8, range 20.1-23.2.** The top row (y ~70) reads ~1 taller (more spread).
- The centreline cap height is about ink height - stroke = **~16.5**.

**Stroke width** (`cut B.Mask`, Otsu thr 165-197, levels ~100-155 / 228-246):

- Vertical strokes (cut at 0 deg): C3 5.19, C19 4.75, L27 4.11, U1 4.81, R1 4.75, C25 5.60, U5 5.70, TP7 5.50,
  R25 4.75, R26 5.07, R22 4.65, R19 4.49, R4 5.42, R3 4.81, R8 5.56 → **mean 5.01** (n 15).
- Horizontal strokes (cut at 90 deg): C3 6.36 / 6.15, C12 5.44, C23 6.03, R26 5.92 → **mean 5.98** (n 5).
- **All: mean 5.25, range 4.1-6.4.** The drawn stroke is probably ~4 (spread ~1 per side is typical); I cannot
  separate the two from the photo.

**Advance** (left edge of one glyph to the next, from the scan lines):

- R25: 15.05, 16.0. C25: 15.2, 16.0 (right edges 16.8, 17.3). R8: 17.6. C3: 18.3 (the mirrored C is wide).
- **Typical ~16.** Whole widths: 3-character texts 47.4-50.5 (L27 43.8), 2-character texts 32.8-35.5 (with a
  "1": 30.4).
- Ink widths of single glyphs: ~12-17.

**Size classes:**

- **Text: one class** for all 20 designators. No board texts.
- **Lines: none** (no outlines). The marks are 3 dots: 5.5 x 7.0 (U4), 7.6 x 5.0 (U1), 9.7 x 11.0 (U5).

**Silk vs lands:** silk never runs over a land opening. The closest gaps (box edges vs measured opening edges)
are:

| place | gap |
|---|---|
| U1 dot to the U1.1 opening | 0.9 |
| R3 text bottom (305.0) to the R3.5 / R3.4 openings (306.75 / 307.1) | 1.8 |
| TP7 text to the TP7 opening | 2.7 |
| U4 text to the U4.1 opening | 3.5 |
| C23 / R19 texts to their openings | 3.5-4.4 |
| top-row texts to the top-row openings | 4.3-7 |

**Silk vs vias:** silk *does* run over tented via rings, up to the hole (dark disc d 7.4-8.8), with no extra
clearance. Seen at VU003, VU011, VU063, VU072, VL036, VL041 and VL055.

## Proposed values

- **Land mask expansion (per side), openings centred on the lands:**

  | land type | per side | values |
  |---|---|---|
  | 0402 | **2.15** | x 2.07 / y 2.26, sd 0.39, n 50 axis values |
  | U4 pins | **2.0** | x 2.00, y ~1.9 |
  | J3 | **1.8** | x 1.67 (sd 0.14), y 1.98 |
  | U5 | **1.7** | x 1.49, y 1.91 |
  | R3 | **1.7** | x 1.71, y 1.63 |
  | TP7 | **2.0** | |
  | U1 corner lands | **~2.1** | x 2.30 / 1.93; y not usable |
  | U1 diamond | **~2.5** | 2.45 on the reliable axis |
  | H1 | **1.75** | opening d ~144.5 on the 141 pad |

  The spread between types (1.5-2.3) is close to the measurement noise. **A single board-wide 2.0 would fit every
  type within ~0.5.** Outliers: none that are real; the high readings next to copper under the mask are
  threshold effects.
- **U4 EP:** opening = 53.6 x 28.9 at (83.9, 635.1) (fab offset included). That is about the pad itself:
  expansion ~0 (-0.2 / -0.5). Top-left corner chamfered with legs ~8.8 (x + y = 686.6).
- **Opening corners:** rounded, r ~2-5 (noisy).
- **Fab registration (not to draw):** mask = copper + (+1.0, -0.6) over the whole side (J3 +1.4 → +0.4 along x).
- **Vias:** tented (149). VL066 and VL067 open, opening d ~18.9 (doubtful). No plugging or filling visible.
- **Other openings:** none. Mask to the board edge (no pull-back).
- **Silkscreen text:** one class, ink cap height ~21.8, stroke (ink) 5.0 / 6.0 (v / h), advance ~16. Estimated
  drawn values ~16.5 cap height and ~4-5 stroke (the orchestrator matches them to KiCad's font).
- **Lines:** none. 3 pin-1 dots of 5-11 ink size.

## 6. What the rules would not reproduce

1. **U4 EP:** the opening is the pad size (expansion ~0, not ~2) and has its own chamfer. Use a pad-specific
   mask value (or draw the opening).
2. **VL066 / VL067 open** while all other vias are tented. Their openings run into the C2.2 / U1.3 / C14.2
   openings (VL066 at 561-579 between U1.3 R 561.6 and C14.2 L 579.7; VL067 L edge ~496.7 vs C2.2 R 503.0).
3. **Silk over tented via rings, hole left free** (VU003, VU011, VU063, VU072, VL036, VL041, VL055). KiCad would
   keep the ink over the whole via unless silk is clipped at holes. The U5 "U" visibly loses its bottom stroke at
   the VU063 hole.
4. **U1:** the right-hand lands sit ~1-1.5 off the opening symmetry (opening centred 0.2-0.6 left of the drawn
   centre vs +1.0 elsewhere). Either the drawn right lands or my edges there (in copper) are off. Doubtful.
5. **U5 land columns** may be ~0.8 farther apart than drawn (B.Cu `rect`), a copper-drawing doubt.
6. **Damage, not to reproduce:** the worn bottom-edge band (400-560, 700-720); the stain at H1 (28-50,
   437-475); the thin / orange mask over the right pour (500-600, 470-640); orange spots (350, 56), (46, 300),
   (575, 641); VL029 / VL058 rings.
7. **The mask offset itself** (+1.0, -0.6, varying +0.4..+1.8 in x): fab registration, not design.

## Doubtful places

- (505.5, 672.8) VL067 and (570.4, 670.3) VL066: open or very thin mask?
- U1 openings (518.9-561.6, 621-684): right-hand land positions; webs 3.2-5.3 depend on the threshold.
- (381.9, 694): narrowest J3 web, 2.8, in the worn bottom area.
- J3 bottom-row outer ends: B side 0.1-2.8, scattered by the worn band.
- (418-430, 691-706): worn mask or a J3 pin-1 mark? I read it as wear.
- (43-48, 573-580): small U4 pin-1 dot. It is separate from the U4 text (gap ~3), but small.
