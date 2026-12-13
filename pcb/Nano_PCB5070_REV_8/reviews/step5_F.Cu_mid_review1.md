# Board D, step 5, F.Cu: review of the band below U2 (reviewer rm)

Area: x 0-500, y 430-600 mil (U3's top, L2, FB4, R2, C4 / C13, the XTAL / USB0_VSSA bundle, the left GND pour);
also the parts of crossing traces just outside it that the brief names (U2.E1, the J3_13 jogs, the U3.2 / U3.3 exits).
Seen: the F.Cu photo and the shared build only (`view.py`, `items.py`, `measure.py`, `trackcheck.py`); no decision
files, drafter reports or netlist readings opened. F.Cu offset 0: every number below is raw = design.
Offsets: measured photo centreline minus drawn centreline, perpendicular to the track (`measure.py D cut F.Cu ...
--len 10`, the plateau nearest the drawn line). About 290 cuts across tracks, plus ~80 gap / edge / ring cuts.

## Summary

| class | count | what |
|---|---|---|
| wrong | 1 | W1: TCK_SWCLK (TFN004/3) has a real jog on the photo at y ~434-437: its lower 15 mil run 1.9 mil off |
| doubtful | 0 | |
| ok, near the limit | 2 | VBUS run (TFS001/2) 0.43-0.46 off on average; J3_11 (TFM012/1) 0.33 off on average |
| ok | everything else | 20 tracks in the box: paths within +-0.35, classes right, ends right, no missing / extra trace |

`trackcheck.py D F.Cu --box 0 430 500 600`: 20 groups joined, 2 open (g01 = the GND pour, g17 = the U3.5 / VL041 /
U3.4 GND area: both areas for the zones step), **0 EXTRA JOIN, 0 loose**. The photo supports both open groups (they
join through pour copper, see "Undrawn areas").

## Findings

### W1 (wrong) -- TCK_SWCLK diagonal TFN004/3, lower end (x 443-458, y 433-445.4)

- Photo: the diagonal from U2.H2 runs on the drawn axis down to about (443, 432.7), then makes a short S-step to
  the upper right and continues on a parallel diagonal into the horizontal at y 445.4. The bare crop shows the
  elbow on both edges; the neighbouring H1 -> VL025 diagonal (5-10 mil away, same y range) does not step, so it is
  not a stitching seam.
- Measured (`cut F.Cu ... --angle 135 --len 10`, 25 points along the drawn line): offset -0.19..+0.12 up to (443.0,
  432.7); -0.41 (443.7, 433.4), -0.52, -0.87, -1.16, -1.42 (446.5, 436.3: the step, widths 3.9-4.7 there); then
  -1.80, -1.92, -1.94, -1.99, -1.96, -1.82, -1.82 from (447.2, 437.0) to (454.3, 444.0), widths 3.27-3.59.
  Lower diagonal x-y = 10.26 + 1.92 x 1.414 = **12.98** (drawn 10.26). Horizontal TFN004/4 at y 445.4: -0.24..+0.13
  from x 459.7 on (14 cuts); the cuts at x 456.7 / 457.7 / 458.7 read -1.60 / -0.88 / -0.60: the photo corner sits
  at x ~458.4, drawn 455.66.
- Drawing: one diagonal (420.45, 410.19) -> (455.66, 445.40), then the horizontal.
- Suggested: put the step in as a short horizontal (the 45-degree step between two parallel diagonals, like XTAL2's
  drawn jog at x 220): (420.45, 410.19) -> (444.96, 434.70) -> (447.68, 434.70) -> (458.38, 445.40) -> on along
  y 445.40. Step position +-1 mil (the transition spans (443.7, 433.4) - (447.2, 437.0)). Checked: the moved lower
  part keeps 6.2 from VL016's ring (its nearest point is the step's end) and ~10 from VL025.
  (The track is the ne drafter's; only its part y > 430 lies in this box.)

### Near the limit (ok; for the orchestrator's judgement)

- **VBUS TFS001/2** (y 585.41, x 215-275, w 7.4): 10 cuts on the run read -0.38, -0.42, -0.42, -0.39, -0.45, -0.47,
  -0.49, -0.51, -0.46, -0.64 (photo higher; the corner cut -0.12). `edgeline` on both edges (x 222-266, 9 points
  each, rms 0.10): top 581.26, bottom 588.71 -> centre **584.98**, width 7.45; the photo run tilts ~0.4 deg (centre
  ~585.1 at x 222, ~584.8 at x 266: photo warp, not a design angle). The drawn run sits on U3.1's centre y (585.41;
  U3.2's land re-measures at y 585.49, so U3 is placed right). Mean difference 0.43-0.46, just under the 0.5 limit:
  no change needed; if moved, y 584.98 with a short stub into U3.1's centre.
- **J3_11 TFM012/1** (x 405.23, y 515-600): 16 cuts -0.06..-0.53, mean -0.33 (photo x ~405.56), widths 3.20-3.73.
  Below the limit; no change.

## Places the brief asked about

**(a) USB0_DP start at U2.E1 and the two USB ends in U3.7 / U3.6 -- ok, on the photo.**
- E1: horizontal cuts at y 403-414 (`cut --angle 0 --len 9`): the vertical run at y 412-414 centres at 300.75 /
  300.27 / 300.55 (drawn 300.5); its left edge reads 298.4-298.7 at y 411-413, 299.04 at y 410, 299.83 at 409,
  300.28 at 408, and above y 408 only the ball's edge (300.6-300.9). So the trace runs up to y ~409 and merges into
  the ball's lower-left side; the drawn stub (300.5, 410) -> (302.5, 408) lies in that junction copper (drawn outer
  edge 298.75 / 299.06 / 300.03 at y 410 / 409 / 408 vs the photo's 299.04 / 299.83 / 300.28). Its end is 7.4 from
  the ball centre, inside the ball.
- U3.7 / U3.6: both traces come straight down and flare into the lands' inner top corners. The drawn 45-degree stubs
  follow that flare: photo outer edge at y 534 / 535 / 536 = 301.9 / 301.2 / 300.5 (DM; drawn stub edge 302.25 (cap)
  / 301.25 / 300.25) and 307.6 / 308.4 / 309.4 (DP; drawn 307.35 / 308.35 / 309.35). Below y 538 the lands read their
  drawn width (U3.7 290.7-299.4, U3.6 309.6-319.3). Same for the exits at U3.2 / U3.3 (TFS008/1, TFS009/1: one cut
  each, -0.18 / -0.13, in the corner flare).

**(b) the two J3_13 jogs -- ok, real copper.** Both runs on either side sit on their drawn axes, so the steps are
real: TFM011/3 (x 365.97) 8 cuts -0.02..+0.23 and TFM011/5 (x 369.41) 5 cuts -0.10..+0.06, the 3.44 step between
them +0.10; TFM011/7 (y 655.82) 4 cuts -0.05..+0.08, TFM011/8 (the 6.4 step) 3 cuts -0.04..-0.07, TFM011/9 (y 649.40)
4 cuts +0.02..+0.10. Crops at zoom 20 show both steps on both edges; neighbours at the same y (J3_11 at x 405, the
USB_DP_SW diagonal) do not step, so no seam.

**(c) undrawn GND copper (report only; zones step):**
- *GND area round U3.5 / VL041 (group g17):* an area, not a trace. U3.5 and VL041 sit in a GND area x ~343-374,
  y ~533-560 (VL041's ring joins it solid); from it a strip runs down at x ~346.5-356 (9.1-10.4 wide at y 574-594,
  `cut --angle 0`) and goes on south of the box, widening round VL048 (J3_10, in a gap) into a broad area at
  x ~320-345, y ~615-640. U3.4 joins it by a short bridge from its right side: x ~341-346.5, y ~579.6-588.1 (8.5 tall
  at x 343.5, 6.9 at x 344.5; at y 580 a 2.2 gap still separates them, at y 582-586 the copper runs unbroken from
  x 330 to 356). Draw it as a zone (the bridge as part of the zone or a small neck zone), not as tracks.
- *GND strip between the L2 rows (y ~493.4, x ~352-437):* reads 5.8-6.2 wide (8 cuts: 6.19 / 6.06 / 5.94 / 6.10 / 5.79
  / 5.78, flaring to 7.2 at x 437), straight, joining the middle pour (x ~317-360, round VL024) to the right pour
  (x > 437). Its gaps to the L2 lands are 7.3-7.8 above and 7.5-8.3 below (`cut --dark` at the four land x), i.e.
  the row gap (21.8) minus a pour clearance of ~7.9 on each side: what a pour fill leaves between the rows. My
  reading: **area (zone fill)**, not a track (as a track it would be an own width 6.0).
- Other undrawn copper in the box, all pour: see "Undrawn areas" below.

**(d) VL023 - L2.5 link (TFM015/1, w 9.4) -- ok, wide is right.** The drawn ring ends 0.87 above the land; on the
photo the ring's lower arc and the land's top merge over the full land width. Horizontal cuts at y 459 / 460 / 461 /
462 / 463 read 11.15 / 12.12 / 11.69 / 10.39 / 9.79, centres -0.21..+0.50 (`cut --angle 180 --len 10`): narrowest
>= 9.8 -> wide under the short-link rule. (P1_15's link next to it, VL020 - L2.6, is a real thin neck: 3.76-4.05 at
y 456-459, centre x ~405.6 vs drawn 405.23 (-0.26..-0.49): thin, ok.)

**(e) H1 -> VL025 diagonal (TFM010/1) -- ok.** 7 cuts on the run: +0.03, +0.06, -0.14, +0.16, -0.11, -0.01, -0.25
(mean -0.04), widths 3.22-3.54; the 8th cut, at (453.4, 458.1), is in VL025's flare (5.31 wide). Axis x-y = -4.70:
2.52 from U2.H1's centre and 1.84 from VL025's; both ends are the axis points nearest the centres, inside the
ball / ring. Kept on its measured axis, as it should be.

## Clearance items from the DRC

| item | drawn gap | photo gap (raw = design) | command | verdict |
|---|---|---|---|---|
| XTAL2 /3 diagonal vs VL019 (J3_21) | 4.27 | **4.92** (dark cut through VL019 at 45 deg: 4.89; ray at 30 / 45 / 60 deg: 5.09 / 4.92 / 5.03) | `cut F.Cu 202.7 431.4 --angle 45 --len 18 [--dark]` | ok: the track sits on its axis (x+y 654.01 vs 653.80, +0.15); the ring reads 0.4 smaller on that side (table below). XTAL2 /4 vs VL019 at x 202.7: drawn 4.89, photo 4.89. |
| USB0_VSSA vs XTAL2 (parallel runs y 445.95 / 454.05) | 4.60 | 4.17-4.81, mean 4.55 (7 spots x 152-206) | `cut --angle 90 --len 4 --dark` | ok (same) |
| J3_13 vs VL036 (J3_15) | 4.49 | 4.51-4.54 at y 526.6-527.6 (just below L2.2); 4.26 at y 526.1, which is to L2.2's land flare | `cut --angle 0 --len 5 --dark` at x 378.8 | ok (same) |
| J3_11 vs VL043 (GND) | 4.81 | 4.74-4.96 at y 593-597 (4.77 at the ring centre y) | `cut --angle 0 --len 5 --dark` at x 409.5 | ok (same; the trace reads 0.48 to the right, the ring 0.55 smaller on that side) |
| USB_DM_SW vs USB_DP_SW verticals (x 300.9 / 308.85, y 598-602) | 4.45 | 4.23-4.55, mean 4.35 (5 dark cuts) and `width --dark` 4.23-4.37 | `cut --angle 0 --len 8 --dark` at x 304.875 | ok (same within 0.1). The diagonal pair below (south of the box): centre spacing 8.17-8.30 vs drawn 8.22. |

## Rings and lands beside tracks (drawn gap < 5.5)

Edge = distance of the photo copper edge from the drawn centre along the ray towards the track (ray cuts with
`cut --dark` from the centre, and `circle` for the ring's mean); drawn ring edge 7.91, drawn 0402 land half-width 11.2.

| object | net | direction | track | photo edge / drawn edge from centre | photo gap | drawn gap | shape |
|---|---|---|---|---|---|---|---|
| VL019 | J3_21 | 45 deg (down-right) | XTAL2 TFW001/3 | 7.52 (30 / 60 deg: 7.69 / 7.58) / 7.91 | 4.92 | 4.27 | reads ~0.4 smaller over +-15 deg; elsewhere 7.8-8.2 (mean r 7.82); not clearly flat |
| VL019 | J3_21 | 90 deg (down) | XTAL2 TFW001/4 | 7.67 / 7.91 | 4.89 | 4.89 | round, slightly smaller |
| VL019 | J3_21 | 225-235 deg (up-left) | XTAL1 TFW003/3-4 (just above the box) | 7.25-7.37 / 7.91 | 4.82-5.21 | 4.41 | reads ~0.6 smaller over ~+-10 deg: possibly a slight cut-back |
| VL015 | GND | 90 deg (down) | XTAL1 TFW003/6 | 8.16 (45-105 deg: 8.0-8.36) / 7.91 | 5.12 | 5.29 | reads larger: the via sits in a GND pour whose edge follows the ring |
| VL024 | BUCK_MODE | 180 deg (left) | USB0_DP TFM007/4 | 7.51 (165 / 195 deg: 7.64 / 7.67) / 7.91 | 4.95 | 4.62 | reads ~0.4 smaller over +-15 deg, slightly flattened; elsewhere 7.8-8.2 (mean r 7.84) |
| VL033 | J3_8 | 180 deg (left) | USB0_DP TFM007/4 | 7.49 (165 / 195 deg: 7.69 / 8.07) / 7.91 | 4.81 | 4.62 | reads ~0.4 smaller, narrow (one ray); elsewhere 7.7-8.1 (mean r 7.88) |
| VL036 | J3_15 | 0 deg (right) | J3_13 TFM011/1 | 7.63 (10-20 deg: 7.86-7.99) / 7.91 | 4.51-4.54 (below the land) | 4.49 | round, ~0.3 smaller (mean r 7.84) |
| VL043 | GND | 180 deg (left) | J3_11 TFM012/1 | 7.36 (165 / 195 deg: 7.39 / 7.73) / 7.91 | 4.77 | 4.81 | reads ~0.55 smaller over ~+-15 deg (only this side is free: the via sits in the pour's edge) |
| C4.2 | USB0_VDDA3V3 | 0 deg (right side) | USB0_DM TFM006/5 | 11.13-11.55 at y 461-467 (10.85 / 10.92 near the ends) / 11.2 | 3.66 / 3.06 / 3.65 at y 461 / 464 / 467; 4.37 / 4.17 at y 458 / 470 | 4.11 | straight side, reads 0.1-0.3 larger mid-side; the DM trace reads 4.0-4.2 wide here (3.4-3.7 elsewhere), so the gap reads ~0.4 small |
| C4.1 | GND | 0 deg (right side) | USB0_DM TFM006/5 | 11.2-11.6 at y 495-501 / 11.2 | 3.6 (3.1 at a light speck, y 499.5); 4.2 at y 492 / 504 | 4.11 | straight side, reads 0.1-0.4 larger; no cut-back |

No land or ring beside a track in this box looks cut back flat by more than ~0.6; the rings facing a close track
read 0.3-0.6 smaller on that side (VL019, VL024, VL033, VL043), which is why most photo gaps are 0.2-0.65 larger than
drawn. U2's balls: none within 5.5 of a track in the box.

## Completeness

- Missing traces: **none.** Ten 100 x 100 tiles at zoom 7 (overlay auto), plus zoom 9-24 crops of every dense
  spot (U3, L2's rows, R2 / VL027, VL023 / VL020, the XTAL / VSSA bundle, U2.E1, the J3_13 jogs, FB6.2).
- Extra tracks: **none**; every drawn segment has copper under it (every cut found a plateau within 0.65 of the line,
  except W1). Every corner checked by cuts on both sides lies at the photo's bend (XTAL2 207.85 / 113.38 and the
  x 220 jog, XTAL1 174.15 / 160.10, VSSA 217.57 / 148.95, P0_0 434.5, J3_13 560.45 / 577.43, VBUS 215.42); only
  TCK's corner is off (W1). All segments in the box are exactly 0 / 45 / 90 degrees.
- Short links (classed by the narrowest reading): VL020-L2.6 3.76 thin; VL023-L2.5 >= 9.8 wide; VL027-R2.2 4.41 thin
  (5.26 / 4.53 / 4.41 at y 481.6-483.6); L2.4-VL038 3.82 thin (4.98 / 3.82 / 4.26 at y 526.8-528.8). All as drawn.
  L2.1-VL036 (J3_15), R2.1-VL037 (J3_12) and FB4.1-VL035 (+2V8) join by overlap of ring and land: no track needed,
  none drawn.

### Undrawn areas (for the zones step)

1. **Left GND pour**, x ~10-265, y 430-600 (pull-back at the left edge, x ~10): VL026, VL030, VL039, VL042 solid
   in it; FB6.1 joined by two spokes (W at y ~469, 7.3-8.6 wide; S at x ~99.4, 4.6-5.2 wide); under the C13 / C4
   pair it carries C13.1 (spoke at x 252.1, 5.9-6.4 wide), C4.1 (spoke at x 283.9, 5.9-6.7) and U3.8 (spoke from its
   top at x 275.4, 5.8-6.4); round cut-outs (gaps) for VL028 (+2V8) and VL032 (BUCK_MODE); FB4 / C13.2 / C4.2 / L8.2
   in gaps.
2. **Middle GND pour**, x ~317-360, y 430-505, round VL024 (BUCK_MODE, in a gap); continues north of the box; VL033 /
   VL034 sit in a separate dark field below it.
3. **GND strip between the L2 rows**, y 493.4, x 352-437, 5.8-6.2 wide ((c) above): middle pour to right pour.
4. **Right GND pour**, x ~437-500, y ~450-600: VL043 solid at its left edge (the ring bulges out of the pour edge
   towards J3_11); gaps round VL025, VL027 + R2.2, VL037 + R2.1, VL038, and the L2 lands. A separate finger of pour
   lies above the TCK horizontal at x ~462-510, y ~428-440 (joins north / east of the box).
5. **GND area g17** round U3.5 / VL041, with U3.4's bridge at y ~580-588 and the strip south ((c) above).

## Checked and found right (tracks in the box)

| track | net | w | cuts | offsets | widths read |
|---|---|---|---|---|---|
| TFW001/1-5 | XTAL2 | 3.5 | 26 | -0.14..+0.26 (the 2.9 jog at x 220: +0.44, a real step) | 2.90-4.11 |
| TFW003/5-7 | XTAL1 | 3.5 | 10 | -0.19..+0.18 (one +0.40 at a scratch, w 2.73) | 2.73-3.92 |
| TFM005/3-5 | USB0_VSSA | 3.5 | 17 | -0.34..+0.31 | 3.05-4.19 |
| TFM001/2 | USB0_VDDA3V3 | 7.4 | 10 | -0.04..-0.37 (mean -0.20) | 7.19-7.56 |
| TFM002/1 (FB4.2-C13.2) | USB0_VDDA3V3 | 7.4 | 11 | -0.19..+0.10 | 6.93-8.06 (mid-link 6.93-7.48) |
| TFM003/1 (C13.2-C4.2) | USB0_VDDA3V3 | 7.4 | 8 | -0.18..+0.11 | 7.09-7.85 |
| TFM006/4-6 | USB0_DM | 3.5 | 16 | -0.19..+0.13 | 3.29-4.29 |
| TFM007/1-5 | USB0_DP | 3.5 | 16 + 12 at E1 | -0.07..+0.19 | 3.19-3.93 |
| TFM008/3-4 | P0_0 | 3.5 | 7 | -0.16..+0.07 | 3.11-3.37 |
| TFM009/2 | P0_1 | 3.5 | 5 | -0.13..-0.22 | 3.20-3.51 |
| TFM010/1 | P2_9_P1_0 | 3.5 | 8 | -0.25..+0.16 | 3.22-3.54 |
| TFN004/3-4 (y > 430) | TCK_SWCLK | 3.5 | 39 | see W1 | 3.27-4.69 |
| TFM016/1 | P1_15 | 3.5 | 6 | -0.26..-0.49 (neck) | neck 3.76-4.05 |
| TFM015/1 | P1_16 | 9.4 | 5 | -0.21..+0.50 | 9.79-12.12 (link) |
| TFM013/1 | P1_1_BOOT0 | 3.5 | 4 | -0.20..+0.26 | neck 4.41-5.26 |
| TFM014/1 | J3_9 | 3.5 | 4 | -0.29..+0.20 | neck 3.82-4.26 |
| TFM012/1 | J3_11 | 3.5 | 16 | -0.06..-0.53 (mean -0.33) | 3.20-3.73 |
| TFM011/1-9 | J3_13 | 3.5 | 42 | -0.23..+0.23 | 3.09-4.07 |
| TFS001/1-2 | VBUS | 7.4 | 14 | /1 0.00..+0.06; /2 see "near the limit" | 7.05-7.98 |
| TFS008/1-3, TFS009/1-3 | USB_DM_SW / USB_DP_SW | 3.5 | 16 | -0.18..+0.10 in and near the box | 3.51-4.22 |

Width classes: every thin track reads 2.7-4.3 (thin), the four mid runs 6.9-8.1 (mid), the one wide link >= 9.8.
No track reads clearly wider or narrower along its run (local spots: flares at lands, one scratch).
Ends: every track ends in the pad / via the photo shows it entering, on its axis inside the land / ring; the axis
misses the centre by 0.3-2.6 at L2.2 (J3_13: 2.6), L2.4 / VL038 (J3_9: 0.89 / 0.6), VL020 (1.43), U2.H1 / VL025
(2.52 / 1.84), FB4.2 / C13.2 (VDDA link at y 467.81) and the U3 / U2.E1 stubs: all as the "Ends" rule allows (stubs
to the centres are the orchestrator's later step).

Aside, south of the box (for the south reviewer): USB_DP_SW's diagonal TFS009/3 reads -0.51 near its upper corner
(304.8, 610.2) and +0.11 / +0.31 / +0.40 further down to (292.5, 622.5): below the limit, but slightly turned.

## Orchestrator's decisions (2026-11-24)

- **W1 adopted** after re-measuring (cuts at 135 deg on the drawn diagonal: x-y 10.13 / 10.29 / 10.36 at x 430-442, then
  13.12 / 12.82 at x 450-454): TFN004 (ne's file) gets the 1.9-mil sideways step at (444.96-447.68, 434.7), the reviewer's
  path.
- Near the limit, not changed: TFS001/2 (VBUS band into U3.1, 0.43-0.46, drawn on the land's centre within the "Ends"
  rule's 0.5) and TFM012/1 (0.33).
- The GND area round U3.5 / VL041 (with U3.4's bridge) and the strip between the L2 rows: zones, step 6. Rings reading
  0.3-0.6 small toward close tracks: step 8.
