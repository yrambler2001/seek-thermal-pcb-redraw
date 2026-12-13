# Board B, step 5, B.Cu review: box x 900-1100, y 0-473 (reviewer rbe)

Independent review of the drawn B.Cu tracks in the box (X1 / C20 / C21, L3's links, J1's links, R3's links, the
USB0_DM / DP pair and USB0_ID, U6 and its pour's links: C18 / VE002-VE007 / VE011). Frozen build `rv5b`; photos and
drawing only (`view.py`, `items.py`, `measure.py`, `trackcheck.py`). Units mil; B.Cu design width = raw + 0.2, design gap
= raw - 0.2. "Offset" = photo centreline minus drawn centreline, perpendicular to the run.

## Result

- **wrong: 0**
- **doubtful: 0**
- **ok: everything checked** (35 tracks / ~95 segments in or crossing the box, about 450 cuts). Three small notes below
  the 1x threshold (N1-N3) and the answers to the four points of the brief (P1-P4).
- trackcheck (box): 24 groups joined, 2 open, 1 not drawn yet, **0 EXTRA JOIN, 0 loose**; the open / not-drawn groups are
  all joined on the photo by pours left for step 6 (below).
- Clearance: the USB0 pair's DRC items are the original's own gap (photo 4.30-4.65 design, drawn 4.42-4.54).

## Points of the brief

**P1. I2C0_SDA at the top edge (x 1062-1130, y ~25): ok.** The trace's lower edge is a straight line at y 26.89 (`edgeline
B.Cu 1064 27 1128 27 --angle 90`: 16 points, rms 0.11, direction 0.04 deg). The full-width part (x 1111-1129) reads
4.03-4.27 raw centred y 24.80-24.91; westward the width falls gradually (1105: 3.50, 1093-1099: 3.3, 1063-1088: 2.15-2.66)
while the lower edge stays put: the top edge is ground away (edge grinding), not a design neck (a neck would be a step,
not a gradient). Lower edge - half the thin raw width (26.89 - 2.06) = 24.83; drawn 24.78 (0.05). The diagonal (x+y
1087.04) reads 1087.08 in its clean middle (cut at (1056.1, 31.0)). Thin class right.

**P2. The USB0 pair's jogs at L3 (x ~1009-1018, y 206-226): ok.**
- DM (TBE005/6-8): flat drawn y 210.2 (x 1011.42-1014); vertical cuts x 1012 / 1013 centre 210.08 / 210.33 (x 1010-1014:
  208.78-210.33 across the V's bottom); the first diagonal x-y 801.22 drawn, photo 801.22 / 801.31 (cuts at x 1010 / 1011).
  The photo's V reads ~6 tall in vertical cuts at its bottom (sharp jog, both edges ~0.7 beyond the drawn 4.33 flat):
  bend flare, not a centreline difference.
- DP (TBE006/4-6): flat drawn y 220.4 (x 1009.2-1012.2); photo x 1010 / 1011 / 1012: 220.13 / 220.30 / 220.66, width
  3.88-3.90 raw (true width on the flat); first diagonal x-y 788.80 drawn, photo 788.76-789.25 (x 1006-1009); second
  diagonal x-y 791.80 drawn, photo 791.75-791.96 (x 1014-1016).
- The jogs' corners sit where the photo bends (within ~0.2).

**P3. The GND band y ~317-322 (x ~983-1119): the photo shows a pour strip with thermal spokes, not a plain thin trace.
Leaving it undrawn is right (ok).** Evidence:
- Band: axis y 319.36-319.54 over x 990-1116, width 3.20-4.23 raw, median ~3.6 (`cut B.Cu --at 990..1116,319.5 --angle 90
  --len 6`, 9 cuts). B.Cu's thin traces read 4.11 +- 0.28 raw; this band is ~0.5 narrower, the same as the N1 pour strip
  (measured here at x 186: 3.54-4.16 raw).
- Spokes: one per GND item of the C6-C10 row, centred on it, all one width 5.6-5.9 raw: x 999.2 (C10.2 at 999.99), 1016.7
  (VE029 1016.6), 1034.7 (C9.2 1034.75), 1070.1 (C8.2 1070.26), 1105.7 (C6.2 1105.85) (`cut ... y 327 --angle 0`). The
  pockets between band and lands are ~10 tall (relief gap).
- The same row has a GND lobe below it (x ~976-1031, y ~358-399, dead-end tail between J1.1 and J1.3) joined to C10.2 and
  VE029 by spokes of the same width (x 999.1 / 1016.7, 5.85-6.22 raw at y 353 / 356): the band (N side) and the lobe (S
  side) are one thermal-relief pour pattern around the row's GND items.
- C21.2 shows the same signature (band A's strip x 950.8, 3.6-4.0 raw, with C21.2's W spoke 5.8-5.9 raw at y 163.2).
- The band joins nothing that TBF028 (the wide GND row) does not already join: no connectivity depends on it.
- Ends: rounded, west end x ~983.5 (~6 from R3.6 / R3.7's east edge 977.3: pour clearance to the VDD lands), east end x
  ~1119 (free).

**P4. The R3 chain's axis x ~970.9: ok.** Horizontal cuts between the lands (y 305.5-308.5, 321.3-324.2, 337-340):
centres 970.67-971.07 (the six clean ones 970.80-970.94), widths 3.64-4.24 raw (thin). Drawn x 970.9, 0.5 left of the
lands' centres (971.435): as the photo.

## Clearance (DRC items in the box)

(925.7, 0.0) group: USB0_DM / DP, 9 items x 874-1011, drawn gaps 4.42-4.54. Photo gaps (`cut ... --dark`):
- horizontal pair, x 920 / 935 / 950 / 965 / 980 / 990 at y 201.6: 4.76 / 4.64 / 4.57 / 4.84 / 4.59 / 4.75 raw = **4.37-4.64
  design** (gap centre y 201.53-201.70; drawn centrelines 197.15 / 206.02, mid 201.59);
- west diagonals (x 892-911): 4.50-4.70 raw = 4.30-4.50 design (gap centre x-y 711.95-712.14; drawn mid 712.13);
- east diagonals (x 1001-1007): 4.61-4.85 raw = 4.41-4.65 design (gap centre x-y 794.99-795.18; drawn mid 795.01).
The drawn gap is the photo's gap within noise; both centrelines sit on the photo (below). **ok** (the original's own gap,
for step 8).

## Ends and joins

`trackcheck.py B B.Cu --work rv5b --box 900 0 1100 473`:
- `open: eastg41 [L3.5, VCE016] + (no copper drawn: VCE015)`: on the photo VCE015 joins the J2-area GND pour (x ~920-975,
  y ~220-265) by a neck on its east side; VCE016 sits in the same pour. Pour (step 6). Supported.
- `open: eastg42 [U6.1, VE005] + [C18.1, C21.2, L3.8, VE011]`: the U6 GND pour (below) joins U6.1 / VE005 (spokes S) and
  C18.1 (spokes N, E). Pour (step 6). Supported.
- `not drawn yet: eastg63 (3)`: located by sub-boxes at VE035 / J1.6 (and J1.8): the GND pour x ~1050-1178, y ~398-445.
  Pour (step 6). Supported.
- 0 EXTRA JOIN, 0 loose.

Every drawn end lies in the pad / via the photo shows the trace entering; branch ends lie on their trunk's centreline
(TBE001/5 on TBE002 x 971.125; TBE008 on TBE007 y 274.5; TBE011 on TBE010 y 361.39). Ends off a land's centre follow the
"Ends" rule: TBE003 into X1.3 at y 121.89 (axis 2.5 off the centre), TBF023 into R3.5 at y 300.63, TBE021 into C18.1 at
(1052.4, 148.5) (the nearest axis point to the centre), TBE024 into U6.6 at y 59.6, TBE013 into VCE023's ring at y 314.836.

## Notes (ok, below the 1x threshold; no change needed)

- **N1. TCK_SWCLK jog TBE010/4-6 (906.95-911.99, 287.5-298.75).** The photo's bend from the horizontal (y 287.5) into the
  vertical (x 912.0) is a short slanted piece (~15 deg off vertical) between y ~290 and ~302: centres (horizontal cuts)
  y 290.5 / 292 / 293.5 / 295 / 296.5 / 298 / 299.5 / 301 / 302.5 -> x 909.04 / 909.63 / 910.17 / 910.53 / 910.95 / 911.24
  / 911.64 / 911.81 / 911.97. The drawn 45-deg steps (vertical x 910.2 for y 290.76-296.96, step to 911.99) lie within
  (perpendicular distance) 0.64 / 0.57 / 0.03 / 0.33 / 0.75 / 0.00 / 0.35 / 0.18 / 0.02 of those points: "curves become
  45-degree steps", as drawn. Other 0 / 45 / 90 step placements (vertical at x 909.9-910.1) do no better (max 0.85-0.86),
  so no change; only a ~15-deg segment would fit closer, and the slant is too short to call it a clear off-45 design.
- **N2. VCE021-R3.4 (TBE014) and VCE026-R3.2 (TBE012): whole-length flare links**, narrowest (`width ... --len 10`, own
  direction) 6.51 / 6.41 raw = 6.71 / 6.61 design -> thin (right). Their photo centre in the short neck is pulled toward
  the via (TBE014: y 298.2-298.7 at x 939-941, drawn 299.09; TBE012: y 331.5-331.6 at x 939-940, drawn 330.58): the flare
  of a sloped neck, the link is ~6.5 mil between ring and land; the drawn path joins the same ring and land with the right
  class (teardrops added later). VCE023-R3.3 (TBE013): narrowest 5.75 raw (5.95 design, thin), centre y 314.92-314.99 vs
  drawn 314.84.
- **N3. TDI first diagonal TBE016/1 (931.7, 384.9)-(950.7, 403.9):** photo x-y 547.32-547.52 at 5 cuts (x 940-948), drawn
  546.80: 0.41 perpendicular, below the 0.5 threshold.

## Checked and found right (track by track, in-box parts)

Width classes: design = raw + 0.2. "cuts" = perpendicular `cut` profiles (len 6-9) unless stated.

| Track | Net | Drawn | Photo (centreline, width raw) | Cuts |
|---|---|---|---|---|
| TBD008 VCE001-C20.1, y 30.3 | GND | thin | y 30.26-30.61; 4.01-4.74 | 5 |
| TBE001/3-5 XTAL1 x 900.5 / diag / y 47.23 | XTAL1 | thin | offsets <= 0.30 (17 cuts); 3.91-4.40 | 17 |
| TBE002 C20.2 stub x 971.125, diag x-y 923.1, X1.1 stub | XTAL1 | thin | x 970.84-971.07; diag -0.11 / +0.36; 3.89-4.84 | 7 |
| TBE003 y 114.64 / diag x-y 787.34 / y 121.89 | XTAL2 | thin | y 114.35-114.53; diag +0.21 / -0.13; y 121.78-122.11; 3.86-4.67 (flare 5.7-8.8 at X1.3) | 12 |
| TBE004 x 936.665 / diag x+y 1081.13 / x 932.425 | XTAL2 | thin | x 936.46-936.66; diag +0.21 / -0.13; x 932.16-932.54; 4.2-5.0 | 8 |
| TBE005/4-8 DM diag x-y 718.32, y 197.15, diag x-y 801.22, jog | USB0_DM | thin | offsets <= 0.17 on 18 cuts (0.35 at the jog); 3.92-4.53; jog see P2 | 26 |
| TBE006/2-6 DP diag x-y 705.95, y 206.02, diag x-y 788.8, jog | USB0_DP | thin | offsets <= 0.18 on 19 cuts; 3.78-4.50; jog see P2 | 28 |
| TBE007/3-4 USB0_ID diag, y 274.5 (x 905-1102) | USB0_ID | thin | y 274.24-274.53 (26 cuts, mean 274.38); 3.95-4.43 | 28 |
| TBE008 L3.4-VE023 branch | USB0_ID | thin | offsets <= 0.21; 4.03-4.42 | 5 |
| TBE009/11-16 TDO y 374.97 / x 914.96 / diags / y 414.68 | TDO_SWO | thin | offsets <= 0.33 (0.54 where the flare into J1.4 starts); last diag x-y 582.67-582.98 (drawn 583.05); 3.92-4.61 | 26 |
| TBE010/3-11 TCK y 287.51 / jog / x 911.99 / y 361.39 / x 967.24 | TCK_SWCLK | thin | x 911.92-912.15 (911.68 at the jog's end); y 361.38-361.47; x 966.75-966.97 (7-mil stub); 3.76-4.69; jog N1 | 36 |
| TBE011 R3.1 stub x 947.105 | TCK_SWCLK | thin | x 947.11-947.17; 4.26-4.35 | 5 |
| TBE012 / 013 / 014 R3 west links | DBGEN / RESET_N / TMS | thin | see N2 | 28 |
| TBE015 TMS diag x-y 499.2 / y 434.19 | TMS_SWDIO | thin | x-y 499.23-499.41; y 433.84-433.99; 3.97-4.78 | 14 |
| TBE016 TDI diag / y 403.9 / diag x+y 1401.43 | TDI | thin | N3; y 403.54-404.08 (403.54 next to the bend); x+y 1400.93-1401.07 (then one-sided flare into J1.3); 4.05-4.66 | 19 |
| TBE017 VCE016-L3.5 y 245.598 | GND | thin | y 245.48-245.77; 3.95-4.52; one-sided flare toward VCE016 (top edge straight 243.4) | 13 |
| TBE018 U6.1-VE005 y 99.2 | GND | wide | y 98.98-99.19; 9.32-9.98 (9.5-10.2 design) | 3 |
| TBE019 VE011-C21.2 y 163.4 | GND | thin | y 163.10-163.30; 4.13-4.59 (a distinct trace, dark gaps above / below) | 10 |
| TBE020 VE011-L3.8 x 1030 | GND | thin | narrowest 5.43-5.55 (5.6-5.75 design, whole flare); centre x 1030.5-1030.7 | 8 |
| TBE021 VE011-C18.1 diag x+y 1200.9 | GND | mid | narrowest 7.29-7.33 (7.49-7.53 design) at x+y 1200.91-1201.01 | 9 |
| TBE022/2-4 SDA y 24.78 / diag / x 1049.9 | I2C0_SDA | thin | P1; vertical x 1050.02-1050.16 (1050.4 at the bend); 3.74-4.48 | 21 |
| TBE023 U6.2-VE003 y 79.513 / diag | I2C0_SDA | thin | y 79.37-79.49; diag +0.03; 4.03-4.47 | 5 |
| TBE024 VE002-U6.6 y 59.6 | I2C0_SCL | thin | y 59.50-59.65; 3.75-4.18 | 5 |
| TBE026 U6.7-VE006 y 79.513 / diag x+y 1166.18 / x 1077.8 | CP_RST | thin | offsets <= 0.22; x 1077.95-1078.26; 3.91-4.69 | 7 |
| TBE027 U6.8-VE007-C18.2 diag x+y 1219.1 | VDD | thin | x+y 1218.89-1219.25; 4.17-4.59 | 10 |
| TBE028 VE030-J1.5 diag x-y 681.3 | RESET_N | thin | x-y 680.30-681.44; narrowest 6.91 (7.1 design, whole flare, band edge: thin) | 6 |
| TBF001 L3.1 y 186.542 / diag x+y 1280.81 | VBUS | own 5.6 | y 186.30-186.49; x+y 1280.72-1280.89; 5.00-5.57 raw, mean ~5.35 (5.55 design) | 15 |
| TBF003 L3.2-VE015 | USB_DM_CONN | thin | offsets <= 0.24; 3.73-4.89 | 3 |
| TBF004 L3.3-VE017 | USB_DP_CONN | thin | offsets <= 0.29; 3.71-4.56 | 3 |
| TBF019 VE032 end (x 1096-1100) | VBUS | mid | inside VE032's ring | - |
| TBF022 R3.5-R3.8 chain x 970.9 | VDD | thin | P4 | 9 |
| TBF023 R3.5-C10.1 y 300.63 | VDD | thin | y 300.60-300.92; 3.89-4.37 | 8 |
| TBF024 VDD row y 300.8 (C10.1-C6.1) | VDD | wide | necks between lands / vias 12.1-13.4 (flare, wide); centres 300.68-301.07 | 6 |
| TBF028 GND row y 340 (C10.2-C6.2) | GND | wide | free runs 8.99-9.26 (9.2-9.5 design), y 339.4-340.2; necks 11.2-13.4 | 10 |

Corners: every corner sits on the photo's bend within ~0.3 (the diagonals' x+y / x-y above against the horizontals' /
verticals' y / x), except the TCK jog (N1). All segments in the box are exactly 0 / 45 / 90 deg, as the photo shows.

Completeness: the box was scanned in 220 x 120 tiles at zoom 6 and every area with traces again at zoom 8-20. No plain
trace is missing and no drawn track lies on bare laminate. Pads with no net have no trace on the photo either (U6.3 /
U6.4 / U6.5, X1.2 / X1.4); VCE013 (VBUS) and VCE014 (USB_GND_CONN) have bare rings on B.Cu, as drawn.

## Undrawn pours / areas in the box (for step 6)

1. **C6-C10 row GND pour, north strip** (P3): axis y 319.45, x ~983.5-1119, ~3.6 raw; spokes S to C10.2 (x 999.2), VE029
   (1016.7), C9.2 (1034.7), C8.2 (1070.1), C6.2 (1105.7), 5.6-5.9 raw; relief pockets ~10 tall.
2. **C6-C10 row GND pour, south lobe**: x ~976-1031, y ~358-399 (tail down between J1.1 and J1.3 to y ~399); spokes N to
   C10.2 (x 999.1) and VE029 (x 1016.7), 5.85-6.22 raw.
3. **U6 GND pour**: x ~990-1100, y ~105-172: joins U6.1 (spoke S, x ~1020-1028), VE005 (spoke S), C18.1 (spokes N, E);
   clearance around C18.2 / VE007 (VDD), VE006 (CP_RST); reaches down east of VE011 to y ~172 (x ~1043-1100). Carries
   eastg42's join (U6.1 / VE005 to C18.1 / VE011 / C21.2 / L3.8).
4. **Band A (GND)**: band y ~176-191 from west of x 900 to L3.8's west side (x ~1018); the strip x ~950.8 (y ~150-178,
   3.6-4.0 raw, rounded dead end at y ~150); C21.2's W spoke (y 163.2, 5.8-5.9 raw) and S spoke (x ~971.6, ~6.3 raw);
   clearance ring around C21.1 / the XTAL2 trace and VCE007 (USB0_VDDA3V3); continues west of the box.
5. **J2-area GND pour**: x ~920-975, y ~220-265: joins VCE015 (neck on its east side) and VCE016 (solid); eastg41.
6. **L3.5's dead-end band**: y ~255-266, x ~977-1085, joined to L3.5's bottom (x ~1020-1040).
7. **J1 GND pour**: x ~1050-1178, y ~398-445: VE035, J1.6, J1.8 (eastg63).
8. **Far-west GND pour lobe** at the box's SW corner: x ~895-928, y ~430-441 (clear of the TMS trace).
