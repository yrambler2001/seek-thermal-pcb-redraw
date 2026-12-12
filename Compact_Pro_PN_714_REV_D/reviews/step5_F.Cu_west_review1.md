# Step 5, F.Cu west (U3's fan-out and the west pour) -- review 1 (reviewer rw)

Box x 0-600, y 0-472 mil, plus the C25.1 - VCW001 bar just east of it. Photos and the shared drawing only
(`view.py`, `items.py`, `measure.py`, `trackcheck.py`); no decision notes, reviews or netlist readings opened.
Board C's F.Cu rules: design = raw + 0.2, gaps design = raw - 0.2, thin `w 3`, wide `w 9` only for short solid
land-via links.

**Result: 1 wrong (marginal), 0 doubtful; everything else ok.** No missing and no extra trace, every class right,
every end in the land / via the photo shows, trackcheck clean (no extra join, no loose copper), the DATA4 / DATA3
clearance is the photo's own gap.

Method: 100-mil tiles at zoom 7 over x 300-600 (all y), 150-mil tiles at zoom 5 over x 0-300, 60-mil crops at zoom
11 at every bend, zoom 12-20 crops at the links, bridges and the doubtful diagonals (overlay on and bare photo).
Positions: about 1200 `measure.py cut` profiles across the drawn tracks (every ~2 mil along each segment, profile
+-8 mil, perpendicular to the segment; ~1020 of them on free runs away from lands / rings), then short +-4/5-mil
cuts, `edgeline` fits of both edges and `cut --dark` gap profiles where something stood out. Offsets below are
"photo centreline minus drawn centreline", in mil, perpendicular to the segment. Crops are in `work/C/views/rw/`.

## Findings

### W1 -- wrong (marginal): CAM_DATA5 last diagonal and its corner (TFW005/4, corner (381.44, 192.76))

- **Place:** F.Cu, the diagonal from (381.44, 192.76) up-right to VW006 (408.3, 165.9).
- **Photo:** the trace runs about 0.5 mil lower-right of the drawn diagonal, ~0.6-0.7 in its lower half; the bend
  from the vertical is at y ~193.4-193.6, not 192.76 (crop `f1_data5_fix.png`, `z_d5diag.png`: at zoom 18-20 the
  copper's lower-right edge pokes out of the drawn outline over the lower 15 mil).
- **Numbers:** `measure.py C cut F.Cu --at (384..398, 190.2..176.2) --angle 45 --len 5` (8 cuts): centre x+y
  575.03, 575.01, 575.21, 575.02, 574.86, 574.80, 574.66, 574.73 (mean 574.92); the drawn diagonal is x+y = 574.20
  -> offset +0.51 mean, +0.6-0.7 over the lower half (the 2-mil batch: +0.69, +0.69, +0.61, +0.68, +0.63, +0.61,
  +0.45, +0.45, +0.38, +0.33, +0.36, +0.21 from the bend up). `edgeline` of both edges ((383.6, 190.6)-(399.1, 175.1),
  22 points each, rms 0.07-0.09): centreline through (391.70, 183.20) = x+y 574.90 (the photo's line runs at
  -46.2 deg, 1.2 deg off 45, which explains the 0.7 -> 0.2 trend). The vertical below it (TFW005/3) is right: x
  381.49 (+0.05, 5 cuts). Photo corner = x 381.49 on x+y 574.9-575.05 -> (381.49, 193.41-193.56); drawn (381.44,
  192.76): ~0.7 off along the vertical. Width raw 2.35-2.78 (thin, right).
- **Drawing:** the diagonal is aimed exactly at VW006's centre (x+y 574.2), i.e. the 37-mil run is shifted ~0.5 mil
  (0.7 at the bend) to hit the centre.
- **Suggested change (TFW005):** move the corner (381.44, 192.76) to **(381.44, 193.46)** and run the diagonal on
  x+y = 574.9 to **(407.6, 167.3)**, then a short last piece (1.6 mil, inside the ring) to **VW006** (its axis passes
  0.49 from VW006's centre, so per the Ends rule the last bit aims at the centre). Path:
  `[U3.7, [354.19, 259.01], [381.44, 231.76], [381.44, 193.46], [407.6, 167.3], VW006]`. Clearances stay large:
  DATA4's diagonal 10.7 mil centre to centre, DATA6's 15.2, DATA4's corner (389.46, 200.63) 10.7.
- Marginal: 0.1-0.2 over the 0.5-mil line and only visible at zoom; the orchestrator may skip it under the
  no-over-polishing rule.

## At the limit (ok, noted for the orchestrator; optional changes)

- **CAM_DATA1 diagonal TFW009/2** ((370.59, 297.01) -> VW015 (408.1, 259.5), aimed at the via centre, x+y 667.60).
  13 cuts (`--len 4`, x 373-397): x+y 668.48 at the bend falling to 667.84-667.91 near the via, mean 668.26 ->
  offset +0.47 mean (+0.5-0.6 over the lower 20 mil); `edgeline` both edges: centre x+y 668.16 (+0.40), line at
  -45.65 deg. The horizontal before it reads y 297.13-297.26 (+0.15). Below the 0.5 line on average, so ok. If the
  orchestrator wants it on the measured axis like W1: corner (370.59, 297.01) -> (371.19, 297.01), diagonal on x+y
  668.2 to (407.6, 260.6), then the short piece to VW015 (axis 0.42 from its centre).
- **U3_4 horizontal TFW002/1** (y 231.01 = U3.4's drawn land centre): 13 cuts along x 324-340 read y 231.42-231.53
  (offset +0.41..+0.52, mean +0.47); U3.4's land itself reads y 231.47-231.57 on the photo (cuts at x 311 / 315), so
  the trace is on the photo's land axis and the drawn land sits ~0.5 above it (step-3 whole-mil pattern). Within
  the 0.5-mil rule for a run shifted to a land centre: ok.
- **U3.20's two stubs** (TFW021 west bridge, TFW019/1 east): photo y 381.46-381.65 vs drawn 382.01 (-0.4..-0.55);
  U3.20's land reads y 381.5-381.8 on the photo. Both pieces are short (6-9 mil between land and pour / bend),
  and the diagonal after the east stub is exact (offsets -0.06..+0.0, 4 cuts). ok.
- **C25.1 - VCW001 bar TFW023** (w 9, y 38.35 = C25.1's centre): photo centre y 37.88-38.02 (`cut --angle 90
  --len 10` at x 614 / 616.5 / 619) -> -0.33..-0.47. ok.
- **CAM_DATA6's horizontal stub into VW003** (TFW004/5, y 144.8, 4.7 mil from the bend to the ring): reads y
  145.30-145.34, but it is flare over its whole length (raw 3.5-5.1). Not a finding.

## Checked and found right

### 1. Completeness

Every plain trace on the photo in the box is drawn; no drawn track lacks copper.
- U3's 23 lands: U3.1 -> VW009 (GND), U3.2 -> VW010, U3.4 -> VW005, U3.5-U3.12 (DATA7..DATA0) -> VW002, VW003,
  VW006, VW008, VW011, VW012, VW015, VW017, U3.13-U3.15 (ARESET_N, FRAME, RW) east to VCW025, past x 600, VCW029,
  U3.16 -> VW023, U3.17 -> VW022, U3.18 bridge west, U3.19 -> VW021, U3.20 bridge west + VW025, U3.21 -> VW026:
  all drawn. U3.3, U3.22, U3.23 have no copper on the photo besides the land (open, as drawn). Only U3.18 and U3.20
  have bridges across the dark strip x ~297-307 to the pour (`col_u3.png`).
- BUCK_MODE from VW027 (TFC001, the centre drafter's) and the FRAME diagonal leaving the box at (600, ~323.9): drawn.
- No F.Cu trace on: VW001, VW004, VW007, VW013, VW016, VW018, VW019, VW020, VW024, VCW005, VCW018, TH1, TH2, FID1,
  FID2, H1, H4, H5 (each in its own clearance; VW024 / VW020 checked bare at zoom 14: isolated).

**Undrawn pours / areas for the zones step** (all GND, one connected piece inside the box):
- **The west pour**: x ~20-300 round U3 incl. the copper under U3's body (x ~60-300, y ~175-425), the top band (from
  y ~25, x ~100-600, round the fan vias), the area right of the fan above CAM_ARESET_N (x ~430-600, y ~130-298), the
  bottom band (y ~380-450), and the pieces below CAM_RW and round TH2 (x ~480-560, y ~330-425, incl. a finger x
  ~530-560, y ~360-372 between CAM_RW and BUCK_MODE), joined round TH2 and the west end. Its edge along U3's land
  column is at x 296.3-297.3 (y 355-359 and 386-390), bulging to x 300.4-301.0 between the two bridges (y ~361-384,
  round U3.19's land) (`measure.py edges` along y 355-390).
- **Joins on F.Cu**: U3.1 -- a wide join on its north side (x ~309-322, y ~185-200: the land merges into the pour,
  `z_u31_none.png`); U3.18 / U3.20 -- the drawn thin bridges; VW009 -- a wide join on its north (x ~337-350, y
  ~165-182); VW025 -- a neck ~8 wide to the east (y ~388-396 at x ~350); VW014 (40.2, 261.3) -- thermal relief, four
  orthogonal spokes between four diagonal pockets; VCW001 -- spokes W and S between pockets SW (x 588-600, y 43-56)
  and SE (x 608-628, y 43-56), its top merged into the edge clearance, plus the bar to C25.1; C25.1 -- merged, spoke S
  (x ~627-637) between pockets; VCW033 (584.8, 402.4) -- joined E (between a NE pocket x ~590-605, y ~385-398 and a SE
  pocket x ~594-605, y ~405-418) and S / SW, gap on its W / N.
- Clearances with no join: VW001-VW008, VW010-VW013, VW015-VW024, VW026, VW027, VCW005, VCW018, VCW025, VCW029,
  VW019, TH1, TH2, H1, H4, H5, FID1, FID2, the fan channel.

### 2. Path (offsets photo - drawn; free-run cuts)

All 81 drawn segments in / crossing the box are exactly 0 / 45 / 90 deg; the photo's diagonals read 44.3-46.3 deg
on `edgeline` fits (no clearly other angle). Every bend sits at the photo's bend (zoom-11 crops of all bends); the
jogs (DATA3's vertical at x 398.53, DATA7's at x 384.6, the ARESET_N / FRAME / RW 45-deg steps at x 405-430, U3.21's
two steps) are on the photo.

| track | net | free cuts | mean / max abs offset | raw width (free run) |
|---|---|---|---|---|
| TFW001 | CAM_VCC2 (U3.2-VW010) | 3 (+4 in the land flare: +0.16..+0.6) | 0.19 / 0.26 | 2.88-3.10 |
| TFW002 | U3_4 | 42 | 0.21 / 0.52 (horizontal +0.47, above) | 2.35-3.05 |
| TFW003 | CAM_DATA7 | 60 | 0.07 / 0.27 | 2.20-3.30 |
| TFW004 | CAM_DATA6 | 74 | 0.10 / 0.40 | 2.05-3.62 |
| TFW005 | CAM_DATA5 | 63 | 0.23 / 0.69 (W1) | 2.35-3.25 |
| TFW006 | CAM_DATA4 | 65 | 0.11 / 0.45 | 2.31-3.76 |
| TFW007 | CAM_DATA3 | 46 | 0.11 / 0.35 | 2.47-3.36 |
| TFW008 | CAM_DATA2 | 51 | 0.17 / 0.59 (diagonal -0.1 at its foot, +0.3..+0.6 over the last 10 mil before its bend at (407.28, 239.6); edge fit over the whole diagonal +0.16, line at -44.3 deg) | 2.52-3.73 |
| TFW009 | CAM_DATA1 | 43 | 0.27 / 0.64 (above) | 2.29-3.27 |
| TFW010 | CAM_DATA0 | 47 | 0.15 / 0.36 | 2.28-3.44 |
| TFW011 | CAM_ARESET_N | 118 | 0.09 / 0.37 | 2.27-3.76 |
| TFW012 | CAM_FRAME (to x 600) | 144 | 0.07 / 0.20 | 2.19-3.44 |
| TFW013 | CAM_RW | 121 | 0.08 / 0.30 | 2.22-3.68 |
| TFW014 | CAM_PCLK | 28 | 0.25 / 0.35 | 2.12-3.69 |
| TFW015 | CAM_MCLK | 14 | 0.20 / 0.36 | 2.50-3.58 |
| TFW016 | CAM_VCC19 link | dedicated | centre y 372.10-372.16 at x 320-322 | 3.49 narrowest |
| TFW017 | CAM_VCC21 | 7 | 0.07 / 0.18 | 2.40-3.83 |
| TFW018 | GND U3.1-VW009 | 3 + 4 dedicated | diagonal x+y 526.96-527.70 vs 527.10 | 2.71-2.98 |
| TFW019 | GND U3.20-VW025 | 5 | 0.11 / 0.47 (east stub, above) | 2.34-2.84 |
| TFW020 / 021 | GND bridges | dedicated | see 5. | 2.56-2.82 |
| TFC001 | BUCK_MODE (box part) | 81 | 0.11 / 0.35 | 2.20-3.04 (3.3-4.4 at x 456-459: VW027's flare) |
| TFW023 | GND C25.1-VCW001 | 3 | -0.33..-0.47 (above) | 9.63-11.01 |

(Widths above 3.3 are the flares at x ~320 next to U3's lands and at the rings: teardrops.)

### 3. Width

Every trace is thin: free-run raw 2.1-3.3, means 2.6-3.0 per track (design 2.8-3.2) -> `w 3`, right; no trace
clearly wider or narrower along its run (CAM_PCLK's diagonal and CAM_RW's short diagonal read 2.12-2.5 raw, the
board's narrower side, still thin).
- **U3.19 - VW021 link** (TFW016): land edge x 319.55 to ring x 326.9 (7.4 gap); raw 3.96-4.01 at x 320-322 (the
  land's flare), 3.49 at x 324 (narrowest), then the ring's flare (7.5-12.6). Narrowest design 3.7 -> thin, like
  its neighbours of the same kind (U3.2-VW010, U3.16 / U3.17 / U3.21 to their vias): a track `w 3`, right.
- **Bridges U3.18 / U3.20 -> pour** (TFW020 / TFW021): plain constant-width traces between the land (x 307.15) and
  the pour edge, raw 2.68-2.82 (U3.18, x 302.5-304) and 2.56-2.73 (U3.20, x 303.5-304.5), flaring into the pour at
  x ~301-302 (3.1-4.2) -> thin tracks `w 3`, right.
- **C25.1 - VCW001 bar** (TFW023): a solid bar between C25.1's land (left edge x 621.6) and VCW001's ring (right
  edge x 612.9), raw 9.63 / 9.72 / 11.01 at x 614 / 616.5 / 619 (`cut --angle 90 --len 10`), narrowest design 9.8 ->
  wide `w 9`, a track, right. It is also the meeting of VCW001's E spoke and C25.1's W spoke of a relief pattern (see
  the zones list), so the pour will overlap it.

### 4. Ends and joins

`trackcheck.py C F.Cu --box 0 0 600 472`: 18 groups joined, 1 open (g01, the GND pour: [C25.1, VCW001] +
[C22.1, VCW006] + [U3.20, VW025] + [U3.18] + [U3.1, VW009] + VCW020 / VCW033 / VW014 with no copper drawn, all
waiting for the zones step), **0 extra joins, 0 loose.** Matches the photo.
- Every fan run starts at its U3 land's centre and ends at its via's centre (VW002, VW003, VW005, VW006, VW008,
  VW010, VW011, VW012, VW015, VW017, VW022, VW023, VW025, VW026, VCW025, VCW029; VW027 for BUCK_MODE), as the photo
  shows them entering.
- TFW018 ends inside VW009 at (339.1, 188.0), 1.98 from the centre (the axis point nearest it; less than a third of
  the radius) and TFW016 ends inside VW021 at (335.0, 372.01), 2.21 from the centre: both per the Ends rule.
- The two dead ends at x 297.7 (bridges) lie in the pour: see 5.

### 5. Clearance (the DRC items in the box)

- **CAM_DATA4 / CAM_DATA3** (3 errors, actual 4.53 against 5.0): the two diagonals measured together
  (`cut --angle 45 --len 7` at 9 points (362, 268.2) .. (388, 242.2)): DATA4 x+y 624.80-624.99 (drawn 624.89), DATA3
  635.50-635.94 (drawn 635.54), widths 2.86-3.38; the dark gap (`cut --dark --len 3`, same points) raw 4.40, 4.46,
  4.45, 4.52, 4.63, 4.70, 4.59, 4.60, 4.77 (mean 4.57) -> **design 4.20-4.57 (mean 4.37)**. The drawn 4.53 is the
  photo's gap (the photo is if anything 0.15 tighter); both centrelines are on the photo's (within 0.1). Keep
  (faithful; step 8).
- **The two dangling bridges** (U3.18 / U3.20 -> x 297.7): plain thin traces (3.). The pour edge (`measure.py
  edges` along rows): 300.99 (y 366), 300.62 (369), 300.36 (376), 300.95 (378.5) between the bridges; 296.38 (355),
  297.33 (359), 297.25 (386), 296.29 (390) outside them. The drawn ends at 297.7 are ~3 mil inside the edge between
  the bridges and ~0.4 inside the outer flank (the 1.5-mil round end overlaps it by ~1.9): both will join the fill.
  Centres: U3.18's bridge y 363.02-363.25 (drawn 363.01); U3.20's 381.46-381.63 (drawn 382.01, see "At the limit").
  ok.
- H5's pad vs the board edge: not a track item; not checked.

## Not in this box

TFW022 (C22.1 - VCW006, x ~630) and the FRAME run east of x 600 belong to the centre area; not reviewed here.
