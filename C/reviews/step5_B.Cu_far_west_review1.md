# Step 5, B.Cu far west -- review 1 (reviewer `rba`)

Area: B.Cu, box x 0-470, y 0-472 mil (the big west pour's traces, R2 / C2, the C3-C5 / C15-C17 / TP1-TP5 stack,
R4 / R5, R1, the TP9 run, the left links of L5 / L2, plus the parts inside the box of TBB001 / 002 / 004 / 005 / 006 /
015 that cross the east border). Seen: the photos and the shared build only (`view.py`, `items.py`, `measure.py`,
`trackcheck.py`); not the decision notes, not other reviews, not the netlist readings. Units: mil; raw = photo
reading, design = raw - 0.1 for widths, raw + 0.1 for gaps.

## Summary

| class | count |
|---|---|
| wrong | **0** |
| doubtful | **0** |
| ok (all 44 tracks checked, see below) | 44 tracks, 100 segments |
| notes (no change asked) | 3 (N1 the C2.2-R2.1 jog, N2 the SHUTTER_B end at TH1 -- the neighbouring box --, N3 the zones list) |

Every drawn track lies on the photo's copper centreline within noise (most cuts within +-0.2, none above 0.5 along a
run), every class is right, every segment is exactly 0 / 45 / 90 deg, every end is in the land / via the photo
shows, nothing is missing or extra. `trackcheck` (box): 23 groups joined, 1 open (the GND pour group, expected), **0
EXTRA JOIN, 0 loose**.

## Method

- Completeness: 25 tiles of 110 x 110 at zoom 7 with the overlay (centres x 50 / 150 / 250 / 350 / 430, y 50 / 150 /
  250 / 350 / 430), overviews at zoom 2-4 of the north-west and south-west pour, and zoom 10-16 crops (bare and with
  overlay) of R2 / C2, the C5 / C17 / C16 / C4 stack, the R2 right-side traces, the V junction by TP3 / TP4, VW009,
  VW022-VW024, R1.1, R1.2-VW027, the x 467.6 bar, the SHUTTER_B run at TH1 (crops in `work/C/views/rba/`).
- Paths and widths: a cut across every drawn segment every ~4 mil (623 `measure.py cut` profiles, perpendicular to
  the segment, the plateau nearest the drawn axis), plus ~170 hand-placed cuts at bends, ends, links and gaps.
  Readings inside lands / rings / flares were set aside.
- Clearance: dark-gap cuts (`cut --dark`) at the tightest drawn gaps.

## Track-by-track results (ok)

Offsets = photo centre minus drawn centre, perpendicular; widths raw.

| track | net, class | checked | result |
|---|---|---|---|
| TBA001 VW019 -> C2.2 | +2V8, w 9 | 19 cuts | axis y 301.29-301.55 (drawn 301.36); w 8.90-9.22 -> design ~9.0: **wide, right** |
| TBA002 C2.2 -> R2.1 | +2V8, own 7.4 | 13 dense cuts | narrowest 7.21-7.39 raw (design 7.1-7.3), 7.4-8.2 in the jog; own width 7.4 right; path see N1 |
| TBA003 R2.4-R2.1 strip | +2V8, own 7.4 | 13 cuts | axis x 147.09-147.46 (mean 147.33; drawn 147.4); mid-gap widths 7.39 / 7.51 / 7.67 raw (design 7.3-7.6), 8.1-8.6 near the lands: **own-width track right** |
| TBA004 R2.6 -> C5.2 | CAM_VCC2, thin | 17 cuts | offsets -0.20..+0.20; w 2.28-3.23 |
| TBA005 C5.2 -> C17.2 | CAM_VCC2, thin | 9 cuts | offsets +0.02..+0.12 between the lands; w 2.52-2.76 (thin, not a band) |
| TBA006 C17.2 -> V junction | CAM_VCC2, thin | 5 cuts | -0.04 at mid; joins TBA007/3 on its axis |
| TBA007 TP4 -> V -> TP3 | CAM_VCC2, thin | 7 + 4 + 5 fine cuts | vertical x 291.12-291.28 (291.27); diagonal x+y 523.38-524.28 (523.68: -0.21..+0.42 perpendicular, a slight curve toward the junction); x-y 22.63-23.33 (23.04); the Y junction at (273-277, 248-252) as drawn |
| TBA008 TP4 -> VW010 | CAM_VCC2, thin | 12 cuts | offsets -0.35..+0.24 |
| TBA009 R2.7 -> C16.2 | CAM_VCC19, thin | 19 cuts | offsets -0.27..+0.31; w 2.45-3.04 |
| TBA010 C16.2 -> C4.2 | CAM_VCC19, thin | 9 cuts | axis ~317.7 (317.68); w 2.49-3.15 |
| TBA011 C4.2 -> TP2 | CAM_VCC19, thin | 11 cuts | offsets -0.13..+0.21 (y 316.95 east of C4.2, as the photo) |
| TBA012 TP2 -> VW021 | CAM_VCC19, thin | 14 cuts | offsets -0.28..+0.13; collinear with TBA011/2 through TP2, as the photo |
| TBA013 R2.8 -> TP1 | CAM_VCC21, thin | 70 cuts | offsets -0.21..+0.25 along 300 mil (the branch point to C3.1 aside); w 2.33-3.20 |
| TBA014 / TBA015 branch -> C3.1 -> C15.1 | CAM_VCC21, thin | 14 cuts | offsets -0.07..+0.16; w 2.10-2.87 |
| TBA016 TP1 -> VW026 | CAM_VCC21, thin | 12 cuts | offsets -0.02..+0.39; the diagonal passes VW026's centre |
| TBA017 TP5 -> VW005 | U3_4, thin | 16 cuts | offsets -0.20..+0.11; w 2.90-3.39 |
| TBA018 VW002 -> L5.4 | CAM_DATA7, thin | 16 cuts + 4 | diagonal x+y 526.18-526.51 (526.28); horizontal +-0.17. The stub (384.6, 137) -> (389.28, 137): the diagonal's axis passes 3.3 from VW002's centre (> 1/3 of the ring radius), so ending inside the ring and joining the centre by a 0-deg stub follows "Ends": **ok** |
| TBA019-TBA025 vias -> L5.3 / L5.2 / L5.1 / L2.4 / L2.3 / L2.2 / L2.1 | CAM_DATA6..0, thin | 50 cuts + 20 | axes within 0.2-0.3 (TBA023: 239.27-239.45 vs 239.6, 0.25); short ring-to-land links narrowest 4.92 / 5.39 / 5.15 / 5.38 raw (all flare) and the long ones 2.56-3.32: **thin right** |
| TBA026 R5.1 -> VW023 | CAM_PCLK, thin | 8 cuts | offsets -0.26..+0.20; axis passes 3.2 from VW023's centre -> ends inside the ring with a 90-deg stub to the centre: ok |
| TBA027 R5.2 -> VW024 | P1_14, thin | 7 cuts | vertical x 398.18-398.36 (398.31); w 2.56-2.95; stub at 45 deg from the ring edge to the centre: ok |
| TBA028 VW022 -> R4.1 | CAM_MCLK, thin | 8 cuts | vertical x 358.48-358.60 (358.6); diagonal x-y -23.77..-24.15 vs -23.27 (<= 0.5 perpendicular, a 5-mil stretch at a rounded bend); w 3.2-3.8 between ring and land flares: thin |
| TBA029 R1.2 -> VW027 | BUCK_MODE, thin | 7 cuts | axis 431.37-431.67 (431.75); narrowest 2.71-3.17 raw at x 426-429: thin |
| TBA030 VW020 -> TP9 (part in box) | +2V8, thin | 21 cuts | offsets -0.26..+0.37 (horizontal mean -0.17); w 2.45-2.85: thin |
| TBA031 VW014 -> C2.1 | GND, w 9 | 19 cuts | axis 261.56-261.74 (261.66); w 8.75-9.37: wide, **track** (see "Track or pour") |
| TBA032 C5.1 -> C17.1 | GND, w 9 | 9 cuts | axis 211.27-211.46 (211.37); mid-gap w 8.90-9.07 |
| TBA033 C17.1 -> VW009 | GND, w 9 | 29 cuts | offsets -0.09..+0.46 (bends); w 8.60-9.28 |
| TBA034 C16.1 -> C4.1 | GND, w 9 | 9 cuts | axis 278.06-278.26 (278.25); w 8.64-8.93 |
| TBA035 C4.1 -> VW009 | GND, w 9 | 48 cuts | offsets -0.16..+0.19 on the long diagonal (82 mil), -0.59..-0.38 only at its rounded bends; w 8.45-9.33. Stub into VW009: band axis 189.61-189.88 at x 349-351 (drawn 189.4, a 4-mil stretch between the ring and the bend): **ok** |
| TBA036 C3.2 -> C15.2 | GND, w 9 | 9 cuts | axis 388.63-389.10 (388.9); w 9.07-9.55 |
| TBA037 C15.2 -> VW025 | GND, w 9 | 23 cuts | offsets -0.47..+0.50 (bends), mid-runs within 0.1; w 8.73-9.60 |
| TBA038 VW025 -> R1.1 (N5) | GND, thin | 11 + 11 cuts | vertical x 351.84-352.01 (351.95); diagonal x-y -68.42..-68.60 (-68.57); w 2.33-3.23 (3-mil track, the user's choice). End (367.57, 436.14) = the axis point nearest R1.1's centre (the axis passes 6.2 from it), inside the land; the photo's trace meets the land's west side at y ~430-433 as drawn: **ok** |
| TBB001 C11.1 -> R9.1 | SHUTTER_B, thin | 9 cuts | offsets -0.04..+0.04 between the lands; w 2.44-2.98 |
| TBB002 R9.1 -> TH1 (part in box) | SHUTTER_B, thin | 17 cuts | x-y 411.51-412.04 up to x 466 (drawn 411.3); see N2 for x > 467 |
| TBB004 C11.2 -> VW001 | SHUTTER_A, thin | 5 cuts | axis x 397.20-397.57 (397.6, 0.25); narrowest 3.73 raw (short link): thin |
| TBB005 VW001 -> east (part in box) | SHUTTER_A, thin | 30 cuts | offsets -0.15..+0.21; w 2.75-3.28 |
| TBB006 R9.2 -> east (part in box) | P2_5, thin | 9 cuts | offsets -0.23..+0.11 |
| TBB015 R4.2 -> east (part in box) | CLK0, thin | 31 cuts | offsets -0.41..+0.21 |

All 100 segments in the box are exactly 0 / 45 / 90 deg (checked from the drawn coordinates); where the photo's bends
are rounded (R2.6-R2.8 traces, the GND bands' bends) the 45-deg corners sit on the measured centrelines (the cut
next to a corner reads up to ~0.5 toward the inside of the curve, as expected). The tiny 45-deg stubs inside rings
(TBA001/1, TBA019/1, TBA021/1, TBA028/1, TBA031/1, TBB005/1) are harmless.

## The "track or zone" questions of the brief

- **C2.2 - R2.1 link and the R2.1-R2.4 strip (x 143-151): own-width track, 7.4 -- right.** The strip has parallel
  edges and a constant width over 47 mil: between the lands 7.39 / 7.51 / 7.67 raw (design 7.3-7.6), axis x 147.33;
  the link's straight parts 7.21-7.39 raw (design 7.1-7.3). Both clearly below the wide class (8.5-9.3 raw) and far
  above thin: own width 7.4 fits (mean of the narrow readings 7.39 raw = 7.29 design; drawn 7.4 is within noise).
  Not an area (constant width, plain ends at the lands).
- **+2V8 VW019 -> C2.2: wide (w 9) -- right** (8.90-9.22 raw).
- **The GND 9-mil bands in the west pour: tracks -- right.** Evidence: the pour joins same-net lands and vias by
  thermal spokes that read **6.7-7.5 raw** (C5.1 N / W / S 7.05 / 6.81, 6.66 / 7.06, 7.04 / 7.08; C17.1 E / S
  6.75 / 6.95, 6.90 / 6.73; VW014 N / S / W 7.27 / 6.85, 7.11 / 6.92, 7.46 / 7.26; C2.1 N 7.17 / 6.89; C3.2 / C15.2 N
  ~7.0), while the bands read **8.45-9.6 raw** all along (the B.Cu wide class) and run up to 100 mil with parallel
  slot edges and 45-deg bends. C17.1's north exit, which is the start of TBA033, reads 9.22-9.43 while its own spokes
  read 6.7-6.95. So the original's pour keeps a slot beside same-net tracks and joins lands by spokes; the bands are
  wide tracks, also the short ones between facing lands (two facing spokes would read ~6.9, not 9.0).
- **The bar at x ~467.6 (y 115.5-290): pour -- not drawn, right.** It reads 8.37-8.91 raw, sits centred between the
  L5 / L2 left and right land columns (gaps to the left lands 5.4-6.5 raw), ends square at y 115.5 exactly one
  clearance below the SHUTTER_A trace (gap 7.21 raw = 7.3 design, the pour-to-track clearance) and joins the pour
  region at y 289-308 at its south end: the pour's fill between clearances, like the F.Cu bar by N1.
- **Stubs into VW009 (352.7, 189.4) and VW002 (389, 137), N5's end at R1.1 (367.6, 436.1): ok** (numbers in the
  table: the VW009 band axis 189.6-189.9 over a 4-mil stretch; VW002's diagonal axis passes 3.3 from the centre so the
  stub is the "Ends" rule; N5 ends at the axis point nearest R1.1's centre, inside the land, where the photo's trace
  meets the land).

## Clearance (no DRC item on B.Cu in this box)

Tightest drawn gaps, against the photo (`cut --dark`):

| place | drawn gap | photo gap raw (design) | verdict |
|---|---|---|---|
| CAM_VCC21 TBA013/7 (y 405.32) to C3.2 / C15.2 bottoms, x 212-255 | 5.92 | 5.94-6.26 (6.0-6.4); gap centre 400.65-400.83 = drawn 400.86 | ok (noise) |
| TBA037/5 (GND band) to TBA016/1, x 314-318 | 6.67 | 6.79-7.13 (6.9-7.2); centre 400.62-400.66 = drawn 400.64 | ok (class widths) |
| TBA013/3 to TBA009/3, y 309-313 | 6.93 | 7.31-7.56 (7.4-7.7); centre 190.85-190.90 = drawn 190.97 | ok (both traces read 2.6 raw, drawn 3) |
| VW026 ring to N5 (TBA038/2), y 419 | 7.65 | 7.93 (8.0) | ok |
| TH2's pad to CLK0 (TBB015/3), x 468.5 | 7.63 | 7.75 (7.85) | ok |

Every drawn gap is centred where the photo's gap is; the small differences come from the class widths (thin 3 for
traces reading 2.5-2.9 raw, wide 9 for bands reading 8.7-9.0), below noise.

## Notes (no change asked)

**N1 -- the C2.2 -> R2.1 jog (TBA002), ok.** The photo's jog is gentler than the drawn 45 deg: centres (vertical cuts,
`cut B.Cu X 302.5 --angle 90 --len 7`, x 130-142 every 1 mil) 301.70 / 301.77 / 302.00 (x 131-133), 302.38 / 302.86 /
303.33 / 303.67 (x 134-137), 304.11 / 304.15 / 304.31 / 304.33 (x 138-141): a ~20-25 deg slope from (132.5, 301.8) to
(139, 304.2), the vertical cuts reading wider (8.1-8.2) on the slope as a 23-deg run would. The drawing jogs at 45 deg
from (134.37, 301.57) to (137.65, 304.85) and runs on at R2.1's centre y 304.85: perpendicular differences 0.43-0.81
at x 133-134 and 0.52-0.74 at x 138-141. The lower part is the "Ends" rule (the axis 304.2-304.3 passes within ~0.6 of
R2.1's centre, run <= 10 mil, mostly inside the land), the rest a 14-mil all-flare link between two lands: invisible
at 1x, so left as is. If the orchestrator wants it closer anyway: upper run at y 301.75, 45-deg jog from (133.85,
301.75) to (136.40, 304.30), lower run at y 304.30 ending on the strip's axis at (147.4, 304.30) (a point of
TBA003's centreline, inside R2.1).

**N2 -- SHUTTER_B (TBB002) at TH1, for the reviewer of the box x 470-600.** Inside this box the diagonal is on the
photo's axis (x-y 411.51 / 412.04 at x 464 / 466, drawn 411.3; w 2.79-3.23). From x ~467-468 the trace merges into
TH1's copper: TH1's land itself measures round, d 60.55 (`circle B.Cu 508.6 55.4`), but a crescent of copper (a
long fillet where the trace meets the land almost tangentially) fills x ~467-488 between the trace and the land, its
outer straight edge at x-y ~413.9 (cuts at x 469-476 along the drawn axis read one merged plateau centred x-y
420.65-421.30, width 9.8-10.8). The drawn run from x ~469 to its end (487.66, 76.36) therefore lies along the outer
edge of that crescent, its centreline ~1.8 mil outside the copper edge (the drawn axis meets TH1's round land only at
its tangent point, 29.6 from the centre). Probably better: end the run at ~(468.5, 57.2) where the photo's flare
begins, the fillet left to the teardrops / zones; the end lies outside this box, so not counted here.

**N3 -- undrawn copper for the zones step (all GND unless said):**

- **The big west pour**: the whole west end and top (x ~17-390, y ~25-160, around H1 / H4 / H5 / FID4 with closed
  dark rings: no join), the region east of TBA035 (x ~300-470, y ~115-330, around the L5 / L2 via fan and VW001), the
  south part (x ~17-330, y ~410-452) and the **bottom-edge strip** (y ~447-453, east to x 470+; neck N4 at (360,
  451.4) 2.62-3.03 raw). Joins seen: C2.1 (spokes, N 6.9-7.2 raw), VW014 (spokes N / S / W 6.85-7.46 raw; the band
  TBA031 is its E side), C5.1 (N / W / S ~6.7-7.1), C17.1 (E / S ~6.7-6.95), C16.1 / C4.1 (spokes seen on the crops, not measured), VW009 (a pour neck
  north of it between two slot ends, 8.3-12.6 wide, not constant: pour), R1.1 (S spoke into the bottom strip, 6.9-7.8
  raw at x 372, and E spoke 6.88 raw at y 431.6 into the x ~392 bar), the fingers around C11 / R9 (y ~52-60 band
  between the land pairs, a finger x ~445-470, y ~57-70 ending rounded at the dark gap to TH1's copper), the strip y
  ~92-100 from x ~404 east (between the C11.2 / R9.2 clearances and the SHUTTER_A slot; it continues past x 470).
- **The bar x ~463-472, y 115.5-290** (8.4-8.9 raw) joining the region y ~289-308, x ~440-480 (pour, above).
- **The bar x ~390-395, y 382-447** between the R4 and R1 land pairs (5.3-7.0 raw, not constant; top end at y 382.2
  = one clearance below VW023 / VW024; joins R1.1's E spoke and the bottom strip): pour.
- **The C3.2 / C15.2 / VW025 piece**: the region between the cap rows (x ~205-275, y ~362-376) and its extension (x
  ~275-345, y ~355-385, bounded by the TP2 -> VW021 slot), with a dead-end finger at (278-285, 325-345) by TP2; C3.2 /
  C15.2 join it by N spokes (~7.0 raw at y 376: x 211.5-218.4 and 248.5-255.6). It reaches the big pour only through
  VW025 -> N5 -> R1.1 -> the bottom strip, as the agreed reading says.
- The pour edges keep slots beside every same-net track (the bands above) and clearances around other-net lands /
  vias; no plain trace was found inside or along the pour that is not drawn.

## Checked and found right (summary)

44 tracks / 100 segments (all of TBA001-TBA038 and the in-box parts of TBB001, 002, 004, 005, 006, 015), ~790 cuts in
all; every via and land in the box looked at for traces leaving it (R2.5 is a free land, no trace; TH2 has no B.Cu
trace in this box); trackcheck 0 EXTRA JOIN / 0 loose; no off-45 segment; the classes thin 3 / wide 9 / own 7.4 all
match the photo.
