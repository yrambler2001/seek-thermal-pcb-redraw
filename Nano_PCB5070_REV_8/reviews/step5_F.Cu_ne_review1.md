# Board D, step 5: F.Cu tracks, east area (L5, C22 / C9 / C10, J1) -- independent review (reviewer rne, 2026-11-24)

Shared build only (`items.py`, `view.py`, `measure.py`, `trackcheck.py`; no `--work`, no `draw.py`). I did not open
the track decision files, the drafters' reports or the netlist readings. Box: x 500-645, y 0-660. Units mil; F.Cu
offset 0, so raw = design for widths and gaps. "Offset" = photo centre minus drawn centre, measured along the cut
(`measure.py D cut F.Cu X Y --angle A --len 6..14`, Otsu threshold, levels ~80 / ~230). Directions from an object's
centre: 0 = E (+x), 90 = S (+y, down), -45 = NE, 135 = SW, 180 = W.

Drawn in the box: 21 tracks TFN001-TFN021 (parts of TFN001, TFN002, TFN003, TFN004 run in from the west), 37 segments.

## Verdict

| question | result |
|---|---|
| missing plain traces | **none** |
| extra copper | **one stretch**: P2_6's last ~9 mil into L5.8 runs over bare laminate (W1) |
| centrelines | every other run within noise (median offsets -0.1..+0.27; single cuts <= 0.62, at scratches / flares) |
| widths | every class right: thin runs raw 2.9-4.5, J1.4's neck 6.6-7.1 (mid), wide links 9.4-14 |
| corners / angles | exact 0 / 45 / 90 where the photo bends so; the six off-45 segments are the J1 centre-to-centre links (on the photo neck's axis) |
| ends / joins | every end in the pad / via the photo shows; `trackcheck.py D F.Cu --box 500 0 645 660`: 20 groups joined, 1 open (g01, the GND pour: zones step), **0 EXTRA JOIN, 0 loose** |
| (a) J1.4-VL031 class | **mid is right** (narrowest 6.63, 6.8-7.1 beside it) |
| (b) J1 links on the neck axis | **yes**, -0.09..+0.36 at the waist (12 of 15 cuts within +-0.1) |
| (c) overlapping links drawn wide | **yes**, solid copper 11.5-14.0 wide at the waist everywhere |
| (d) J3_3 past L5.1 | track on its centreline; the photo gap is **2.8-3.7** (drawn 4.44) because L5.1's west end reads 0.5-1.2 larger: no track change, step 8 |
| (e) the three undrawn pieces | all **pour** (pour necks joining pour to pour, no pad / via) |
| DRC: P2_6 vs VU038 | photo gaps 4.83-5.00 vs drawn 4.40-4.45 (the ring reads small on that side); track right |

Findings: **1 wrong** (W1), **1 doubtful** (D1, L5.1's light rim), the rest **ok**.

## Findings

### W1 (wrong) -- P2_6 (TFN003/13) into L5.8: the photo trace turns vertical before the land

- Place: (534, 219)-(542, 227), F.Cu.
- Photo: the 45-degree run from (525.95, 234.7) is on the drawing up to about (534, 226.5) (cuts at x 528 / 531 / 534,
  angle 45: offsets +0.24 / +0.20 / -0.14, w 3.4-4.2). There the trace **turns vertical**: horizontal cuts give
  centres x 534.18 / 534.10 / 534.19 / 534.35 / 534.51 at y 225.5 / 224.5 / 223.5 / 222.5 / 221.5 (w 3.36-3.71, a
  true width for a vertical run), then a flare into L5.8's **lower-left corner** (y 220.5: copper 532.8-537.3; y
  219.5: 533.2-538.3; y 218.5: 534.4-543.4). The trace does not continue up beside the land (cuts at x 536, y 210-216:
  laminate west of the land edge at 536.3-537.3).
- Drawing: the 45-degree segment runs on to L5.8's centre (547.35, 213.3); between about (535.5, 225.5) and (541.5,
  218.5) it lies over bare laminate. Drawn axis minus photo centre (horizontal cuts, `cut ... --angle 0 --len 8`):
  y 225.5 +0.97, 224.5 +2.05, 223.5 +2.96, 222.5 +3.80, 221.5 +4.64, 220.5 +5.14 (in x).
- Suggested change: `... (525.95, 234.7), (534.2, 226.45), (534.2, 221.2), (537.5, 217.9) [inside L5.8's lower-left
  corner]` (or from (534.2, 221.2) on to L5.8 with a stub inside the land). The vertical's axis x 534.2 is the mean of
  the four clean cuts (534.10-534.35); (534.2, 226.45) lies on the existing diagonal x + y = 760.65. Points A / B / C
  checked on the crop with `--mark`. The new vertical passes VU038 (GND) at a drawn gap of 4.44 (photo 5.03, see
  section 5).

### D1 (doubtful) -- L5.1's west end: a thin light rim

- Place: (579.0-580.2, 211-216), F.Cu. Not a track matter; it sets the photo gap of (d) and the DRC item.
- Photo: at y 211-213.3 a 0.5-1.1 mil light rim sits outside L5.1's bright body, separated by a thin dark line
  (cuts from L5.1's centre towards 180: rim to 11.76-12.06 from the centre, body to 10.75-11.0); at y 214-216 the body
  itself reaches 11.37-11.76. Other L5 lands show a similar faint halo. If the rim is copper, the land's west end is
  1.0-1.2 larger than drawn at mid-height.
- Drawing: land edge 10.9 from the centre. Suggested: nothing for step 5; for step 8a (L5's land size / west-end
  shape), decide whether the rim is copper.

## The places the brief named

**(a) J1.4-VL031 (TFN011, mid 7.4).** `measure.py D width F.Cu --angle 135 --len 8` across the neck at (603.5,
488.8) .. (605.5, 490.8): 7.12 / **6.63** / 6.89 / 7.10 / 7.70; free-angle width at (604.3, 489.6): 6.82 (feature at
40.3 deg). Narrowest 6.6 = mid (6.5-8.4) -> **mid right**. Neck centre -0.17 from the drawn 45-degree axis (5 cuts,
-0.17 .. -0.31 except at the land's arc). ok.

**(b) J1 land-to-via links, centre to centre.** Cuts perpendicular to each drawn link at the waist (where land and
ring meet) and 1-2 mil either side (`cut --len 14`), offset of the copper's centre from the drawn line:

| link | drawn angle | waist offsets (3 cuts) | further towards the land |
|---|---|---|---|
| J1.3-VL029 (TFN010) | 37.2 deg | -0.04 / -0.05 / -0.06 | -0.34..-0.44 (the land's arc) |
| J1.5-VL040 (TFN012) | 50.1 deg | -0.05 / -0.04 / +0.23 | -0.21..+0.65 |
| J1.7-VL044 (TFN013) | 55.5 deg | +0.02 / +0.10 / -0.09 | -0.04..+0.52 |
| J1.9-VL051 (TFN014) | 10.6 deg from 0 | +0.36 / +0.02 / +0.25 | +0.57..+0.60, -0.17 |
| J1.10-VL055 (TFN015) | 40.5 deg | -0.04 / -0.03 / -0.04 | +0.32..+0.35, -0.42 |

All on the photo neck's axis. ok.

**(c) Overlapping links drawn wide.** Narrowest solid width at the waist: J1.3 **11.96** (12.1-12.2 beside it),
J1.5 **13.63**, J1.7 **14.00**, J1.9 **12.71**, J1.10 **13.47**, L5.1-VU037 **11.51** (11.6-12.0; vertical cuts at x
600-603.2). All solid copper, wider than 9.4 everywhere: **wide right** (the rest is flare). ok.

**(d) J3_3 (TFN019/3) past L5.1 at (577.7, 213.3).** Track centreline (vertical cuts at y 199-238, 9 spots):
-0.18..+0.16, w 3.25-4.16 (one +0.52 at y 235 in the flare into VU047). Gap, rays from L5.1's centre towards 180 at
y 209-217 (light and `--dark`): photo gap 4.14 / 4.53 / 3.38 / **2.83** / 2.87 / 3.09 / 3.67 / 3.38 / 3.69 / 4.14 at
y 209 / 210 / 211 / 212 / 213 / 213.3 / 214 / 215 / 216 / 217; drawn 4.44. Without the light rim (D1) the gap at y
212-213.3 is 3.7-3.9. The difference is L5.1's west end reading 0.5-1.2 larger (D1) and the trace reading 0.3-0.55
wider on its east side at y 212-214 (w 4.1-4.2 there, 3.3-3.6 elsewhere); the trace's centre is right. **No track
change**; the original's tight gap is for step 8. ok (track).

**(e) Not drawn: trace or pour?** All three are **pour** (each joins pour to pour, touches no pad or via):
- Diagonal neck (575.7, 118)-(570.3, 134): a straight strip ~19 deg off vertical (centres 575.72 / 574.42 / 572.78 /
  571.47 / 570.28 at y 118 / 122 / 126 / 130 / 134), horizontal width 2.93-3.58 (~2.8-3.4 across), between VU012's and
  VU017's clearances; it joins the pour above (x 573-580, y ~108-116) to the pour west of VU017 (x 558-570, y 138+).
- Right-edge strip x ~623-628 beside VU029 / VU037 (y 160-225): width 4.0-5.1 (centres x 625.2-625.6), the pour's
  margin between the via clearances and the pour's right edge (~627.9); 14.6 wide above and below (y 150, 195, 300).
- Line at y 243.5, x ~509-525: width 2.86-3.43 (centres y 243.44-243.63), straight, between P2_6's clearance and
  VU055's (DBGEN) clearance, flaring into the pour at both ends.

## 1. Completeness

Scanned the whole box with overview crops (zoom 6, `--overlay auto --labels`) and zoom 9-40 crops at every track,
link and doubtful spot. **No missing plain trace, no other extra copper.** Vias with no F.Cu trace, as drawn: VU012
(TMS_SWDIO), VU016 (SPIFI_MOSI), VU055 (DBGEN), VU038 (GND, in a closed clearance, not joined on F.Cu).

**Undrawn pours / areas (for the zones step):**
- **GND pour (g01):** top band (y ~11-70, x 500 to the top-right corner), the right margin (x ~605-628 to y ~300,
  x ~610-633 at y 380-660), the fill around the L5 / cap columns and between the J1 columns; **J1.6 and J1.8 lie in
  it joined solid** (no clearance ring).
- **GND lands with relief gaps:** C22.2 + VU065, C9.2 + VU073, C10.2 + VL007 (ring overlapping the land), joined to
  the pour through spokes between dark relief pieces (joins in the zones step).
- **Narrow pour strips** (straight, near-constant width, joining pour to pour; check `min_width` in the zones step):
  the three of (e); between the L5 columns x 563.8-572.4 at y 150-180 (8.4-8.8 wide), narrowing to 3.9-4.4 (centre x
  565.8) at y 190-220 beside J3_3; y ~356.3 from x ~525 to ~568 between the C9 / C10 links' clearances (2.5-3.0 wide);
  x ~570.3 between the cap columns, y ~300-395 (mostly 2.6-4.0, 6.0 at y 320).
- **VU038 (GND)** sits in a closed clearance inside the pour on F.Cu (no spoke): `join: none` candidate.

## 2. Path (per track; offsets photo minus drawn)

| track | net | cuts | result |
|---|---|---|---|
| TFN001/10 (y 80.2, x 500-552) | J3_6 | 15 | +0.07..+0.62, mean +0.27 (consistently a little south, within noise) |
| TFN002/5 (45 deg, x 500-540) | U0_TXD | 14 | -0.35..+0.55, mean ~0.0; enters L5.5 at its upper-left as on the photo |
| TFN003/9-12 (diag, vertical x 504.14, diag, y 234.7) | P2_6 | 17 | -0.14..+0.38 (corners -0.47 / +0.74 / -0.32 / -0.28 where the cut takes in the bend) |
| TFN003/13 (45 deg to L5.8) | P2_6 | 3 + 12 | ok to (534, 226.5); **W1** beyond |
| TFN004/4 (x 497.5-502), TFN005 (y 444.7 + 45 deg into J1.1) | TCK_SWCLK | 3 + 7 | -0.14..+0.21 (-0.53 / -0.67 in the ring / chamfer flares) |
| TFN006 (VU064-C22.1, y 291.15) | +2V8 | 8 | -0.14..+0.12 |
| TFN007 / TFN008 (VU072-C9.1, VL008-C10.1) | VDD | 3 + 3 | -0.17..0.00 |
| TFN009 (J1.2-VL022, 45 deg) | TMS_SWDIO | 5 | +0.04..+0.24 |
| TFN010-TFN015 (J1 links) | various | 36 | see (a), (b) |
| TFN016 (VU017-L5.4, x 587.3) | J3_7 | 15 | -0.49..+0.47, mean +0.13 |
| TFN017 (L5.3-VU029, y 173.94) | J3_5 | 5 | -0.42..+0.34 |
| TFN018 (VU037-L5.1, y 212.3) | J3_1 | 6 | link centre +0.29..+0.57 at x 600-603 (all flare); see note below |
| TFN019 (L5.2 west, 45 deg, x 573.9) | J3_3 | 12 | -0.20..+0.30 (+0.52 in VU047's flare) |
| TFN020 (VU021-L5.6) | U0_RXD | 4 | -0.32..+0.21 |
| TFN021 (VU035-L5.7) | P2_2 | 3 | 0.00..+0.25 |

Corners: on the photo's bends wherever the photo bends at 0 / 45 / 90 (P2_6 x4, J3_3, U0_RXD, P2_2, TCK); the off-45
segments are the J1 centre-to-centre links only (b). Note on TFN018: the 9.4 link runs along L5.1 to its centre, so
its top edge (y 207.6) lies 0.5 above the drawn land top (208.08) and 0.7-0.85 above the photo's land top at x
585-595 (208.45-209.05; vertical cuts at x 585 / 595) -- below noise, ok; ending the link inside the land's east end
(e.g. at (600.0, 212.3)) would avoid the sliver.

## 3. Width (raw = design)

| track | readings | class |
|---|---|---|
| J3_6 | 3.10-4.19 (15) | thin right |
| U0_TXD | 2.95-3.81 (13; one 2.64 at a scratch) | thin right |
| P2_6 | 3.34-4.21 (16; 4.3-4.7 at corners) | thin right |
| TCK_SWCLK (VL021-J1.1) | 3.32-3.48 / 3.46-4.77 (5.7-5.9 in the ring flare) | thin right |
| J3_7 (short link) | 2.88-3.72 at y 141-146 (flares 4.4-6.2 at the ends) | thin right |
| J3_3 | 3.25-4.16 (12) | thin right |
| U0_RXD, P2_2 (short links) | 3.27-4.48, 3.33-4.51 | thin right |
| J1.2-VL022 neck | 3.30-3.57 (4.3-4.4 at the flares) | thin right |
| J1.4-VL031 neck | 6.63-7.12 | mid right |
| C22.1-VU064 | 9.37-9.46 at x 536.5-538 (a real 9.4 segment), 9.8-12.9 at the ends | wide right |
| C9.1-VU072 / C10.1-VL008 | 10.62 / 10.77 narrowest | wide right |
| L5.3-VU029 | 9.53-10.19 | wide right |
| L5.1-VU037, J1.3 / .5 / .7 / .9 / .10 | 11.5-14.0 (overlap, solid) | wide right |

No trace changes width along its run beyond local flares / scratches.

## 4. Ends and joins

Every track ends in the pad / via the photo shows it entering: J3_6 into VU002 from the west; U0_TXD into L5.5's
upper-left; P2_6 into L5.8's lower-left corner (W1: by a vertical, not the drawn diagonal); TCK from VL021 (ring
east side) into J1.1's lower-left chamfer; J3_7, J3_5, J3_1, U0_RXD, P2_2 links as drawn; J3_3 into VU047's west side
(ends at (573.9, 245), 6.9 from the centre, inside the ring); TMS_SWDIO ends in VL022 1.83 off its centre on the
neck's axis (inside the ring, fine on F.Cu). `trackcheck`: 0 EXTRA JOIN, 0 loose.

## 5. Lands and via rings beside tracks (drawn gap < 5.5)

Rays from the object's centre towards the track (light and `--dark`, `--len 18-19`); "edge" = distance of the photo's
copper edge from the drawn centre (drawn ring 7.91, drawn L5.1 west end 10.9). Circle fits: VU038 r 7.76 centre
(520.14, 220.63); VU016 r 7.78 centre (504.63, 136.13) -- the F.Cu rings read ~15.5-15.6 here.

| object | net | direction | track | photo edge / drawn edge from centre | photo gap | drawn gap | shape |
|---|---|---|---|---|---|---|---|
| VU016 | SPIFI_MOSI | -45 (NE) | U0_TXD TFN002/5 | 7.23 / 7.91 (-35: 7.49, -55: 7.26, -65: 7.31; other sides 7.74-7.97) | 4.96 (4.90-5.10) | 4.21 | reads ~0.5-0.7 smaller over -35..-65 (flattish), else round |
| VU038 | GND | 135 (SW) | P2_6 TFN003/11 | 7.07 / 7.91 (127.5: 7.57, 142.5: 7.18, 150: 7.27; 120: 7.74) | 5.00 | 4.40 | cut back ~0.6-0.8 over 135-150 (flat) |
| VU038 | GND | 90 (S) | P2_6 TFN003/12 | 7.57 / 7.91 (80: 7.92, 100: 7.82) | 4.83 | 4.44 | round, reads 0.3 smaller |
| VU038 | GND | 45 (SE) | P2_6 TFN003/13 | 7.65 / 7.91 (40: 7.62, 50: 7.82) | 4.95 | 4.45 | round, reads 0.3 smaller |
| VU038 | GND | 0 (E) | P2_6 after W1 (vertical x 534.2) | 7.59 / 7.91 | 5.03 | 4.44 | round, reads 0.3 smaller |
| L5.1 | J3_1 | 180 (W) | J3_3 TFN019/3 | 11.37-12.06 / 10.9 at y 211-216 (10.82 at y 210, 11.02 at y 217) | 2.83-3.69 (4.14-4.53 at y 209-210, 217) | 4.44 | west end reads 0.5-1.2 larger at mid-height (incl. a 0.5-1.1 light rim at y 211-213.3, D1); corners rounded |
| VU036 (just west of the box) | P1_15 | -45 (NE) | P2_6 TFN003/9 at (498, 199.3) | 7.41 / 7.91 (-35: 7.53, -55: 7.45; 135: 7.79) | 4.83 | 4.31 | reads 0.4-0.5 smaller on that side, round |

Track near edges from the object centre (photo / drawn): VU016 12.20 / 12.12; VU038 12.07 / 12.35, 12.40 / 12.35,
12.61 / 12.36; VU036 12.24 / 12.22 -- the tracks sit where drawn; the larger photo gaps come from the rings reading
small on the track side.

## 6. Clearance (orchestrator's DRC list)

- **L5.1 (J3_1) vs track J3_3, drawn 4.44 near (573.9, 196.4)** (closest at L5.1's west end, y 208-218.5): photo gap
  raw 2.83-3.69 at y 211-216 (narrowest 2.83 at y 212), 3.7-3.9 without the light rim; + offset 0 = the same. The
  photo's gap is tighter than drawn; the track is on its centreline. -> step 8 (L5's land), no track change.
- **Track P2_6 vs via GND VU038 (520.1, 220.6), drawn 4.41 (3 spots)**: photo gap raw 5.00 (SW, diagonal
  TFN003/11), 4.83 (S, TFN003/12), 4.95 (SE, TFN003/13); + offset 0 = the same. The drawing is 0.4-0.6 tighter than
  the photo because the ring reads 0.26-0.84 smaller on that side. ok, no change (or the ring's SW flat, step 8).

## What I checked and found right

All 21 tracks / 37 segments in the box: ~260 cuts across tracks, links and pour strips (positions, widths), ~40 dark / light ray
pairs at the rings and lands, the five J1 overlap waists and the J1.4 neck with dedicated width readings, the three
(e) pieces and the pour strips, `trackcheck` on the box. Everything not listed under W1 / D1 is ok: paths within
noise, classes right, ends where the photo shows them, no missing or extra trace.

## Orchestrator's decisions (2026-11-24)

- **W1 adopted** after re-measuring (cuts at x 534, y 221.5 / 223.5 / 225.5: centres 534.51 / 534.19 / 534.19, w 3.71 /
  3.35 / 3.50): TFN003's tail now runs NE to x 534.2, vertical, then NE into L5.8's lower-left corner, ending at the axis
  point nearest the land's centre (inside the land). The new vertical's drawn gap to VU038 is 4.45 (photo 5.03, the ring
  reads small on that side): step 8.
- D1 (L5.1's west-end rim) and the J3_3 / L5.1 gap (photo 2.8-3.7 vs 4.44 drawn): land size, step 8; no track change.
- TFN018's 0.85 sliver above L5.1: below noise, not changed.
- The undrawn pour pieces (diagonal neck, right-edge strip, y 243.5 line) and the relief / solid joins: for step 6.
