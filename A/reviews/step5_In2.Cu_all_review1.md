# Step 5 review: In2.Cu tracks, whole layer -- review 1 (ri2)

Reviewer (independent): photos + drawing only, with `view.py` (overlay on and off), `items.py`, `measure.py` and
`trackcheck.py`, all on the shared build. Not opened: the decision files under `A/decisions/tracks/`, the
drafters' reports, the netlist readings in `A/netlist/`. Crops: `work\A\views\ri2\`.

Signs used below: an offset is "photo centre minus drawn centreline" in mil, with the direction named
(north = smaller y, south = larger y, east = larger x, west = smaller x). On In2 a thin `w: 3` trace reads
~2.3-4.0 raw (layer offset -0.5). All profiles are `measure.py A cut In2.Cu X Y --angle <across> --len 10`
(dense runs: `--len 6`), edges with `measure.py A edgeline In2.Cu ...`.

## Result in short

| check | result |
|---|---|
| drawn In2 tracks | 15 (T2001 .. T2015), 110 segments, all `w 3`, all segments exactly 0 / 45 / 90 deg |
| missing traces (plain trace on the photo, not drawn) | **0** |
| extra tracks (drawn, no copper under it) | **0** |
| width class | **all right**: raw medians 2.7-3.5 per track (10-90 % 2.1-4.2 over 628 cuts): thin |
| centreline | 628 cuts on all segments (12 mil spacing, both ends of every run, none within 12 mil of a via centre) + dense profiles (3-8 mil) on 26 runs; median offset 0.1-0.25 per track |
| ends / joins | every track ends at the via the photo shows it entering; `trackcheck`: 15 joined, 0 open, 4 not drawn yet (pours), **0 EXTRA JOIN, 0 loose** |
| clearance (DRC list) | none on In2 (nothing to check) |
| **wrong** | **2** (J3_3 run y 653 tilts on the photo; J3_5 run y 633.5 has a kink) |
| **doubtful** | **1** (J3_1 run y 689.3, east 15 mil) |
| **ok, noted** | 7 |

**On the drafter's question (the parallel runs near y 630-690 tilt ~0.45 deg: photo distortion?):** for the J3_3
run (T2007, y 653) I find the tilt is in the copper, not in the photo: the In2 lands of the vias on both
sides of it sit on their drawn centres (VL065 at the west end, VL052 at the east end), and the trace's own local
distance to them changes by ~1.5 mil from end to end. Drawing it straight also does not work at the drawn
y 653.0 (0.5 north of its mean) nor at the mean y 653.5 (that leaves 4.55 mil to the VL065 land, where the photo
shows a 5.0 raw gap). So "straight at the mean" is **not right** for T2007 (W1) and T2006 (W2, which in fact
has a kink); it is acceptable for the other runs (offsets within noise), with T2008's east end borderline (D1).
Details below.

## Wrong

### W1. J3_3 (T2007) horizontal run y 653.0, x 418.1-574.5: the photo's centreline tilts 0.55 deg

- **Photo, dense cuts** (`cut ... --angle 90 --len 6`, every 4 mil): centre y 652.56 (x 422), 652.78 (426),
  652.92 (430), 652.99 (434), 652.97 (438), 653.05-653.43 (442-498), 653.65 (502), 653.69 (506), 653.81 (514),
  653.83 (518), 653.85 (526), 653.87 (530), 653.88 (534), 653.90 (538), 654.07 (542), 654.33 (554),
  654.18 (562), 654.15 (570). Line fit (34 clean cuts): y = 652.79 at x 422 -> 654.28 at x 570,
  **0.58 deg, rms 0.19**, mean 653.48. Two cuts at 546 / 558 / 566 catch a thin scratch line (w 0.4-0.5) and
  are left out.
- **Edges** (`edgeline In2.Cu 425 651.2 570 651.2 --angle 90 --len 2.5` and the same at y 654.8): north edge
  through (497.5, 651.90) at 0.735 deg, rms 0.34; south edge through (496.6, 655.29) at **0.425 deg, rms 0.12**
  (a clean edge). Centre at x 497 = 653.59.
- **Batch cuts on the drawn line:** x 508-570 all 0.84-1.14 south of the drawing (7 cuts); x 484-496 0.33-0.39
  south; x 424 0.35 north.
- **Not a photo distortion here:** the In2 lands next to the run sit on their drawn centres (`circle ... --rmax 12`,
  outer land edge): VL065 (428.0, 667.8) fit d(+0.14, +0.50), r 8.52, rms 0.16 mil; VL052 (571.3, 635.7) fit
  d(-0.11, +0.07), r 8.55; VL064 (404.4, 666.7) d(-0.11, +0.22). On the photo the trace is 15.45 north of
  VL065's land centre at x 428 but 18.4 south of VL052's at x 571 (drawn: 14.8 and 17.3), so the 1.5 mil
  change is local copper geometry, which a smooth photo distortion cannot make while leaving the two lands in place.
- **Clearance at VL065:** the photo gap between the trace and the VL065 land at x 426-430 reads 4.91-5.12 raw
  (`cut ... 428,657 --angle 90 --len 6 --dark`), trace centre there 652.85. The drawing has 5.05 to the
  land (centre 653.0, land top 659.55). Moving the run to its mean (653.5) would leave 4.55, so a straight run
  cannot match the photo at both ends.
- **Drawing:** one horizontal at y 653.0, corners (574.5, 653.0) and (418.1, 653.0); the diagonals T2007/8 and
  T2007/10 fit the photo (offsets -0.3..+0.4) and need no change.
- **Suggested change:** draw the run as one off-angle straight segment on the measured line (the photo clearly
  shows the angle, ~0.55 deg): east corner on the T2007/8 diagonal (x + y = 1227.5) at **(573.2, 654.3)**, west
  corner on the T2007/10 diagonal (x + y = 1071.1) at **(418.3, 652.8)**. At x 428 that gives 652.89 (gap to the
  VL065 land 5.16). If the orchestrator wants only 0/45/90 here, the best straight compromise is y 653.0 (as
  drawn) with the east 65 mil 0.9-1.3 off: say so in the note.

### W2. J3_5 (T2006) horizontal run y 633.5, x 415.0-482.0: a kink at x ~449, not a straight tilt

- **Photo, dense cuts** (every 3 mil): centre y 632.40 (x 419), 632.52 (422), 632.72 (425), 632.90 (428),
  633.05 (431), 633.23 (434), 633.36 (437), 633.52 (440), 633.60 (443), 633.82 (446), then **flat
  633.83-634.29 from x 449 to 476** (mean ~634.1). Visible on the bare crop (zoom 12): the north edge rises from
  ~631.0 at x 418 to ~632.3 at x 450, then runs level.
- **Edges:** west half (x 419-447): north edge 3.49 deg rms 0.12, south edge 2.67 deg rms 0.05 -> centre 633.16
  at x 433, slope ~3.1 deg; east half (x 449-478): north edge +1.1 deg, south -1.3 deg (level within noise),
  centre ~634.09 at x 463.
- **Batch cuts on the drawn line:** 1.01 and 1.08 north at x 419.5 / 421.7; 0.65-0.78 south at x 462-475.
  Dense: 8 of 20 cuts more than 0.7 off.
- **Drawing:** one horizontal at y 633.5 (= the mean 633.60 of the whole run), corners (482.0, 633.5) and
  (415.0, 633.5). Diagonals T2006/9 and T2006/11 fit the photo (offsets within +-0.3).
- **Suggested change:** horizontal at **y 634.1** from the east corner on the T2006/9 diagonal (x + y = 1115.5)
  at **(481.4, 634.1)** to **(449.0, 634.1)**, then one off-angle segment (~3 deg, the photo shows it) to the west
  corner on the T2006/11 diagonal (x + y = 1048.5) at **(416.2, 632.3)**. Clearances stay large (15-16 mil to
  T2005 / T2007). This is a small odd feature (like the 1.5-mil jog of T2004 at x 455, which the drafter drew
  and the photo confirms, see O2); if the orchestrator prefers a straight run, keep 633.5 and note the +-1.1 ends.

## Doubtful

### D1. J3_1 (T2008) horizontal run y 689.3, x 468.4-588.5: east 15 mil reads 0.7-1.3 south

- **Photo, dense cuts** (every 4 mil): 689.17-689.41 (x 472-512, one 688.82 at 484), 689.45-689.59 (520-548),
  689.68-689.88 (552-560), 689.62-689.99 (568-572), **690.61 / 690.05 / 690.02 at x 576 / 580 / 584** (widths
  2.1-2.6 there: faint copper). Fit (26 cuts): 689.07 (x 472) -> 689.83 (x 585), 0.39 deg, rms 0.21, mean 689.42.
  Edges: south edge 0.27 deg, north edge 0.49 deg. The pour strip south of it follows at 0.32 deg.
- **Drawing:** y 689.3 = the mean; only the last ~15 mil before the east corner exceed 0.7.
- **Why doubtful:** the copper there is faint (low widths) and no In2 land is close enough to tell copper tilt from
  photo tilt. If W1 is redrawn at its angle, the same treatment would fit here: (587.9, 689.9) on the T2008/6
  diagonal (x + y = 1277.8) to (468.2, 689.05) on the T2008/8 diagonal (x - y = -220.9), ~0.4 deg. Otherwise keep.

## Ok, noted

- **O1. Other runs of the four J3 traces in that corner.** T2005/8 (y 614.3, x 411-469): fit 614.00 -> 614.56,
  0.63 deg, rms 0.09, mean 614.28; T2006/8 (y 618.7, x 497-546): 618.37 -> 619.03, 0.87 deg, mean 618.68;
  T2005/6 (y 599.8): mean 599.85. All within +-0.35 of the drawing: ok as drawn. The verticals of the same
  traces lean the matching way, all within noise of the drawing: T2005/4 x 518.6 (fit 519.07 at y 248 -> 517.85
  at y 582, mean 518.48, 0.7-0.9 only at single cuts y 464-488 / 572 where the cut reads 4.1-4.2 wide),
  T2006/6 x 566.6 (mean 566.64), T2007/7 x 609.8 (mean 609.73), T2008/5 x 620.6 (mean 620.51), T2006/4 x 550.3
  (mean 550.34). Elsewhere on the board long runs show photo slopes of -0.4 .. +0.3 deg with random sign
  (T2011/9 -0.40, T2001/4 +0.30, T2002/4 -0.19) and are drawn straight within noise.
- **O2. T2004 jog at x 455 (y 410.6 / 412.1) is real.** Bare crop zoom 12 shows the step in both edges at x
  ~454-456. Cuts: west part 410.34-411.33 (mean 410.78, drawn 410.6); east part 411.53 (x 458) -> 412.52 (x 485)
  (drawn 412.1, max 0.42 off). Ok.
- **O3. T2011 end at VL003:** the drawn end (454.45, 380.35) is the axis point nearest the via centre (453.7,
  381.1), 1.06 mil off the centre (within the 4.6 limit). Cuts across the last diagonal: x - y = 74.37 / 73.91
  (drawn 74.1). Ok.
- **O4. Short end segments** checked with single cuts just outside the land: T2015/3 y 646.02 / 645.78 (drawn
  645.8); T2012/4 offset 0.28; T2009/9 offset 0.2. Stubs T2004/13, T2007/1, T2011/1, T2014/3 (0.6-0.8 mil to the
  via centre) fine.
- **O5. Faint stretch of T2010/2, x 281.3, y 228-266:** the batch cut reads only 1.3-2.0 wide there (copper is
  pale), but `cut --len 6` finds the copper at 281.18-281.53, w 2.5-3.3, level 191-237 vs laminate 143. Drawn
  right.
- **O6. Single outlier cuts > 0.7 that are scratches, stains or bends** (each with clean cuts on both sides):
  T2001/5 (387.7, 284.3) w 1.2 scratch and (440.7, 337.3)/(444.0, 340.6) 0.8 at 14-19 mil from VU082 (flare);
  T2004/6 (496.5, 235.0) w 4.9 stain; T2004/7 (501.4, 394-396) the rounded bend into T2004/8 (photo bend is an
  arc; the 45-deg corner at (501.4, 400.1) is right); T2005/3 (550.6, 209.8) w 1.2 scratch; T2006/4
  (550.3, 260-272) scratch; T2007/5 (566.1, 325.4) and T2009/8 (415.0, 375.8) and T2010/3 (284.5, 376.4), 4.5 mil
  from a bend; T2008/3 (598.1, 284.9) w 1.3 scratch; T2008/4 (601.3, 346.5) w 1.7 scratch at the bend; T2008/5
  (620.6, 554 / 603 / 651) faint copper near the board edge, run mean 620.51; T2010/8 (246.5, 564.3) w 1.8
  scratch; T2014/1 (417.1, 545-547) dark stain on the trace (crop: trace continues, w 2.4 above it).
- **O7. Via lands:** every via a drawn track ends at shows an In2 land on the photo (outer edge r 8.1-8.6), and no
  via without a drawn track shows a land outside the pours (the rest show only the barrel, r ~4.2-4.6, or join a
  pour). Ok.

## Checked and found right

- All 15 tracks, 110 segments: T2001 (J3_16), T2002 (U0_TXD), T2003 (P2_6), T2004 (P1_16), T2005 (J3_7),
  T2006 (J3_5), T2007 (J3_3), T2008 (J3_1), T2009 (P1_15), T2010 (J3_14), T2011 (J3_20), T2012 (J3_15),
  T2013 (J3_13), T2014 (J3_11), T2015 (J3_9). 628 batch cuts (12 mil spacing plus a cut 4.5 mil from each corner)
  + dense profiles on 26 runs. Apart from W1/W2/D1 and the single outliers of O6, every cut is within 0.7 of the
  drawing (per-track median |offset| 0.08-0.24).
- Corners: every corner sits where the photo bends (cuts 4.5 mil from each corner on both legs within noise,
  except the bends listed in O6, which are rounded on the photo).
- Directions: all 110 segments exactly 0 / 45 / 90 deg (none off by more than 0.02 deg); the photo shows 45-deg
  bends everywhere except W1, W2 (and D1).
- Width: raw medians per track 2.68 (T2014) .. 3.49 (T2005); design 2.2-3.0: thin class `w: 3` right for all.
  No trace reads clearly wider or narrower along its run (the 4.0-4.4 readings are next to lands and bends:
  flares).
- Ends: each track ends in the via the photo shows it entering (all 30 via ends on the zoom-4.5 tiles, overlay
  on; zoom 8 crops at the east column VU019 / VU030 / VU039 / VU047 and the south rows VL050-VL065): VU010,
  VU023, VU014, VU015, VU016, VU018, VU019, VU030, VU036, VU038, VU039, VU046, VU047, VU082, VL003, VL005,
  VL008, VL020, VL021, VL022, VL023, VL050, VL054, VL056, VL057, VL060, VL062, VL063, VL064, VL065.
- `trackcheck.py A In2.Cu --box 0 0 645 725`: 15 groups joined, 0 open, 4 not drawn yet (g01 24 members,
  g02 / g03 / g04 2 members each), 0 EXTRA JOIN, 0 loose.

## Completeness scan

Whole layer in 20 tiles of 165 x 150 mil at zoom 4.5 (overlay auto), plus zoom 7-14 crops at every via end,
bend and outlier. Every plain trace on the photo is drawn; no drawn track lacks copper.

### Undrawn pours / areas / islands (for the zones step; joins read by eye)

1. **Main pour** (light, most of the layer: the whole west half, the centre x ~300-512 / y ~420-500, the top strip
   y ~15-40 into the north-east corner around VU002 / VU009 (both in one figure-8 anti-pad, no lands), the south
   part x ~20-480 / y ~680-705 and the strip x ~470-625 / y ~690-705 along the south edge). Joined vias
   (thermal spokes or a solid neck): VU001, VU012, VU020, VU025, VU026, VU031, VU048, VU054, VU057, VU063, VU068,
   VU071, VU078, VL001, VL002, VL009, VL012, VL013, VL014, VL028, VL042 (neck to the north), VL046, VL048, VL049,
   VL059 (neck to the south), and the H1 pad (ring with spokes, gaps at the north and east). That is 25 vias + H1
   by eye against 24 members in the reading's g01: the ones joined only at the pour edge (VL009, VL028) and by a
   single neck (VL042, VL059) are the ones to look at again. Vias in anti-pads inside it (not joined): the VDD
   column at x 123 (VU013, VU021, VU032, VU049), VU075, VL035, VL036, VL038, VL041 and the others outside the
   channels.
2. **Island A** (inside the via field between T2001/4 and T2004 / T2009, x ~380-445, y ~105-330): joins
   **VU027** (390.9, 130.0) and **VU059** (391.2, 256.0), both GND, each by a neck; VU037 and VU052 sit in anti-pads
   inside it. Separate from VU015's land at its north tip.
3. **Island B** (enclosed by T2011/7, T2011/9 and T2001/5, x ~347-450, y ~285-362): joins **VU081** (390.9, 350.5)
   GND with four thermal spokes; VU066 and VU072 sit in anti-pads. Only one via.
4. **East island** (between T2006/6 and T2007/7, x ~570-607, y ~335-645, with a lobe x ~521-552, y ~628-645 west of
   VL052): joins **VL019** (595.0, 486.6), **VL030** (595.0, 535.9) and **VL052** (571.3, 635.7), all GND; VL007,
   VL017 and VL040 sit in anti-pads inside it.

Not copper: the green margin along the east edge (x > ~625) and the board edge strip.
