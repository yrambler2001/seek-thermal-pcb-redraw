# Step 5 review: F.Cu tracks, area e (east of the BGA: L5, C9 / C10 / C22, U5 side), review 1

Reviewer `rfr`. Box x 480-645, y 75-375 mil. Photo `4TopNoMask` (F.Cu) with the shared drawing only
(view, items, measure, trackcheck). Decision files, drafter reports and netlist readings were not opened.
All numbers below are raw photo readings from `measure.py A cut F.Cu ... --len 6..12` (or `width ... --len 10`)
unless marked otherwise; design width = raw + 0.5.

## Summary

| class | count |
|---|---|
| wrong | 2 (two pad-to-via links not drawn) |
| doubtful | 0 |
| ok | everything else: 19 drawn tracks / track ends in the box checked, about 170 cuts |

`trackcheck.py A F.Cu --box 480 75 645 375`: 17 groups joined, 1 open (F01, the GND pour group: C9.2, C10.2,
VU070, VU077 and members outside the box have no drawn copper), **0 EXTRA JOIN, 0 loose**. The photo agrees: no
drawn track joins two different nets, and none floats.

No F.Cu DRC items in this box (as the brief says), so there was no clearance check to make.

## Findings

### W1 (wrong, missing): C9.2 to VU070 link, (604, 300), GND

- Photo: C9.2 (right pad of C9) and via VU070 are joined by a solid short link across the ~2 mil gap between
  the pad's right edge (603.2) and the via ring (605.35). It is the same kind of link as C22.2 to VU056, which
  is drawn (TFR012, w 8.5).
- Measured (`cut F.Cu --angle 90 --len 12`): x 603.4: centre y 300.07, width 16.3; x 604.3: centre 299.95,
  width 13.3; x 605.2: centre 299.80, width **12.0** (narrowest). Raw 12.0 is far above 7, so it is wide
  (DRAFTING "Very short links").
- Drawing: nothing. trackcheck lists C9.2 and VU070 as "no copper drawn".
- Suggested change: add `w: 8.5`, net GND, path [C9.2, VU070] (centre to centre, like TFR009-TFR012). If the
  drafter left it for the zones step on purpose because C9.2 also joins the GND pour, the same then holds for
  C22.2 (also joined to a GND pour) and TFR012: the three links should be handled the same way.

### W2 (wrong, missing): C10.2 to VU077 link, (604, 338), GND

- Photo: the same short link between C10.2 (right edge 603.2) and VU077 (ring left edge 605.05).
- Measured (`cut F.Cu --angle 90 --len 12`): x 603.4: centre 337.99, width 15.4; x 604.2: centre 337.78,
  width 14.5; x 605.0: centre 337.68, width **12.8** (narrowest) -> wide.
- Drawing: nothing (trackcheck: C10.2 and VU077 "no copper drawn").
- Suggested change: add `w: 8.5`, net GND, path [C10.2, VU077]; same remark as W1.

## Checked and found right (ok)

Offsets are measured photo centreline minus drawn centreline (perpendicular, mil).

**TFW006 (P2_9_P1_0), the long vertical at x 507 and its bottom bends** (in-box part)
- Vertical x 507.0, 10 cuts at y 80-345: centres 506.79-507.22 (max 0.22), raw width 2.18-3.05 -> thin.
- Diagonal x-y 155.2, 4 cuts: x-y 154.95-155.28 (<= 0.2). Bend at y 351.8: photo lines meet at y 351.75.
- Horizontal y 364.8, 4 cuts at x 523-557: 364.53-364.91 (max 0.27), raw 2.04-2.32.
- Diagonal x-y 194.5: 194.85 (0.25). Vertical x 566.1 (y 374, 380): 566.00 / 565.98.

**TFN025 (DBGEN), x 563 / 568.6 / 574.4 down to VU061** (in-box part)
- x 563.1 near y 70-76: 563.09 / 563.14. Diagonal x-y 484.0: 484.02. Bend y 79.1 / 84.6 at the photo's.
- Vertical x 568.6, 38 cuts y 86-198: 568.03-568.82, mean 568.44 (0.16 off; single readings scatter +-0.4,
  edge noise, no trend). Raw 2.18-3.34 -> thin.
- Diagonal x-y 368.4 (bend y 200.2 / 206.0): 368.20 (0.14).
- Vertical x 574.4, 5 cuts y 210-263: 574.72 (next to the bend), 574.48, 574.35, 574.26, 574.20; mean on the run
  574.3 (below noise).
- Last diagonal x-y 308.0 into VU061: 307.71 / 308.01; the via centre (583.1, 275.1) lies on the axis.

**L5 pad-to-via links (all short; the land flares read wider, the narrowest reading decides the class)**
- TFR001 (U0_TXD), VU018 -> L5.1, diagonal x-y 428.0: cut `--angle -45` at the narrowest spot (537, 109):
  x-y 428.04, width **3.63** (5.13 next to the ring, 4.03 at the pad edge) -> thin. Ends inside the ring and
  the pad on the axis. ok.
- TFR002 (U0_RXD), VU029 -> L5.2, y 133.8: centres 133.66-133.98 at x 534-536. Narrowest raw 5.9-6.2
  (`width --angle 90 --len 10`: 6.86 / 5.92 / 6.19 / 6.69 at x 533.5-535.8). In the 5-7 band; the other L5
  links of the same kind read thin (3.6, 3.6, 2.2, 2.9), so thin w 3 follows the rule. ok (borderline width,
  noted).
- TFR003 (P2_2), L5.3 -> VU041: horizontal centres 154.89 / 154.62 / 154.71 at x 529-533 (drawn 154.62-154.70 on
  its slightly sloped segment that aims at the pad centre; difference <= 0.3), raw 2.11-2.50. Diagonal x+y 682.7:
  682.72 / 682.75 / 682.97. Vertical stub x 522.1: 522.25 at y 162.5 (the bend's rounding and the ring flare
  begin there). Bends at (528.1, 154.6) and (522.1, 160.6) match. ok.
- TFR004 (P2_6), L5.4 -> VU046, diagonal x+y 717.4: narrowest at (537.3, 180.7): x+y 717.98 (0.4), width
  **3.60** -> thin; the reading widens to 4-6 into the via ring (flare). ok.
- TFR005 (J3_1), L5.5 -> VU047: stub y 174.89 at x 602.5 (drawn 174.7), raw 3.87; diagonal x-y 428.5: 428.52 /
  428.26, raw 2.39 / 2.85, then flaring into the ring. Ends inside the ring on the axis. ok.
- TFR006 (J3_3), L5.6 -> VU039, y 155.0: centres 154.73-155.15 at x 603.5-605; narrowest raw 2.16-2.24 -> thin. ok.
- TFR007 (J3_5), L5.7 -> VU030, y 134.2: centres 134.04-134.22 at x 602.5-604.2; narrowest raw 6.0-6.2 (as
  TFR002: 5-7 band, neighbours thin -> thin). ok (borderline width, noted).
- TFR008 (J3_7), L5.8 -> VU019: horizontal y 114.4: 114.30 / 114.51 / 114.10 at x 602.5-604.2, raw 2.86-3.78;
  diagonal x+y 718.7 to the via centre: 718.76 / 719.11 (<= 0.3). ok.

**Wide pad-to-via links (centre to centre, w 8.5)**
- TFR011 (+2V8) VU055 -> C22.1: narrowest raw 11.5 (x 543.2), centre y 249.4-250.1. ok.
- TFR012 (GND) VU056 -> C22.2: narrowest raw 14.6, centre 249.3-249.4. ok.
- TFR010 (VDD) VU069 -> C9.1: narrowest raw 12.2, centre 299.9-300.3. ok.
- TFR009 (VDD) VU076 -> C10.1: narrowest raw 11.7, centre 337.7-337.9. ok.
- The +2V8 and VDD pairs each sit in their own dark pocket of the GND pour, with no other copper: these links are
  their only F.Cu connection, as drawn.

**Tracks from the BGA side that end in this box**
- TFE005 (J3_10) at x 480-487: diagonal x-y 253.3: 253.33 / 253.53; vertical x 486.6, 5 cuts y 236-254:
  486.21-486.79 (mean 486.56); diagonal x+y 742.0: 741.66-741.94 (<= 0.24). Bends match. Raw 2.15-2.71. ok.
- TFE002/2 (J3_19) U2.K7 -> VU040: the in-box part (x >= 480) is the flare into the via ring; centre y at
  x 480: 176.32 / 176.42 against drawn 175.97 (0.35). Narrowest raw 5.1-5.5 at x 478.5-480 (just outside the
  box; for the BGA reviewer: 5-7 band). The ~10 degree slope is what the photo shows (ball and via are not on a
  45-degree line). ok.
- TFE020/2 (TDO_SWO) into VU067: y 288.45 / 288.75 at x 472 / 475 (drawn 288.6). ok.
- TFE010 (CLK0) into VU074: x-y 166.48 at x 476.7 (drawn ~166.2, 0.2). ok.
- TFE011 (P1_1_BOOT0) into VU083: x-y 134.59 at x 476.5 (drawn ~134.55). ok.

**Extras**: none. Every drawn track in the box has copper under it.

**Segment angles**: all corners in the box are exact 0 / 45 / 90 degrees. The only off-45 segments are the ones
that end on a named pad / via centre (TFR003/1 ~1.2 deg; TFR009-TFR012 centre to centre <= 1.2 deg; TFE002/2
~10 deg, photo shows it; TFE010 / TFE011 ball to via 44.3 / 44.8 deg): all lateral differences are below 0.4 mil.

## Undrawn copper for the zones step (seen in the box)

1. **GND pour, middle** (x ~515-578, y ~180-375). Wraps the dark pockets of VU055 + C22.1 (+2V8), VU069 + C9.1
   (VDD) and VU076 + C10.1 (VDD), and a dark ring around VU046 (P2_6, not joined). Its west arm (x ~515.5-519,
   from y ~232 down to a rounded dead end at about (522, 353)) is only ~2.9-3.1 raw wide where it passes the
   pockets (cuts at y 250 / 300 / 340: centre x 517.3-517.4); it is the pour's edge, not a separate trace. Bands
   between the pockets at y ~265-284 and ~315-322 (cut at x 530: widths 19.9 and 7.2) join it to an east arm (x ~571-578, y ~288-352; ~3.6 raw wide
   at y 330), which joins **C9.2** (neck at ~(580, 298)) and **C10.2** (neck at ~(580, 339)) and runs down into
   the bottom area (item 2). Through the links of W1 / W2 it also reaches VU070 and VU077.
2. **GND area, bottom** (x ~565-628, y ~350 to below 375). Joined to the east arm of item 1; wraps J1.2 / VL007
   (TMS_SWDIO, south of the box) with a dark ring, not joined.
3. **GND area above C22.2** (x ~578-628, y ~185-245). Joined to the top of **C22.2** by a leg at x ~578-590,
   y ~232-240 (so also to VU056 through TFR012). Dark ring around VU047 (J3_1), not joined. No F.Cu join to item
   1 seen inside the box (TFN025 runs between them).
4. **West pour** (x ~478-498 in the box, y ~188-282; continues west). Joined to U2.K6 (GND) just west of the
   box; the J3_10 trace (TFE005) runs in a dark channel along its west side.
5. **North-west pour** (x ~517-560, y < 75 to ~100). Wraps VU018 (U0_TXD) with a dark ring, not joined; joins no
   pad or via inside the box.
6. **North-east pour** (x ~578-625, y < 75 to ~100; wraps VU009 north of the box). Dark ring around VU019
   (J3_7), not joined; joins no pad or via inside the box.

East of x ~625 there is only laminate and the board edge (the round shapes at x ~640-648, y ~300-360 are
out-of-focus features below the surface, not F.Cu copper).
