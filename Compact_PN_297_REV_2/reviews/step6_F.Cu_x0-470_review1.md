# Board B, step 6c batch 1: F.Cu pours, box x 0-470, y 0-473 -- review 1 (reviewer rfw)

Independent review of the frozen build `rfx` against the F.Cu photo (photos and drawing only). Covered: g01 (the west
GND pour ZFW01: U3's die copper, the four L marks, the CH1 channel's W edge, VW003 / VW007 / VW009 / VW011 / VW014 /
VW017 / VW021 / VW028-VW032, U3.1 / U3.13 / U3.15), g02's west part (ZFW02 from the CH1 E edge: VW001 / VW002 / VW004 /
VW008 / VW010 / VW012, TH1), N4 (ZFW04: R1.1's sliver, finger and blob, also where it runs past x 470), and the
brief's points. Numbers are raw photo readings unless marked "design" (F.Cu offset: copper width = raw - 0.2, gap =
raw + 0.2, so a copper edge sits 0.1 inside the raw edge). Edges with `edgeline` / `edges` at `--thr 155`.

**Totals: 1 wrong, 1 doubtful, the rest ok.**

## Wrong

### W1 -- the bottom-left corner: an arc, not a square corner (EXTRA 65 mil^2 between H9 and H10)

- **Place**: (88-102, 433-440), between the clearance discs of H9 (69.55, 425.88) and H10 (122.99, 443.63).
- **Photo**: the pour's lower edge there is a curve, ~5 above the bottom line, falling eastward: vertical `edges`
  at x 93 / 94 / 95 / 96 / 97 / 98 / 99 / 100 -> y 434.24 / 434.83 / 435.09 / 435.34 / 435.24 / 435.38 / 435.57 / 436.10
  raw (design 0.1 less). zonecheck: EXTRA at (94.9, 437.9), box x 88.2-101.8, y 433.5-440.8, 64.8 mil^2, thick 6.0.
- **The fit** (8 points, design): a tangent arc to the decided sides (left x 30.3, bottom y 440.29) fits with
  **R 97.4, rms 0.33** (residuals -0.48 .. +0.43), centre (127.7, 342.89). (A circle about the outline's BL corner
  centre (125.05, 347.34) fits as well, R 92.34 +- 0.30 = pull-back 32.7, but it is tangent to neither side.) B.Cu shows
  the same curve there (raw y 435.0-435.6 at x 94-100). So the outer layers' bottom-left corner is a corner arc like the
  planes' (R ~101 with their smaller pull-backs), not only the hole clearances; it shows only in this one window.
- **Drawing**: ZFW01 has the square corner (30.3, 440.29).
- **Suggested change**: in ZFW01 replace the corner point (30.3, 440.29) by a tangent arc R 97.4 about (127.7, 342.89);
  the outline runs W along the bottom and then N, so the arc goes from (127.7, 440.29) to (30.3, 342.89) (y down: from
  90 to 180 deg, written in the same convention as ZFW01's TL arc). It changes
  copper only between H9 and H10: everywhere else the arc lies inside the H5 / H9 / H10 clearances (it passes 16.6 from
  H5's centre, 3.9 from H9's, 3.5 from H10's; the copper cusp between H5 and H9 at (67, 402) stays 12.7 inside it).
  If the orchestrator moves g01's bottom line (see D1), re-fit R (with a bottom at 439.4 the tangent fit is R 94.1, rms
  0.28).

## Doubtful

### D1 -- the bottom side: the photo's edge is ~0.8-1.0 higher than the line in the west of the box

- **Photo** (`edgeline ... --angle 90 --thr 155`, design = raw - 0.1): x 149-174 (H10-H11) 439.35-439.52 raw (fit 439.36,
  rms 0.13) -> **439.26**; x 224-234 (H11-H12) 439.60 -> 439.50; x 285-292 (H12 - VW032's relief) 439.62 -> 439.52;
  x 335-367 440.09-440.24 -> 440.0-440.1. Outside the box for comparison: x 880-940 440.66, x 1000-1060 440.68,
  x 1150-1200 440.78 raw. So the photo's bottom edge rises ~1.4 over ~1000 mil toward the west (~0.08 deg).
- **Drawing**: one line at y 440.29 (the decided F.Cu bottom). zonecheck: EXTRA at (161.8, 440.1), box x 145.8-177.8,
  36.3 mil^2, thick 1.8; smaller ones at (235.0, 440.0) 4.1 and (283.1, 439.9) 4.2.
- **Why doubtful**: by the brief's measure this run is > 0.5 off, but it is the decided one-line-per-side rule against a
  slight tilt of the photo, not a drafting error; no fixer change unless the orchestrator wants it. Options: keep (the
  user's rule; my suggestion), or give g01 (a zone of its own) its own bottom at ~439.6 (the mean of its four runs).
  The top side tilts the same way but less (below).

## OK (checked and found right)

**Completeness / joins** -- `trackcheck B F.Cu --work rfx --box 0 0 470 473`: 14 groups joined, 0 open, 0 extra joins, 0
loose (whole layer: 42 joined, nothing else). Looked at every via on crops (filled overlay over the photo): spoke sets as
the photo shows -- VW001 N / E / S / W (the N spoke runs into the top side), VW002 N / E / S / W, VW004 W / N / E (no S: one
S lobe), VW008 E, VW010 E + S, VW012 N, VW003 (L) as the photo, VW014, VW017 E, VW021, VW032 (L) N / W / E; solid VW007,
VW009, VW028-VW031; closed anti-pads VW005, VW015 (in g01), VW018 (in g02). U3.1 joined only by its track to VW011, U3.13 /
U3.15 by their bars across the dark band x 286-297, U3.4 / U3.5 / U3.6 / U3.18 bare all round: as the photo.

**Relief sample** (design): spokes VW012 N 5.87 (cut at y 206.25), VW002 N 6.39 / W 6.29, VW014 E 5.47, VW032 N 5.16 --
around the 5.91 standard, no outlier; relief outer radius VW002 18.21 (drawn 18.15), VW012 17.62 (fit with 25 of 41 rays).

**Sides and arc**
- Top y 23.3: x 200-255 23.05 raw (9 pts, rms 0.16) -> 23.15; x 305-370 23.27 (13 pts, rms 0.01) -> 23.37; g02 x 449-470
  23.32-23.36 -> 23.42-23.46. Within 0.15.
- Left x 30.3: y 152-164 30.11-30.19 raw (7 pts) -> 30.2-30.3. Elsewhere in the box no copper reaches the side (probes
  at y 222-228 and 277-293 find no edge between x 20 and 42: H4 / H7 / H8 / H5 / H9 clearances and VW017's relief).
- TL arc R 132.0 about (162.3, 155.3): 19 radial `edges` probes at 185-264 deg (VW003's relief and H1's clearance
  avoided): deviations from the drawn arc (design) -0.27 .. +0.67 (one +0.95 at 252 deg), mean +0.3; the upper part
  (244-264 deg, x 104-148) sits ~0.5 out, the lower part within +-0.4. A free circle fit gives (162.43, 154.44) R 131.87.
  Faint at 1x: ok.
- Corner of g02 at (406.8, 23.3): the photo's corner is slightly rounded (EXTRA 7.8 mil^2 at (408.7, 24.7)): faint.

**CH1 channel (free edges)**: W edge x 374.63 raw (16 pts y 30-265, rms 0.09) -> design 374.53, drawn 374.5; E edge
406.73 raw (12 pts y 30-200, rms 0.08) -> 406.83, drawn 406.8. Lower W edge (y 420-438) 374.2 raw -> 374.1 (0.4; the g25
track's clearance bites at y 414).

**The line from VW012 at 45 deg to the CAM_CTRL track (the channel's foot)**: right. On the photo everything S and SW of
VW012's relief down to the diagonal is bare (the channel widens to the diagonal); the relief's E lobe merges with the
x 446.6 track's and the diagonal's clearances. The drawing leaves the same area bare and its relief lobes sit on the
photo's. The EXTRA at (402.8, 278.3) (51.9 mil^2) below it is the known wedge W of VW018.

**Rule-made gaps** (design):
- tracks (rule 6.89): below U3's upper g01 fill to the CAM_CTRL track at (355, 266-273) 6.97; the diagonal's SE side at
  (425, 240) 6.77; the x 446.6 track's W side at y 180 6.79; the g25 track's W side at (367, 385) 6.86; the T12 track to
  N4's sliver 6.7.
- lands (8.4): U3's die edge `edgeline` x 288.5, y 225-372, profile 0 deg, 23 of 33 pts: x 288.05 raw (rms 0.16) -> 288.15,
  i.e. 8.67 from the lands' W edge 296.82; drawn 288.4 (the rule) with ~0.37 scallops between lands that the photo does
  not show (it is straight). Faint: ok. U3.1 / U3.2 pocket reads x 286.1 at y 225-230: drawn alike (no zonecheck blob).
- vias (8.4): anti-pads VW005 16.17, VW015 16.16, VW025 16.22, VW018 16.17 raw -> gap 8.52 (drawn 8.4).
- holes / rings: H6 (NPTH) pour edge r 23.09 raw -> 8.42 from the bore (rule 8.3); H1 ring clearance r 56.42 raw -> ~8.6
  (rule 8.4); FID1 clearance r 22.25 -> ~8.6 (rule 8.4).

**U3's four L marks** (`edges` along and across each arm; design): outer corners TL (121.1, 201.5-201.9), TR (285.75,
202.3), BL (120.54, 392.76), BR (285.26, 393.3); arm ends 140.33 / 222.07, 265.39 / 221.48, 140.74 / 373.71, 265.67 /
373.44; arm widths 9.03 / 8.83, 8.90, 8.55 / 9.05, 8.83 (mean 8.87). The drawn symmetric shape (arms 19.69 x 8.66 on
x 120.75 / 285.5, y 202.1 / 393.05) is within 0.2-0.6 of every mark: ok. The photo's mark corners are rounded r ~1.5-2,
drawn sharp: faint. The 1.3-wide copper strip between the TR mark and U3.1's pocket (x 285.5-287.5) is a little thinner
in the drawing (MISSING 6.2 mil^2 at (285.4, 220.2)): faint.

**N4 (ZFW04)** -- `cut` profiles at x 452-543 (angle 90):
- R1.1 is joined by an N spoke (one plateau y 412.5-440.2 at x 458; the light neck spans x ~450-459.5) and an E spoke
  (x 466: 8.49 raw by the land, x 472: 6.57 raw mid-gap) to the finger (x 477.5: one plateau y 412.5-439.3); the pocket
  shapes (NW piece, the NE pocket x 459-476 / y 415-427, the SE piece) and the 7.3 top gap are drawn as the photo.
- Sliver widths: x 466 / 472 2.33 / 2.79 raw (2.1 / 2.6 design); over R1.2 x 485 / 495 / 505 2.23 / 2.25 / 2.24 raw
  (**2.03-2.05 design**). Drawn there ~1.1 (zonecheck `--tol 0.5`: MISSING strip at (495.5, 414.6), x 484-507, thick 1.0,
  16.8 mil^2): the photo's gaps are 7.6 to R1.2 (rule 8.4) and 6.7 to the T12 track (rule 6.89). This is the known
  place N4 (README: rules 1.0-1.3 vs the photo's 2.2). The drawn sliver is continuous from R1.1 to the blob; it carries no
  join (a dead end), so by the user's rule no local rule is needed.
- Blob x 503-548, y 411-433 (x 515 / 525 / 535 / 543: 9.98 / 10.36 / 13.58 / 21.6 raw tall): drawn as the photo (largest
  difference 11.6 mil^2, thick 1.0, at its S edge (525.6, 423.1)).

**g01 east of U3** (x 302-375, y 211-273 and y 375-440): fills and their edges round VW013 / VW016 / VW024 / VW025, the
g24 / g25 tracks and the CH1 edge match the photo on crops; no zonecheck blob above 12 mil^2.

**zonecheck** (`--box 0 0 470 473`; 15 MISSING 165 mil^2, 12 EXTRA 317 mil^2), every blob > ~5 mil^2:
- EXTRA (448.9, 359.6) 86.2: TH2's own ring on its W side under the olive stain the readers noted (no pour there): a land,
  not a pour matter.
- EXTRA (94.9, 437.9) 64.8: W1. EXTRA (161.8, 440.1) 36.3: D1.
- EXTRA (402.8, 278.3) 51.9: the known wedge W of VW018.
- EXTRA (279.8, 23.1) 27.8: FID1's dot -- the photo's dot is cut flat at its top (y ~24.5, drawn round to 21.5): the
  fiducial land, not a pour; the pour clearance round it is right.
- EXTRA (289.9, 381.7) 11.6: KiCad's rounded clearance corner below U3.18 vs the photo's square end of the dark band: the
  known land-corner difference.
- EXTRA (352.2, 310.8) 9.4: at the g24 track's bend (a track, not a pour). EXTRA (408.7, 24.7) 7.8: g02's rounded corner.
  EXTRA (178.4, 415.8) 7.7, (104.1, 129.0) 5.0: specks at VW029 / VW005.
- MISSING (51.3, 146.3) 41.7, (74.2, 119.7) 22.8, (60.9, 120.1) 21.9, (83.3, 124.5) 9.2, (49.3, 132.5) 4.2 round H6;
  (58.1, 442.3) 11.2, (57.5, 411.2) 5.4 round H9; (212.8, 430.5) 9.3, (199.1, 424.9) 6.4, (180.9, 437.8) 4.3 round H11;
  (140.0, 432.2) 4.9 round H10: all at r ~15-21 from the hole centres, i.e. the bright rough rims of the NPTH bores
  (crop of H6: the pour edge itself is a clean circle at r 23.09), not copper.
- MISSING (167.3, 27.7) 5.9 / (177.4, 26.0) 4.9: H1's ring top (0.3). (446.6, 39.4) 6.2: a speck between VW001's and
  VW002's lobes. (285.4, 220.2) 6.2: the strip by the TR mark (above).

**g02 just east of the box** (TH1, VW008, VW010; zonecheck x 470-600, y 15-320): MISSING round TH1 (546.0, 57.3) 104.8,
(490.6, 74.0) 30.4, (481.3, 31.3) 12.7 = the known TH1 clearance place; EXTRA (515.0, 207.0) 60.9 = the known blotch at
(515, 207); the small EXTRA blobs along the top at x 497-536 lie at TH1's clearance. VW008 / VW010 reliefs match the
photo.

**New pockets without a cause**: none found in the box (every bare area inside g01 / g02-west / N4 is caused by another
net's item, a hole, a relief, the CH1 channel or the known wedge / blotch).

**Not in this box**: N2, N5-N8, g17's necks and the N8 stubs (other reviewers' boxes).
