# Step 5 review: F.Cu tracks south of the BGA (reviewer rfs, review 1)

Area: box x 180-645, y 375-725 mil (L3, L2, J2, J1, L7 / C13 / L6, R2, L1 / L4, the bottom half).
Seen: the F.Cu photo (4TopNoMask) and the shared drawing only (`view.py`, `items.py`, `measure.py`,
`trackcheck.py`). Not opened: the track decision files, drafter reports, netlist readings.

F.Cu layer offset used throughout: design width = raw + 0.5, so a design gap = raw gap - 0.5.
Noise: ~0.3-0.5 mil on a centreline.

## Summary

| class | count |
|---|---|
| wrong | 3 (one clear: the two J2 jogs; two marginal 0.6 mil offsets) |
| doubtful | 0 |
| ok | 2 DRC items checked on the photo, 36 tracks / 81 segments checked |

- **No missing plain traces and no extra tracks** in the box. Every plain trace on the photo is drawn, every
  drawn track has copper under it.
- `trackcheck.py A F.Cu --box 180 375 645 725`: 34 groups joined, 2 open (F01, F03 = the GND pours, see the
  zones list), **no EXTRA JOIN, no loose**.
- Width classes all right (thin raw 1.9-2.9, wide raw 7.5-8.5, VBUS 6.7 and VIN 6.4 fit their own widths).
- Both DRC items are what the photo shows (details below): nothing to change on the tracks.

## Findings: wrong

### W1. USB_DM_CONN and USB_DP_CONN: the jogs into J2.2 / J2.3 are ~2.5 mil too far south
Place: (298-301, 558-567) for USB_DM_CONN (TFS004/3-4), (315-318, 558-567) for USB_DP_CONN (TFS006/3-4).
Photo: both wide traces run straight at x 300.9 / 315.4 down to y ~559, then shift to the land axis between
y ~560 and ~565, above the J2 land tops. The right edge of the DM trace steps in from x 305.0 (y <= 561) to
~303.5 (y 563-566), so the trace has already jogged before it reaches the land (a straight trace at x 301 would
stick out of the land's right edge, which the photo does not show).
Measured (`measure.py A cut F.Cu 308.5 Y --angle 0 --len 15`, both plateaus, photo centre x):

| y | DM photo | DM drawn | DP photo | DP drawn |
|---|---|---|---|---|
| 556 | 300.90 | 301.00 | 315.39 | 315.40 |
| 558 | 300.88 | 301.00 | 315.38 | 315.40 |
| 560 | 300.48 | 301.00 | 315.81 | 315.40 |
| 562 | 299.70 | 301.00 | 316.76 | 315.40 |
| 563 | 299.22 | 301.00 | 316.93 | 315.40 |
| 564 | 298.94 | 300.64 | 317.28 | 315.70 |
| 565 | 298.82 | 299.64 | 317.44 | 316.70 |
| 566-568 | 298.51-298.57 | 298.31 | 317.65-317.75 | 318.00 |

Drawing: jogs (301.0, 563.7) -> (298.31, 566.39) and (315.4, 563.7) -> (318.0, 566.3): the photo centreline
differs by up to 1.8 mil (DM, y 563) and 1.6 mil (DP, y 564). The photo widens to 9.4-9.8 raw over y 554-565
(flare into the land: teardrop, not drawn); the shift of the centre is the jog.
Suggested change: start both jogs ~2.7 mil earlier, keeping 45 degrees:
DM (301.0, 561.0) -> (298.31, 563.69), DP (315.4, 561.0) -> (318.0, 563.6); the rest unchanged.
(Subtle at 1x, but the drawn DM copper sticks out ~1.5 mil right of the photo's edge over y 562-567.)

### W2. USB_GND_CONN horizontal 0.6 mil north of the photo centreline (marginal)
Place: TFS021/1, (362-396, 582.7).
Photo: 11 cuts every 3 mil, x 365-395 (`measure.py A cut F.Cu --at X,582.7 --angle 90 --len 9`): centre y
583.23-583.47 (mean 583.33), raw width 8.02-8.49. Edge fits: top edge ~579.1-579.3, bottom ~587.4-587.8.
Drawing: y 582.7 (the J2.5 land centre). Offset 0.63 mil.
The diagonal TFS021/2 to L4.2 is right (offsets 0.0-0.1 at 403-413; x-y -186.3 measured vs -186.2 drawn), so
the photo bend is at ~(397.1, 583.3) vs drawn (396.5, 582.7).
Note: the J2.5 land itself reads centre y 583.14 on the photo (`rect`, hint 10.8 x 34) vs drawn 582.7, so the
trace probably does run through the real land centre. Suggested change (optional, only 0.6 mil): horizontal at
y 583.3, bend (397.1, 583.3), end inside J2.5 on the axis at (357.37, 583.3).

### W3. P1_16 diagonal 0.6 mil north-east of the photo centreline (marginal)
Place: TFS019/1, VL008 (410.5, 396.7) -> (434.13, 420.33).
Photo: 8 perpendicular cuts x 419-433 (`cut --angle 135 --len 6`): x-y 12.77-13.15, mean 12.99; edge-line fits on
both edges (`edgeline`, 14 points each, rms 0.10-0.13): edges at x-y 11.40 and 14.46 -> centre x-y 12.93,
raw width 2.16.
Drawing: x-y 13.80 (one 45-degree segment from the VL008 centre). Offset 0.61 mil (perpendicular).
The photo axis passes 0.6 mil from the VL008 centre, so naming the via is per the end rule; the cost is that the
whole 33-mil diagonal sits 0.6 mil off. Suggested change (optional): diagonal on x-y 12.93, i.e. bend at
(434.13, 421.2), running up to near the via and a short last bit to the VL008 centre inside the ring.
(The P1_15 diagonal next to it is right: x-y -7.26 measured vs -7.30 drawn.)

## Findings: doubtful

None.

## DRC items (checked on the photo): ok

### USB0_DM wide track between U2.D1 and U2.E1 (drawn gap 4.70 to D1): ok
Cuts across D1 / trace / E1 at y 362, 364, 366.73, 369, 371 (`cut F.Cu 296.6 Y --angle 0 --len 20`, light and
`--dark`). Narrowest at the ball centre row y 366.73:
- D1 copper right edge 287.94, trace 292.88-300.30 (centre 296.59, raw 7.42), E1 left edge 304.90.
- Photo gap trace - D1: **raw 4.94, design 4.44** (drawn 4.70-4.74).
- Photo gap trace - E1: **raw 4.60, design 4.10** (drawn ~4.55; may show in DRC too).
- Trace centre 296.59-296.75 over y 362-371 (drawn 296.6). Raw width here 7.2-7.9.
The photo gap is as small as (in fact a little smaller than) the drawn one; the trace is placed right. Keep
as drawn; accept the gap as the photo's.

### VL014 (GND) vs the L3.7 land (USB0_DM), drawn gap 4.35: ok for the tracks; land corner artefact
Rays from the VL014 centre at 0-60 degrees (`edges F.Cu 283.8 430 ...`), gap = ring edge to next copper:
0 deg 5.07, 5 deg 4.92, 10 deg 5.17, 15 deg 5.75, 20 deg 6.08, 25 deg 6.09, 30 deg 7.03, 35 deg ~6.5-7.0,
40 deg 7.32, 45 deg 8.53 (raw).
- Towards the drawn land corner (294.66, 436.4), ~30 deg: photo **raw 7.0 / design 6.5**; the drawn square
  corner is ~2 mil closer than the photo copper. The photo land L3.7 has no sharp top-left corner there
  (`rect` hint 8 x 23.6: left 295.47, top 436.95; the copper rounds off).
- The photo's nearest approach of USB0_DM copper to VL014 is the trace beside the via (0-5 deg, y ~430-431):
  **raw 4.9-5.1 / design 4.4-4.6**; drawn there 5.0 (track 0.15 mil east of the photo centre, within noise).
So the 4.35 comes only from the square corner of the drawn L3.7 land, not from a track. Suggestion for the
pads / DRC step: round the L3 land corners (radius ~2 mil would match), or accept. No track change.
(Also seen: the photo's L3.7 + trace copper spans x 295.5-305.0 at y 440-448, so the drawn track sticking out
of the land's right side to 305.55 matches the photo within 0.35.)

## What was checked and found right (ok)

Automated batch of perpendicular cuts along every drawn segment in the box (`measure.py A cut F.Cu`, about
every 7 mil, 317 cuts on 81 segments of 36 tracks), plus ~200 targeted cuts / edge fits at bends, ends and
links. Offsets below are |photo centre - drawn centre| on cuts outside lands and vias.

| track | net | w | cuts (clean) | max / mean offset | raw width | notes |
|---|---|---|---|---|---|---|
| TFS001, TFS002 | VBUS | 6.7 | 14 (8) | 0.22 / 0.16 | 6.13-6.72 | via VL024 on the axis |
| TFS003 | VBUS | 6.7 | 14 (9) | 0.22 / 0.10 | 5.89-6.56 | L1.1 -> J2.1, 45-degree bend right |
| TFN020 (part x >= 180) | VIN | 6.4 | 10 | x+y 815.4-815.7 vs 816.1: 0.37 | 5.5-6.1 | leaves L1.2 at its SW corner |
| TFS004 | USB_DM_CONN | 8.5 | 16 + 24 | 0.23 on the vertical | 7.77-8.03 | see W1 for the J2 jog; L3 end jog within 0.5-0.7 in the flare |
| TFS006 | USB_DP_CONN | 8.5 | 16 + 24 | 0.21 on the vertical | 7.69-8.08 | see W1; L3 end jog within ~0.6 in the flare |
| TFS005, TFS007 | DM / DP_CONN | 8.5 | - | - | - | via-to-trunk joins wholly inside the via ring + trunk (photo: vias merge with the traces) |
| TFS008 | USB0_ID | 3 | 21 | 0.27 / 0.12 | 2.03-3.24 | both bends right; enters L3.4 at y 488.2 (axis 1.2 off the centre, end on axis) |
| TFS009 | USB0_ID | 3 | 14 | 0.17 / 0.06 | 2.12-2.84 | L3.4 -> J2.4, end inside J2.4 on the axis |
| TFS010/3-4 | USB0_DM | 8.5 | 11 + 10 | 0.31 / 0.19 | 7.49-8.24 | photo centre 301.1-301.2 vs 301.3 |
| TFW014 | USB0_DP | 8.5 | 12 + 10 | 0.42 / 0.12 | 7.70-8.26 | jog to L3.6 at y 432-436 on the photo (drawn 432.8-435.6) |
| TFS012 (part in box) | USB0_VDDA3V3 | 3 | 7 | 0.22 | 1.91-2.47 | ends on its axis inside VL010 (axis 1.6 off the centre) |
| TFS013 | USB0_VDDA3V3 | 3 | 13 | 0.42 / 0.17 | 2.04-2.50 | VL010 -> C13.2, bends right |
| TFS014 | USB0_VDDA3V3 | 3 | 6 + 11 | 0.39 mean (photo x 239.30 vs 239.69) | 1.94-2.66 | within noise |
| TFS016 (part in box) | USB0_VSSA | 3 | 10 | 0.18 / 0.09 | 1.97-2.48 | into L7.2 |
| TFS017 | P0_0 | 3 | 11 | 0.12 / 0.06 | 2.22-2.84 | |
| TFS018 | P1_15 | 3 | 9 + 7 | 0.18 (diag x-y -7.26 vs -7.30) | 2.07-3.08 | |
| TFS019 | P1_16 | 3 | 8 + 8 | 0.6 | 1.94-2.36 | see W3 |
| TFE007 | P0_1 | 3 | 10 | 0.25 / 0.08 | 2.21-2.75 | |
| TFS020 (part in box) | TCK_SWCLK | 3 | 21 | 0.27 / 0.09 | 2.01-2.63 | into J1.1 at y 386.9 (photo 386.65-386.77) |
| TFW006/10-12, TFW007 | P2_9_P1_0 | 3 | 31 | 0.33 / 0.10 | 2.08-2.77 | through VL011 |
| TFS024-TFS027 | J3_9/11/13/15 | 3 | 18 + 6 | 0.45 (J3_13: photo x 394.0-394.4) | 2.4-3.0 | L2 bottom row -> vias; diagonals visible on the photo |
| TFN002/9-12, TFN004/5-7 (part in box) | XTAL2, XTAL1 | 3 | 18 + 11 | XTAL2 diag x+y 615.5 vs 616.0 (0.35); XTAL1 x+y 584.05 vs 584.5 (0.32) | 1.84-2.54 | |
| TFE012, TFE016 (ends only) | J3_22, J3_20 | 3 | 3 | - | - | the in-box part is inside VL004 / VL003; both enter their via on the photo |

Short links (the very-short-link rule, narrowest raw reading):
- TFS023 VL015 -> R2.1 (P1_1_BOOT0): narrowest raw 9.65 (y 443, `cut F.Cu 498.9 Y --angle 0 --len 12`), centre
  499.0-499.2 vs 498.9 -> wide 8.5 right.
- TFS022 R2.2 -> VL025 (J3_12): narrowest raw 7.76 (y 506), centre 498.6-498.8 vs 498.8 -> wide right.
- TFS029 L6.1 -> VL026 (+2V8): narrowest raw 9.32 (y 521), centre 200.2-200.4 vs 200.3 -> wide right.
- TFS028 VL012 -> L3.5 (GND): narrowest raw 4.16 (y 436), centre 337.6-337.9 vs 337.9 -> thin right.
- L3.8 and VL014 (GND) overlap directly on the photo and in the drawing: no track needed, none drawn.

Angles: the only off-45 segments touching the box are TFE016/1 (2.1 deg off) and TFE012/1 (0.19 deg off),
both ball-to-via segments of the BGA area (their in-box part lies inside the via rings; for the BGA reviewer),
and TFE007/3 (0.17 deg, a 0.04 mil x change into L2.7: rounding).

Convention note (ok, no visible effect): TFS025 (J3_11) runs straight down at x 414.44 into VL022 (photo the
same, centre 414.2-414.6) and then jogs 45 degrees to the via centre (417.1, 502.5) inside the ring. The axis
passes 2.7 mil off the via centre, so by the end rule it could simply end on its axis inside the ring; the
copper is identical either way.

## Completeness

Scanned in 20 tiles of 104 x 104 mil at zoom 7 with the overlay, plus zoom 9-18 crops at L3, J2, L2, L7 / C13,
L4.1, L1.2 and the VBUS / VIN runs.
- Missing plain traces: **none**.
- Extra drawn tracks: **none**.

## Undrawn pours / areas for the zones step (in this box)

Z1. **Large GND pour, east and south.** Around J1 (x ~455-630, y ~405-705), the bottom strip (y ~655-705,
from x ~180 to ~610), the area between the L2 bottom-row vias and L4.1 (x ~350-470, y ~505-545), and a
straight finger between the two L2 rows (centre y 456.2-456.6, x ~362-448, raw 7.3-7.6 wide, round west end
~8 mil from the USB0_ID trace; it is pour, not a trace: width = channel between the land rows minus clearance).
Joins: J1.6 and J1.8 (4 thermal spokes each; VL019, VL030 inside them), VL052 and VL067 (4 spokes each),
VL059 (direct), VL042 (direct: its ring sits in a north-south pour strip at x ~457-466), L4.1 (a short neck ~9 mil wide on its east side, x ~447-452,
y ~557-566). Isolated in cut-outs (no F.Cu join): J1.1-J1.5, J1.7, J1.9, J1.10 with their vias; R2 + VL015 +
VL025 (one cut-out); VL034, VL037, VL043, VL051, VL066, VL062-VL065 (one cut-out); the traces through it
(P2_9_P1_0 via VL011, TCK_SWCLK into J1.1) keep a dark gap on both sides.

Z2. **West GND copper (reading group F03, open).** A network of pour pieces:
- the strip along the west board edge (x < ~187) from y ~400 south to a round end at ~(173, 624), just north
  of the VIN trace;
- L7.1 west to VL013 (y ~425-432), L7.1 south to C13.1 (bar at x ~200.4, raw 6.5 at y 450), L7.1 east (y
  ~425-430) to a vertical bar at x ~220.8 (raw 3.7-4.4 at y 420-485, then x ~219.8 and raw 5.4-6.9 down to a
  round end near y ~540; its width follows the space between the land columns, so pour, not a trace); an arm
  from the bar east at y ~450 (x ~222-250, raw 5.7, dead end ~9 mil from the USB0_VDDA3V3 trace), a bump at
  (225-230, 485-490), an arm at y ~408 (raw 7.4) towards the north-west, and C13.1 east side to the bar
  (y ~462-470);
- the area between L1.1 and L1.2 (y ~580-597, x ~175-235) with the triangle under the VBUS diagonal, a finger
  at x ~229 (y ~600-630, round end) and an arm east at y ~590-601 ending with a round end at x ~265, ~8 mil
  west of J2.1.
Joins: L7.1, C13.1, VL013 (and whatever lies west of the box). It does not reach the bottom strip of Z1 on
F.Cu (dark band with VL053, VL055, VL044, VL050 in it), consistent with F01 and F03 being separate groups.

No other islands or odd-shaped pieces in the box. J2.MP (both), L4.2, L1.1, L1.2 have no pour join.
