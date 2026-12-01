# Board B step 6b -- review of the In1.Cu GND plane (reviewer rp1)

Independent review of the frozen build `--work rp1` against the In1 photo (photos and drawing only: `view.py`,
`items.py`, `measure.py`, `trackcheck.py`, `zonecheck.py`; no decision notes, no drafter report). All numbers in mil,
board coordinates (x right, y down); In1 reading offset 0, so photo numbers are design numbers. Edges at the fixed
threshold 168 unless said otherwise (photo levels: copper ~235, laminate ~95-105). Crops in `work/B/views/rp1/`.

**Result: 2 wrong, 2 doubtful, the rest ok.** Connectivity is right (one GND group, every other-net via isolated);
sides, the top-left arc, the reliefs, the anti-pads and the two pair bridges match the photo. The wrong ones are small
copper-shape points: the two left-end triangles and VW011's east gap piece.

## Wrong

### W1. Left end: the two triangles P_H8H5 and P_H5H9 are drawn copper on bare laminate (154 + 187 mil^2)

- **Place**: P_H8H5 x 23-47, y 339-357 (between H8's and H5's anti-pads and the left side); P_H5H9 x 38-65, y 398-413
  (between H5's and H9's anti-pads and the bottom-left arc). Crops `left_low.png` / `left_low_bare.png` / `left_fill.png`.
- **Photo**: bare laminate in both: `level In1.Cu --r 2` at (32, 348) 96 and (50, 405) 96 (laminate at (35, 268) 100,
  copper at (100, 300) 235). The plane's copper stops at the H8 / H5 / H9 anti-pads with no web between them:
  `cut` along the centre lines at the webs (40.0, 341.8) and (61.6, 401.1): no copper plateau. The bottom-left arc
  shows no edge at all at t = 2, 30, 34, 38 deg (radial `edges`: the photo has no copper there).
- **Drawing**: both triangles filled, each held to the plane by one web between two hole anti-pads: H8-H5 2.94 and
  H5-H9 3.84 (from the drawn centres and the rule diameters 48.2 / 59.8). zonecheck EXTRA (30.8, 346.3) 154.3 and
  (50.1, 404.3) 187.1.
- **Suggested change (rule-made, no traced cut)**: let ZP101's outline at the left end run through the hole centres,
  so the hole clearances make the edge: replace the left side below y 318.07 and the bottom-left arc from its start
  to t = 60 deg by the points (23.0, 318.07) -> H8 (30.40, 318.07) -> H5 (51.83, 370.82) -> H9 (69.55, 425.88) ->
  back onto the arc at (73.50, 434.46) (the arc point at t = 60 deg, inside H9's anti-pad), then the arc as now. Every
  new segment lies inside a hole anti-pad except where it halves the two webs (halves 1.47 / 1.92, gone below
  min_width). Nothing the photo has is lost: the region given up is H8 / H5 / H9 anti-pads plus the two triangles. The
  left side stays x 23.0 where the photo shows it, and the arc fragment between H9 and H10 (photo R 100.2-101.05,
  below) stays. Check after: zonecheck has no EXTRA at the two places; trackcheck unchanged.
- Alternative (partial): `min_width` 3.0 drops the 2.94 web only (P_H8H5 then becomes an island, removed only if the
  zone removes islands); P_H5H9's 3.84 web survives any min_width up to 3.8. See D2.

### W2. VW011's east gap piece ends early on the photo (43 mil^2 of copper web not drawn)

- **Place**: (339.1, 212.6), between VW011's E gap piece and VW013's (CAM_VCC2) anti-pad. Crop `vw011.png`.
- **Photo**: the E gap piece ends at a straight edge: vertical `edges` at x 336 / 338 / 340 / 342 give the dark
  piece from y ~197 to 209.56 / 209.54 / 209.62 / 209.48 (`edgeline` 336-344 at y 209.5: y 209.47, rms 0.31), then
  copper down to 217.47 / 217.60 / 217.91 / 218.51 (VW013's anti-pad). So a copper web ~8 tall joins the copper SE of
  VW011 (its SE spoke) to the plane east of the gap piece.
- **Drawing**: the standard E gap piece runs down to y ~217, 0.6 from VW013's anti-pad (the sliver drops), and VW013's
  anti-pad also cuts into the SE spoke's south flank and meets the S gap piece. The SE spoke is then enclosed (S piece +
  VW013's anti-pad + E piece): a dead end on the drawing, joined to the plane on the photo. zonecheck MISSING
  (339.1, 212.6) 43.4, thick 5.8. VW011 stays joined (NE / NW / SW spokes), so no connectivity change.
- **Suggested change**: the same construct as the VE012-VE013 / VE021-VE022 bridges: a short GND track over the
  lower end of the E gap piece, w 7.8 on y 213.45 (copper y 209.55-217.35, the photo's web), from x ~332 (inside the
  SE spoke's copper) to x ~347 (the plane east of the piece); or the E piece cut at y 209.55 if the join format can
  do that. Check: zonecheck MISSING at (339.1, 212.6) gone, no new EXTRA, DRC clean to VW013.

## Doubtful

### D1. TH1's anti-pad: photo bulges SSE and NNW (~440 mil^2 of drawn copper over bare photo)

- **Place**: TH1 (515.52, 47.6). Crops `th1.png`, `th1_bare.png`, and In4 for comparison `th1_in4.png`.
- **Photo** (radial `edges` from TH1's centre every 22.5 deg, y-down angles): r 30.05 (E), 30.57, **33.76 (SE),
  37.97 (SSE), 32.42 (S)**, 30.06, 30.05 (SW), 30.10, (W: merges with VW002's E gap piece, as drawn), 30.87,
  **33.29 (NW)**, NNW and N: dark right up to the top side (the anti-pad joins the top bare band over x ~497-537),
  29.66 (NE, then a copper strip to the top side at r 43.4), 30.29 (NNE). So the round part reads r ~30.0-30.6 (rule
  29.65), with a bulge along the SSE-NNW axis. On In4 the same hole has a plain round anti-pad (r ~29.5, a copper
  strip left to the top side). The SE bulge's edge is bumpy and its laminate mottled, unlike the clean round
  anti-pads elsewhere.
- **Drawing**: the rule's round anti-pad d 59.3. zonecheck EXTRA (529.7, 75.7) 224.0, (496.0, 24.0) 149.4,
  (529.7, 19.1) 66.1.
- **Judgement**: most likely damage around the large plated hole (drill / plating smear) rather than design: In1 only,
  irregular edge, TH1's own pad is not elongated that way (oval 61.9 x 53.6 at rot 0, i.e. east-west). Not other
  copper. **Suggest: keep the rule's round anti-pad** (the user's symmetric-shapes rule) and show the user the crop
  at C4. The photo shape could only be drawn as a traced keep-out (a hand cut).

### D2. `min_width` 2.3 vs 3.0

The drawn plane's thin places (from the drawn geometry: anti-pad / relief / side distances), with the photo's
copper there (`cut` along the line between the two items, thr 168):

| place | drawn neck | photo | min_width 2.3 | min_width 3.0 |
|---|---|---|---|---|
| VCW003 anti-pad - top side (694.9, 17.6) | 2.47 | 1.13 sliver | kept (2.47 over 1.13) | dropped |
| VW002 E gap - TH1 anti-pad (484.5, 47.4) | 2.77 | none (merged) | kept (photo lacks it) | dropped (as photo) |
| VCW031 - VCW030 anti-pads (684.3, 395.2) | 2.83 | 3.03 | kept (as photo) | dropped (photo has it, ~15 mil^2) |
| H8 - H5 anti-pads (40.0, 341.8): P_H8H5's web | 2.94 | none | kept (photo lacks it) | dropped (P_H8H5 an island) |
| VW025 - VW024 (337.2, 378.8) | 3.09 | 3.97 | kept | kept (just) |
| H5 - H9 (61.6, 401.1): P_H5H9's web | 3.84 | none | kept | kept |
| below 2.3 (dropped either way) | VW008-VW006 2.23, VE027-VE023 1.75, VCW029-VCW027 1.08, VCE033-VCE031 0.54, VW016-VW013 0.36, VCE025-VCE024 0.23, TH1-top 1.6 | 2.24, 1.79, 1.89, none, none, none, none | -- | -- |

No join depends on any of them while the slots are filled. If the top slot is reopened later, VW011's necks beside
it read 1.5-2.5 (north, between the slot edge x ~312 and the N gap piece; horizontal `cut` at y 190 / 192) and
2.4-3.1 (south, y 222 / 224): at 3.0 both vanish, at 2.3 the north one partly. **Suggest**: with W1's outline change,
keep 2.3 (it then differs from 3.0 only at VW002-TH1 and VCW031-VCW030, one each way, and keeps the slot option open);
without W1, 3.0 removes P_H8H5 (check island removal) at the cost of the VCW031-VCW030 sliver.

## Ok (checked and found right)

**1. Sides and corners** (`edgeline --thr 168`, profiles across the side):
- Top y 16.35: x 230-280 16.19, x 640-680 16.78, x 740-880 16.42, x 950-1200 16.24 (mean 16.41). Near TH1:
  `edges` at x 445-595 16.48-16.93 except a dip to 18.62 / 18.09 at x 552 / 560 (EXTRA (558.3, 17.4) 33.6, thick 2.5:
  a local wobble of the photo edge).
- Right x 1362.59: y 175-240 1362.58, y 280-340 1362.67, y 400-440 1362.73.
- Bottom y 447.99: x 520-620 447.36, x 700-900 447.98, x 1000-1150 448.36, x 1260-1340 448.38; on the left part x
  147-176 446.83, x 330-410 447.64, x 455-515 446.85 (rms 1.0; a local dip to 445.55 at x 484). The photo's bottom edge
  rises ~1.5 from right to left (0.08 deg): the accepted photo tilt; the drawn line sits on its mean. EXTRA strips
  (483.9, 447.0) 44.2 thick 2.9 and (162.3, 447.5) 37.5 thick 1.8 are this tilt plus the local dip.
- Left x 23.0: y 154-163 22.77, y 224-228.5 22.40. At y 279-292 neither the photo nor the drawing has copper at the
  side (H7 / H8 anti-pads and VW017's open gap pieces), consistent. Elsewhere the side lies inside hole anti-pads.
- Right corners sharp: `edges` along the corner diagonals cross at 0.78 (top-right) / 1.15 (bottom-right) from the
  corner points (r ~1.9 / ~2.8 if read as rounding: the edge blur), so sharp as drawn.
- Top-left arc R 137 about (160, 153.35), 12 radial `edges` at theta 95-176 deg: 136.89, 137.10, 137.07, 137.32,
  137.41, 137.24, 137.34, 138.31, 138.10, 137.15, 135.89, 137.08 (mean 137.2). ok.
- Bottom-left arc R 101 about (124, 346.99): the photo shows it only between H9 and H10: t 69 / 71 / 73 deg r 101.05 /
  100.15 / 100.20 (t 75: H10's anti-pad starts). ok there; t 2 / 30 / 34 / 38: no copper on the photo (W1).

**2. Joins** (`items.py`: 44 relief keep-out sets JP1001-JP1044 + 6 solid, all on GND vias, none on another net):
- All 50 GND vias joined. Solid VW007, VW009, VW028, VW029, VW030, VW031: radial `edges` r 6-25 find no relief gap
  (only neighbours: VW009 E 22.3 = the top slot's edge, VW031 E 13.1 = the bottom slot, S 8.1 = H12's anti-pad,
  VW028 S 16.2 / VW029 S 15.8 = H10 / H11). ok.
- Relief numbers on 14 vias (VW001, VW003, VW023, VW032, VW033, VCW009, VCW026, VCE005, VCE016, VCE032, VE005, VE014,
  VE029, VE036; radial `edges` on the gap centres at 0 / 90 / 180 / 270, `cut` across each spoke at r 15.6): disc
  edge r 10.21-12.11 (mean ~11.2: d 22.4 vs 22.5), gap outer edge r 18.89-20.87 (mean ~19.95: d 39.9 vs 40.0), spokes
  6.34-8.35 (mean ~7.6 vs 7.5) on the four diagonals. Split spoke readings (VE036 NE 3.00 / 5.00, SW 0.23 / 5.53;
  VCE016 NW 1.18 / 6.02; VW021 NE 5.60 / 1.58) are grinding streaks across whole spokes (`ve036.png`). VW033's SE /
  SW spokes read 6.49 / 6.34 next to the bottom side: faint at 1x (`vw033.png`), not a finding.
- VW032: no SW spoke on the photo (`cut` across it: no plateau); drawn with the W and S pieces merged (3 pieces). ok.
  The missing spoke has a cause: it would point into the bottom slot / the bottom side, where the photo has no copper
  (`slot_bottom.png`).
- Left-edge vias VW014 / VW017 / VW021: drawn standard reliefs; their W / N / S gap pieces open into the H7 / H8 / H5
  anti-pads and some spokes are cut by those hole clearances (VW014 SW, VW017 SW and NW, VW021 NW: no spoke; VW021 SW
  3.98): the same on the photo (radial `edges` and spoke `cut`s), so "lens only on the east side" is reproduced by
  the rules. ok.
- Gap-piece corners (rounded 2.4): at zoom 10-12 on VE012, VE013, VE021, VE022, VE036, VW033 the drawn rounded ends lie
  on the photo's within ~0.5. ok.
- Pair bridges: VE012-VE013 and VE021-VE022 (`pair_e12_13.png`, `pair_e21_22.png`): the photo has no gap pieces
  between the pair, solid copper between the two discs and copper between the pair's N pieces and between their S
  pieces; the drawn GND tracks (w 22.5, centre to centre) reproduce exactly that. ok.

**3. Anti-pads** (`circle --rmax 17` on 21 other-net vias; d of the last dark->light edge): VW005 23.68, VW013 24.38,
VW026 24.37, VW027 24.30, VCW001 24.37, VCW010 24.40, VCW020 24.50, VCE010 24.52, VCE021 24.46, VCE023 24.20, VCE026
24.18, VCE028 24.80, VCE033 24.32, VE003 24.35, VE015 24.37, VE017 24.36, VE025 23.88, VE030 24.30, VE033 24.38, VE034
24.32 (mean 24.33 vs drawn 24.35); VCE031 by rays r 11.7-12.2. The chains VW026-027, VCE021-023-026, VE015-017,
VE033-034 overlap on the drawing and merge on the photo; VCE031-033 (drawn neck 0.54, dropped) merged on both. Holes:
TH2 rays r 29.2-30.6 (d ~59.6 vs 59.3); H1 `circle` d 80.65 (rays 39.5-42.9), H2 rays 39.7-42.8 (mean ~40.8), H3
`circle` d 80.91 (vs 81.6); H4 60.05, H5 rays 28.9-31.5 (vs 59.8); H6 47.79, H10 48.19, H11 47.62, H13 47.38; H7 / H8
/ H9 / H12 rays r 24.4-24.8 / 24.1 / 23.2-24.3 / 24.0-24.2 (vs 48.2). All ok.

**4. Connectivity**: `trackcheck.py B In1.Cu --work rp1`: 1 group joined, 0 open, 0 not drawn, 0 extra joins,
0 loose (2 track segments, 1 fill piece). Every GND via joined, every other-net via isolated.

**5. zonecheck** (`--png zc.png`; 39 MISSING 338 mil^2, 52 EXTRA 7168 mil^2). Every blob over ~20 mil^2:
- EXTRA (301.6, 74.8) 2376.9, (300.8, 219.2) 1529.9, (284.9, 394.0) 1880.1: the two slots, filled on purpose (below).
- EXTRA (529.7, 75.7) 224.0, (496.0, 24.0) 149.4, (529.7, 19.1) 66.1: TH1 (D1).
- EXTRA (50.1, 404.3) 187.1, (30.8, 346.3) 154.3: the triangles (W1). MISSING (339.1, 212.6) 43.4: VW011 (W2).
- Anti-pad bulges on the photo, local and irregular (photo quirks; the standard round anti-pad stays by the user's
  symmetric-shapes rule; ok): EXTRA (368.7, 328.4) 47.5 = a ragged extension SE of VW020's anti-pad (`x368.png`,
  damage-like); (1287.7, 37.5) 74.7 thick 2.9 = H2 NNW r 42.8 vs ~40.8; (222.4, 79.5) 33.6 thick 3.0 = H1 E r 42.9 vs
  ~40.5; (924.8, 375.0) 30.4 = VCE030 NW r 13.6-14.5 vs ~11.8; (570.1, 139.4) 15.9 + (565.4, 144.2) 11.6 = VCW013 SE
  r 15.0 vs ~12.2. MISSING (182.7, 35.3) 40.4 thick 2.0 = H1's north side r 39.5-39.7 (the photo's H1 anti-pad sits
  ~0.5 lower); (1285.2, 354.3) 20.4 thick 1.6 = H3's NW side 1.2 smaller. All thin crescents (1.5-3 mil).
- Sides: EXTRA (558.3, 17.4) 33.6, (483.9, 447.0) 44.2, (162.3, 447.5) 37.5 (section 1: photo edge wobble / tilt).
- Everything else is below ~20 mil^2 and 1.4-2.5 thick (edge noise, the arcs' +-1.2 wobble at theta 152-170).

**6. Points from the drafting**: TH1 (D1), VW011 (W2), the triangles (W1), min_width (D2); VW032's SW spoke ok (2).

**The two dead-end slots** (filled on purpose; `slot_top.png`, `slot_bottom.png`): the build fills both cleanly. Top
slot: one continuous fill from the top side down to y ~259.6, round H13's anti-pad, no slivers or stray edges; VW011's W
gap piece sits as a closed lens in the filled copper. Bottom slot: filled from its round end (y ~345.5) to the bottom
side, the narrowest part 12 wide at the bottom between H12's anti-pad and VW032's merged W-S gap piece. **What would
change if kept**: ~5800 mil^2 less copper as two notches from the sides; VW011's W gap piece and VW032's W-S gap merge
into them (as on the photo); VW009's and VW031's copper end at the slot edges; VW011's necks beside the top slot (photo
1.5-2.5 N / 2.4-3.1 S) become its west joins and need a min_width below them (D2); with W2's bridge VW011 joins through
its NE and SE spokes anyway. No other join changes (both slots are dead ends).
