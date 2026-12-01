# Board B, step 6c: B.Cu pours review, box x 900-1080, y 0-473 (reviewer rbe1)

Independent review of the drawn B.Cu pours (frozen build `rbx`) against the B.Cu photo. Photos and drawing only
(view / items / trackcheck / zonecheck on `rbx`, measure on the photo). All gaps / widths below are raw readings with
the design value (B.Cu: width = raw + 0.2, gap = raw - 0.2) in brackets. Crops: `work/B/views/rbe1/` (each spot as
`*_photo.png` = bare photo and `*_fill.png` = drawn fill): `d_*` pour D, `dw_*` pour D west, `tbe017_*`, `l35_*`,
`ve011_*`, `ve011z_*` (zoom 16), `u6_*`, `x1_*`, `crow_*` (C row / band y 316-322), `bot_*` (bottom strip, VE035),
`top_fill.png`, `zc.png` (zonecheck picture).

Summary: **2 wrong** (L3.5 and L3.8 drawn solid; the photo has each in a pocket with one spoke), **4 doubtful**,
the rest ok; **2 pour_gap marks** (TBE017, TBE019). No new pocket without a cause.

## 1. Completeness / joins

- `trackcheck B B.Cu --work rbx --box 900 0 1080 473`: **25 groups joined, 0 open, 0 extra joins, 0 loose** (ok).
- Pour D (g41): VCE015 E spoke 5.68 (5.88) at x 926 (ok, standard 5.91); **VCE016 is a relief, not solid** (the survey's
  "solid" is wrong): the photo has dark lobes NW, SW, NE and SE of it, a N spoke 5.70 (5.90) at y 237 and a W spoke; no
  S / E spoke (E is TBE017). Drawn W / N relief = photo (ok). Its E flare 15 mil^2 MISSING at (974.5, 250): known.
- U6 pour (g42): C18.1 N spoke 5.83 (6.03), E spoke 5.62 (5.82); C18.1's pocket S edge 162.8 raw at x 1062 vs drawn
  162.6 (ok). U6.1's S neck and its pocket, VE005's strip S to C18.1: drawn as the photo (ok). **VE011: closed relief
  r 18.75 (gap 11.0, no spokes; joined by TBE019 / TBE020 / TBE021)** = photo (the dark above it at x 1022 starts at
  146.7 raw vs the drawn circle 146.44): ok. C21.2 W / S spokes and band A: as the photo (ok).
- C row (g35): C10.2 N spoke 5.82 (6.02), VE029 N spoke 5.86 (6.06); C10.2 S, VE029 S, C9.2 N, C8.2 N drawn as the photo
  (the relief_spokes_cross tool fix works here); C10.2's W pocket bare to R3.7 / R3.8 (dark 976-990.8 at y 336-340): ok.
- **W1 (wrong) L3.5 drawn solid; the photo has it in a pocket with one S spoke.** Photo (crops `l35_*`, `tbe017_*`):
  bare laminate all round L3.5 except TBE017 (W) and a neck S into the dead-end band y 258-265: neck x 1027.3-1033.7 at
  y 256 = 6.34 (6.54), centre x 1030.5 (`cut --angle 0` at (1031, 256)); bar 241.8-249.6 at x 1022, tab to 253.5 at
  x 1038 (the drawn pad polygon fits); below the bar the band starts at 258.3 (gap 8.7 raw = 8.5), below the tab at
  260.8 (gap 7.3 = 7.1); W of the land the dark steps down at x ~1010 (gap ~8); between L3.5 and L3.4 and up to L3.6
  all bare (dark 50+ wide at y 238). The drawn solid join fills x 1042-1051 between L3.5 / L3.4, y 237.6-241.8
  between L3.6 / L3.5 and the lobes below (most of zonecheck's EXTRA 643 mil^2 at (1026.8, 243.8) and 360 at
  (1006.2, 252.4), with W2 below). **Suggested change:** L3.5 join `join: spokes, spokes: [S], gap: 7.87, spoke_w:
  5.91` (6.5 would match the photo's 6.54). Not the standard 9.84: it would cut the dead-end band under the tab to
  ~1.8 (263.5-265.3, below `min_width` 2.0) and lose the band's E tail (x ~1036-1088, the photo has it, 4.6-5.8 raw
  wide). With 7.87: W edge 1010.3 (photo step ~1010), S under the tab 261.6 (photo 261.0), under the bar 257.2 (photo
  258.4: ~11 mil^2 more copper), E a 1.5 sliver to L3.4's clearance (1049.6-1051.1: below min_width, should vanish).
  Fixer: if the build makes the pocket round the pad's bounding box instead of its polygon, the S edge under the bar
  would come out at 261.6 (3.2 below the photo's, ~75 mil^2 less band): check with zonecheck.
- **W2 (wrong) L3.8 drawn solid; the photo has it in a pocket with one W spoke** (band A) plus TBE020 from VE011 (N).
  Photo (crops `ve011_*`, `ve011z_*`): W spoke = band A at x 1015 y 183.4-189.6 = 6.24 (6.44), centre 186.5 = the
  pad's y; bare E of L3.8 to L3.1 (dark 1041.7-1059.0 at y 183 / 186 / 188 = 17.3 raw), bare below to L3.7 (dark
  190.4-202.6 at x 1024), the NW lobe x 1009.7-1027.9 at y 176-180 (18.2 dark) and the E lobe. L3.8's bar reads 7.8
  tall (182.6-190.4 at x 1024). Drawn solid: zonecheck EXTRA 398 mil^2 at (1038.3, 188.6) and part of 264 at
  (1007.6, 173.2). **Suggested change:** L3.8 join `join: spokes, spokes: [W], gap: 9.84, spoke_w: 5.91` (the
  standard): N edge 172.8 meets TBE019's channel (172.4), W edge 1008.4 (photo 1009.7 raw: ~12 mil^2 more bare),
  E 1051.5 meets L3.1's clearance (1051.1), S 202.3 bare to L3.7. (With 7.87 a 2.3-thick sliver would stay at
  x 1010-1028, y 172.4-174.7, above min_width.)

## 2. Edges

- Sides in the box: only the **bottom** has pour (ZBC01's E end): `edgeline --thr 155` at x 903 / 909 / 915 / 921:
  440.91 / 440.70 / 440.71 / 440.67 (mean 440.75 vs 440.49: +0.26, ok). At x 1062-1080 the edge read (439.1-443.4)
  is J1.6's land, not pour. No pour reaches the top side in this box; no corner arc in the box.
- Tracks: pour D's top along the USB0_DP band (y ~206): gap 7.98 / 8.12 / 8.08 raw (7.8-7.9) at x 950 / 935 / 965 vs
  the rule 7.0 -> see D1. The C-row band's top (VDD lands) and bottom (pockets): band 3.48 / 3.90 / 3.65 / 3.77 raw
  (3.68-4.10) at x 990 / 1025 / 1052 / 1076 vs drawn 4.0 (ok); EXTRA 13.5 at (1052.4, 317.2) = VE025's via clearance
  8.27 puts the band's top 0.9 above the land line (ok, rule, < 20).
- Lands: J1.1 / J1.3 branch: see D2 / ok list. Vias: VCE014's clearance and VE025: as the rules. Balls / holes: none
  in the box.
- Free edges: none drawn in this box except the rule edges; pour D's band W end at x ~978 is VCE016's relief arc
  (= photo).

## 3. Thin necks / strips

- Strip x 950.8: 3.79 (3.99) at y 155, 3.53 (3.73) at y 175 vs the drawn 3.88 (ok). Its top on the photo ends at
  150.6 (raw edge, x 951.7); the drawn strip goes on into a flared top to y ~137.8 (EXTRA 96 mil^2 at (953.6, 145)):
  K_XTAL, listed pocket without a cause (no track, no via) -> stays filled, as the user's 2a.
- C-row band y 316-322: above (3.7-4.1). L3.5's S neck: W1. TBE020's neck (VE011 -> L3.8) reads 5.54-6.3 raw vs the
  drawn 4.33 thin track (MISSING 8.9 at (1034.8, 178.8)): a step-5 track, < 20, not a pour item.

## 4. zonecheck (box x 900-1080, `zc.png`): every blob > ~20 mil^2

| blob (mil^2) | why |
|---|---|
| EXTRA (1026.8, 243.8) 643 | K_TBE017: above TBE017 + between L3.6 / L3.5 / L3.4 + under the tab -> W1 + pour_gap TBE017 |
| EXTRA (1038.3, 188.6) 398 | K_VE011: L3.8's pocket (E / S / NW) -> W2 |
| EXTRA (1006.2, 252.4) 360 | K_TBE017: the channel below TBE017 and L3.5's pocket W part -> pour_gap TBE017 + W1 |
| EXTRA (1007.6, 173.2) 264 | K_VE011: the channel below TBE019 (x 990-1010) + L3.8's NW pocket -> pour_gap TBE019 + W2 |
| EXTRA (1001.5, 157.6) 157 | K_VE011: the channel above TBE019 -> pour_gap TBE019 |
| EXTRA (917.6, 142.4) 99 | the X1 stub (known) |
| EXTRA (953.6, 145.0) 96 | K_XTAL, strip x 950.8's top: listed, stays filled |
| EXTRA (994.6, 140.7) 61, (996.8, 111.0) 48 | K_XTAL E of X1.2 / W of U6.1 (5-mil strip of X1.2's gap): listed, no track / via, stays filled |
| EXTRA (971.7, 23.6) 45, (1069.1, 23.9) 44 | not pours: C20.2's land top / R10.1's track at the top board edge -> D3 |
| EXTRA (958.7, 215.8) 45, (930.8, 216.0) 14 | pour D's top 0.8-0.9 closer to the USB0_DP band than the photo -> D1 |
| EXTRA (983.7, 372.9) 34 | J1.1's NE corner -> D2 |
| EXTRA (1067.4, 172.5) 31 | the blob over L3.1 (known) |
| EXTRA (996.1, 390.1) 20, (987.5, 392.2) 19 | the dead-end branch between J1.1 / J1.3: photo 7.98 / 8.91 wide (design) at y 386 / 380 vs drawn 9.5 (land gaps 8.2 / 8.9 vs 7.87): rule spread, ok |
| EXTRA (1050.6, 164.7) 16; MISSING (974.5, 249.9) 15 | TBE021's SE channel tip (see marks); VCE016's flare (known) |

All other blobs are < 15 mil^2 (land / teardrop corners, 1-mil edge noise).

## 5. pour_gap marking (K_TBE017, K_VE011) and pockets

- **TBE017** (VCE016 -> L3.5): channel below it 7.09 / 7.04 raw (6.89 / 6.84) at x 990 / 1000 (`cut --dark --angle
  90`); above it no pour at all (bare from the track up to VCE014's ring: 11.26 raw at x 990; to L3.6 / the USB0_DP
  track at x 1000-1018). Mark it (section "pour_gap marks"). The path needs two new points: the segment that starts at
  (967.8, 245.598) would cut VCE016's N spoke (4.2 from that point, the cut reaches 9.165), the stub inside VCE016
  cuts its N and W spokes, and the last segment ends at L3.5's centre and would cut its S spoke (W1).
- **TBE019** (VE011 -> C21.2): channel above 6.97 / 7.02 raw (6.77 / 6.82) at x 995 / 1005, below 6.93 / 6.76 raw
  (6.73 / 6.56): mark it. Its one segment ends at C21.2's centre: the round end (9.165) would cut 0.3 off C21.2's S and
  W spokes where they meet the land (detaching them): split it.
- **TBE020** (VE011 -> L3.8): no gap needed: after W2 it runs entirely through VE011's relief and L3.8's pocket (both
  bare on the photo).
- **TBE021** (VE011 -> C18.1): the photo has a channel on its SE side, 7.66 / 7.64 raw (7.46 / 7.44) at (1045, 156)
  / (1042, 159) (`--angle 45`), but VE011's relief and C18.1's pocket already make almost all of it: only 16 mil^2 left
  (EXTRA (1050.6, 164.7)). No mark (it would also need a split: its end in C18.1 lies 4.6 from C18.1's E spoke).
- **TBF028** (C10.2 - C6.2 row): the bare areas beside it are the pads' pockets (drawn as the photo): no mark.
- **VE011**: no ring change (its closed relief 11.0 matches). No own-net via in a pocket elsewhere in the box.
- **Channel ends**: none of the two channels shows its own round end on the photo (each runs into a relief / pocket);
  with the split points below the round ends lie inside VCE016's relief, L3.5's pocket, VE011's relief and C21.2's
  pocket: difference ~0.
- **Listed pockets in this box**: K_TBE017 and K_VE011 -> the two marks + W1 / W2; K_XTAL (953.6, 145) 96, (995,
  111-141) 61 + 48 -> no track / via: stay filled (confirmed); the X1 stub known. **No new pocket without a cause.**

## 6. The brief's points

- K_TBE017 / K_VE011: above (W1, W2, two marks). What stays: VE011's closed relief (as drawn); no via ring added.
- K_XTAL: stays filled (no track / via in it).
- VCE016 relief vs solid: **relief** (N + W spokes), as drawn.
- Strip x 950.8's top (953.6, 145): photo top 150.6; listed, stays filled (96 mil^2).
- C-row pockets / VE029 N + S spokes: as the photo (tool fix ok).
- VE014 S / VE018 N: outside this box.
- TBA024's test: outside this box (west reviewer).

## Doubtful

- **D1** pour D's top edge along the USB0_DP band (y ~206, x 930-980): photo gap 7.8-7.9 (raw 7.98-8.12 at x 935 /
  950 / 965) vs the track rule 7.0: EXTRA 45 + 14 mil^2, 0.8-0.9 thick. The rule's own spread (the survey's 7.4-8.0 raw
  group); no change suggested (one rule per object type): add to the known places.
- **D2** J1.1's NE corner (982, 374): photo gap 9.67 raw (9.47) at 45 deg vs 8.14 raw (7.94) at (979, 371): the land's
  rounded corner keeps more gap than KiCad's clearance (34 mil^2): a land-corner known-place type; no change.
- **D3** not pours: C20.2's land top reads 24.4 on the photo vs the pad's 22.09 (EXTRA 45 at (971.7, 23.6)), and the
  track near R10.1 at x 1069 reads only 2.2 wide (24.6-26.8) (EXTRA 44 at (1069.1, 23.9)): the top board edge (as J4's
  top); for the parts / tracks owners, not a B.Cu pour change.
- **D4** after W1 + the TBE017 mark: a small fill piece may stay at ~(1000-1014, 233-236.4), between VCE014's
  clearance, L3.6's clearance corner and TBE017's channel (up to ~3.4 thick, ~20 mil^2, bare on the photo). It should be
  an isolated island and vanish; the fixer checks zonecheck there.

## Checked and found right (ok)

trackcheck (25 joined, 0 extra / loose); pour D's west body, VCE015's E spoke, VCE016's N / W relief and the band's W
end at VCE016's relief arc; the U6 pour, C18.1's N / E spokes and S pocket, U6.1's neck / pocket, VE005's strip, VE011's
closed relief; C21.2's W / S spokes and band A; the strip x 950.8 width; the C-row band width, C10.2 / VE029 / C9.2 /
C8.2 spokes and pockets; the band y 358-368 and its branch (rule spread only); ZBC01's E end and the bottom side
(+0.26); the J1 area by VE035 at a look (that pour is reviewed in the next box, rbe2); the known places in the box (X1 stub
99, the blob over L3.1 31, VCE016's flare 15).

## pour_gap marks

- **TBE017**: path `[VCE016, [967.8, 245.598], [978.0, 245.598], [1010.3, 245.598], L3.5]`, `pour_gap: [null, null,
  7.0, null]` (G 7.0; photo below 6.89 / 6.84 design at x 990 / 1000, above bare to VCE014 / L3.6); joins kept by
  VCE016's N / W spokes, VCE015's E spoke and L3.5's S spoke (W1; L3.5 also through the track itself); removes the
  channel strips x 978-1010 above (y ~236-243) and below (y ~248-255), ~300 mil^2 of K_TBE017 (with W1 the rest).
- **TBE019**: path `[VE011, [984.0, 163.4], [971.795, 163.4]]`, `pour_gap: [7.0, null]` (G 7.0; photo above 6.77 /
  6.82, below 6.73 / 6.56 design at x 995 / 1005); joins kept by C21.2's W / S spokes (the round end at (984, 163.4) is
  12.8 from the S spoke) and VE011's TBE020 -> L3.8 (W spoke, W2) and TBE021 -> C18.1 (N / E spokes); removes the two
  channel strips x 990-1011, ~157 + ~140 mil^2 of K_VE011 (with W2 the rest).
