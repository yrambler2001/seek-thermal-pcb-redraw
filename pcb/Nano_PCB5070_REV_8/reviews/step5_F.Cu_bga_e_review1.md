# Board D, step 5: F.Cu tracks, U2 columns E-K and the strip north of it -- independent review (reviewer rbe, 2026-11-24)

Shared build only (`items.py`, `view.py`, `measure.py`, `trackcheck.py`; no `--work`, no `draw.py`). I did not open the
track decision files, the drafters' reports or the netlist readings. Box: x 290-500, y 0-430 (mil). F.Cu offset 0:
raw = design for widths and gaps. Directions from a land / via centre: 0 = E (+x), 90 = S (+y, down), -90 = N,
180 = W, 45 = SE, -45 = NE, 135 = SW, -135 = NW. Ball / ring "edge" = distance of the photo edge from the drawn centre
along that direction (drawn: ball 8.36, via ring 7.91).

Drawn F.Cu in the box: 108 segments of 54 tracks (TFE001-TFE042 and the parts of TFN001-TFN004, TFM004, TFM006-TFM010,
TFW005, TFW006 that cross the box), 35 vias, 60 U2 balls (columns E-K).

## Verdict

| question | result |
|---|---|
| missing plain traces | **none** found |
| extra tracks (no copper under them) | **none** (every drawn track has copper under it; the GND stub at x 388 is pour copper, see D2) |
| centrelines | every run within noise: median offset per track -0.22..+0.34, mean of every track within +-0.35; single cuts > 0.5 only at scratches / flares (one each on U0_TXD and J3_6) |
| widths | every thin track raw 2.7-4.0 (medians 3.0-3.6) -> 3.5 right; every wide dogbone / link narrowest 8.55-9.6 (merged ball-via blobs wider) -> 9.4 right; K6-VU046 7.13-7.69 -> mid 7.4 right; the two VDD own widths confirmed (a) |
| corners / angles | every non-dogbone segment exactly 0 / 45 / 90; all off-45 segments are dogbones (ball centre -> via centre) or merged ball-via blobs |
| dogbone axes (e) | all on the photo neck's axis: offset at the narrowest point within +-0.3 (29 dogbones, 4-24 cuts each) |
| ends / joins | every end in the land the photo shows; `trackcheck.py D F.Cu --box 290 0 500 430`: 41 groups joined, **0 EXTRA JOIN, 0 loose**; open only g01 (the GND pour group: zones step) |
| (a) VDD links E5-E4 / E4-F4 | one own width, ~5.2 (5.26 / 5.09 means), not a class; drawn 5.4 / 5.1 each within noise |
| (b) H10 -> VU008 at (416.5, 105-108) | **slanted** on the photo (~20 deg off vertical, towards the via centre), drawn vertical: <= 0.25 off at y 106-107, 0.5-0.6 at y 105-105.5 (in the flare) -> D1 |
| (c) K6's neck east, the four GND diamonds | **pour** (both), report for the zones step |
| (d) branch y 357.4 to x 414.5 | **on the photo** (a 2.7-mil pour neck to the diamond at (419.4, 357.5)); part of D2 |
| (e) dogbones | on axis, classes right |
| (f) trace past E9; diagonals at (414-420, 110-117) | centrelines right (<= 0.2); photo gaps 3.5-4.2 (E9, a bump on the ball) and 4.8-5.1 (P1_17 / P2_6) vs drawn 4.39 / 4.40 |

Findings: **0 wrong**, **2 doubtful** (D1, D2), **4 ok** (O1-O4), plus the land / ring table (section 5) and the
clearance list (section 6), where no track needs to move.

## Method

- Completeness: overview 220 x 440 at zoom 3 (photo and overlay), 8 tiles of 120 x 120 at zoom 6 and 12 tiles of
  112 x 76 at zoom 7 with `--overlay auto` covering the whole box, then zoom 10-18 crops (`--overlay none` and `auto`) at
  every spot below.
- Path / width: a batch script running `measure.py D cut F.Cu --angle <perpendicular> --len 10` at points I chose on
  every drawn segment (first every ~6 mil including the corners: 307 cuts; then every 4 mil keeping >= 3 mil from each
  corner and 1 mil + w/2 outside every land: **412 cuts**); dogbones / short links: cuts perpendicular to the drawn
  segment every 0.75 mil over the free part between the ball and the ring (29 links, ~250 cuts); ~200 dedicated
  `measure.py cut` / `width` / `circle` runs at the specific places, the clearance pairs and the lands (ring / ball
  edge profiles from the centre every 15 deg around the track direction).

## Findings

### D1 (doubtful): U2.H10 -> VU008, last leg (416.5, 96.9-107.8) is slanted on the photo, drawn vertical

Photo (zoom 14 crops, bare and overlay): the 45-deg run from H10 (axis x+y 524.3, measured 524.26-524.58 = drawn) turns
at y ~108.5 and runs up into VU008's ring slanted, not vertical. `measure.py D cut F.Cu 416.5 Y --angle 0 --len 8`,
neck centre x: y 107.5 -> 416.14 (in the bend), 107.0 -> 416.47, 106.5 -> 416.57, 106.0 -> 416.74, 105.5 -> 417.01,
105.0 -> 417.13 (widths 3.7, 3.7, 4.0, 4.5, 4.85: the ring's flare starts at y ~106; ring edge at y ~104.5). Slope
~0.35 mil x per mil y (~20 deg off vertical).
Drawing: TFE017/2 vertical x 416.5 from (416.5, 107.8) to (416.5, 96.9) (ends 2.1 left of the via centre, inside the
ring). Offset of the photo neck from it: +0.03 / +0.07 / +0.24 / +0.51 / +0.63 at y 107 / 106.5 / 106 / 105.5 / 105.
A straight segment (416.5, 107.8) -> VU008's centre (418.6, 96.9) fits the photo within 0.2 at every one of these cuts
(-0.18, -0.18, -0.11, +0.07, +0.09).
Doubtful because the free neck is only ~3.5 mil long and the part that differs by > 0.5 lies in the last 1-1.5 mil
before the ring, where the flare (teardrop) begins. Suggested (optional): replace TFE017/2 by `(416.5, 107.8) -> VU008`
(an off-45 link, ~79 deg, like the dogbones). Width: thin right (narrowest 3.68-3.74).

### D2 (doubtful: trace or pour): the GND "stub" at x 388 with its branch at y 357.4 (TFE041, TFE042)

Photo (zoom 7 crop of x 365-435, y 280-400, bare and overlay): a chain of **diamond-shaped pour pieces at the four-ball
centres** -- (387.9, 294.5) between G5/H5/G4/H4, (387.9, 326.0), (387.9, 357.5), (419.4, 357.5) -- and a fifth around
**VL012** (its photo copper reaches x 378.8-397.1 at y 389 and y 397.8 below, against the drawn ring 379.6-395.4 /
396.4: VL012 sits in a diamond at (387.9, 389.0) too), joined by thin necks exactly midway between the ball columns /
rows. Measured (`cut --angle 0/90 --len 18` at the ball rows, where the necks are narrowest):

| neck | centre | width | gap to the balls (W/E or N/S) |
|---|---|---|---|
| x 388 at y 310.28 (G4 / H4) | 388.01 | 2.70 | 6.15 / 5.56 |
| x 388 at y 341.77 (G3 / H3) | 388.12 | 2.71 | 5.69 / 5.60 |
| x 388 at y 373.27 (G2 / H2) | 388.02 | 3.04 | 5.41 / 5.50 |
| y 357.5 at x 403.62 (H3 / H2) | 357.45 | 2.70 | 5.88 / 6.29 |

Diamonds: (387.9, 294.5) 16.6 wide, top tip y 286.3; (387.9, 326.0) 17.4 wide; (419.4, 357.5) 16.7 tall, east tip x
427.2. Between the rows the necks read 2.4-4.1 (median 3.1), widening into each diamond. Nothing continues north of
the top diamond (dark between G5 and H5).
Reading: this is the GND pour's fill squeezed between the balls at a constant ~5.4-6.3 clearance (necks centred to
0.1, widths set by the ball spacing 14.78 - 2 x clearance), not a designed trace. The drawn tracks follow it well
(TFE041 x 388.0: 20 cuts, offsets -0.25..+0.21; TFE042 y 357.4: 7 cuts, -0.17..+0.14; TFE041 ends at (388, 299) ~3 mil
inside the top diamond, TFE042 at (414.5, 357.4) ~3 inside the east diamond), but the thin class 3.5 is 0.5-0.8 wider
than the necks at the ball rows (2.70-3.04).
Suggestion (orchestrator / zones step): treat the whole chain (5 diamonds + necks + VL012) as one GND pour piece
outlined to the photo; the tracks TFE041 / TFE042 can stay as a stand-in until then. Note for step 6: a pour clearance
of ~6.9 to the balls (board A's) would leave no neck here (14.78 - 2 x 6.9 = 1.0); the photo's ball clearance here is
5.4-6.3.

### O1 (ok, answer to a): the VDD links U2.E5-E4 (TFE012, drawn 5.4) and E4-F4 (TFE013, drawn 5.1)

`measure.py D cut F.Cu 309.2 Y --angle 0 --len 7`, y 291-299 every 1 mil (the middle of the 14.8-mil free run; nearer
the balls it flares): 5.24, 5.11, 5.30, 5.38, 5.58, 5.12, 5.15, 4.99, 5.47 -> **mean 5.26**; centre x 309.18-309.62
(mean 309.33, drawn 309.134: +0.2). Including y 288-290 / 300: 5.71, 5.63, 5.72, 5.53 (flare).
`cut 320..330 310.95 --angle 90 --len 7`, every 1 mil: 4.93, 5.31, 5.39, 5.17, 5.05, 5.44, 5.29, 4.76, 4.72, 4.73,
5.19 -> **mean 5.09**; centre y 310.79-311.14 (mean 310.96, drawn 310.95).
Both are clearly outside every class (thin raw 3.0-4.0, mid 7.2-7.6) along their whole run: own width is right. The two
means differ by 0.17, less than the +-0.3 scatter of single readings: **one own width (~5.2, the mean of both runs
5.17) fits both** within 0.1; the drawn 5.4 / 5.1 are each within noise of their own run (5.4 is 0.14 above its middle
mean). Optional: draw both at 5.2.

### O2 (ok): J3_6 east of the jog, y 80.2 (TFN001/10, x 466-500 in the box)

9 cuts x 469-501: photo centre +0.26..+0.61 below the drawn line (mean **+0.37**: y ~80.57). Below the 0.5 noise
limit; the run continues east out of the box (the neighbouring reviewer can confirm over its full length).

### O3 (ok, report only, answer to c): U2.K6's neck east at (476-481, 247)

Photo: K6 joins the large pour east of it through one short neck. `cut X 247.3 --angle 90 --len 12`, x 475 / 476.5 /
478 / 479.5 / 481: widths 7.63 / 6.44 / **6.23** / 6.33 / 7.25, centre y 246.8-247.1; it flares into the ball at x ~475
and into the pour at x ~482 (~7 mil long). Elsewhere the pour keeps ~5.6 from K6. **Pour** (the pour's single join to K6,
like one spoke ~6.3 wide), not a plain trace: for the zones step (a join on U2.K6, one spoke E ~6.3, or the outline run
to the ball).

### O4 (ok): small consistent offsets below noise

- U0_TXD diagonal TFN002/1 (G10 -> (410.5, 82.9)): 11 cuts, mean -0.30 (photo x+y ~0.4 smaller), one -0.80 at
  (402.5, 90.9) on a scratch.
- J3_21 diagonal TFE001 (K10 -> J9): 6 cuts, mean +0.35 (+0.23..+0.58; photo x+y ~0.5 smaller). Both balls named, axis
  within 0.5 of both centres.
- E5-E4 link centre +0.2 (O1).

## 1. Completeness

Every plain trace on the photo in the box is drawn; no drawn track lies on bare laminate. Balls with no trace on the
photo (and none drawn): E10, E9, E8, F7, F1 (in a clearance ring of the bottom-left pour), G6, G4, H5, H4, J10, K9;
VU003 (GND) and VU006 (J3_8 beyond its drawn trace) have no further F.Cu copper.

**Undrawn pours / areas (for the zones step):**

| place | what | touches (in the box) |
|---|---|---|
| y ~9-70 across the box (x 290-500+), lobe down to y ~100 at x 290-345 (V-notch at (330-345, 85-100)) | top pour from the board's top edge; lower edge ~66-70, ~7 above J3_6 (y 75), steps at x ~467 with J3_6's jog | nothing in the box (VU006 in a dark clearance ring at (301.4, 97.2)) |
| x ~488-500, y ~85-112 | pour edge east of the U0_TXD / P2_6 diagonals | nothing in the box |
| x ~475-500, y ~205-430 (east edge of the box), bays around J3_10's loop and the K-column vias | large pour | **U2.K6** (neck O3); keeps clear of VU036, K5 / VU063, K4, VU070, VL006, VL014, VL017 |
| x ~320-350, y ~383-430 (continues south), finger east along y ~388 to x ~354 | bottom-left pour | nothing in the box (F1 in a clearance ring) |
| chain of diamonds + necks at x 388 / y 357.5, VL012's diamond | GND pour fill between the balls (D2) | VL012 |

## 2. Path (centrelines)

Interior cuts (>= 3 mil from corners, outside lands), per track: number of cuts, mean / median offset (photo minus
drawn, + = left of the drawing direction), largest |offset|, raw widths.

| track | net | cuts | mean / median | max | raw width (median) |
|---|---|---|---|---|---|
| TFN001 (box part) | J3_6 | 72 | +0.04 / +0.01 | 0.61 | 2.74-4.61 (3.33) |
| TFN002 (box part) | U0_TXD | 37 | -0.12 / -0.08 | 0.80 (scratch) | 2.70-4.40 (3.49) |
| TFN003 (box part) | P2_6 | 55 | +0.02 / +0.01 | 0.45 | 2.80-4.03 (3.43) |
| TFN004 (box part) | TCK_SWCLK | 18 | -0.03 / +0.01 | 1.02 (y 435, outside the box) | 2.95-4.59 (3.49) |
| TFE001 | J3_21 | 6 | +0.35 / +0.34 | 0.58 | 3.08-3.55 (3.25) |
| TFE002 | J3_21 | 18 | -0.00 / +0.01 | 0.29 | 3.02-3.79 (3.36) |
| TFE003 | J3_21 | 23 (+3 at H8's exit y 186.2: 186.10-186.40) | -0.00 / -0.01 | 0.22 | 2.96-3.51 (3.16) |
| TFE004 | J3_19 (J7-K7, y 215.3) | 20 (link cuts) | -0.01 | 0.23 | 3.09-3.75 |
| TFE005 | J3_19 | 17 | +0.04 / +0.03 | 0.37 | 3.07-3.82 (3.27) |
| TFE008 | J3_10 | 17 | +0.02 / +0.03 | 0.37 | 2.92-3.93 (3.43) |
| TFE009 | TDO_SWO | 15 | +0.04 / +0.01 | 0.34 | 3.11-3.84 (3.58) |
| TFE010 | P1_15 (45-deg K8 -> VU036) | 21 (flares excluded) | -0.04 | 0.34 | 3.05-3.93 |
| TFE011 | SPIFI_CS | 7 | -0.05 / -0.04 | 0.16 | 3.21-3.90 (3.45) |
| TFE012 / TFE013 | VDD | 9 / 11 | +0.2 / +0.01 | 0.48 / 0.19 | O1 |
| TFE015 | VDD (wide, 45 deg) | 22 | -0.08 | 0.30 (free part) | 8.55-9.74 |
| TFE017/1 | P1_17 | 3 | +0.07 | 0.2 | 3.0-3.3; TFE017/2: D1 |
| TFE026 | BUCK_MODE | 9 (flares excluded) | -0.02 | 0.32 (at the ball flare) | 3.46-3.92 |
| TFE041 / TFE042 | GND | 20 / 7 | -0.02 / -0.02 | 0.25 / 0.17 | D2 |
| TFM004 (box part) | USB0_VSSA | 13 | -0.01 / +0.07 | 0.43 | 2.92-3.88 (3.19) |
| TFM006 (box part) | USB0_DM | 15 (+3 on the E2 exit x 306.87: 306.87-307.12) | +0.03 / +0.01 | 0.25 | 3.27-3.81 (3.64) |
| TFM007 (box part) | USB0_DP | 7 (+2 on x 300.5: 300.27 / 300.67) | +0.08 / +0.10 | 0.21 | 3.08-4.03 (3.55) |
| TFM008 (box part) | P0_0 | 14 | +0.06 / +0.08 | 0.28 | 3.06-4.22 (3.38) |
| TFM009 (box part) | P0_1 | 5 | -0.19 / -0.22 | 0.28 | 3.10-3.61 (3.39) |
| TFM010 (box part) | P2_9_P1_0 | 7 | -0.03 / -0.03 | 0.71 (H1's flare) | 3.07-3.76 (3.18) |
| TFW005 (box part) | I2C0_SCL | 8 | -0.09 / -0.16 | 0.28 | 3.28-4.13 (3.49) |
| TFW006 (box part) | J3_8 | 10 | +0.06 / +0.03 | 0.24 | 2.75-3.76 (3.15) |

Corners: every run on its measured axis, so each corner (the intersection) is on the photo's bend; at zoom 7-14 every
bend of the overlay sits on the photo's. The ends named "inside the land on the axis" were checked: TFE015 (axis 1.26
from F10's centre, 4.28 from VU007's), TFE010 (1.1 / 1.3 from K8 / VU036), TFE026, TFE003/1 (H8, y 186.2), TFM006/1 (E2,
x 306.87), TFE005/2 (0.35 from VU062's centre: within 1 mil, the orchestrator's later stub rule), TFE008/1 (0.95 above
VU054's centre).

## 3. Width

All thin tracks read raw 2.7-4.0 along their runs (medians 3.0-3.6): thin 3.5 right; no trace is wider or narrower
along its run (single readings 4.2-4.6 are at bends, flares or scratches). Dogbones / short links (narrowest reading of
the free neck, `cut` every 0.75 mil):

| link | drawn | narrowest | class | axis offset at the narrowest |
|---|---|---|---|---|
| TFE015 F10-VU007 | 9.4 | 8.55 | wide | +0.02 (on the drawn 45-deg line) |
| TFE016 F9-VU015 | 9.4 | 8.85 | wide | +0.04 |
| TFE019 F8-VU026 | 9.4 | 8.97 | wide | +0.19 |
| TFE020 G8-VU027 | 9.4 | 8.75 | wide | -0.01 |
| TFE018 H9-VU018 (ball and ring overlap) | 9.4 | waist 13.2 | wide | -0.41 |
| TFE021 J8-VU028 | 3.5 | 4.56 | thin | +0.22 (0.26-0.69 in the 2-mil free part) |
| TFE010 K8-VU036 | 3.5 | 3.05 | thin | -0.01 |
| TFE022 G7-VU044 | 3.5 | 3.32 | thin | -0.04 |
| TFE023 H7-VU045 (overlap) | 9.4 | waist 11.4 | wide | +0.29 |
| TFE024 E6-VU051 | 3.5 | 3.45 | thin | -0.29 |
| TFE025 F6-VU052 | 9.4 | 9.16 | wide | -0.23 |
| TFE026 H6-VU053 | 3.5 | 3.46 | thin | +0.02 |
| TFE039 J6-VU046 | 9.4 | 9.02 | wide | -0.17 |
| TFE040 K6-VU046 | 7.4 | 7.13 (7.13-7.69) | mid | +0.28 |
| TFE007 J5-VU054 | 3.5 | 3.49 | thin | -0.23 |
| TFE027 G5-VU061 (overlap) | 9.4 | waist 13.5 | wide | +0.53 (waist of a merged blob) |
| TFE028 K5-VU063 (touching) | 9.4 | 10.3 | wide | -0.10 |
| TFE029 F5-VU060 | 3.5 | 5.45 | thin (<= 5.5, ring gap 1.9: flare) | +0.02 |
| TFE014 E4-VU068 | 9.4 | 9.39 | wide | +0.09 |
| TFE030 E3-VU069 | 3.5 | 2.85 | thin | +0.11 |
| TFE031 G3-VU071 (overlap) | 9.4 | waist 12.2 | wide | +0.42 |
| TFE032 F3-VU004 | 3.5 | 4.43 | thin | -0.15 |
| TFE033 J3-VL005 | 9.4 | 9.61 | wide | -0.04 |
| TFE034 K3-VL006 | 3.5 | 4.85 | thin | -0.29 |
| TFE006 VU062-J4 | 3.5 | 3.27 | thin | -0.11 |
| TFE035 J2-VL013 | 3.5 | 3.89 | thin | +0.05 |
| TFE036 J1-VL016 | 3.5 | 4.12 | thin | +0.07 |
| TFE037 K2-VL014 | 3.5 | 3.72 | thin | -0.20 |
| TFE038 K1-VL017 | 3.5 | 3.85 | thin | -0.13 |

(e) Every dogbone lies on its photo neck's axis: offsets within +-0.3 at the narrowest part (the merged blobs TFE027 /
TFE031, which have no neck, 0.4-0.5 at the waist); only the first cut at the ball edge, in the flare, reads up to -0.66
on the SE-going links. The off-45 directions (up to 20 deg) are the photo's.

## 4. Ends and joins

`tools\trackcheck.py D F.Cu --box 290 0 500 430`: 275 segments, 41 groups joined, 1 open (g01, the GND pour group: 40
pieces, zones step), 0 not drawn yet, **0 EXTRA JOIN, 0 loose**. Every track ends in the land the photo shows it
entering; the dead ends TFE041 (388, 299) and TFE042 (414.5, 357.4) end ~3 inside a pour diamond (D2).

## 5. Lands, balls and via rings beside tracks (drawn gap < ~5.5)

`measure.py D cut F.Cu <centre> --angle <towards the track> --len 18` (edge and gap) plus edge profiles from the centre
at +-15 / +-30 deg; `circle` fits for the vias. F.Cu balls read on average a little large (most 8.4-8.8 against 8.36);
the via rings read 7.6-8.0 on free sides (fits r 7.63-8.00).

| object | net | direction | track | photo edge / drawn edge | photo gap | drawn gap | shape |
|---|---|---|---|---|---|---|---|
| U2.D1 | USB0_VDDA3V3 | E | TFM006/3 USB0_DM | 8.39 / 8.36 | 4.28 (5.23 / 4.53 at y +-2.7) | 4.54 | round |
| U2.D10 | P2_5 | E | TFW006/2 J3_8 | **9.86** / 8.36 (8.85 / 8.97 at +-15 deg) | **3.72** (4.68 / 4.39 at y +-2.8) | 4.80 | reads larger: a bump E |
| U2.D7 | SPIFI_MOSI | SE | TFW005/7 I2C0_SCL | 8.98 / 8.36 | **3.04** (3.82 / 3.78 at +-2 along) | 4.19 | reads larger all round (8.5-9.0) |
| U2.D7 | SPIFI_MOSI | E | TFW005/6 I2C0_SCL | 8.98 / 8.36 | 4.13 | 4.55 | as above |
| U2.D8 | J3_6 | SSE (73 deg) | TFW005/5 I2C0_SCL | 8.64 / 8.36 | 5.38 | 5.38 | round |
| U2.E1 | USB0_DP | NW | TFM006/2 USB0_DM | 8.64 (8.93 / 8.39 at +-2 along; 9.33 at -150) / 8.36 | 4.21 (3.51 / 4.71) | 4.67 | reads larger, a bump at -150 |
| U2.E10 | - | S | TFN001/4 J3_6 | 8.31 / 8.36 | 5.35 | 5.41 | round |
| U2.E2 | USB0_DM | N | TFM004/2 USB0_VSSA | **7.80** / 8.36 (8.74 / 8.51 at +-15) | 4.93 | 4.42 | a narrow dip at N (a scratch crosses there), not a flat |
| U2.E6 | I2C0_SDA | W | TFE011/2 SPIFI_CS | 8.55 / 8.36 | 4.67 | 4.92 | round |
| U2.E9 | - | NW | TFN001/3 J3_6 | **9.14** / 8.36 (8.62 / 8.56 at +-2 along) | **3.52** (4.20 / 4.21) | 4.39 | reads larger, a bump NW |
| U2.F10 | VDD | W | TFN001/6 J3_6 | 8.83 / 8.36 | 4.87 | 5.26 | reads larger, round |
| U2.F7 | - | W | TFE003/5 J3_21 | 8.47 / 8.36 | 5.33 | 5.42 | round |
| U2.F8 | VDD | S | TFE003/3 J3_21 | 8.79 / 8.36 | 4.85 | 5.40 | reads larger, round |
| U2.G1 | P0_1 | W | TFM008/2 P0_0 | 8.46 / 8.36 | 3.94 (4.96 / 4.69 at y +-2.7) | 4.35 | round (P0_0 reads 3.83 there) |
| U2.G8 | GND | SE | TFE003/2 J3_21 | 8.68 / 8.36 | 4.02 | 4.30 | reads larger, round |
| U2.H10 | P1_17 | S | TFN003/2 P2_6 | 8.42 / 8.36 | 4.01 | 4.29 | round |
| U2.H10 | P1_17 | SE | TFN003/3 P2_6 | 8.69 / 8.36 | 3.87 | 4.30 | round |
| U2.H5 | - | E | TFE005/2 J3_19 | 8.54 / 8.36 | 4.31 | 4.52 | round |
| U2.H6 | BUCK_MODE | E | TFE005/2 J3_19 | 8.35 / 8.36 | 4.62 | 4.52 | round |
| U2.J1 | J3_20 | SW | TFN004/3 TCK_SWCLK | 8.56 / 8.36 | 4.07 (4.74 / 4.33) | 4.10 | round |
| U2.J1 | J3_20 | W | TFN004/2 TCK_SWCLK | 8.71 / 8.36 | 4.22 | 4.56 | round |
| U2.J10 | - | NW | TFN003/5 P2_6 | 8.66 / 8.36 | 4.39 | 4.70 | reads larger, round |
| U2.J10 | - | W | TFN003/4 P2_6 | 8.72 / 8.36 | 5.53 | 5.71 | round |
| U2.J3 | GND | N | TFE009/2 TDO_SWO | 8.17 / 8.36 | 5.11 | 4.96 | round (slightly small at N) |
| U2.J8 | J3_23 | S / SE / E | TFE002/4 / /3 / /2 J3_21 | 8.75 / 8.74 / 8.61 vs 8.36 | 3.59 / 3.69 / 4.40 | 4.00 / 4.10 / 4.67 | reads larger all round |
| U2.K10 | J3_21 | N | TFN003/6 P2_6 | **8.3-10.0** / 8.36 (x 467.7 / 466.6 / 465.5) | **3.02-4.96** | 4.72 | irregular bump NNW (fit centre 0.45 W / 0.33 N of the drawn) |
| U2.K10 | J3_21 | NE | TFN003/7 P2_6 | 7.96 / 8.36 | 5.38 | 4.83 | round |
| U2.K3 | CLK0 | N | TFE009/2 TDO_SWO | 8.48 / 8.36 | 4.64 | 4.96 | round |
| U2.K6 | GND | S | TFE008/1 J3_10 | 8.65 / 8.36 | 4.93 | 5.36 | round |
| VU003 | GND | SE | TFN002/1 U0_TXD | 7.25 / 7.91 | 5.15 | 4.64 | reads smaller (7.46 / 7.61 at +-15), round |
| VU007 | VDD | NW | TFN001/7 J3_6 | 7.45 / 7.91 | 5.52 | 4.76 | reads smaller, round |
| VU008 | P1_17 | N | TFN002/2 U0_TXD | 7.42 / 7.91 (7.27 / 7.38 at +-15) | 5.10 (4.53 at x 416) | 4.31 | reads smaller, round |
| VU008 | P1_17 | SE | TFN003/5 P2_6 | **6.87** / 7.91 (7.09 / 7.26 at +-10) | **5.91** (5.24 at 55 deg) | 4.46 | **flat, cut back ~1.0**, parallel to P2_6's diagonal |
| VU016 | SPIFI_MOSI | W | TFN003/8 P2_6 | 7.51 / 7.91 | 4.61 | 4.14 | reads smaller, round |
| VU016 | SPIFI_MOSI | NE | TFN002/5 U0_TXD | 7.23 / 7.91 (7.27 / 7.80 at +-15) | 4.97 | 4.21 | reads smaller (maybe slightly flat) |
| VU018 | P1_16 | NNW (-115) | TFN003/3 P2_6 corner | 7.22 / 7.91 | 5.56 | 4.39 | reads smaller along that axis (also 7.13 on the opposite side), round |
| VU036 | P1_15 | NE | TFN003/9 P2_6 | 7.41 / 7.91 | 4.82 | 4.31 | reads smaller, round |
| VU069 | VBUS | N | TFE013 VDD | 7.72 / 7.91 | 5.51 | 5.39 | round |

Only VU008's SE side is clearly cut back (flat). The other rings read 0.3-0.7 smaller towards the tracks but stay
round (the F.Cu ring edge scatters +-0.3). Several balls carry local bumps (D10 E, E9 NW, K10 NNW, E1 W-NW): they
shrink the photo gap by 0.5-1.7; the tracks beside them sit on their centrelines, so nothing to move (for step 8a's land
review).

## 6. Clearance (the orchestrator's DRC list)

Photo gap raw = design (offset 0). In every pair the drawn centrelines match the photo (offsets given); the drawn gap
differs from the photo's only because the lands / rings / traces read wider or narrower than drawn. **No change to any
track**; the photo gaps for step 8:

| pair | drawn | photo gap (cuts) | centrelines |
|---|---|---|---|
| J3_6 vs U0_TXD (y 75 / 82.93, x 410-448) | 4.43 | 4.26 / 4.00 / 4.21 / 4.20 (x 415-445) | 75.18 / 74.81 / 75.18 / 75.06 and 82.94 / 82.75 / 83.11 / 82.94; widths 3.4-4.1 |
| U0_TXD vs VU008 | 4.31 | 5.10 (x 418.6), 4.53 (x 416) | U0_TXD 82.75-83.03; ring N 7.42 |
| P2_6 vs U0_TXD (x 463-473) | 4.88 | 4.80 / 4.47 / 4.88 | 97.96 / 97.67 / 98.00 and 106.40 / 106.28 / 106.20 |
| U0_TXD vs VU016 | 4.21 | 4.97 | track +0.14; ring NE 7.23 |
| U2.K10 vs P2_6 | 4.68 | 3.02 / 3.35 / 4.96 (x 465.5 / 466.6 / 467.7); 5.38 NE | P2_6 106.19-106.39; K10 bump |
| U2.D10 vs J3_8 | 4.76 | 3.72 (y 121.3), 4.68 / 4.39 (y 118.5 / 124) | J3_8 292.49-292.92; D10 bump E |
| J3_6 vs VU007 | 4.76 | 5.52 | J3_6 +0.13 |
| U2.J10 vs P2_6 | 4.66 | 4.39 (NW), 5.53 (W) | P2_6 419.28 |
| P1_17 vs P2_6 (diagonals) | 4.40 | 5.14 / 5.06 / 4.77 (x-y 304 / 306 / 308) | P1_17 x+y 523.9-524.3, P2_6 535.5-536.1 (drawn 524.3 / 535.47) |
| P2_6 vs VU008 | 4.46 | 5.91 (45 deg), 5.24 (55 deg) | VU008 SE flat |
| U0_TXD vs VU003 | 4.64 | 5.15 | track -0.13 |
| P2_6 vs VU016 | 4.14 | 4.61 | P2_6 x 490.83 |
| U2.H10 vs P2_6 | 4.25 | 4.01 (S), 3.87 (SE) | P2_6 y 135.52, diagonal -0.2 |
| P2_6 vs VU018 | 4.39 | 5.56 | |
| U2.E9 vs J3_6 | 4.35 | 3.52 / 4.20 / 4.21 | J3_6 +0.11; E9 bump NW |
| J3_6 vs J3_8 | 4.28 | 4.17 / 4.55 / 4.46 | J3_8 x+y 430.12-430.16 (drawn 430.43), J3_6 441.32-441.38 (441.43) |
| U2.G8 vs J3_21 | 4.26 | 4.02 | |
| P2_6 vs VU036 | 4.31 | 4.82 | |
| U2.J8 vs J3_21 | 3.96 | 3.59 / 3.69 / 4.40 (S / SE / E) | J3_21 198.41, x+y 639.41, x 449.99 (drawn 198.4 / 639.5 / 449.9) |
| U2.D7 vs I2C0_SCL | 4.15 | 3.04 / 3.82 / 3.78 (SE), 4.13 (E) | SCL x+y 513.25 (-0.28), x 292.53 (+0.23); D7 reads 8.5-9.0 (place mostly west of x 290) |
| I2C0_SCL vs SPIFI_CS | 4.47 | 4.80 / 4.52 / 4.29 | SCL x+y 513.66-513.82, CS 525.08-525.36 (drawn 513.65 / 524.92) |
| U2.E6 vs SPIFI_CS | 4.89 | 4.67 | |
| U2.H5 vs J3_19 | 4.48 | 4.31 | |
| U2.H6 vs J3_19 | 4.48 | 4.62 | |
| U2.J3 vs TDO_SWO | 4.92 | 5.11 | |
| U2.K3 vs TDO_SWO | 4.92 | 4.64 | |
| U2.E2 vs USB0_VSSA | 4.38 | 4.93 | |
| U2.E1 vs USB0_DM | 4.63 | 4.21 / 3.51 / 4.71 | DM x+y 692.96-693.5 (drawn 693.0) |
| U2.G1 vs P0_0 | 4.31 | 3.94 / 4.96 / 4.69 | P0_0 357.47-357.81 |
| U2.D1 vs USB0_DM | 4.50 | 4.28 / 5.23 / 4.53 | DM 292.16-292.31 |
| U2.J1 vs TCK_SWCLK | 4.06 | 4.07 / 4.74 / 4.33 (SW), 4.22 (W) | TCK x-y 10.10 (drawn 10.26), x 420.44 |
| USB0_DM vs USB0_DP (part in the box, y <= 430) | 4.52 | verticals y 413: 4.03 (drawn 4.71); diagonals 4.25 / 4.31 / 4.60; verticals y 428 / 430: 4.59 / 4.45 | DM 292.32 / x-y -126.30 / 300.49-300.76; DP 300.27 / x-y -115.06..-115.38 / 308.65-308.72 |
| USB0_DP vs VL024 (323.1, 456.9) (outside the box) | 4.62 | 4.94 | DP 308.78; ring W 7.47 |
| USB0_DP vs VL033 (323.1, 519.3) (outside the box) | 4.62 | 4.80 | DP 308.74; ring W 7.49 |
| C4.1 vs USB0_DM (outside the box, y 496-503) | 4.11 | 3.00-3.91 | DM 300.52-300.89, reads 4.0-4.4 wide there; C4.1 E edge 11.0-11.8 (drawn 11.2) |
| C4.2 vs USB0_DM (outside the box, y 460-467) | 4.11 | 3.66 / 3.88 (y 467 / 460), ~3.2 at y 463.9 (a speck) | DM 300.66-300.87, 4.0-4.2 wide; C4.2 E edge 11.25-11.42 |

## What I checked and found right

- All 54 tracks / 108 segments in the box against the photo: 412 interior perpendicular cuts (plus 307 in a first pass
  including the corners), ~250 dogbone cuts, ~200 dedicated cuts / circle fits: every centreline within noise, every
  width class right, every corner on the photo's bend, every off-45 segment a dogbone on its neck axis.
- All 35 vias and 60 balls in the box: every one that a track enters is the one the photo shows; no extra join, no loose
  copper (`trackcheck`).
- The 36 DRC pairs of the brief (section 6) and 39 land / ring sides (section 5) measured.
- Completeness over the whole box (20 tiles at zoom 6-7 plus ~20 close-ups): no missing and no extra trace.

## Orchestrator's decisions (2026-11-24)

- **O1 adopted:** both VDD links (TFE012 E5-E4, TFE013 E4-F4) get one own width, 5.2 (were 5.4 / 5.1).
- D1 (H10 -> VU008 neck slanted ~20 deg, 0.5-0.6 off only inside the flare): not changed (no difference at 1x).
- D2 (the GND "stub" at x 388 and its branch are pour: diamonds joined by 2.7-3.0 necks): TFE041 / TFE042 stay as tracks
  for now; step 6 decides (a zone with the original's ~6 mil ball clearance, or the tracks).
- VU008's ring cut back flat ~1 mil facing P2_6 (photo gap 5.9 vs 4.46 drawn) and the ball bumps (D10, E9, K10, E1):
  step 8, with the other outer-ring flats.
