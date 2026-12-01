# Step 5 review: board B, F.Cu tracks, centre box (reviewer rc)

Box x 470-900, y 0-473 (mil): U5, C22 / C25 / C12 / C13 / R25 / R26 / L6 / L7 and the long U3 runs east.
Frozen build `--work rv5f`; photos and drawing only (`view.py`, `items.py`, `measure.py`, `trackcheck.py`).
Design width = raw - 0.2 (F.Cu offset -0.2); gaps design = raw + 0.2.

How it was checked: the box scanned in 16 tiles (115 x 125 mil, zoom 6, overlay on) plus zoom 10-16 crops of every
dense spot; 329 batch cuts (`measure.py B cut F.Cu X Y --angle <across> --len 10`, points every ~8 mil along every
drawn segment, the plateau nearest the drawn axis taken) and ~200 targeted cuts at 1-2 mil steps (`--len 5-14`) on
the links, bends, ends and every spot the batch flagged. Cuts inside via rings (the drill splits the plateau) and
inside lands are ignored.

## Summary

| class | count |
|---|---|
| wrong | 1 (the missing C22.1 finger, as the orchestrator expected) |
| doubtful | 1 (a dead-end stub of the VCW002 / C25.1 island at x 732.4) |
| ok | every drawn track in the box (28 track entries, 62 segments), all links' classes, all ends; trackcheck clean |

No drawn track is off its photo centreline by more than 0.5 mil along a run, no class is wrong, nothing extra is
drawn, nothing is joined wrongly.

## Wrong

### W1 -- missing trace: C22.1's finger (GND), x 607.1, y ~150 - 229

- **Photo**: a plain trace leaves C22.1's left area (the GND area west of C22.1, x ~604-620, y ~95-153) and runs
  straight down between SPIFI_SCK (x 595.7) and SPIFI_SIO3 (x 618.4), then turns 45 deg down-right into a wider
  diagonal piece that ends in a rounded dead end.
  - Vertical run, `cut F.Cu 607 Y --angle 0 --len 6` at y 158, 165, 175, 185, 195, 205, 215, 220 (and 160 / 170 /
    200 with `--len 10 / 25`): centre x **607.00-607.14** (mean ~607.09), raw width **4.52-4.75** (design 4.32-4.55)
    -> thin.
  - Its top: the width flares into the area above y ~156 (y 158: 4.59, 156: 5.09, 154: 5.54, 152: 6.74, 148:
    10.56 raw), so the area's edge is at y ~152-154.
  - Its bottom: the width rises from y ~223 (5.00, 5.18 at 225, 6.17 at 227) into a diagonal of constant **6.84-7.06
    raw** (`cut ... --angle 135 --len 6` at 9 points from (609.5, 229) to (621, 245): x-y **378.45-378.59**, one
    378.12 at the tip), the "blob"; its tip (`cut F.Cu 615.5 237.05 --angle 45 --len 14`) at **~(623.1, 244.6)**.
    The vertical axis x 607.1 meets the blob's axis x-y 378.45 at (607.1, 228.65).
- **Drawing**: nothing (trackcheck does not see it, it is a dead end).
- **Suggested change** (new entry, GND, thin):
  `{net: GND, w: 4.33, path: [[607.10, 150.00], [607.10, 228.65]]}`
  - start ~3 mil inside C22.1's left area (edge at y ~153), end at the bend where the 6.9-wide blob begins (the blob
    stays for the zones step). If the end should lie clearly inside the blob, add a 3-mil 45-deg stub on the blob's
    axis: `... [607.10, 228.65], [609.25, 230.80]]`.
  - Clearance (drawn tracks): 7.0 to SCK's track (x 595.72) and 6.98 to SIO3's (x 618.41), more elsewhere.
  - Crop with the start, the bend and the blob's tip marked: `work/B/views/rc/finger_missing.png`.

## Doubtful

### D1 -- dead-end stub of the GND island at x 732.4, y ~24 - 47

- **Photo**: the island with VCW002 / C25.1 continues as a band along y ~45-57 eastwards under C25.2 / VCW003 / R25.1
  (`cut F.Cu X 50 --angle 90`: 7-16 wide, a neck of **3.22-3.54 raw** at x 698-702) and ends in a straight vertical
  stub that rises from the band at x ~732 to a rounded dead end near the board's top pull-back.
  `cut F.Cu 732 Y --angle 0 --len 8` at y 27, 30, 34, 38, 42: centre x **732.39-732.53**, raw **5.23-5.79** (design
  5.0-5.6), 6.25 at y 45 where it flares into the band; along the stub (`cut F.Cu 732.4 30 --angle 90 --len 25`) the
  copper runs from y **24.1** down into the band.
- **Drawing**: nothing (the island is listed for the zones step).
- **Why doubtful**: it looks like the C22.1 finger (a constant-width dead end out of a pour piece), but its width is
  between thin and mid (design ~5.4), so it is either part of the island (zones step, nothing to do now) or a plain
  dead-end trace of own width. If the orchestrator treats it like the C22.1 finger:
  `{net: GND, w: 5.4 (own width; raw 5.23-5.79, 5 spots), path: [[732.40, 26.80], [732.40, 50.00]]}` (end cap at
  the photo's tip y ~24.1; start ~3 mil inside the band). Crop: `work/B/views/rc/z_topfinger.png`,
  `work/B/views/rc/z_topband.png`.

## OK -- checked and found right

Offsets are the drawn axis minus the photo centre, measured across the run; "raw" are photo widths.

### Links (class from the narrowest reading)

- **TFC020 U5.1 - VCW032 (mid 7.48)**: `cut F.Cu X 417 --angle 90 --len 12` at x 661.5-666.5: narrowest **8.36 raw
  (8.16 design)** at x 664.5-666.5, centre y 417.93-418.02 (drawn 417.8) -> mid, ok.
- **TFC021 U5.2 - VCW033 (mid)**: x 712.5-717.5: narrowest **7.89 raw (7.69)**, centre 418.89-419.10 (drawn 418.9) ->
  mid, ok.
- **TFC022 U5.3 - VCE033 (mid)**: x 762.5-767.5: narrowest **8.27 raw (8.07)**, centre 418.88-419.05 (drawn 419.1) ->
  mid, ok.
- **TFE016 VCE032 - U5.4 (mid)**: `cut F.Cu 806 Y --angle 0 --len 12` at y 403.5-410.5: narrowest **8.10 raw (7.90)** at
  y 405.5, centre x 806.25-806.47 (drawn 806.3) -> mid, ok.
- **TFC001 C25.2 - VCW003 - R25.1 (wide 9.84)**: lands and ring nearly touch (gaps ~1.4); `cut F.Cu X 31 --angle 90
  --len 14` at x 684.5-690 and 699.5-705.5: narrowest **11.61 raw (11.4 design)** at x 701, 11.95 at x 689 -> >= 10.2
  all along, wide by the J6.5 rule, ok. The link's centre reads y 30.2-30.5 (drawn 31.0), but the whole track lies
  inside the lands / ring and the flares (no free run): ok.
- **TFC012 C22.2 - VCW022 (thin)**: `cut F.Cu 637.5 Y --angle 0 --len 8` y 180.5-184.5: narrowest **6.28 raw (6.08)**,
  centre 637.55 -> thin (whole-length flare <= 7.2), ok.
- **TFC004 VCE002 - R26.1 (thin)**: x 772-781: narrowest **5.10 raw**, centre y 66.80-66.96 mid-link (66.49 / 67.30 in
  the flares) -> thin, ok.

### Runs (centreline, corners, width)

- **TFC018 SPIFI_SCK** VCW006 - U5.6, 6 segments: 49 cuts; offsets -0.18..+0.17 on every run; corners on the runs'
  intersections (horizontal y 66.8, diagonal x+y 705.4, vertical x 595.72 (photo 595.77), diagonal x-y 356.3,
  horizontal y 273.18, diagonal x+y 965.1: all confirmed by the cuts near each end); raw 4.20-4.94 (median 4.50);
  enters U5.6 at its lower-left corner (flare 6.1 at (738.6, 226.4)) and ends at its centre. Ok.
- **TFC015 / TFC016 / TFC017 SPIFI_SIO3** VCW010 - U5.7: diagonal from VCW010 x+y 766.88-767.13 (drawn 767.2; 8 cuts),
  raw 3.92-4.16 (thin, low end); **the leg at x 654 (TFC016, w 3.15)**: 17 cuts y 114-144, centre x 653.81-654.04,
  raw **3.05-3.82, median 3.36 -> 3.16 design: the drawn 3.15 is right**; the rest (25 cuts): offsets -0.13..+0.06
  (+0.31 next to U5.7), raw 3.92-4.63. Not joined to C22.1 / VCW009: dark gap between C22.1 and the leg **5.09-5.51
  raw (5.3-5.7 design)** (`cut --dark` at (649.5, 125 / 131 / 137)); drawn gap 5.78. Ok.
- **TFC013 +2V8** L6.1 - the +2V8 light region: the long run at y 177.4 measured with 41 cuts at 2-mil steps (x
  688-768): photo centre 177.4-177.5 (x 688-692), **177.7-178.0 (x 694-710, a local bump)**, 177.2 (x 714-742),
  176.9-177.15 (x 744-768); the drawn 177.4 lies within ~0.1 of the run's mean and no stretch longer than one or two
  cuts is more than 0.5 off (max +0.63 at x 706, -0.48 at x 758): a ~0.9-mil photo wiggle that one straight run
  cannot follow -> ok, no change. Raw 3.77-4.54 (median 4.07, thin). Diagonals x+y 947.6 / 864.1 ok; last run y
  187.23-187.51 (x 658-663); its end (654.0, 187.21) lies ~1-2 mil inside the region's edge (the trace widens from x
  ~657: 4.55 / 5.27 / 6.46 raw at x 658 / 656 / 654) -> ok.
- **TFC019 SPIFI_MOSI** U5.5 - VCE017: vertical x 804.26-804.41 (10 cuts y 230-246; drawn 804.01 through U5.5's
  centre: +0.3, within the 0.5 the "Ends" rule allows); diagonal x+y 1051.11-1051.24 (drawn 1051.2). Raw 3.76-4.14 on
  the free part (median 3.87 = 3.67 design: at the thin band's lower edge, thin kept). Ok.
- **TFC023 BUCK_MODE** R1.2 - VCW028: the run from R1.2 measures **y 431.48-431.60** (10 cuts x 508-526) against the
  drawn 431.15 (through R1.2's centre): a steady +0.41, below the 0.5 limit and the shift the "Ends" rule allows ->
  ok (noted). Diagonal x-y 96.75 ok; run y 441.4: 6 cuts <= 0.13, raw 3.96-4.39; long diagonal: 16 cuts -0.27..+0.23
  (-0.51 at its first cut, at the bend), raw 4.42-4.82; run to VCW028: y 350.21-350.41 (5 cuts), raw 4.35-4.57. Ok.
- **TFC002 VDDA** R25.2 - C12.1: centre y 30.40-30.76 (8 cuts x 765-779; drawn 30.56); raw 3.56-4.34, median 3.87
  (3.67 design), narrower than the other land-to-land links of the column (4.35-5.05 raw) but at the thin band's
  lower edge (3.97) within the scatter -> thin kept, ok (noted; a sub-mil difference not visible at 1x).
- **TFC003 VDDA** R25.2 - VCE003: vertical x 747.56: 5 cuts <= 0.10, raw 4.33-4.67 (7.89 in the flare under R25.2);
  diagonal x-y 665.01-665.27 (drawn 665.0), raw 4.09-4.47. Ok. Separated from the pour finger on its left by a dark
  gap (crop `z_tfc003.png`).
- **TFC005 / TFC006 GND** R26.1 - L7.1 - C13.1 (x 791.9 / 792.1): offsets <= 0.2, raw 4.35-4.90. Ok.
- **TFC007 / TFC008 VSSA** C12.2 - R26.2 - VCE004: vertical x 831.285 (<= 0.05), short run y 66.02-66.19 (+0.25..+0.42
  over 7 mil), diagonal x-y 781.9 ok, vertical x 858.37; raw 4.19-5.06. The ends lie on the axis inside C12.2 (0.26
  off its centre) and at R26.2's centre. Ok.
- **TFC009 USB0_VSSA** L7.2 - VCE006: diagonal x-y 730.55-731.11 (10 cuts; drawn 730.965), raw 4.09-4.81. The axis
  passes 1.95 from VCE006's centre (< 1/3 of the ring radius): end at the nearest axis point inside the ring, as the
  "Ends" rule says. Ok.
- **TFC010 / TFC011 USB0_VDDA3V3** C13.2 - L6.2 - VCE007: x 832.16-832.22, raw 4.70-5.04; run y 170.59-170.85 (5 cuts),
  raw 4.31-4.60; diagonal x+y 1056.78-1057.05 (drawn 1056.89), raw 4.60-4.68; vertical x 896.73-896.84, raw
  4.74-4.91. Ok.
- **TFC014 GND** VCW009 - C22.1: x 637.67-637.68 (drawn 637.6), raw 4.39-5.05. Ok.
- **TFE013 TDI** VCE018 - east: vertical x 826.64-826.88 (11 cuts), raw 4.12-4.90; diagonal 4 cuts <= 0.08; run y 384.9
  inside the box: 6 cuts -0.14..-0.30, raw 4.00-4.50. Ok.
- **TFW009 CAM_FRAME** (x 470-795): run y 314.65: 31 cuts in the box -0.23..+0.29; diagonal x+y 1033.75: 4 cuts <= 0.05;
  run y 287.5 to VCE020: 5 cuts <= 0.18; raw 4.35-4.90. Ok.
- **TFW016 CAM_MCLK** (x 470-795): run y 403.68: 9 cuts in the box -0.27..+0.08; diagonal x+y 941.41: 12 cuts
  -0.30..+0.25 (a faint tilt over 98 mil, within noise); run y 334.48: 21 cuts -0.12..+0.17; diagonal to VCE028 x-y
  444.6 ok; raw 4.21-5.03. Ok.
- **TFW007/4 CAM_CTRL**: only its end at VW006 lies in the box: ok.

### Ends and joins

Every track ends in the land / ring the photo shows it entering, on its axis (the "Ends" rule), or in the +2V8 region
(TFC013). `trackcheck.py B F.Cu --work rv5f --box 470 0 900 473`: 18 groups joined; **0 EXTRA JOIN, 0 loose**; open:
g10 (+2V8: [C22.2, VCW022] + [L6.1] + U5.8) -- the photo joins them through the +2V8 light region (zones step), ok;
g17 (GND, 17 pieces) -- pours, ok; not drawn yet: g02 (7), g03 (2) -- pour groups (no plain trace of theirs seen in the
box).

### Clearance

The DRC lists no F.Cu track item in this box (U3's bond-land gaps are pads, not mine). The suggested W1 track keeps
7.0 to its neighbours.

## Undrawn pours / areas / islands seen in the box (for the zones step)

1. **Pour with TH1** (x 470-590, y ~20-305): TH1's ring sits in a dark gap; VW008 / VW010 (comb) at the box's west edge;
   VCW001, VCW004, VCW008, VCW013, VCW017, VCW021, VCW025 and VW019 (VIN) sit in dark clearances.
2. **GND island VCW002 / C25.1** (x 585-650, y 22-65) and its band along y ~45-57 east to x ~738 (neck 3.2-3.5 raw at x
   698-702 between VCW003's and VCW006's clearances), with the stub of D1 (x 732.4, y 24-47) and a pointed end near
   (588, 64).
3. **C22.1's left area** (x 604-620, y 95-153), joined to C22.1 by a neck of 5.85-6.45 raw at y ~131.5 (x 621-625);
   the W1 finger leaves it; the **6.9-wide blob** at the finger's end (axis x-y 378.45, from (608.6, 229.9) to the tip
   (623.1, 244.6)).
4. **+2V8 light region**: C22.2's bottom, VCW022, U5.8's top-left (x 630-656, y 180-215), with a dark blob west of U5.8;
   TFC013 ends in it.
5. **VCW024's island** (GND): the ring, an ~8-mil neck (x 645-655), a rectangle x 655-705, y 246-263 (N5 sliver).
6. **Big ring pour pieces**: between U5.7 and U5.6 (x 718-745, y 203-232); between U5.6 and U5.5 (x 760-795, y 205-245,
   VCE009 in a clearance); below the SCK diagonal and between SCK's bottom run and CAM_FRAME (x 575-800, y 230-306, VCW026
   with spokes, VCE025); x 763-805, y 37-60 beside VCE002.
7. **N6 sliver** ~2.0 raw along y ~324.7 between CAM_FRAME and CAM_MCLK (2.05 at x 650).
8. **Bottom pours**: x 470-600, y 320-440 (VCW027 spokes, VCW029, TH2's ring and R1.2 in dark gaps, FID2 in a dark ring;
   the piece x 505-548, y 410-432 north of the BUCK_MODE trace); x 615-800, y 355-415 north of U5 (VCW031 spokes; VCW030,
   VCE031, VCE027 in clearances); the bottom-edge GND pour x 805-900, y 390-445 (VCE035 spokes, VCE034 in a clearance;
   U5.4 and VCE032 joined at their east sides).
9. **East pours**: x 835-900, y 265-400 (VCE022, VCE029 in clearances); x 800-822, y 265-400 west of TDI.
10. **Top-east**: GND pour x 845-900, y 20-125 (VCE001 spokes); USB0_VSSA piece around VCE006 (x 840-900, y 115-165);
    the area east of VCE011 / north of J2.MP (x 865-900, y 175-220).
11. **N8 strip** x ~810-815, y 25-150 (R26.1 / L7.1 / C13.1 east sides).

The joins of these pieces were looked at only as far as the list says; the zones step reads them in full.
