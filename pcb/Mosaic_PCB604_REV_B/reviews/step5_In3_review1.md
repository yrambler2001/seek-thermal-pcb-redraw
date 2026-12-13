# Step 5 review: In3.Cu tracks -- review 1 (r3)

Reviewer (independent): photos + drawing only, with `view.py` (overlay on), `items.py`, `measure.py` and
`trackcheck.py`, all on the shared build. Not opened: the decision files under `A/decisions/tracks/`, the
drafter's report, the netlist readings in `A/netlist/`. My crops: `work\A\views\r3\`.

Signs used below: an offset is "photo centre minus drawn centreline", in mil, with the direction named
(east / west / north / south). On In3 a thin `w: 3` trace reads about 3.5 raw (copper reads ~0.25 mil wider
per edge than the design, layer offset -0.5).

## Result in short

| check | result |
|---|---|
| drawn In3 tracks | 16 (T3001 .. T3016), 129 segments, ~8250 mil, all `w 3` |
| missing traces (plain trace on the photo, not drawn) | **0** |
| extra tracks (drawn, no copper under it) | **0** |
| width class | **all right** (raw median 3.47, 10-90 % 2.87-4.06 over 502 clean cuts: thin) |
| centreline | 593 cuts on all 129 segments: median offset 0.1-0.2 per track; only the places below exceed 0.7 |
| trackcheck | 15 joined, 1 open (U0_RXD at VU037, known), 6 not drawn yet (pours), **0 EXTRA JOIN, 0 loose** |
| **wrong** | **2** (1 known: U0_RXD end at VU037; 1 minor: J3_8 run y 603.2 near its east bend) |
| **doubtful** | **2** (J3_6 run x 560.1 step; VBUS run y 535.8) |
| **ok, noted** | 6 (two DRC items included) |

## Wrong

### W1. U0_RXD end at VU037 (395.1, 165.5) -- known item, the photo confirms the join

- **Photo:** VU037 has a land on In3 (only vias with copper joined show one): cut x = 391.1 gives the land
  153.2-170.5 (17.3 tall, centre y ~161.85); cut y = 161.5 gives its west edge 382.35 (`measure.py A edges In3.Cu`,
  thr 164). The trace's axis, measured across the diagonal at 4 spots (402.9,157.5), (406.2,154.8),
  (409.1,151.7), (412.1,148.7): x + y = 560.48 / 560.96 / 560.78 / 560.74 (mean 560.74; drawn 560.6, so the
  diagonal itself is right). A cut **along** the axis from (412, 148.6) to (388, 172.6) is copper all the way to
  the land's far (SW) edge at (389.9, 170.7): no gap between trace and land. **Yes, the trace enters VU037's
  land** (it merges into the land's SE half; the axis passes 5.6-5.8 mil from the land / via centre).
- **Drawing:** the track ends at (395.1, 165.5), 5.66 mil from the via centre, so KiCad leaves it unconnected.
- **Note for the fix:** (395.1, 165.5) is already the point of the axis closest to the via centre (the foot of
  the centre on the line x + y = 560.6). Moving the end further along the same axis takes it *away* from the
  centre. Suggested: keep the diagonal and add a last short segment (395.1, 165.5) -> VU037 centre
  (391.1, 161.5) (45 degrees, 5.7 mil, entirely inside the photo land, radius ~8.6).

### W2. J3_8 horizontal run y = 603.2 (T3002/14), east part x ~572-598 (minor)

- **Photo** (`measure.py A edgeline In3.Cu 534 603.2 598 603.2 --angle 90`, both edges, every 4 mil): centre
  603.2 / 603.3 / 603.3 / 603.35 / 603.36 / 603.37 / 603.07 at x 543-568 (on the drawing), then 603.66 / 603.72 /
  603.79 at x 572-581 and 604.16 / 603.97 / 604.01 at x 589-598: the east 25 mil read **0.8-0.95 south**. Width
  cuts (thr 164) and the batch cut at (596.4, 603.2) agree (-0.91, -0.48 at 579.6). The diagonal T3002/13 that
  follows is on the photo (offsets +0.10 / -0.04), so the photo bend is at about (599.6, 604.0), drawn (600.4,
  603.2).
- **Suggested:** lower the run to y = 603.55 (mean of the 13 spots) with the bend at (600.05, 603.55) on the
  measured diagonal (x + y = 1203.6); every spot is then within 0.6. Sub-mil: only visible at zoom.

## Doubtful

### D1. J3_6 vertical run x = 560.1 (T3003/5, y 374.5-542.6): a 1.2-mil step in the photo trace at y ~446-460

- **Photo:** edgeline on both edges (every 6 mil) and width cuts (thr 164): centre **560.74-560.78** for y 378-445
  (left edge 559.2, right edge 562.3), **559.55-559.74** for y 461-530 (left 557.6, right 561.5). In between
  (y 446-458) the trace reads 4.6-4.8 wide with centre 560.0-560.1. The left edge steps at y ~447, the right
  edge at y ~460 (not the shape of a 45-degree jog). Other traces in the same band (y ~400-490) also shift
  0.3-0.4 and read ~0.6 wider there (x 574.1, 612.4, 480.2, 457.1), which points to a photo / grinding band, but
  the 1.2 mil here is larger.
- **Drawing:** one straight line x = 560.1, 0.65-0.7 west of the upper part and 0.55 east of the lower part.
- **Suggested:** no change (both parts within ~0.7). If the step is taken as real: x = 560.8 down to y ~449,
  a 45-degree step of 1.2 mil, then x = 559.6 to the bend at the bottom.

### D2. VBUS horizontal run y = 535.8 (T3015/8, x 515.2-544.9 into VL029)

- **Photo:** width cuts (thr 164) at x 524 / 528 / 532: centre 536.67 / 536.64 / 536.64, w 4.0-4.1 raw, i.e.
  **0.84 south**. But VL029's own land on In3 also reads low: chords at y 531 (537.68-552.40) and 540
  (536.90-553.25) and the vertical cut at x 544.9 (527.15-545.28) put the land centre at about (545.06, 536.2),
  0.4 south of the drawn via. Relative to the land the trace is ~0.45 off-centre.
- **Drawing:** run on the via centre line y = 535.8; the diagonal before it (T3015/7, x + y = 1051) is on the
  photo (offsets -0.14 .. +0.24).
- **Suggested:** keep (the 0.84 is about half registration residual at this via). If moved: y = 536.4-536.6,
  bend at (514.4-514.6, same y) on x + y = 1051, explicit end (544.9, same y) inside the land.

## Ok, noted

1. **DRC: SPIFI_MOSI (y 115.1) vs VU028 (J3_23) at (454.0, 129.8), drawn gap 4.95.** Photo, 9 vertical cuts
   x = 451 .. 457 (`measure.py A edges In3.Cu X 108 X 127 --thr 164`): trace 113.4-117.1 raw (w 3.5-3.7, centre
   ~115.25; drawn 115.1), VU028 land top **121.30-121.42** at x 453-455. Raw gap 4.18-4.39; in design terms
   (+0.25 per edge for the In3 offset) **~4.7 mil**. The board really has a gap a little under 5 mil here; the
   drawn 4.95 is faithful (0.2 generous). Accept the clearance at this spot.
2. **DRC: U0_RXD end near VU037:** see W1 (photo: the trace enters the land).
3. **Bottom runs J3_21 y = 697.7 (T3005/17) and VBUS y = 683.9 (T3015/4) slope on the photo** by 0.46 and 0.37
   degrees: both-edge fits give J3_21 -0.73 (x 263) .. +0.70 (x 441), VBUS -0.40 (x 270) .. +0.66 (x 432). The
   board's bottom edge on the same photo slopes the same way (726.5 at x 270 -> 728.1 at x 440; on F.Cu
   721.6 -> 723.0): a photo distortion below the last via row, not a sloping trace. Horizontal lines on the mean
   (as drawn) are right.
4. **TMS_SWDIO stub into VL007 (T3004/7, x = 595.1, y 367.8-386.3):** photo centre 595.74-595.86 (5 cuts y
   369.5-374), 0.7 east; but VL007's land on In3 reads x 587.03-604.04 (centre 595.54, 0.44 east of the drawn
   via), so relative to the land the stub is centred within ~0.3. Registration residual; keep.
5. **J3_10 vertical x = 514.3 (T3011/2), y 290-395:** cut centres 514.6-515.2 there, 514.25-514.3 below y 400.
   The east edge stays at ~516.3 along the whole run (edgeline, 38 points); only the west edge steps (512.2 below
   y ~397, ~513.3 above), i.e. the upper part reads ~1 mil narrower on its west side. The drawn line is the centre
   of the full-width part; keep.
6. **Small jogs drawn and confirmed on the photo:** P1_1_BOOT0 jog (501.1 -> 498.9 at y 400.8-403.0): photo centre
   501.09-501.19 at y 394-399, 500.28 at 401, 499.41 at 403, 498.5-498.8 at y 405-436 (within 0.45 of the drawn
   jog). J3_10 4-mil horizontal step between its two parallel diagonals at (454.1-458.1, 576.3): both diagonals
   on the photo (medians -0.01 / +0.01). J3_21 jog x 566.3 -> 562.9 at y 258.6-262.0 and the parallel jogs of
   TMS_SWDIO and J3_8 around VU061 (y ~255-295): all on the photo.

## Completeness

I scanned the whole layer in 25 tiles of 150 x 150 mil (last row 150 x 170) at zoom 5 with the drawing over
the photo, then zoomed (10-15) on every via land, bend and anything that could be a trace.

- **Missing traces: none.** Every plain constant-width trace on In3 is drawn. All other light copper is pour /
  area / island / neck (list below).
- **Extra tracks: none.** Every drawn segment lies on photo copper (all 593 cuts found the trace within the
  +-7 mil window).
- **Explicit ends inside lands** (axis more than ~1 mil from the via centre), each checked on a zoom-12 crop:
  J3_16 at VL044 (axis 2.05 from the centre), VBUS at VL024 (2.8), J3_20 at VL003 (3.4; the trace x 457.1
  enters the land's east side, cuts 457.05-457.3), J3_10 at VL047 (2.3), J3_8 at VU005 (1.3): the photo shows
  each trace entering that land. VL047's land is separated from the copper island east of it by a dark gap
  371.5-378.7 (cut y 626.4).
- **trackcheck** (`tools\trackcheck.py A In3.Cu`): no EXTRA JOIN, no loose copper; the one open group is U0_RXD
  (VU029 + VU037, W1); the 6 groups "not drawn yet" are pours.

### Undrawn pours / areas / islands / necks seen (for the zones step)

Positions are approximate (by eye from the tiles); "joined" = copper reaches the via (spokes or land + neck),
"anti-pad" = via isolated by a dark ring.

1. **West / border pour** (the large light area, x ~20-185 over most of the height, plus a top band y ~15-40 to
   x ~345 and the bottom-left corner): spokes at VU001, VU012, VU020, VU031, VU048, VU054, VU068, VU078, VL001,
   VL002, VL009, VL048, VL049; land + neck at VU071 (neck east at (202-215, 318)), VL013 (neck west), VL028
   (neck down to the area y 540-570); H1's annulus joined by a bridge in its clearance ring at about (95, 410).
   Anti-pads: VU003 + VU004 (one shared), VU010, VU013, VU021, VU032, VU049, VU075, VL035, VL038, VL041,
   VL058, VL068; VL036 has a land (BUCK_MODE trace) inside a ring.
2. **Island (360-445, 68-92)** joined by a neck to VU006's land; VU007, VU011, VU014-VU016 barrels only around it.
3. **Pour around (290-400, 100-215)**: VU026, VU027 lands in it (115-145 band), VU025 area inside the DBGEN loop
   (200-290, 100-150); VU023, VU024, VU036, VU051 in anti-pads; VU037 in its own ring (U0_RXD).
4. **Area (400-540, 150-200) south of the U0_RXD trace** (gap to the trace / VU029 land 6.6-7.5: cuts x 525 / 530
   dark 139.5-146.1 / 137.5-145.0): VU045 land joined (around (454, 193)); VU038, VU041, VU046 barrels / anti-pads.
5. **Area (420-470, 280-310)** joined by a neck to VU073's land.
6. **Finger between the J3_23 (y 334) and J3_19 (y 366) runs**, x ~280-385, joined to VU081's land.
7. **Pour (280-447, 375-520)**: spokes at VL012, VL014; VL020-VL023 in anti-pads; strip y ~505-520 under them.
8. **Pour (250-290, 420-520)** around VL024 (VL024 itself in a ring; its land joined only by the VBUS trace).
9. **Area (530-605, 545-600)** joined by a neck to VL030's land.
10. **Island (372-475, 605-660)** joined by a neck to VL042's land at (460, 598-610); not touching VL047.
11. **Bottom-right pour (465-640, 600-715)**: spokes at VL067, VL052; VL051, VL066 in anti-pads; VL039, VL040
    barrels. It includes the **wide strip x ~620.6-628.5** (raw w 7.1-8.0 at y 380 / 420 / 470 / 520 / 560) from
    a free end at y ~352.4 down into the pour at y ~607: a pour finger, touching no via along its run.
12. **Bottom-centre GND triangle (175-255, 675-710)** and the area west of x 185 at y 560-700 (VL046 joined).

## What I checked and found right

- **Every segment, every ~15 mil** (`measure.py A edges In3.Cu` across the drawn centreline, +-7 mil, skipping
  spots within 11 mil of a via): 593 cuts on 129 segments, repeated with a fixed threshold 164 (median
  difference 0.01 mil). Cuts 4 mil from a bend read biased (the bend's outer copper falls into the cut) and
  were re-measured further in; cuts crossed by a scratch (two light runs, width < 2.4) were discarded.
- **44 long straight runs** (>= 40 mil): both edges sampled every 4 mil with `edgeline` and fitted; centre
  offsets at start / middle / end within +-0.5 except the runs named above.
- **~60 targeted cuts** at short segments, jogs, bends and ends (BOOT0 jog, BUCK_MODE y 241.2 (241.16-241.38),
  J3_23 y 129.8 (129.92-130.33) and y 145.2 (144.97-145.35), DBGEN diagonal into VU002 (0.6 up-right, within
  noise, flaring into the land), J3_21 diagonal T3005/14 (within 0.15) and x 489.3 (489.06-489.67), J3_8
  x 598.4 (598.33-598.50) and diagonal T3002/7 (within 0.2), TMS_SWDIO diagonal T3004/6 (within 0.05)).
- **Bends:** all segments are exactly 0 / 45 / 90 degrees; curves on the photo are drawn as 45-degree steps that
  stay on the copper; every bend checked on the tile crops and, where a cut was off, on a zoom-14 crop.

| track | net | segs | cuts (clean) | median / max abs offset (clean cuts) | raw width median [10-90 %] | ends |
|---|---|---|---|---|---|---|
| T3001 | DBGEN | 7 | 35 (26) | 0.14 / 0.42 | 3.57 [2.92-4.00] | VU042 - VU002 |
| T3002 | J3_8 | 14 | 72 (53) | 0.17 / 0.56 | 3.52 [2.99-3.91] | VU005 (inside land) - VL043; W2 |
| T3003 | J3_6 | 8 | 47 (36) | 0.15 / 0.72 | 3.55 [3.10-4.07] | VU008 - VL037; D1 |
| T3004 | TMS_SWDIO | 7 | 25 (16) | 0.10 / 0.49 | 3.61 [3.27-4.10] | VU009 - VL007; ok 4 |
| T3005 | J3_21 | 18 | 86 (56) | 0.14 / 0.78 | 3.59 [3.27-4.17] | VU017 - VL055; ok 3 |
| T3006 | SPIFI_MOSI | 4 | 20 (13) | 0.14 / 0.35 | 3.43 [2.82-3.78] | VU050 - VU022; ok 1 |
| T3007 | J3_23 | 16 | 61 (40) | 0.12 / 0.60 | 3.31 [2.78-3.80] | VU028 - VL061 |
| T3008 | U0_RXD | 3 | 9 (5) | 0.36 / 0.65 | 3.87 [3.38-3.94] | VU029 - near VU037; W1 |
| T3009 | J3_19 | 9 | 48 (33) | 0.08 / 0.18 | 3.16 [2.76-3.54] | VU040 - VL053 |
| T3010 | BUCK_MODE | 10 | 41 (27) | 0.16 / 0.68 | 3.30 [2.78-3.79] | VU052 - VL036 |
| T3011 | J3_10 | 7 | 36 (28) | 0.12 / 0.63 | 3.67 [3.06-4.22] | VU053 - VL047 (inside land); ok 5 |
| T3012 | P1_1_BOOT0 | 4 | 7 (2) | 0.20 / 0.28 | 3.65 [3.13-4.22] | VU083 - VL015 |
| T3013 | J3_20 | 4 | 23 (20) | 0.12 / 0.60 | 3.38 [3.06-4.04] | VL003 (inside land) - VL033 |
| T3014 | J3_12 | 3 | 13 (7) | 0.15 / 0.27 | 3.65 [2.90-4.51] | VL025 - VL045 |
| T3015 | VBUS | 8 | 40 (29) | 0.11 / 0.71 | 3.29 [2.70-4.03] | VL024 (inside land) - VL029; D2, ok 3 |
| T3016 | J3_16 | 7 | 30 (18) | 0.15 / 0.48 | 3.52 [2.72-4.34] | VU082 - VL044 (inside land) |

"Clean" cuts: one light run, width >= 2.4, more than 5 mil from a bend. The maxima of 0.7-0.78 are the cuts
behind D1 and ok 3.

**Width:** all 16 tracks are thin (`w 3`): no run reads above 4.6 raw along its length. Traces read ~0.6 mil
wider in a band at y ~400-540 on the east half (e.g. x 514.3: 3.2-3.7 above y 397, 4.0-4.3 below; x 612.4:
3.2-3.7 above y 480, 4.0-4.3 below), the same on every trace there: a photo / grinding band, not a class change.
