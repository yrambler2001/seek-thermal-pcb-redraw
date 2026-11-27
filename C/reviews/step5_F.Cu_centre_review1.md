# Step 5, F.Cu centre -- review 1 (reviewer rc)

Area: F.Cu, box x 600-900, y 0-472 (U5, the C12 / C13 / L6 / L7 / R22 / R25 / R26 / C25 / C27 cluster). Photos and
the shared drawing only (`view.py`, `items.py`, `measure.py`, `trackcheck.py`); no decision notes, no drafter
report, no netlist readings. Units mil; design width = raw + 0.2, design gap = raw - 0.2.

Method: 15 overlay tiles (110 x 110 at zoom 7) over the whole box, then bare / overlay crops at zoom 10-25 on every
junction, neck, link and doubtful spot. 306 batch cuts (`measure.py C cut F.Cu ... --len 6`, every ~4 mil along every
drawn segment, perpendicular to it) plus ~90 single cuts / gap cuts (`cut --dark`, `circle`, `rect`) at chosen
points. Crops: `work/C/views/rc/`.

## Summary

| class | count |
|---|---|
| wrong | 2 (two land-to-via links in the GND pour not drawn) |
| doubtful | 1 (the width class of the two ~6-mil land-to-via links) |
| ok | every drawn track in the box (28 entries: TFC001-024, and the parts in the box of TFE001, TFW012, TFW022, TFW023), the four "track or zone" items, all clearances |

`trackcheck.py C F.Cu --box 600 0 900 472`: 18 groups joined, 1 open (g01 = the west GND pour, in pieces until the
zones step), 1 not drawn yet (g02 = the large pour, 21 members), **0 EXTRA JOIN, 0 loose** -- supported by the
photo (no misread connection found).

## Findings

### W1 (wrong, missing track) -- U5.4 - VCE031 link, GND, (800.0, 403-418)

- Photo: a solid copper link from VCE031's ring straight down into U5.4's land (bare crop `z_u54_bare.png`,
  `z_u54.png`). Cuts across it (`measure.py C cut F.Cu --angle 0 --len 8` at y 411.5 / 412.5 / 413.5): width 9.63 /
  9.24 / 9.04 raw, centre x 800.08 / 799.89 / 799.85; `width ... 800 412.5 --angle 0 --len 10`: edges 795.27 /
  804.51 (9.25 raw). At y 414.5 a grey grinding band splits the plateau (not a gap). Land and ring are 7.6 apart
  (ring bottom 410.7, land top 418.3). U5.4 also has its own ~7-wide pour neck on its east side at y ~434 (zones).
- Drawing: nothing (U5.4 and VCE031 touch no drawn copper; g02 "not drawn yet").
- Rule: a short solid link between a land and an adjacent via is drawn as a track even inside a pour group,
  classed by its narrowest reading: 9.0 raw = 9.2 design -> **wide**, like its neighbours U5.1-VCW036 / U5.2-VCW037 /
  U5.3-VCE032 (10.6-11.5 raw, drawn w 9).
- **Change:** add `{net: GND, w: 9, path: [VCE031, [800.0, 434.5]]}` (vertical on the measured axis x 800.0 = the
  via's x; the end is the axis point nearest U5.4's centre (796.64, 434.5), inside the land: track edges 795.5-804.5
  within the land's 788.56-804.72).

### W2 (wrong, missing track) -- C27.1 - VCE001 link, GND, (876-883, 38.3)

- Photo: a solid copper link between C27.1's east edge (876.4) and VCE001's ring (west edge 882.8)
  (`z_c271.png`, `z_c271_bare.png`). Cuts across it (`cut --angle 90 --len 10 --thr 152` at x 877 / 878.5 /
  879.5 / 880.5 / 881.5 / 883): width 10.0 (land flare) / 6.80 / **5.59** / 6.28 / 6.95 / 8.59 (ring flare) raw,
  centre y 37.30 / 38.39 / 38.20 / 38.24 / 38.23 / 38.31 -> axis y 38.25 (+-0.1). Both the land and the via are also
  joined to the surrounding GND pour (land: a west neck ~7-8 and a south neck 6.8 wide; via: on its east side), so
  this link looks like one of the land's three pour spokes that happens to land on a via -- but it is a short solid
  land-to-via link, which the brief's rule draws as a track.
- Drawing: nothing.
- Class: narrowest 5.59 raw = 5.8 design: between thin (<= 5.5) and wide (>= 8); see D1.
- **Change:** add `{net: GND, w: 3, path: [C27.1, [890.5, 38.3], VCE001]}` (horizontal on the measured axis
  y 38.3 = C27.1's centre y, a 0.4 x 0.4 45-degree stub inside the ring to VCE001's centre (890.9, 38.7), as the
  west area's C25.1-VCW001 link is drawn). If the orchestrator rates it as a pour spoke instead, leave it to the
  zones step.

### D1 (doubtful, width class) -- the two ~6-mil land-to-via links

- C22.2 - VCW016 neck (630.8, 190), drawn TFC014 w 3: land bottom 187.5, ring top 192.0 (a 4.5 gap, all flare).
  Cuts across (`cut --angle 0 --len 10` at y 188 / 189 / 190 / 191 / 192): 8.25 / 6.94 / **5.82** / 6.19 / 7.59 raw,
  centre x 630.29 / 630.81 / 630.62 / 630.60 / 630.75 (drawn 630.8: within 0.2).
- C27.1 - VCE001 (W2): narrowest 5.59 raw.
- Both read 5.8-6.0 design: between the classes. Neighbours of the same kind in the box are mixed (C25.1-VCW001 9.6
  raw, U5.1/2/3 and U5.4 links 9.0-11.5 raw = wide; the longer 0402 necks C22.1-VCW006, R26.1-L7.1, etc. 2.2-2.9 =
  thin), so by the rule the class is the orchestrator's to say. My reading: **thin (w 3)** for both -- the
  narrowest point is only 0.3 above thin's limit and both ends flare (teardrops), while the wide links read >= 9.0
  all along.

## The brief's "track or zone, and which class" items

| item | photo | verdict |
|---|---|---|
| C22.2 - VCW016 neck (630.8, 190) | 4.5-mil land-to-ring link, narrowest 5.82 raw at y 190, centre x 630.6-630.8 | track; drawn w 3 at x 630.8 ok (class: D1) |
| VCW016 - U5.8 link (634-639, 205) | the ring (right edge 638.9) touches U5.8's land (left edge 638.6); the copper at the junction spans y ~200-212 (`z_vcw016_bare.png`; `cut --angle 90` at x 640: plateau centre 205.8, 9.4 wide inside the land edge) | track, wide; TFC015 w 9 (634-639, 205) lies inside the photo copper: ok |
| C25.2 - VCW002 - R25.1 bar (y ~38.5) | the via ring touches both lands; solid block between them, top edge y ~31, bottom ~45.5 (`z_bar_bare.png`); cuts at x 680.5 / 682 / 694 / 695.5: 13.38 / 13.21 / 12.99 / 14.69 raw, centre y 38.06-38.25 | track, wide (narrowest 13.0 raw); TFC003 w 9 at y 38.5 (the via's y) is fully inside the copper: ok |
| the two fingers E of the strip x 801-808, y ~90.6 / ~125.6 (x 808-826) | thin tapering slivers, dead ends ending in a point at x ~826 (`z_fingers.png`, `z_fingers2.png`); `cut --angle 90 --len 5` at x 810 / 814 / 818 / 822 / 825(826): 2.40 / 1.51 / 1.51 / 1.50 / 1.10 raw (y 90.6) and 2.40 / 1.52 / 1.75 / 1.57 / 0.60 raw (y 125.6) | zone (pour slivers of the GND strip, not constant-width traces; below every track class); not drawn: right |

## Checked and right

Offsets are the measured copper centreline minus the drawn axis, perpendicular to the segment; widths raw.
"Flare" = readings within ~3 mil of a land or ring (teardrop, not the class).

| track (net) | segments in the box | cuts | centreline | width raw | verdict |
|---|---|---|---|---|---|
| TFC001 BUCK_MODE (y 377.37 run, diag, y 357.5 into VCW032) | 3 | 29 | +0.04 (-0.06..+0.22); diag +0.01; last -0.15 | 2.32-2.83 | ok |
| TFC002 BUCK_MODE (VCW024 -> y 294.7 -> diag -> x 724.6 -> VCW032) | 3 | 6 + 3 + 10 | y 294.76-294.87 (+0.1); diag +0.04; x -0.04 (-0.17..+0.06) | 2.45-3.19 | ok |
| TFC003 VDD bar, w 9 | 2 | 4 | inside the copper (above) | 13.0-14.7 | ok |
| TFC004 VDDA (R25.2 - C12.1, y 38.3) | 1 | 4 | +0.03 | 2.22-2.82 | ok |
| TFC005 VDDA (R25.2 - x 741.8 - diag - VCE003) | 2 | 13 | x -0.02 (-0.19..+0.15); diag -0.16 | 2.10-2.73 | ok |
| TFC006 VSSA neck C12.2 - R26.2 (x 823.9) | 1 | 3 | -0.11 | 2.41-2.65 | ok |
| TFC007 VSSA R26.2 - diag - VCE004 | 2 | 6 | +0.06 (-0.10..+0.21) | 2.31-2.82 | ok; the diagonal passes 4.35 off VCE004's centre, ends inside the ring with a 90-degree stub to the centre (rule) |
| TFC008 GND VCE002 - R26.1 (y 74.3) | 1 | 9 | short flared link, narrowest 3.24 at x 771, centre y 74.42-74.77 (+0.1..+0.4) | 3.24 (narrowest) | ok, thin |
| TFC009 / TFC010 GND necks R26.1 - L7.1 - C13.1 (x 784.9 / 784.95) | 2 | 6 | +0.02 / +0.03 | 2.19-2.37 | ok |
| TFC011 USB0_VSSA L7.2 - VCE007 | 1 | 5 | -0.01 (-0.25..+0.16) | 2.41-2.45 | ok; axis passes 1.73 off VCE007's centre, ends at the nearest axis point inside the ring (rule) |
| TFC012 USB0_VDDA3V3 neck C13.2 - L6.2 (x 824.95) | 1 | 3 | 0.00 | 2.34-2.72 | ok |
| TFC013 USB0_VDDA3V3 L6.2 - VCE008 (x+y 1020.2) | 1 | 15 | -0.2 on the free run (-0.06..-0.26: axis x+y ~1019.9); the first 3 cuts read the large flare where the trace meets L6.2's east edge (y 176-186, `z_tfc013_start.png`) | 2.35-2.63 | ok |
| TFC014 +2V8 neck C22.2 - VCW016 | 1 | 5 | -0.2..0 | 5.82 narrowest | ok (class: D1) |
| TFC015 +2V8 link VCW016 - U5.8, w 9 | 1 | 4 | inside the copper | ~12 junction | ok |
| TFC016 +2V8 U5.8 - y 247.8 - L6.1 | 7 | 47 | x 647.18-647.32 (U5.8 stub); diag +0.03; y 247.8 run 0.00 (-0.12..+0.17, 26 cuts); diag -0.02; x 772.89 +0.04; diag +0.07; L6.1 stub x 784.73-784.87 (-0.2..-0.3) | 2.10-2.74 on the runs (2.7-3.6 on the two short stubs next to the lands: flare) | ok |
| TFC017 SPIFI_SCK VCW003 - U5.6 | 8 | 31 | every segment within -0.19..+0.07 (mean); x 740.8 run -0.05 (13 cuts) | 1.86-2.86 (1.86 one scratched spot) | ok |
| TFC018 SPIFI_SIO3 VCW007 - U5.7 | 4 | 22 | -0.06 / +0.01 (13 cuts) / -0.01 / -0.27 | 2.07-2.96 | ok |
| TFC019 SPIFI_MOSI U5.5 - VCE018 | 3 | 11 | x 796.38-796.85 (drawn 796.64); diag +0.10; x 788.84-789.23 | 2.20-3.32 | ok |
| TFC020 VDD C27.2 - VCE005 | 2 | 6 | diag +0.01; the 5-mil vertical piece into the via reads x 882.44-882.60 (drawn 883.0, aims at the centre; run < 10 mil) | 2.39-3.37 | ok |
| TFC021 USB0_RREF (part in the box: x+y 1057.88 diag from x 900, x 882.81, diag, y 216.71, diag into VCE012) | 5 | 31 | +0.04 / +0.07 / 0.00 / +0.01 (8 cuts); last diag x+y 1050.9-1051.2 vs drawn 1051.7 (0.42 perpendicular, 7 fine cuts): below 0.5, and the axis passes within 1 mil of VCE012's centre, so aiming at the centre is the rule | 2.15-2.93 | ok |
| TFC022 / 023 / 024 U5.1 / U5.2 / U5.3 links, w 9 | 3 | 9 | centre y 425.15-425.65 / 426.22-426.31 / 425.96-426.10 (drawn 425.2 / 426.3 / 426.3) | 10.6-11.5 (narrowest) | ok, wide |
| TFE001 TDI (part in the box) | 4 | 42 | +0.04 / -0.01 (25 cuts) / -0.02 / -0.13 (13 cuts) | 2.22-2.85 | ok (its start (820.4, 263.4) is 0.7 from VCE019's centre, inside the ring) |
| TFW012 CAM_FRAME (part in the box) | 4 | 14 | +0.19 / +0.01 / -0.08, ends at VCW027's centre | 2.26-2.87 | ok |
| TFW022 GND neck VCW006 - C22.1 (x 630.75) | 1 | 3 | +0.03 | 2.36-2.87 | ok |
| TFW023 GND link C25.1 - VCW001, w 9 | 2 | 4 | centre y 37.87-38.02 (drawn 38.35: 0.35-0.45, inside a 10-mil link) | 9.6-11.5 (narrowest 9.6) | ok, wide |

- Every corner is at the photo's bend (the two segments of each bend both within +-0.3, so their intersection is
  within ~0.4); every segment is exactly 0 / 45 / 90 degrees (checked from the drawn coordinates, all |dx| = |dy| on
  the diagonals), as the photo shows.
- Every track ends in the land or via the photo shows it entering; no dead end drawn; no drawn track lies over
  bare laminate (every cut found the copper plateau on the drawn axis).
- Completeness: every plain trace seen on the photo in the box is drawn, except the two links W1 / W2. All other
  vias in the box are isolated on F.Cu by a laminate ring (fan-out vias for B.Cu: VCW004, 008-015, 017, 021, 023,
  026, 030, 031, VCE009-011, 013, 017, 020, 024, 025, 028, 030, 033) or sit in a pour (below).

## Clearance (photo gap raw -> design; `cut --dark` along the line via centre -> nearest axis point)

| spot | drawn | photo | verdict |
|---|---|---|---|
| VCW019 (P2_2) ring vs U5.6's land (the known original item) | 4.64 | 5.10-5.26 raw at y 230-231 (`cut --dark --thr 150 --angle 0`; ring fit d 15.67 raw, centre (725.78, 232.01); land left edge 738.36 by `rect`) -> **4.90-5.06 design**; the photo land's lower-left corner is etch-rounded, the drawn land square (step 3), hence 0.3 tighter in the drawing | confirmed original tight spot; no track involved |
| VCW009 ring vs SCK diag TFC017/3 (714.5-717, 114-117) | 5.00 | 5.10 raw -> 4.90 | ok |
| VCW009 ring vs SCK y 121.03 (TFC017/4) | 5.00 | 5.28 raw -> 5.08 | ok |
| VCE006 ring vs SCK x 740.8 | 5.18 | 5.11 raw -> 4.91 | ok |
| VCE002 ring vs VDDA x 741.8 | 5.08 | 5.40 raw -> 5.20 | ok |
| VCW026 ring vs CAM_FRAME y 311.57 | 5.20 | 5.18 raw -> 4.98 | ok |
| VCE013 ring vs RREF y 216.71 | 5.36 | 5.71 raw -> 5.51 | ok |
| VCW008 ring vs SCK x 707.76 at y 106.2 | 5.34 | 4.46 raw -> 4.26, but only at a ~1-mil copper nub on the trace's west edge at (705.5-706.5, 105-107) (`z_vcw008.png`); beside it ~5.6-5.9 raw | ok (a local defect, not drawable with a constant-width track; noted) |
| VCW019 ring vs +2V8 y 247.8 | 6.18 | 5.89 raw -> 5.69 (trace exactly on its axis, 247.79; the ring reads ~0.7 larger toward it there) | ok (via ring, not the track) |
| 18 more via-to-trace gaps (VCW004, VCW009 to x 707.76, VCW010-015, VCE009, VCE011, VCE017 (2), VCE026, VCW021, VCW023, VCW030, VCW031) | 6.1-10.4 | within -0.15..+0.4 of the drawn gap | ok |

No two drawn traces in the box come closer than ~17; the closest trace-to-land spots are TFC011 to C13.2's corner
(~9.6) and TFC007 to L7.2's corner (~9.2). Nothing below 5 design except the VCW019 / U5.6 item and the nub.

## Undrawn pours / areas in the box (for the zones step; by eye on the crops)

1. **West GND pour (g01)** entering the box at x 600-660:
   - top: x 600-730, y 45-100, wrapping the VDD block C25.2 / VCW002 / R25.1 in a U (left arm x ~651-656, y 27-55;
     right arm x ~723-729, y 28-60, ~6 wide; bottom band y ~50-60; a V-tip pointing down at (712, 72)); joins
     C25.1 (a neck under the land at x ~627-640, plus the drawn C25.1-VCW001 link) and VCW001 (ring joined on its
     west / south side).
   - west strip x 600-620, y 100-300: joins C22.1 directly on its west side (y ~130-140) and through a neck under
     it (x 628-635, y 148-158) into a band y ~157.5-161 (3.4 raw) that runs west into the pour and ends east in an
     arrow-shaped tip at (650-658, 150-158) (`z_arrow.png`); VCW020 inside it with dark notches round the ring
     (spokes). VCW006 is not joined to the pour (laminate ring), only to C22.1 by the drawn neck.
   - bottom-left x 600-660, y 380-450 (cut from the U5 pour at (661-666, 385)); VCW034 (VDD) beside it is isolated.
2. **Large GND pour (g02)** pieces in the box:
   - south of the U5 top-row vias, x ~670-830, y 255-415, incl. the island inside the BUCK_MODE loop (x 700-714,
     y 305-345) and the piece at x 670-705, y 335-370: joins VCW022, VCW028 (east side), VCE026, VCW035 (spokes),
     VCE031 (+ U5.4 by W1 and by U5.4's ~7-wide east neck at y ~430-438); isolated in it: VCW024, VCW032,
     VCE017, VCE018, VCE024, VCE025, VCE028, VCE030, VCW034.
   - east of the TDI trace, x 840-900, y 270-460: VCE034 (four spokes); VCE033 isolated.
   - north-east, x 836-900, y 25-130: C27.1 (west neck, south neck 6.8, east link to VCE001 = W2), VCE001 (joined
     on its east side), the strip x 838-845 (y 28-100); C27.2, VCE004, VCE005, VCE007, VCE008 isolated in it.
   - the band between the USB0_VDDA3V3 and RREF traces, x 848-880, y 145-205 (pointed tip at (848, 183)), running
     out of the box to the north-east; touches no via in the box (VCE011 isolated).
3. **The GND strip x 801-808** (y ~28-198, 6-9 irregular): joins R26.1 (y ~70-80), L7.1 (y ~100-112) and C13.1
   (y ~137-147) on its west side; four fingers east: short ones at y ~55 and ~163 (x 808-815) and the two thin
   tapering ones at y 90.6 / 125.6 (1.5 raw, x 808-826). Separated from C12.1 and L6.1 by ~7-mil gaps.

## Notes

- The W1 / W2 links belong to the pour group g02; adding them will make `trackcheck` report g02 as open (in pieces)
  instead of "not drawn yet", as g01 is now -- expected until the zones step.
- The F.Cu traces here read 2.2-2.9 raw (mean ~2.5), the "centre reads narrower" effect the brief describes; all
  thin, `w 3`.
