# Step 6b review 1: the In4.Cu plane (reviewer rp4, 2026-12-01)

Independent review of the In4.Cu plane in the frozen build `--work rp4`, against the In4 photo only (`view.py`,
`items.py`, `measure.py`, `trackcheck.py`, `zonecheck.py`; no decision notes, no drafter report). All numbers are
design mil (offset 0 on In4). Crops: `work/B/views/rp4/` (named below).

What is drawn: ZP401 +2V8 (west, incl. the hook and the two left-end tongues), ZP402 VDD (centre / east),
ZP403 VIN (south strip + SE), split by three bands whose outlines run on the band edges; 21 relief keep-outs
JP4001-JP4021 (all identical: four gap pieces N / E / S / W, inner r 11.24, outer r 20.00, spokes on the diagonals).

**Result: 1 wrong (small), 2 doubtful, the rest ok.** The plane is a close match: every band run within ~0.5 of the
photo, sides and arcs within ~0.6, the 21 reliefs standard and as the photo, anti-pads as the rules, 3 groups joined.

---

## Wrong

**W1 -- band 1's hook: the inner corner at the foot of the hook's west leg (x 594-598, y 192-205).**
- Photo (`edges` along rows, `hookcorner.png`): the VDD-side (west) edge of the hook's vertical leg is at x 598.65 /
  598.75 / 598.37 at y 184 / 188 / 191, then slants out to 596.68 / 595.62 / 594.91 / 593.99 at y 194 / 197 / 200 /
  203 and joins the SW diagonal at ~(593.8, 206) (593.76 at y 206 = on the drawn diagonal x+y 799.6). A clean
  straight-ish edge (not a ragged smear), ~18 deg off vertical.
- Drawing: ZP402 keeps a sharp corner at (598.25, 201.37) (vertical x 598.25 down to y 201.37, then the 45-deg
  diagonal). Drawn copper over photo laminate there: zonecheck EXTRA (597.1, 198.7), 30.1 mil^2, thick 3.6;
  1.6-3.3 off at y 194-203. No other-net item there: it is the band's own shape, not a pocket.
- Also: the leg's east (+2V8) edge is at 609.3-610.1 at y 188-200 on the photo vs the drawn 608.55 (+0.8 to +1.6),
  i.e. the photo's leg widens from 9.4 (y 184) to 14.4 (y 200). Optional (~15 mil^2).
- **Change:** in ZP402 replace the vertex (598.25, 201.37) by **(598.25, 191.5), (595.6, 197.0), (593.8, 205.8)**
  (the last point lies on the existing diagonal x+y 799.6; fit to the photo within ~0.45). Optionally move ZP401's
  vertical (608.55, 183.33)-(608.55, 205.63) to x 609.3 (not needed at 1x).

## Doubtful

**D1 -- VCW021's SW spoke and the band-1 bulge under it (x 543-551, y 211-220).**
- Photo (`cut` across the spoke, `vcw021.png`): r 13: 7.29 wide on the axis; r 14.5 / 16 / 17.5: 4.16 / 4.14 / 4.52
  wide, centre shifted ~1.7 to the NW side, plus a 1.1-2.6 sliver beyond a dark speck on the SE side (the drafter's
  6.06 at r 15.4 likely spans the speck). The S gap's west end reaches x ~543 and merges with band 1's top edge,
  which rises to y 218.1 at x 545 (`cut` --dark at (545, 225): centre 224.26, w 12.30; drawn top edge 220.2; at
  x 538 the edge is back at 220.16). zonecheck EXTRA (547.5, 218.0), 21.7 mil^2.
- Drawing: the standard 7.5 spoke; band top at 220.2.
- The spoke still joins on the photo (light copper continues W into the strip between the W gap and band 1), and
  VCW021 joins through its NE / NW / SE spokes anyway (8.05 / 9.29 / 8.98 at r 15.6): no connectivity effect.
- **Change (if the user wants spoke exceptions on In4):** VCW021 SW spoke 4.3 (spoke_w per spoke) and leave the band
  straight; otherwise keep the standard (my preference: keep; ~20 mil^2, it is the only narrowed free spoke of 21).

**D2 -- the left side pull-back (x 23.0 drawn).**
- Photo: `edgeline --thr 168` 23.56 (y 154-172), 23.45 (y 278-293); `edges` 23.68 / 23.59 / 23.60 / 23.38 / 23.68 /
  23.48 at y 158 / 165 / 172 / 212 / 286 / 290: mean **23.55**, i.e. +0.55 inward. The other three sides match the
  rule (below), so this is not a threshold effect of my measurement.
- Only short free stretches (y 153-172, the tongues' left edges, y 277-294); ~0.5 x ~60 mil = ~30 mil^2 in slivers:
  not visible at 1x.
- **Change:** none needed for the look; if the survey's 23.0 came from the same stretches, consider 23.5 (and the TL
  arc stays tangent). Otherwise keep.

---

## Ok (checked and found right)

### 1. Sides and corners
- **Top 16.35**: edgeline --thr 168: 16.03 (x 200-400, rms 0.18), 16.52 (x 760-1000), 16.54 (x 1050-1250).
- **Right 1362.59**: 1362.23 (y 30-100), 1362.55 (y 140-240), 1362.69 (y 270-340), 1362.50 (y 420-440).
- **Bottom 447.99**: 447.45 (x 150-480), 447.83 (x 560-900), 448.31 (x 950-1300) (the known +-0.5 photo tilt).
- **TL arc R 137 about (160, 153.35)**: radial `edges` at 10 / 25 / 45 / 65 / 80 deg: r 136.66 / 136.60 / 136.84 /
  137.07 / 136.69 (mean 136.77).
- **BL arc R 101 about (124, 346.99)**: the free fragments between the H5 / H9 / H10 anti-pads at 31 / 35 / 39 / 72
  deg: r 101.47 / 101.80 / 101.67 / 101.57 (mean 101.63: +0.6 outward on short fragments; faint, ok).
- **Right corners sharp**: diagonal `edges` cross at (1361.69, 17.26) (TR) and (1361.72, 447.12) (BR), ~1.2-1.4 inside
  the sharp corner along the diagonal = etch rounding r ~3: sharp at 1x.
- **Left end outline through H8 / VW021 / H5** ((23, 318.07)-(30.4, 318.07)-(60.1, 330)-(51.83, 370.82)-(25.85,
  370.82)): the area W of it is bare laminate on the photo (`level` 118 at (28, 352); copper ~235, laminate ~100;
  `leftnotch.png`); a full outline would leave a copper island there between the H8 / H5 anti-pads and the edge. Right.

### 2. The bands (~90 `cut --dark` plus row `edges`; centre / width; drawn in brackets)
- **Band 1 wide vertical** [x 429.1, 20.0]: 428.04 / 21.56 (y 25, VW001's anti-pad merged), 429.17 / 20.54 (y 85),
  430.01 / 21.46 (y 115).
- **Band 1 wide diagonal** [x-y 305.85, 20.0]: 305.84 / 19.90, 305.91 / 20.04.
- **Step** [x+y 717]: the edge crossings on both edges' mid-lines are at x+y 719.5 (W) and 720.8 (E): the photo's
  step sits ~2 further SE along the band (two ~10 mil^2 slivers, not listed by zonecheck): ok.
- **Band 1 narrow diagonal** [305.85, 10.3]: 305.60 / 12.00 (at the step), 305.41 / 10.01.
- **y run** [y 225.35, 10.3]: 225.24 / 10.17 (x 538), 225.65 / 9.70 (570), 225.40 / 9.94 (575), 224.86 / 11.42 (580);
  at x 560 VCW021's S gap merges (16.21, as the reading).
- **NE diagonal** [x+y 806.9]: 807.27 / 10.56, 807.60 / 9.90.
- **Hook** vertical [603.4]: 603.46 / 9.51 (y 186) (W1 below y 192); NE piece [x+y 784.6]: 784.59 / 9.55; top
  [y 163.2]: 162.76 / 10.51, 163.38 / 9.27; SE piece: outer edge x-y 484.9 [484.68] (relief merged); east vertical
  outer edge 666.06 / 666.6 [666.2].
- **SW leg to J** [x+y 871.4]: 871.33 / 10.10, 871.12 / 10.67.
- **Band 2 wide** [508.75, 20.0]: 508.47 / 20.68, 508.83 / 20.57, 508.75 / 20.33 (y 440 / 425 / 410).
- **Band 2 transition** (45 deg drawn): rows y 380-402: the west edge runs at ~51 deg from horizontal from (512.3,
  382) to (499.2, 398), the east edge at ~66 deg from (523.2, 386) to (518.7, 396); off the drawn 45-deg lines by
  <= 1.0-1.2 at the rounded ends, ~5 mil^2 per side: ok (faint).
- **Band 2 narrow, offset E** [518.4, 10.3]: 518.38 / 10.36, 518.19 / 10.40, 518.33 / 10.53 (offset 9.6 from the wide
  part, as drawn).
- **Jog** [x-y 180.86]: 180.82 / 10.85. **Back vertical** [509.25]: 508.94 / 10.94, 509.39 / 9.83, 509.01 / 10.53.
- **Chamfer near J** [x+y 792.9]: **792.71 / 10.33, 792.99 / 10.64, 793.05 / 10.21** -- the drawing is right; I find no
  support for 787.2.
- **Band 2 y run** [269.2]: 269.32 / 9.69, 268.93 / 10.69 (x 555: VCW025's anti-pad merged, 13.24).
- **Band 3 x ~595.4** [595.35, 10.3]: 595.29 / 10.69, 595.30 / 10.50, 595.39 / 10.52 (y 300 / 330 / 360).
- **Band 3 first 45** [x-y 199.7]: 199.58 / 10.43, 200.22 / 10.20, 199.87 / 10.66.
- **Band 3 y ~416** [415.9]: 415.33 / 10.50, 415.75 / 10.38, 416.00 / 10.27, 415.94 / 10.40, 416.13 / 10.31, 416.05 /
  10.72 (x 640 / 700 / 820 / 960 / 1060 / 1120).
- **Band 3 elbow 45** [x+y 1554.7]: 1555.5 / 10.68, 1555.07 / 11.89, 1554.51 / 12.08 ... widening to 17.4 / 18.72 near
  the upper corner (P2 below).
- **Band 3 x ~1166.5** [1166.45]: 1166.63 / 10.60, 1166.46 / 10.42, 1166.44 / 10.38, 1166.35 / 11.08, 1166.11 / 10.42.
- **Band 3 NE 45** [x+y 1339.5]: 1339.68 / 10.99, 1339.14 / 10.91, 1340.20 / 11.34, 1339.62 / 10.99, 1339.40 / 11.02.
- **Band 3 y ~116 under H2** [116.1]: 116.76 / 10.65 (x 1240), 115.85 / 10.03 (x 1350); x 1270-1300 merged with H2's
  anti-pad (and P1), as drawn.
- **Junction J** (`J.png`): the three bands meet as drawn at (590-601, 264-278), corners on the photo's edges.
- **Regions**: the hook interior opens SW into the +2V8 strip between bands 1 and 2 (photo light, drawn ZP401);
  VE004 lies N of band 3's diagonal (VDD); all relief vias in their reading's region (trackcheck below).

### 3. Joins (all 21 reliefs)
- All 21 drawn identical and standard; all 21 on the photo are the same 4-spoke relief (spot-checked in crops).
- **Disc / gap** (`circle`): disc d 23.00 / 23.03 / 23.54 / 23.26 / 22.91 / 22.80 / 22.46 / 22.53 / 22.71 (VW005, VW018,
  VCW008, VCW015, VCE009, VCE027, VE024, VE026, VE009; mean 22.9) [22.5]; gap outer d 39.98 / 39.81 / 39.81 / 40.07 /
  40.47 / 40.37 / 39.70 / 40.49 (mean 40.1) [40.0].
- **Spokes** (`cut` across each spoke at r 15.6, all 84): free spokes 6.95-9.29 (most 7.0-8.2, mean ~7.6) [7.5], at
  42-46 / 132-137 / 222-227 / 312-318 deg [45 / 135 / 225 / 315].
- **Spokes cut by neighbours / bands, drawn as the photo**: **VE007** NW / SE stubs end in VE006's / VE008's anti-pads,
  joins through NE / SW (`ve007.png`); **VCE031** E gap into VCE032's anti-pad, S gap into band 3, SW spoke clipped by
  VCE033's anti-pad: photo 5.98 at 222.3 deg, the drawn geometry gives ~5.5 at ~221 deg; **VCW030** S gap into VCW032's
  anti-pad / band 3, SE spoke clipped: photo 6.56 at 319.9 deg (`s_mid.png`); **VE019** E gap into VE020's anti-pad, SE
  spoke clipped on its N side: photo 5.91 at 312.2 deg; **VE009** S gap into VE012's anti-pad, spokes free (7.0-8.2;
  `east.png`); **VW005** W gap reaches H6's anti-pad, spokes 7.3-8.4; **VCW022** spokes 7.5-8.0 inside the hook (N
  gap: P4). **VCW021**: D1.
- VE004's SE spoke reads 4.71 (S gap ragged on its E end, `ve004.png`): faint, ok.

### 4. Anti-pads (`circle`, d; rule in brackets)
- Isolated vias [24.35]: VW008 24.12, VCE013 24.50, VCE014 24.73, VE013 24.86, VE018 24.85, VE021 24.21, VE022 24.22,
  VW014 24.77, VCE032 24.72, VE008 24.62, VW015 24.52, VE016 24.69, VCW023 24.05, VCW006 23.49 (mean ~24.5).
- **VCW028** (the user's rule: standard centred): photo d **24.28**, centre **(702.03, 350.80)** = **1.53 E, 0.60 S** of
  the via (1.64 off); zonecheck shows it as the pair MISSING (691.7, 347.0) 32.2 / EXTRA (711.6, 353.6) 34.6. Known place.
- VCW011 similar but smaller: d 23.67, 1.02 off (W / S), plus a SW tail (EXTRA (688.8, 103.3) 23.9): faint, ok.
- **Merging chains**: VCE013-VCE015, VE012-VE013, VE018-VE023 merged on both; **VE021-VE022** touch on the photo (the
  waist at x 1330.2 is dark, `level` 115; dark only 2.3 tall) and zonecheck finds no drawn copper there either.
- **Holes**: TH1 58.85, TH2 59.38 [59.3]; H1 r 41.07 / 40.68 (cuts), H3 81.79 [81.6]; H4 59.84, H5 r 29.86 / 29.70 /
  29.87 (cuts) [59.8]; H6 47.72, H7 49.57 (noisy fit), H9 48.66, H13 47.41 [48.2].

### 5. Connectivity
`trackcheck.py B In4.Cu --work rp4`: **3 groups joined, 0 open, 0 extra joins**; 2 loose = the two left-end tongues
(ZP401 islands near (25.1, 206.6) and (38.4, 276.3)). **Tongues vs photo** (`left.png`, `tongue1.png`): the upper
tongue (x 23.4-50, y 207-233, triangular) and the lower one (x 23.5-48, y 277-294) match the photo's light copper; the
EXTRA (39.5, 225.2) 51.9 mil^2 inside the upper tongue is a brown stain over copper (the copper texture shows
through, the outline is intact), not bare laminate.

### 6. zonecheck (MISSING 145 blobs / 1614 mil^2, EXTRA 64 / 1186 mil^2; `zc.png`)
- **MISSING**: ~50 of the blobs >= 12 mil^2 sit 5.1-6.0 from a via centre, thickness ~2: the plated barrel's light ring
  just outside the d 10 mask, not plane copper. Others: VCW028 (above); (706.8, 90.4) 23.7 = VCW011's offset; (516.2,
  17.3) 22.4 = a 1.6-2.5 sliver between TH1's anti-pad top (y 17.95) and the top pull-back, removed by min_width 2: faint.
- **P1** (W of H2, EXTRA (1269.4, 103.7) 206.8 + (1267.1, 53.2) 93.2; `p1.png`, `p1_bare.png`): no item makes it --
  no via, track or hole there; its edge is ragged and torn, unlike the clean circular edge of H2's anti-pad on the E side.
  **Pocket without a cause** (looks like grinding / drilling damage). Filling is right.
- **P2** (band 3's elbow, EXTRA (1155.0, 390.0) 70.9 + (1165.1, 399.5) 67.1; `p2.png`): the band's 45-deg piece is
  10.7-12.1 wide along most of it but 17.4-18.7 near its upper corner, bulging on BOTH sides with blotchy edges,
  centre unchanged (x+y 1554.5-1555.5). No other-net item. **Pocket without a cause**; the straight 10.3 band is right.
- **P3** (1116.8, 271.6) 56.4 (`p3.png`): a dark tail W of the VE018 / VE023 pair (x 1113-1122, y 261-283), ragged
  lower-left corner. The pair's E cusp is still on the photo and other chains keep theirs, so the rule does not explain
  it. **Pocket without a cause.**
- **P4** (638.8, 171.5) 22.6 (`p4.png`): the copper strip between the hook's top band and VCW022's N gap ends at x ~637
  on the photo (3.6 wide at x 636, none at x 639-646), while the drawn strip tapers to 0 at x ~644. The photo's N gap
  bulges there (outer edge at r 21.6 at x 636, vs 19.97 at x 632). No other-net item; the band (bottom edge 167.9-168.4,
  drawn 168.35) and the gap (r 20) are at the photo's positions. **Pocket without a cause** (a local bulge / sliver
  loss), dead-end copper, joins nothing. Filling is right.
- **Not on the drafter's list, same kind (pockets without a cause, filled; add them to the C4 list if pockets of this size
  are listed)**: VE016's SW tail (1207.1, 213.6) 30.0; VW015's NE smudge (113.4, 223.4) 22.1; VCW011's SW tail (688.8,
  103.3) 23.9; the top edge at x 663-683 (672.0, 17.5) 35.6 (a ragged local dip of the pull-back to y ~18.5-19.5,
  `top672.png`). The dark tails all run W / SW from anti-pads, along the grinding direction: likely grinding drag.
- **Blunted cusps** (photo dark at the sharp copper tip where two clearances meet; etching rounds such tips): H8 / VW021
  (56.1, 315.6) 20.9; H2's anti-pad / band 3 E cusp (1330.0, 109.6) 25.1. KiCad keeps sharp tips down to min_width 2;
  faint, no change.
- Hook corner (597.1, 198.7) 30.1: W1. VCW021 (547.5, 218.0) 21.7: D1.

### 7. Points from the drafting
- **Band 2's chamfer near J**: the drawn x+y 792.9 is right (photo 792.71-793.05 at three points).
- **Band 2's narrow-to-wide step**: photo ~51 / ~66 deg from horizontal (W / E edges), drawn 45; <= 1.2 off over <= 10
  mil: ok, keep 45.
- **VCW021's SW spoke**: D1 (4.1-4.5 clean copper at r 14.5-17.5, not 6.06).
- **Left-end outline through H5 / VW021 / H8**: right (section 1).
