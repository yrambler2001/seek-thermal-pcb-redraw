# Board D step 5 -- B.Cu review, middle band (reviewer rcm)

Area: box x 198-645, y 310-575 mil (R3, R4, R22, C19 and the long traces between U5 and J3). Photos and the
shared drawing only (`view.py`, `items.py`, `measure.py`, `trackcheck.py`); decision files, drafter reports and
netlist readings not opened. B.Cu offset 0: design = raw for widths and gaps.

Method: 15 tiles of 100 x 100 mil at zoom 7 (overlay auto), then zoom 10-30 crops at every special place. Centrelines
measured with profiles across every drawn segment at 2-mil and 5-mil spacing (a small script that only batches
`measure.py`-style cuts at points on the drawn segments, +-7 / +-9 mil, local Otsu threshold; points inside lands
and rings skipped), about 2000 cuts, plus ~250 single `measure.py cut / width / rect / circle` checks. Offsets
below are "photo centre minus drawn centre" across the trace.

## Summary

| class | count | items |
|---|---|---|
| wrong | 2 | W1 J3_15 leaving VL036 (TBM019/1-2); W2 RESET_N bump at (244, 305.6) (TBM001/6-7, just above the box) |
| doubtful | 0 | |
| ok | everything else | (a)-(f) all ok; no missing or extra trace; every width class right; trackcheck: 0 extra joins, 1 loose (TBM021, as intended) |

## Findings

### W1 (wrong) -- J3_15 leaves VL036 at a shallow angle, not 45 deg + horizontal (TBM019/1-2, (369-384, 526-535))

- Photo: the trace leaves VL036's ring on its right side and runs down-right at ~20-30 deg into the horizontal at
  y ~534.4, which it reaches only at x ~383.5-384. Vertical cuts (`measure.py D cut B.Cu X 534.5 --angle 90 --len 5`,
  and `--len 7` at y 531) give the copper axis: x 378 -> y 532.19 (w 3.79), 379 -> 532.42 (3.50), 380 -> 532.58
  (3.90), 381 -> 533.05, 382 -> 533.50, 383 -> 533.99, 384 -> 534.17, then 534.18-534.51 for x 385-392 (horizontal
  as drawn). At x <= 377 the band widens into the ring / flare (w 5.5-10). The photo's lower edge is at y 534.1 (x
  378), 534.5 (380), 535.4 (382).
- Drawing: TBM019/1 runs 45 deg from VL036's centre to the corner (377.17, 534.47), then the horizontal. Drawn
  centre is 2.3 / 1.9 / 1.0 / 0.5 mil below the photo axis at x 378 / 380 / 382 / 383; the drawn lower edge (536.2)
  lies 1.7-2.1 mil below the photo's lower edge over x 377-381 (drawn copper over laminate). No 0/45/90 path fits:
  a 45 deg line from the via centre is ~3 mil below the axis at x 378.
- Suggested: end the horizontal at (383.5, 534.47) and join VL036's centre with one straight segment (~29.7 deg,
  off-45: the photo clearly shows the shallow approach): path `[VL036, [383.5, 534.47], [395.24, 534.47], ...]`.
  Fit of that segment to the axis: +0.74 at x 378 (still in the flare), +0.09 / -0.10 / -0.17 at x 380 / 382 / 383.
  It moves away from J3_6 (below-left), so no new clearance issue.

### W2 (wrong, at the box's top border) -- RESET_N has a small peak at x ~241-251 (TBM001/6-7)

- Photo (zoom 16-20, bare and with overlay): coming from the left at y ~308.1, the trace rises 45 deg to a short top
  at y ~305.65, then runs 45 deg down to the horizontal y 311.35. Cuts: up-right part x+y 548.20 / 548.78 (cut 45 deg
  at (241, 307), (241.8, 306.2)); top y 305.71 / 305.65 (vertical cuts at x 243.5 / 244.5); down-right part x-y
  -60.90 / -60.73 / -60.07 at (247.05, 307.95) / (248.13, 308.87) / (249.46, 309.54) (drawn TBM001/7: -60.2).
  Vertical cuts x 236-252: y 308.08, 308.13, 307.67, 306.35, 305.65 (x 244), 306.86, 308.67, 310.26, 310.86. Real
  copper, not a seam: the I2C0_SDA trace 11 mil above stays at y 293.95-294.49 over the same x.
- Drawing: horizontal y 308.15 to (247.95, 308.15), then 45 deg to (251.15, 311.35): 2.5 mil below the photo axis at
  x 244 (the peak is not drawn).
- Suggested: `... [228.27, 308.15], [240.35, 308.15], [242.85, 305.65], [245.45, 305.65], [251.15, 311.35] ...`
  (exact 45 deg pieces on the measured diagonals). This lies at y 304-309, i.e. just outside my box: please
  cross-check with the north area's review.

## Places to judge (brief)

- **(a) the two ~66 deg sections at (502-513, 494-508): ok, the photo shows that angle.** Horizontal cuts every 2 mil
  (`cut B.Cu 506 Y --angle 0 --len 9`, y 490-508): TCK x 508.42, 508.22, 508.65, 508.96, 510.60, 511.59, 511.80,
  512.66 for y 490-504 (drawn 508.32 / 508.32 / 508.32 / 509.21 / 510.11 / 511.00 / 511.90 / 512.80: within
  0.6 horizontally = 0.5 across); slope over y 496-504 0.46 -> 65 deg. TDO x 499.48, 501.40, 502.86, 503.56, 504.27,
  505.74 for y 498-508 (drawn within 0.3); slope 0.48 over y 500-506 -> 64 deg. A single vertical-to-45 corner would be
  2.3-2.6 mil off at y 498-500. Both are curved bends on the photo; the 66 deg pieces follow them within noise.
- **(b) jogs: all three real, ok.**
  - R3.8 -> VL021 (TBM008/7, 1.29): x 509.57-509.72 for y 458-474 (drawn 509.61), 508.26-508.42 for y 480-490 (drawn
    508.32); the step is at y 474-478 (drawn 476.15-477.44). Neighbours do not step: TDO 479.59-480.00 (y 460-476), TDI
    526.95-527.16 (y 460-480).
  - VL006 -> R4.2 (TBM011/5, 1.22): x 471.64-471.83 for y 455-469 (drawn 471.74), 470.41-470.58 for y 473-481 (drawn
    470.52); step at y 469-473 (drawn 470.5-471.72). Same neighbours do not step.
  - VU041 trace below U5.8 (TBM001/13 and /15, 2.0 / 2.7, outside the box): y 301.25-301.49 (x 450-476, drawn 301.43),
    303.16-303.59 (x 482-518, drawn 303.43), 305.87-306.46 (x 524-544, drawn 306.12); the TDI horizontal below stays
    at 311.46-311.65 across x 474-486. Real.
- **(c) GND strip TBM021 (y 502.6, diagonal x+y 819.6): ok as a track (loose until the zones).** Constant width raw
  3.83-3.95 along y 502.57 (x 317-354) and 3.77-3.87 on the diagonal (photo x+y 819.37-819.84; y offsets -0.20..+0.22),
  straight with a 45 deg bend: a plain thin trace. It joins the pour round VL041 (lower left) to the GND pour band
  right of x ~355 (y 497-525, which runs on to the big pour below R4). Its gap to J3_18 is only 5.3-5.6 mil (less than
  the pour-to-track rule 7.3), so a pour fill could not form it. Ends: it widens from x 354.5 (w 4.6 at 355, 5.3 at
  356, 8.4 at 359): the drawn end (359.0) is ~4.5 inside; at the left it widens from x-y ~ -210 (w 4.0 -> 4.6 -> 6.4
  -> 10): the drawn end (302.2, 517.4) is ~3.7 inside. Both fine.
- **(d) VL008-R3.4 link and R3.4-R3.1 necks: mid is right.** Link, cuts across at 135 deg from (535, 379) to (540,
  384): 11.9, 10.0, 7.91, 7.68, 7.83, 8.08 (narrowest 7.68 raw -> mid), axis x-y 155.9-156.6 (drawn 156.1). Necks,
  horizontal cuts every 1 mil: R3.4-R3.3 narrowest 7.13 (y 401), R3.3-R3.2 7.03 (y 421), R3.2-R3.1 7.31 (y 443) ->
  mid; neck centre x 547.76-547.98 (drawn 547.665, +0.2).
- **(e) J3_19 long diagonal (TBM014/4): ok.** Cuts at 45 deg every 6 mil: upper half (x 276-330) x+y 734.04-734.58,
  mean 734.42; lower half (x 216-270) 733.42-733.83, mean 733.65; step between x 276 and 270. Halves 0.77 in x+y =
  0.54 mil across; drawn 734.02 is 0.28 / 0.26 mil from each half: below noise. J3_21 (x 202.59-203.04) and J3_19's
  vertical (333.98-334.77) beside it show no step.
- **(f) traces leaving R3.6 / R3.7 across the top-right corner: ok, the ends are inside the lands.** TBM003/1 starts
  at (597.0, 406.95) and TBM004/1 at (597.0, 426.08): 0.37 inside the drawn right edge (597.37) and 0.95 / 0.32
  inside the top edges (406.0 / 425.76). The axes (x-y 190.05 / 170.92) clip only the lands' corners, so no deeper
  point on the axis exists; KiCad joins them (end inside the land). Photo: the traces leave through the corners with
  a flare (cut at 5.3 from the end: w 8.18 / 5.55, offsets +2.8 / +1.6 = flare); the runs themselves are on the
  photo axis (offsets -0.29..+0.23, w 3.24-3.71). Photo lands: R3.6 top 406.19, bottom 416.20; R3.7 top 425.86,
  bottom 436.03 (`rect --hint 19.9,10.1`); the corners are rounded (R3.6 only 8.9 tall at x 595.5). Optional for
  robustness: a short stub from each end towards the land centre.

## 1. Completeness

- **Missing plain traces: none. Extra tracks: none.** Every thin trace in the dark channels of the box is drawn;
  every drawn track has copper under it.
- Vias in the box with no B.Cu trace (photo: bare ring in laminate or anti-pad, nothing attached): VU069, VU072,
  VL013, VL014, VL016, VL020, VL023, VL024, VL025, VL027, VL035, VL037. GND vias in pours (solid, no gap): VU067,
  VU073, VL003, VL005, VL007, VL012, VL041, VL042.
- **Pours / areas (for the zones step):**
  - West GND pour, x ~203-335, y ~315-525 (between J3_21, the RESET_N trunk and J3_19): VU067 (solid), VL003 (solid,
    also TBW032), C19.1 in a relief with **two spokes, N (x ~276-283) and W (y ~428-431)**; its E and S sides open
    onto J3_19's channel. Lies round C19.2 (RESET_N) with a gap.
  - Middle GND pour, x ~340-470, y ~335-470, continuing down-left between the J3_19 and J3_22 diagonals to x ~215-245,
    y ~530-575: VL012 (solid), VL005 (solid), R22.1 in a relief with **three spokes W, E, S** (none N), VL042 (solid)
    and J3.24 at the bottom; anti-pads round VL013, VL016, VL020, VL023, VL024, VL035.
  - GND pour round VL041 (solid), x ~285-350, y ~515-560, joined only by the strip TBM021 to the band right of x ~355
    (y 497-525), which runs on into the big south-east pour (x ~360-640, y ~505-575; anti-pads round VL037, VL038,
    VL040) with a thin pointed spike up between R4.1 and R4.2 (x 446-449, y 476-490).
  - Right-edge GND pour, x ~593-632, y ~315-428: VU073 and VL007 (solid); ends in a point at ~(625, 425); not joined
    to the south-east pour inside the box (laminate at x 630-635, y 430-500).

## 2. Path (centrelines)

Per track, profiles across every segment at 2-mil spacing (runs = cuts more than 2.5 mil from a corner or end;
corner cuts read +-0.6-0.9 by geometry and were checked on crops instead). Offset statistics on the runs:

| track | net | cuts (runs) | offset median | p10..p90 | remarks |
|---|---|---|---|---|---|
| TBM001/7-9, /17-19 | RESET_N | 122 (98) | +0.00 | -0.38..+0.23 | trunk y 311.35: local -0.7 at x 307-313 = bright specks / scratch on the top edge (ok); W2 at x 241-251 |
| TBM002 | RESET_N | 33 (31) | +0.23 | +0.08..+0.47 | photo x ~277.65 vs 277.9: below noise |
| TBM003 | RESET_N | 92 (75) | -0.03 | -0.18..+0.13 | |
| TBM004 | TMS_SWDIO | 7 (6) | +0.08 | | flare at R3.7 (w 5.1-5.6) |
| TBM005/4 | DBGEN | 36 (33) | -0.02 | -0.19..+0.12 | |
| TBM006 / TBM007 | VDD | 8 (8) batch + 7 link and 21 neck cuts | -0.23 | | see (d) |
| TBM008 | TCK_SWCLK | 84 (58) | -0.02 | -0.14..+0.11 | see (a), (b) |
| TBM009 | TDO_SWO | 159 (125) | -0.01 | -0.16..+0.14 | |
| TBM010 | TDI | 160 (129) | -0.03 | -0.14..+0.17 | at VU071: horizontal y 332.85-332.99 (drawn 332.9), diagonal x+y 706.65-706.93 (706.88), y 325.77-326.08 (325.95) |
| TBM011 | CLK0 | 68 (50) | -0.04 | -0.16..+0.14 | see (b) |
| TBM012 | USB0_RREF | 6 (6) | -0.23 | | |
| TBM013 | J3_21 | 68 (68) | +0.02 | -0.13..+0.14 | |
| TBM014 | J3_19 | 168 (156) | +0.01 | -0.31..+0.28 | see (e) |
| TBM015 | J3_22 | 148 (136) | +0.02 | -0.20..+0.22 | |
| TBM016 | J3_18 | 94 (86) | -0.04 | -0.28..+0.41 | vertical into J3.18: photo x 279.48-279.93 (mean ~279.7) vs drawn 280.15 (J3.18 centre, photo 280.13): 0.45, at the limit, ok |
| TBM017 | J3_8 | 29 (11) | +0.00 | | diagonals x-y -196.23..-196.42 (drawn -196.2), -187.99..-188.21 (-188.07); y 532.93-533.11 (533.0); x 356.33-356.69 (356.42); 358.61-358.73 into J3.8 (358.93) |
| TBM018 | J3_6 | 27 (9) | +0.02 | | diagonals x-y -173.21..-173.66 (-173.3) and -176.74..-177.18 (-176.87): the 3.6 step is real; x 354.76-355.22 (355.0); 374.12-374.24 into J3.6 (374.68, 4 mil from the land) |
| TBM019 | J3_15 | 41 (30) | -0.04 | -0.32..+0.06 | W1 at VL036 |
| TBM020 | J3_9 | 18 (14) | -0.12 | -0.27..+0.06 | |
| TBM021 | GND | 32 (24) | -0.04 | -0.20..+0.18 | see (c) |
| TBN009/7 | TMS_SWDIO | 6 (6) | -0.03 | | into VU066 |
| TBW002/4-7 | VSSA | 31 (20) | +0.07 | -0.11..+0.33 | diagonals x-y -134.22..-134.51 (-134.22), -138.91..-139.20 (-139.06); x 215.74-215.76 (215.65), 230.39-230.50 (230.7) |

Corners: every bend looked at on zoom 9-20 crops (TDI / TDO / CLK0 column, TCK / TDO / RESET_N south-east, J3_19 /
J3_22 / J3_18 / strip west, J3_15 / J3_9 south, J3_8 / J3_6 at VL033-VL036): all at the photo's bends, all
segments 0 / 45 / 90 except the two ~66 deg pieces of (a), which the photo shows. Ends: every end lies in the pad /
via the photo shows it entering (VU070 / VL006 / VL021 ends at the axis point nearest the centre, 2.4 / 2.3 / 1.7 off;
TBN009/7 2.7 off VU066's centre, inside the ring), TBM002 on the trunk's centreline, TBM021's ends ~4 mil inside
the pour (c).

## 3. Width

All thin tracks read raw 3.0-3.9 on their runs (medians per track 3.27-3.64; p10 2.71-3.31, p90 3.51-4.01): thin 3.5
right everywhere. J3_22 (TBM015) is the narrowest (`width --len 10` at y 473.48: 2.79, 3.26, 2.98, 2.85; J3_18 3.16 /
3.07): low end of thin, same along its run, still the thin class. TBM021 3.8-3.95 (thin). Mid: TBM006 / TBM007 (d);
TBW002 runs 6.97-7.77 (mid right). No trace changes width along its run (single wide readings are flares at lands
and vias, or corners).

## 4. Ends and joins -- trackcheck

`trackcheck.py D B.Cu --box 198 310 645 575`: 19 groups joined, 3 open (g01 / g02 / g03: the pours above), **0 EXTRA
JOIN, 1 loose: TBM021 (GND)** -- supported by the photo (a GND strip between two pour pieces, ends ~4 mil inside
them; (c)).

## 5. Lands and via rings beside tracks (drawn gap < ~5.5)

Profile from the ring / land centre towards the track, perpendicular to it (11-20 mil long, local Otsu threshold;
flats judged from more profiles at -90..+90 deg around that direction); land corners cut with `measure.py cut`
through the corner. Drawn ring edge 7.91 from the centre.

| object | net | direction | track | photo edge / drawn edge from centre | photo gap | drawn gap | shape |
|---|---|---|---|---|---|---|---|
| VU067 | GND | N | TBM001/8 RESET_N | 7.59 / 7.91 | 5.05 | 4.79 | round, 0.3 small |
| VU068 | VDD | N | TBM001/8 RESET_N | 6.78 / 7.91 (circle fit: centre 0.36 low, r 7.81 -> 7.45 expected) | 4.94 | 4.09 | **flat ~0.7** (+-15 deg 6.93 / 7.20, elsewhere 7.6-7.7) |
| VL022 | TMS_SWDIO | E | TBM003/2 RESET_N | 7.46 / 7.91 | 3.83 | 3.93 | round, 0.45 small; track 0.2 closer |
| VL031 | TDO_SWO | SE | TBM003/3 RESET_N | 8.24 / 7.91 | 5.00 | 5.46 | reads 0.3 larger |
| VL007 | GND | W | TBM005/4 DBGEN | 6.78 / 7.91 | 4.92 | 3.83 | **flattened ~0.7-1.1** (+-15 deg 6.97 / 7.11, +-45 deg 7.56) |
| VU073 | GND | W | TBM005/4 DBGEN | 7.65 / 7.91 | 4.70 | 4.43 | round, 0.26 small |
| VL029 | TDI | W | TBM008/6 TCK | 7.07 / 7.91 | 5.03 | 4.32 | smaller on the whole W half (7.06-7.62) |
| VL029 | TDI | WSW 156 deg | TBM008/5 TCK | 7.35 / 7.91 | 5.44 | 4.78 | as above |
| VL027 | P1_1_BOOT0 | E | TBM008/8 TCK | 8.09 / 7.91 | 4.72 | 5.05 | round |
| VL027 | P1_1_BOOT0 | ENE 23.5 deg | TBM008/7 (jog) | 7.91 / 7.91 | 5.48 | 4.98 | round |
| VL027 | P1_1_BOOT0 | W | TBM009/4 TDO | 7.94 / 7.91 | 5.29 | 5.50 | round |
| VU070 | TDO_SWO | N | TBM010/6 TDI | 8.25 / 7.91 | 5.35 | 5.50 | reads 0.3 larger |
| VU070 | TDO_SWO | NE | TBM010/7 TDI | 8.33 / 7.91 | 4.93 | 5.34 | reads 0.4 larger |
| VL017 | J3_22 | E | TBM011/2 CLK0 | 8.09 / 7.91 | 5.17 | 5.36 | round |
| VL017 | J3_22 | SE | TBM011/3 CLK0 | 7.78 / 7.91 | 5.18 | 5.20 | round |
| VL025 | P2_9_P1_0 | E | TBM011/4 CLK0 | 7.00 / 7.91 | 5.18 | 4.28 | **flat ~0.7-0.9** (+-15 deg 7.17 / 7.20, +-30 deg 7.31 / 7.46, else 7.6-8.1) |
| VL025 | P2_9_P1_0 | ESE 27.6 deg | TBM011/5-6 CLK0 (jog) | 7.28 / 7.91 | 5.59 | 4.68 | same flat side |
| VL025 | P2_9_P1_0 | NW | TBM015/1 J3_22 | 7.28 / 7.91 | 5.45 | 4.41 | reads 0.6 small |
| VU071 | TDI | NW | TBM014/2 J3_19 | 7.87 / 7.91 | 4.63 | 4.80 | round; track 0.26 closer |
| VL035 | +2V8 | NW | TBM014/4 J3_19 | 7.30 / 7.91 | 4.95 | 4.19 | 0.4-0.6 small on that side (+-15 deg 7.38-7.44) |
| VL034 | J3_6 | S | TBM017/2 J3_8 | 7.98 / 7.91 | 5.65 | 5.44 | round (cut meets the track at its corner) |
| VL041 | GND | NE | TBM017/3 J3_8 | 7.66 / 7.91 | 5.15 | 4.79 | round |
| VL041 | GND | E | TBM017/4 J3_8 | 7.43 / 7.91 | 4.94 | 4.56 | 0.5 small |
| VL041 | GND | ENE 19 deg | TBM017/5 J3_8 | 7.68 / 7.91 | 5.85 | 5.43 | round |
| VL036 | J3_15 | W 172 deg | TBM018/1-2 J3_6 | 7.01 / 7.91 | 5.74 | 4.31 | **SW side flattened broadly** (6.7-7.0 over -15..+45 deg from SW; else 7.5-8.2) |
| VL036 | J3_15 | SW | TBM018/3 J3_6 | 6.73 / 7.91 | 5.39 | 4.18 | as above |
| VL003 | GND | NE | TBW002/4 VSSA | 7.14 / 7.91 | 5.01 | 4.36 | 0.6-0.8 small on that side |
| VL003 | GND | E 354 deg | TBW002/5-6 VSSA | 7.92 / 7.91 | 5.06 | 4.53 | round (track corner 0.5 farther) |
| C19.1 land | GND | SE corner (45 deg) | TBM014/4 J3_19 | 13.09 / 14.13 (corner) | 5.24-5.29 | 3.77 | **corner rounded** ~1.0 on the diagonal (r ~2.5); photo edges right 288.03, bottom 438.14 |
| R3.5 land | DBGEN | SW corner (135 deg) | TBM001/19 RESET_N | corner 0.3 inside the drawn | 6.02 | 5.58 | corner slightly rounded |

All for step 8 (the drawn track positions are right; the differences are ring / land shapes).

## 6. Clearance (orchestrator's DRC list)

Photo gaps raw = design (B.Cu offset 0). Commands: `measure.py D cut B.Cu X Y --angle A --len 4 --dark` across the
gap, or the centre-to-track profiles of section 5.

| pair | drawn | photo gap | remark |
|---|---|---|---|
| RESET_N vs VU067 (GND) | 4.79 | 5.05 | ring 0.3 small |
| RESET_N vs VU068 (VDD) | 4.09 | 4.94 | ring top flat ~0.7; track 0.28 closer (y 311.63) |
| RESET_N vs TDI near (472-488, 307.5) | 4.61 | 4.45, 4.64, 4.55, 4.55 (x 480.8-487.5); 4.22 / 4.48 at x 482 / 485 | as drawn (the TDI corner part x 472-479 faces RESET_N's y 301.4 piece: 6.4-6.6) |
| CLK0 vs TDO_SWO (x 497.6 / 505.5; diagonals; x 471.7 / 479.7) | 4.40-4.50 | 4.23-4.75 (y 380-425), 4.00-4.70 (diagonal x+y ~929.6), 4.23-4.67 (y 458-469) | as drawn |
| C19.1 vs J3_19 | 3.77 | 5.24-5.29 | land corner rounded |
| J3_19 vs VL035 (+2V8) | 4.19 | 4.95 | ring 0.6 small; track 0.2 farther |
| J3_22 vs VL025 (P2_9_P1_0) | 4.41 | 5.45 | ring 0.6 small |
| RESET_N vs VL022 (TMS_SWDIO) | 3.93 | 3.83 | the original's tight gap; track 0.2 closer, ring 0.45 small |
| CLK0 vs VL025 | 4.28 | 5.18 (E), 5.59 (at the jog) | ring side flat |
| TCK_SWCLK vs VL027 (P1_1_BOOT0) | 4.98 | 4.72 (E), 5.48 (at the jog) | |
| TCK_SWCLK vs VL029 (TDI) | 4.32 | 5.03 (W), 5.44 (WSW) | ring W half small |
| TCK_SWCLK vs TDO_SWO (y 509.94 / 517.74; left diagonal) | 4.30 / 4.41 | 4.27-4.72 (x 522-558), 4.52 / 4.59 (diagonal) | as drawn |
| J3_6 vs J3_8 (diagonals) | 4.42 | 4.41-4.95 (x-y ~ -182.5); verticals 5.09-5.43 (drawn 5.03) | as drawn |
| J3_6 vs VL036 (J3_15) | 4.18 | 5.39 (SW), 5.74 (W) | ring SW side flattened |
| J3_8 vs VL041 (GND) | 4.56 | 4.94 (E), 5.15 (NE) | ring 0.3-0.5 small |

Where the photo gap is smaller than the drawn one the difference is at most 0.33 (TCK vs VL027 east: photo 4.72,
drawn 5.05 there) or 0.1 (RESET_N vs VL022); elsewhere the photo gaps are equal or larger (rings / land corners read
small). All are the original's tight spacing, for step 8; no track needs moving for them.

## Checked and found right

- All 22 drawn tracks with copper in the box (TBM001-TBM021 parts in the box, TBN009/7, TBW002/4-7; TBW004/3 and
  TBW032/1 reach the box only inside VL010 / VL003's rings): ~2000 batch cuts (1437 at 2-mil, 592 at 5-mil spacing)
  plus ~250 single cuts, width spots, `rect` and `circle` fits.
- Paths within +-0.3 median everywhere except W1 / W2; corners at the photo's bends; jogs (b) and steps of J3_6
  (3.6) real; the two 66 deg pieces real.
- Widths: thin 3.5 everywhere it is drawn; mid on VL008-R3.4, the R3 VDD necks and VSSA.
- Ends: all inside the pads / vias they enter; R3.6 / R3.7 corner ends inside (f); branch TBM002 on the trunk.
- trackcheck: 0 extra joins; the one loose piece is the intended GND strip.

## Orchestrator's decisions (2026-11-24)

- **W1 adopted** after re-measuring (vertical cuts x 378 / 380 / 382 / 384 / 386: y 532.19 / 532.58 / 533.50 / 534.17 /
  534.34): TBM019 (J3_15) leaves VL036 in one ~30-deg segment to (383.5, 534.47), as on the photo.
- **W2:** the same hump as review rcn W2; adopted in rcn's off-45 form (fits within 0.33; this review's all-45 flat-top
  form is up to 0.57 off at the shoulders).
- Kept: the ~65-deg sections, the jogs, TBM021 (a real GND trace), the R3 mid links, the J3_19 diagonal, the R3.6 /
  R3.7 ends, J3_18's 0.45 at J3.18. Ring flats (VU068, VL007, VL025, VL036, VL029 W 0.7-1.2) and C19.1's rounded corner:
  step 8.
