# Step 5, B.Cu middle east (box x 900-1100, y 0-472): independent review 1 (reviewer `rbe`)

Checked against the B.Cu photo with the shared build only (`view.py --overlay auto`, `items.py`, `measure.py cut / edges`,
`trackcheck.py`). Units mil, design = raw - 0.1 for widths, raw + 0.1 for gaps. "off" = photo centreline minus drawn
centreline, across the trace. All cuts `measure.py C cut B.Cu X Y --angle A --len 3.5-12` unless said otherwise
(about 470 cuts in all).

## Summary

| class | count |
|---|---|
| wrong | 2 (both track ends on a via ring: W1 CP_RST at VE003, W2 DBGEN at VCE027) |
| doubtful | 0 |
| ok | everything else in the box (list below), incl. the 11 USB0_DM / DP clearance items and all the "track or zone" items of the brief |

`trackcheck.py C B.Cu --box 900 0 1100 472`: 24 groups joined, 0 EXTRA JOIN, 0 loose; open only `eastg34` (U6.1, VE005: the
U6 pour), `eastg43` (VCE016: the big pour west of VCE021); `eastg61` not drawn yet (VE037 / J1.6 / J1.8: the pour east of
J1). All three are pours on the photo (zones step, list at the end) -- the photo supports the result.

## Findings

### W1 -- wrong: TBE016 (CP_RST) runs along the rim of VE003's ring onto bare laminate

- Place: (1075.7-1083, 85.5-87), B.Cu.
- Drawing: U6.7 (1105.3, 86.96) -> (1077.2, 86.96) -> VE003 (1077.2, 95.0). The horizontal axis lies 8.04 above VE003's
  centre, i.e. on the ring's rim (r 8.125), so for x 1075.7-1083 the upper half of the 3-mil track (top edge 85.46) lies
  outside the ring.
- Photo: the trace merges into the ring's upper-right; it does not continue along the ring top. Copper top edge
  (`measure.py C edges B.Cu X 80 X 92`): x 1077.2 -> 86.78, x 1080 -> 87.17, x 1082 -> 87.01 (= the ring rim). So the
  drawn copper overhangs bare laminate by 1.3-1.7 mil over ~8 mil. The free run itself is right: centre y 86.98 / 86.44 /
  86.68 at x 1088 / 1090 / 1092 (mean ~86.9; drawn 86.96), raw 4.2-4.5 (short run, flared at both ends) -> thin.
- The flare between trace and ring: `cut ... 1084 88.2 --angle 45 --len 4` -> plateau centre (1084.12, 88.32), x+y
  1172.44, 4.19 raw wide.
- **Change (DRAFTING "Ends", round land passed far off centre):** TBE016 path `[U6.7, [1085.24, 86.96], VE003]` --
  the run stops at (1085.24, 86.96) and a 45-degree stub (x+y = 1172.2, dx = -8.04, dy = +8.04) joins VE003's centre
  (1077.2, 95.0). The stub lies on the photo's flare (0.17 from its measured centre).

### W2 -- wrong (small): TBE025 (DBGEN) runs along the top of VCE027's ring

- Place: (919.3-926, 336.5-338), B.Cu.
- Drawing: (941.01, 338.04) [in R3.2] -> (920.8, 338.04) -> VCE027 (920.8, 345.4). The axis is 7.36 above VCE027's centre;
  the track's top edge (336.54) runs above the ring's rim west of x ~926.
- Photo: the free run R3.2 -> ring is right (centre y 338.07 / 338.13 / 337.92 at x 930 / 932 / 934; narrowest 3.85 raw ->
  thin), but the trace merges into the ring at x ~926-928. Copper top edge (top of the plateau in cuts at angle 90,
  len 6): x 920 -> 337.33, 922 -> 337.36, 924 -> 337.69, 926 -> 337.67, 928 -> 336.93 (west of ~924 = the ring rim,
  337.3). Drawn copper 0.8-1.1 mil above the photo copper over ~7 mil.
- **Change:** TBE025 path `[[941.01, 338.04], [928.16, 338.04], VCE027]` -- a 45-degree stub (x+y = 1266.2,
  dx = -7.36, dy = +7.36) from (928.16, 338.04) to VCE027's centre (920.8, 345.4). Flare measured on that line:
  `cut ... 927 339.2 --angle 45 --len 4` -> centre (927.28, 339.48), x+y 1266.76, 4.83 raw; at (925.5, 340.7) copper
  >= 8 wide. The remaining overhang at the new corner is <= ~0.4 (noise).

(W2 is the same kind as W1 but half as large; if the orchestrator treats 0.8-1.1 mil as below the 1x threshold, W1 alone
matters.)

## The USB0_DM / DP pair and the 11 DRC clearance items -- ok (the photo's gap)

Both traces on their own centrelines; the drawn gaps are the photo's gaps (the original's tight spots, for step 8).

| section | DM centre (drawn) | DP centre (drawn) | photo gap raw (design) | drawn gap |
|---|---|---|---|---|
| long horizontals x 900-963 | y 189.89-190.15, 8 cuts (190.0) | y 197.68-197.87, 9 cuts (197.78) | 4.49-4.81 at 8 spots x 902-962 (`--dark`, len 6) -> 4.59-4.91, mean 4.74 | 4.78 |
| SE diagonals x 965-995 | x-y 775.87-776.85, 9 cuts, mean 776.29 (776.25) | x-y 765.46-766.50, 9 cuts, mean 765.98 (765.90) | 4.21-4.43 at 7 spots (`--dark --angle 135`) -> 4.31-4.53, mean 4.40 | 4.32 |
| end horizontals x 993-1004 | y 218.93-219.05 mid-run (219.01) | y 226.43-226.63 (226.53) | 4.49-4.97 at 4 spots -> 4.59-5.07 | 4.52 |

- Widths: DM raw 2.70-3.32, DP 2.82-3.34 -> thin (w 3) right.
- The diagonals on the photo run ~1.2 deg off 45 (x-y drifts +1.0 over the 34-mil run, both traces alike); the drawn
  45-degree lines sit on their means, max 0.42 off at the ends -- below the 0.5 rule, no change. Corners therefore lie
  0.35-0.6 along the horizontals from the photo's bends (within noise).
- End horizontals: the centre-to-centre distance is exactly the photo's (7.51 vs 7.52 drawn); the drawn gap is 0.2 below
  the photo's only because the photo traces read ~2.85 design there against the 3-mil class.
- Last bends: DM up into L3.7 x+y 1222.97 / 1223.01 / 1222.95 (drawn 1222.95); DP down into L3.6 (the rounded bend drawn
  as one 45 piece) x-y 776.94 / 777.26 (777.2), then the flare into the land -- ok.
- DM diagonal TBE005/4 west of the box (x 890-898): x-y 709.08-709.38 (709.6), within 0.4 -- ok.

## Track or zone, and class (the brief's list) -- all ok

- **XTAL1 junction (963.74, 54.14)**: trunk y 53.95-54.28 at 9 cuts x 903-960 (54.14), raw 2.53-3.13 thin. Stub up into
  C20.2 raw 3.99 / 5.04 / 5.53 (all flare), centre x 963.37-964.13 (963.74): thin, ok. Diagonal to X1.1 x-y 909.62 /
  909.38 (909.6). Note only (not a track matter): beside C20.1 the photo gap trunk-to-land is 3.6-4.5 raw (design
  3.7-4.6; `edges` at x 918-932: land edge 47.96-48.82, trunk edge 52.42-52.55) against 5.03 drawn, because C20.1 reads
  19.9 x 20.0 on the photo (`rect`, bottom edge 48.42) against its drawn 18.95 land; the trunk's centreline is right.
  A tight spot of the original for step 8 (DRC does not flag it as drawn).
- **C18.1 - VE011 (TBE014)**: on the photo C18.1 sits inside the U6 pour with relief gaps round it and three
  joins: a N spoke (~11 wide) and an E spoke (~9) into the pour, and a SW neck to VE011's ring. The SW neck is a
  land-to-via link (land corner to ring ~4 mil, all flare); narrowest 4.89 raw (4.79 design) at (1035.09, 166.79)
  (angle 45; 5.07-5.33 at 30 / 60 deg) -> thin track, as drawn; its centre lies on the drawn diagonal (x+y 1201.88 vs
  1201.7). The N / E spokes are pour (zones). VE011 is not joined to the pour directly (a laminate finger separates them).
- **VE011 - L3.8 (TBE013)**: narrowest 5.24 raw (5.14 design) at y 182.5; 5.9-6.0 at y 181-185.5, flaring at both ends
  -> thin, ok. Centre x 1022.95-1023.90 (1023.2), mean 1023.4.
- **VCE023 - R3.3 (TBE024)**: narrowest 5.84 raw (5.74 design) at x 932.5-933, all flare -> thin, ok; centre y
  321.51-321.68 (321.6).
- **VCE022 - R3.4 (TBE023)**: narrowest 4.26 raw at x 931; the neck slants (centre 305.24 -> 306.26 over x 930-932.5,
  mean ~305.8; drawn 305.67); the 45 stub inside the ring on the flare centre (x-y 621.2 = drawn) -- ok.
- **R3.5-R3.8 links (TBF019-021)** at x 963.88: centre 963.46-963.99 (15 cuts), narrowest raw 3.10 / 2.66 / 2.98 -> thin,
  ok. **R3.5 -> C10.1 (TBF022)**: y 305.79-306.02 (305.85), jog x-y 669.58 (669.58), y 307.66-307.85 (307.85),
  narrowest 2.89 raw -> thin, ok.
- **Row links**: GND C9.2-C8.2 (TBF032) narrowest 9.74 raw (9.64 design), centre 347.03-347.13 (347.06); C8.2-C6.2
  (TBF033) 9.69 raw, 347.04-347.10 (347.0) -> wide, ok. C10.2-VE027-C9.2 and the VDD row C10.1-VE023-C9.1-VE024-C8.1-
  VE025-C6.1: land and ring meet (junctions read 14.6-18.5 raw, centred within 0.4 of the tracks) -> w 9, ok.
- **VBUS VE031 -> J1.7 (TBE027, w 9)**: the free part (ring to land, ~6 mil) reads 9.66-10.06 raw (narrowest 9.56
  design) -> wide, ok. Its axis reads x-y 710.46-710.76 against 709.9 through the via centre (0.4-0.6 across) -- the
  axis passes within ~1 mil of the centre, so aiming at the centre is the "Ends" rule; ok.
- **VBUS L3.1 -> VE008 (TBF005, w 4.5)**, the part in the box: raw 4.50-4.86, 15 cuts (design mean ~4.5) -> its own
  width 4.5 is right; centre y 193.60-193.71 (193.65), diagonal x+y 1280.64-1280.88 (1280.86), x 1099.95-1100.23 (1100).

## Other tracks checked and found right (centre offsets all <= 0.45, widths thin unless said)

- TBD008/2 GND into C20.1: y 38.10-38.28 (38.14), 5 cuts. TBE001/4 end: x+y 954.45-954.75 (954.45).
- TBE003/3 XTAL2 into X1.3: y 128.67-129.01 (128.96), 5 cuts. TBE004 X1.3 -> C21.1: upper x 928.95-929.40 (929.15), diagonal
  x+y 1080.20-1080.96 (1080.8), lower x 925.02-925.80 (925.42); narrowest 3.26 raw -> thin.
- TBE012 C21.2 -> VE011: y 169.72-170.06 (169.9), 11 cuts.
- TBE018 / TBE019 L3.2 / L3.3 -> VE015 / VE017: horizontals 217.78-218.03 (217.95), 227.26-227.45 (227.45); diagonals
  x-y 864.68-864.90 (864.9), x+y 1309.54-1310.12 (1310.0); flare at the land / ring ends only.
- TBE020 VCE021 -> L3.5: y 262.54-262.79 (262.8), diagonal x+y 1259.49-1260.07 (1259.65), y 253.05 (252.84); bends rounded.
- TBE021/4 USB0_ID trunk: y 281.17-281.63 (281.5), 15 cuts x 903-1095. TBE022 L3.4 -> trunk: y 252.67-252.87 (252.84),
  x-y 830.79-831.09 (831.05), x 1090.05-1090.26 (1090.15).
- TCK: TBE007/5 x-y 541.42-541.58 (541.5); TBE007/6 y 368.22-368.40 (368.34), 6 cuts; TBE007/7 x-y 585.58-585.60 (585.5);
  TBE007/8 x 959.72-959.93 (960.05); TBE008 R3.1 link x 939.82-940.29 (939.98), narrowest 2.96 raw.
- TDI TBE011: x-y 533.58 / 533.66 (533.5), y 407.10-407.24 (407.2), 7 cuts, x+y 1400.78-1401.20 (1401.36).
- TDO TBE009/10-12: x-y 511.73-512.03 (511.85), 6 cuts; y 422.04-422.31 (422.15), 7 cuts; x-y 568.38-568.66 (568.74).
- TMS TBE010: diagonal x-y 490.08-490.28 (489.7; 0.27-0.41 across, the run aims at VCE035's centre, which the photo
  axis passes 0.35 off -- within the rule), y 442.00-442.19 (442.11).
- RESET_N TBE026 VE030 -> J1.5: narrowest 3.34 raw, x-y 661.44-661.94 (661.7) on the free part.
- I2C0_SDA TBE017: U6.2 -> VE002 y 85.89-86.38 (85.8; mean 86.04 over the free run, 0.24), x 1052.91-1053.28 (1053.1),
  7 cuts, x+y 1095.70-1095.98 (1095.9), y 31.84-32.01 (31.86), 5 cuts. I2C0_SCL TBF001 VE001 -> U6.6: short flared
  link 5.7-6.5 raw (all flare) -> thin; y 66.68-67.08 (66.8).
- VDD TBE015 U6.8 -> VE007 -> C18.2: x+y 1218.20-1218.64 above the via, 1219.10-1219.18 below (1218.7 through the centre;
  0.3 across each side) -- ok.
- Ends: every track ends in the land / ring the photo shows it entering (lands: inside on the trace axis; vias: centre).

## Completeness

Scanned the box at zoom 5-7 (two 220 x 240 overviews, tiles (950, 50), (1050, 160), the bottom strip) and every trace at
zoom 10-25. **No missing plain trace and no extra track.** X1.2 / X1.4 and U6.3-U6.5 have no copper leaving them
(no net), as drawn. The dark-brown areas under X1 and L3 are bare laminate (body shadow), not copper.

## Undrawn pours / areas (for the zones step)

1. **U6 GND pour** (x ~990-1090, y ~95-185): joins U6.1 (a ~12-wide neck below it at x ~1003-1015), VE005 (ring embedded),
   C18.1 (N spoke ~11 at x 1033-1044, E spoke ~9 at y 147-156; the SW neck to VE011 is TBE014); continues down between
   C18.1 and C18.2 into a lobe (x 1045-1090, y 165-185); C18.2 / VE007 (VDD) and VE003 (CP_RST) sit in clearance gaps.
   trackcheck `eastg34` (adds U6.1, VE005).
2. **GND pour west of VCE021** (x 900-985, y ~205-272; part of the big west pour): joins VCE016 (its E side) and VCE021
   (its W / NW side); VCE014 (VBUS) and VCE015 (USB_GND_CONN) in clearance rings. trackcheck `eastg43` (adds VCE016).
3. **GND pour east of J1** (x ~1036-1100+, y ~395-447): VE037 joined solid on its E side, J1.6, J1.8 (`eastg61`).
4. **GND T-shaped piece below C10.2** (x ~968-1010, y ~356-405; a ~10-wide neck from C10.2's bottom, a cross-bar and a stem
   to y ~404): dead-end pour of C10.2 only.
5. The **row fills** of C10-C6 / VE023-VE027 (VDD y ~300-315, GND y ~338-356) beyond the w-9 row tracks.
6. The big west pour's piece at (900-925, 432-450) (near VCE035, x < 930).
