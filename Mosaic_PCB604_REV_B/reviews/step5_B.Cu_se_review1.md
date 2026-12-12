# Step 5 review: B.Cu tracks, bottom-right (J3, U1, C2 / C14), review 1

Reviewer `rbr`. Box x 330-645, y 520-725 mil, photo `3BottomNoMask` (B.Cu). Worked from the photos and the shared
drawing only (`view.py`, `items.py`, `measure.py`, `trackcheck.py`); the decision-file notes, the drafters' reports and
the netlist readings were not opened. All widths below are raw photo readings unless "design" is written
(design = raw - 0.4 on B.Cu; a photo gap + 0.4 = design gap).

Summary: **1 wrong**, **1 doubtful**, the rest ok (with notes). trackcheck: 0 EXTRA JOIN, 0 loose.

## Wrong

### W1. TBR002/1 (USB_DP_CONN): corner and last diagonal into VL032 sit ~2.5 mil off the photo trace

- Place: drawn corner (334.1, 534.6), diagonal to VL032 (323.8, 544.9) (x+y = 868.7, aimed at the via centre).
- Photo: the horizontal DP trace stays straight to x ~332 and only then bends; the diagonal runs on x+y ~865.1 and
  enters VL032's ring ~2.5 mil up-left of its centre. VL032 itself is where it is drawn (`circle`: ring centre
  (324.02, 544.84)), so this is the trace, not the via.
  - `cut B.Cu X 535 --angle 90 --len 5` at x = 338 .. 332: centre y 534.20 / 534.42 / 534.37 / 534.33 / 534.35 /
    534.27 / 534.34, width 3.2-3.5 (straight); at x = 331: centre 534.95, width 3.95 (bend starts); x = 330: merges
    into the ring.
  - `edges B.Cu 325.5 531.7 333.5 539.7` and `edges B.Cu 325 532.6 332 539.6` (across the diagonal): upper-left edge
    at x+y 862.46 on both, lower-right edge at 867.89 / 868.69 (teardrop side) -> axis x+y ~865.1.
  - `cut ... --angle 45` at (330, 536) / (329, 537): centre x+y 865.20 / 865.62, width 3.8 / 4.7.
- Drawing: corner 2.5-3.5 mil too far east, diagonal 2.5 mil (perpendicular) to the lower right of the photo's.
  On the 30x crop the drawn diagonal's upper-left edge runs along the middle of the photo trace.
- Suggested change: corner at ~(330.5, 534.6) (horizontal kept at 534.6; photo 534.3-534.4 near the bend, noise),
  diagonal on x+y ~865.1, ending at the axis point nearest VL032's centre, ~(322.0, 543.1) (2.5 mil from the centre,
  inside the ring), optionally with a short stub to the centre. The axis passes > 1 mil from the centre, so by
  DRAFTING "Ends" it should not be aimed at the centre. (Most of the segment lies just west of the box; the corner
  is inside it. The DM twin TBR001/2 at (297-316, 526-546) is outside this box and was not checked.)

## Doubtful

### D1. U1.4 - U1.3 (VIN_LDO): bridge under U1.5 not drawn (U1.4 has no drawn connection)

- Place: x ~531-550, y ~679-686, along the bottom of U1.4 and U1.3, under U1.5's lower vertex.
- Photo: a light band joins U1.4's lower-right corner to U1.3's lower-left corner (16x crop `u134`: clearly copper).
  `cut B.Cu X 675 --angle 90 --len 25` at x = 536 / 538 / 540.8 / 543 / 545: band centre y 682.13 / 682.27 / 682.61 /
  682.45 / 682.01, height 6.59 / 6.24 / 5.72 / 6.76 / 6.86 (mean 6.4 raw, ~6.0 design). Its lower edge is straight
  (y ~685.4-685.8); its upper edge is an arc around U1.5's lower vertex (radius ~11.5 mil, lowest point at x = 540.8),
  i.e. it looks like the clearance outline of a pour rather than a trace edge. `cut ... 532 680 --angle 0 --len 26`:
  copper continuous from x ~521.7 (U1.4) to ~558 (U1.3). U1.4 is otherwise isolated on B.Cu (dark all round:
  `cut 528 685 --angle 90`: land 663.9-681.65, dark to 690.8; horizontal cuts y = 665-677 show dark both sides).
- Drawing: nothing; `trackcheck`: `open: B.Cu:g06 ... + (no copper drawn: U1.4)`.
- Cannot decide from the photo whether this is a track of its own width (~6.0 design; the B.Cu "own width" traces
  read 6.2-6.6) or a small VIN_LDO copper area for the zones step. Either way the connection is certain and must be
  drawn. If drawn as a track: axis y ~682.3, w ~6.0, from ~x 531 to ~550; the axis lies ~0.3 mil below the drawn land
  bottoms (682.02; the photo lands end at ~681.4), so each end needs a short stub into its land.

## DRC items (orchestrator list)

### C1. VL064 (J3_3) at (404.4, 666.7) vs J3.1's land: drawn 4.8
- Photo gap (vertical, under the via): `cut B.Cu X 677 --angle 90 --len 6 --dark` at x = 401 / 402.5 / 404.4 / 406 /
  407.5: 7.37 / 6.53 / **6.13** / 6.99 / (open) raw -> minimum 6.1 raw = **6.5 design**.
- Cause: the drawn J3.1 land is longer at its top than the photo's: `rect B.Cu 404.6 694 --hint 8.2,28.4`: top 681.66,
  bottom 708.36, size 7.8 x 26.7 (drawn top 679.74); at x = 404.4 the dark gap runs 675.26-681.39 (ring bottom
  675.26, drawn 674.95). Not a track matter: the land's length / top (step 3) or a DRC exception.

### C2. VL063 (J3_5) at (380.9, 667.6) vs J3.3's land: drawn 4.5
- The drawn 4.5 is to J3.3's square top-left corner (384.74, 679.74). Photo, dark-gap cuts on rays from the via
  centre (`cut ... --dark --len 6`, 12.5 mil out): toward the land corner (70 / 72.4 deg) 6.57 / 6.37 raw = **6.8-7.0
  design** - the photo corner is rounded, so this error comes from the square land corner.
- The photo's smallest gap from VL063 to J3_3 copper is elsewhere: rays 50 / 55 / 60 deg: 4.85 / 4.89 / 5.00 raw
  (**5.25-5.4 design**), toward the flare where TBR008 leaves J3.3's top (copper edge at ~(388.4, 678.3)). The
  drawing has 5.03 there (ring to TBR008/2's edge). Note for later: KiCad teardrops at that junction will bring
  copper toward VL063 much as the photo shows.

## Ok, with notes

- **O1. Slight drift of the long horizontal runs.** TBR003/3 (y 615.2) and TBR004/3 (y 606.5): photo centre moves
  ~+1 mil per 100 mil eastward (dense `cut --angle 90 --len 4` every 5 mil): TBR003/3 614.5-615.0 at x 378-435,
  615.3-615.6 at x 450-495; TBR004/3 606.0-606.1 at x 385-405, 606.4-606.7 at 435-465, 607.0 at 470-475. Drawn at
  the mean; deviations mostly <= 0.5, single readings 0.69 (TBR003/3, x 385) and 0.53 (TBR004/3, x 472). Weaker on
  TBR001/3 (526.6 -> photo 526.6 west, ~526.95 at x 415-440) and TBR002/2 (534.6 -> 534.6-534.9 west, ~535.1 at x 430).
  The vias nearby show no such shift (VL047, VL043 within 0.15). No change suggested (an orthogonal run on the mean
  is the best fit); bend points move <= 0.5 mil because of it.
- **O2. Wide very short links (all w 8.5)**, narrowest raw readings (`cut` across, several spots each):
  TBR005 VL034-J3.4 7.21-7.57 (lowest edge of the "raw ~7 or more -> wide" rule; the 8.5 track is wider than the
  8.2 land it enters), TBR012 VL051-U1.1 7.33-7.76, TBR014 VL066-U1.3 7.36-7.50, TBR013 VL051-C2.1 10.6-11.3,
  TBR015 VL066-C14.2 8.5-9.0, TBR016 VL052-U1.2 9.2-10.1, TBR017 VL052-C14.1 9.6-10.6, TBR018 U1.5-U1.2 8.43 mid-neck
  (12.7 toward U1.5, 7.3 at U1.2's chamfer). Centres within 0.5 of the drawn lines (e.g. TBR012 633.36-633.59,
  TBR014 669.77-670.17, TBR015 670.39-670.69, TBR018 x+y 1194.3-1194.8 vs 1194.86). Class ok by the rule.
- **O3. TBR010 VL062-J3.7** (3.3-mil link): raw 6.88 / 5.79 / 6.02 at y 677.2 / 678.2 / 679.2 - in the 5-7 band;
  the J3 bottom-row neighbours are thin, so thin is right.
- **O4. TBR007/3** (vertical into VL065): photo x 427.50-427.69 vs drawn 428.0 (-0.3..-0.5). VL065's photo ring
  centre is (427.57, 668.02), so the track aims at the drawn via centre; noise level. (Note: on 7-12x crops the
  thin J3.1-VL065 trace is easy to miss between the two dark areas; at 20x and by cuts it is clearly there:
  45-deg cuts x+y 1110.86-1111.16, width 2.9-3.4; the GND pour to its south-east is separate, gap ~4 mil.)
- **O5. TBR002/5-6 into VL039**: diagonal axis x-y ~ -39.7 passes ~0.8 mil from the via centre; drawn with a
  1.1-mil stub to the centre. Fine either way.

## Checked and found right

About 300 cuts (`segcuts`-style batch of `measure.py cut` perpendicular to each drawn segment every ~4 mil, skipping
points inside lands / rings, plus targeted cuts at bends, stubs and links):

- TBR001 (DM) /3 28 cuts + 18 dense, /4 11, /5 24 + 23 dense, /6 8; ends at VL040 on axis (x-y ~8.4-8.6).
- TBR002 (DP) /2 27, /3 11, /4 15, /5 5 (apart from W1).
- TBR003 (J3_8) stub below J3.8 (357.43-357.48), /2 7, /3 31 + 25 dense, /4 5, /5 4 into VL043 (603.1-603.4).
- TBR004 (J3_6) stub (372.94-373.12), /2 4, /3 25 + 20 dense, /4 4, /5 4 (490.64-491.03) into VL037.
- TBR006 (J3_10) corner at the land edge (342.5-343.7, on the diagonal), /2 7, /3 4 (363.0-363.4).
- TBR007 (J3_1) /1 6 (694.83-695.07), /2 9, /3 6. TBR008 (J3_3) diagonal 2 (x+y 1069.4), ends at the axis point
  nearest VL064. TBR009 (J3_5) 3 (372.69-372.99). TBR011 (J3_9) /1 6 (341.26-341.69), /2 4 (x+y 997.04-997.14).
- All thin tracks read 2.8-4.3 raw away from lands (flares up to ~4.6 next to rings): thin class right. All segments
  are exact 0 / 45 / 90 degrees; bends match the photo within ~0.5 mil (apart from W1).
- Ends: every track ends in the land / via the photo shows it entering. Extra tracks: none (every sampled point has
  copper under it).
- trackcheck (`--box 330 520 645 725`): 14 groups joined, 2 open (g03 GND: VL030 / VL019 via the NE pour; g06: U1.4,
  see D1), 1 not drawn yet (g45, 2 members - probably J3.2 + VL042 joined by pour Z3), 0 EXTRA JOIN, 0 loose.

## Undrawn pours / areas (for the zones step)

- **Z1 GND, south**: x ~370-480, y ~618-660, running down x ~422-480 to y ~708, and a band along the bottom edge
  y ~690-708 from x ~422 to a tip at x ~603 (`cut 520 700 --angle 0 --len 110`: copper 422.3-598.2). Touches C2.2
  (broad, along its bottom, x ~480-498); C2.2 also overlaps VL067's ring (no track needed, already joined in the
  drawing). Does **not** touch J3.1, VL065, VL047, U1.3, U1.4, C14.2 (dark gaps >= 4 mil), nor the east strip.
- **Z2 GND, north-east**: strip x ~606-628 from y ~520 down to a dead-end tip at y ~690 (narrows 11 -> 4 mil at
  y 680-688); the area round VL030 (four thermal spokes); the area east of VL039 / VL040 (x ~548-600, y ~560-626);
  joins U1.2 by a broad neck above it (x ~548-560, y ~618-626) and C14.1 by three spokes (top x ~588-594, right
  y ~633-640, bottom x ~588-594 down to a band y ~657-661 that meets the strip); continues north beyond the box
  (VL019 at (595, 486.6)).
- **Z3 GND, between J3.2 and VL042**: x ~403-470, y ~543-602, bounded by the USB pair and the J3_6 trace gaps; J3.2
  joined by a spoke on its right side (x ~408.7-413, y ~574-583), VL042 joined at the lower-left of its ring.
- **Z4**: light area north of the DM trace, x ~470-535, y ~520-552, west of VL029's clearance; continues north out of
  the box (not followed).
- **Z5** (only if D1 is not drawn as a track): the U1.4-U1.3 VIN_LDO bridge, y ~679-686.
- VL029 (VBUS): ring only on B.Cu, isolated. VL051 / VL052 / VL066 / VL067: joined only through the links above.
