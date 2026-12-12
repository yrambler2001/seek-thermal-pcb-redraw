# Step 8 research q8cb: copper clearances and the board edge (board B)

Research only: no decision file, tool, README or build was changed. Shared build `out/B` (checkpoint C4b, 2026-12-01), its
DRC `work/B/drc.json` (117 items: 111 `clearance` against KiCad's default 5 mil = 0.127 mm, plus 3 dangling tracks, 2
isolated copper, 1 dangling via, which are q8lb's). All values in mil. **Design gap = raw photo gap - the layer's offset**
(F.Cu -0.2, so design = raw + 0.2; B.Cu +0.2, so design = raw - 0.2; In1-In4 0). Crops are in `work/B/views/q8cb/`, each a
pair `<name>_photo.png` (bare photo) and `<name>_drawn.png` (drawing filled over the photo), same box.

Method:
- **Drawn gaps**: arithmetic on the build's readback: every pair of different-net copper items on one layer closer than 7
  mil (pads, vias where they have a pad, tracks, fills, and teardrops, each teardrop given its track's net), with the two
  nearest points. Below 5.0 this gives exactly the DRC's 111 pairs. Zone (pour) gaps are made by the step-6 rules (>= 6.89)
  and are not part of this.
- **Photo gaps, outer layers**: `measure.py B cut LAYER X Y --angle A --len L` (dark and light profiles), batched at points
  I chose. On each tight parallel run the points sit on the gap's mid-line every 2-5 mil, with the cut across the run: 199
  cuts on the four USB pairs. 85 cuts on U3's 17 finger gaps (5 per gap, x 298.5-306.5). 373 cuts at the 121 other
  drawn outer-layer pairs below 6.3 (3 parallel cuts 0.75 apart, through the nearest points).
- **Photo gaps, inner layers** (grinding streaks): `measure.py edges` along 5 rays (-6, -3, 0, +3, +6 deg) from each via's
  centre through the gap. Each ray gives the pad edge, the gap and the neighbour's near and far edges, with dark streaks
  < 1.2 mil inside copper bridged; the median is taken. I also ran 5 parallel `cut`s per spot and 8-direction rays round
  five of the pads. At VCW007 I made 5 vertical `edges` profiles as a check.
- **Board edge**: drawn copper-to-outline distances from the readback per layer and outline piece. Photo copper edges and
  the photo's board end along the outward normal (`edges`, 3 lines 1.5 apart) at 30 spots on all six layers.

## 1. The 111 copper clearance errors

They fall into 40 places: 19 runs of the F.Cu USB pair, 4 B.Cu USB runs, U3's 17 finger gaps and 12 inner-layer spots.
"Centre dev" means the photo centreline minus the drawn centreline of each trace (the mean over the cuts; DM listed
first). "Photo w" is the traces' design width on the photo (the drawn width is 4.33, or 3.94 for the J1 pair).

### 1a. F.Cu USB pair J2 -> VE015 / VE017 (upper) and J2 -> J6 (lower): 68 items

| run | x / y | DRC items (drawn) | photo design: range (mean), cuts | raw | centre dev DM / DP | photo w DM / DP | cat. | crop |
|---|---|---|---|---|---|---|---|---|
| FU3 vertical, x 937.6 / 946.65 | y 155-169 | 5 (4.72-4.80) | 4.92-5.04 (4.97), 3 | 4.72-4.84 | +0.01 / -0.00 | 4.01 / 4.14 | a | c01b_usbF_J2top |
| FU4 diagonal NE, x+y 1089.65 / 1102.1 | (938-955, 134-152) | 3 (4.47-4.52) | 4.38-4.75 (4.59), 4 | 4.18-4.55 | -0.02 / +0.07 | 4.28 / 4.34 | a | c01b_usbF_J2top |
| FU5 horizontal, y 134.33 / 143.11 | x 959-1054 | 3 (4.45-4.49) | 4.39-5.03 (4.73), 23 | 4.19-4.83 | -0.00 / -0.04 | 4.03 / 4.00 | a | c01_usbF_upper |
| FU6 diagonal SE, x-y 923.55 / 911.19 | (1054-1078, 134-158) | 3 (4.41-4.45) | 4.40-4.68 (4.60), 5 | 4.20-4.48 | -0.02 / +0.03 | 4.18 / 4.18 | a | c01_usbF_upper |
| FU7 vertical, x 1078.2 / 1069.2 | y 158-205 | 3 (4.67-4.71) | 4.72-5.10 (4.91), 11 | 4.52-4.90 | -0.05 / -0.02 | 4.12 / 4.15 | a | c07_usbF_upper_east |
| FU8 diagonal SE, x-y 873.65 / 861.3 | (1069-1085, 204-220) | 3 (4.40-4.44) | 4.70-4.79 (4.75), 2 | 4.50-4.59 | -0.08 / +0.04 | 4.19 / 4.04 | a | c07_usbF_upper_east |
| FU9 horizontal into VE015 / VE017, y 211.6 / 220.35 | x 1085-1094 | 5 (4.42-4.50) | 4.80, 1 | 4.60 | +0.04 / +0.77 (VE017's flare) | -- | a | c07_usbF_upper_east |
| FL3 vertical, x 938.2 / 946.83 | y 220-273 | 5 (4.30-4.38) | 4.66-4.92 (4.80), 9 | 4.46-4.72 | -0.02 / +0.01 | **3.69** / 4.01 | a (drawn 0.50 under the photo mean: widths, not centres) | c02_usbF_J2exit |
| FL4 diagonal SE, x-y 664.97 / 677.43 | (943-993, 269-320) | 3 (4.48-4.52) | 4.69-5.04 (4.86), 13 | 4.49-4.84 | -0.02 / +0.04 | 4.00 / 4.03 | a | c02_usbF_J2exit, c03_usbF_mid |
| FL5 horizontal, y 324.82 / 316.0 | x 993-1032 | 3 (4.49-4.53) | 4.84-5.05 (4.92), 7 | 4.64-4.85 | +0.02 / +0.06 | 3.91 / 3.97 | a | c03_usbF_mid |
| FL6 diagonal SE, x-y 707.56 / 719.88 | (1035-1072, 316-360) | 3 (4.38-4.42) | 4.75-4.94 (4.85), 9 | 4.55-4.74 | -0.02 / +0.05 | 3.88 / 3.99 | a | c03_usbF_mid |
| FL7 vertical, x 1067.56 / 1076.46 | y 360-400 | 3 (4.57-4.61) | 4.63-4.94 (4.78), 7 | 4.43-4.74 | -0.01 / -0.00 | 4.19 / 4.07 | a | c03_usbF_mid |
| FL8 corner SE | (1073-1083, 400-410) | 3 (4.47-4.52) | 4.71, 1 | 4.51 | -0.05 / +0.02 | -- | a | c03_usbF_mid |
| FL9 horizontal, y 415.18 / 406.33 | x 1083-1208 | 3 (4.52-4.56) | 4.41-4.99 (4.63), 25 | 4.21-4.79 | +0.01 / +0.01 | 4.28 / 4.18 | a | c06_usbF_bottom |
| FL11 vertical past VE034 / VE033, x 1221.05 / 1211.9 | y 374-403 | 6 (4.82-4.90) | 4.55 / 4.75 at y 377 / 400 (3 cuts on the via rings left out) | 4.35 / 4.55 | -- | -- | a (photo 0.2 tighter) | c06b_usbF_VE033_VE034 |
| **FL12 diagonal NE, x+y 1595.54 / 1583.19** | (1219-1271, 318-370) | 3 (4.40-4.44) | **3.95**-4.63 (**4.25**), 15 | 3.75-4.43 | -0.04 / +0.00 | 4.55 / 4.50 | a (**photo 0.15 tighter**) | c04_usbF_NEdiag |
| FL13 vertical, x 1278.17 / 1269.12 | y 223-314 | 3 (4.72-4.76) | 4.43-5.01 (4.74), 18 | 4.23-4.81 | -0.04 / +0.03 | 4.41 / 4.36 | a | c05_usbF_east, c04_usbF_NEdiag |
| FL14 diagonal NW, x-y 1058.54 / 1045.89 | (1258-1273, 208-224) | 3 (4.61-4.66) | 4.51-4.74 (4.65), 3 | 4.31-4.54 | +0.01 / +0.04 | 4.28 / 4.39 | a | c05_usbF_east |
| FL15 horizontal, y 203.4 / 212.37 | x 1248-1258 | 5 (4.64-4.72) | 4.66-4.72 (4.69), 2 | 4.46-4.52 | -0.04 / +0.01 | 4.26 / 4.40 | a | c05_usbF_east |

### 1b. B.Cu USB pairs: USB0 (9 items) and the J1 pieces (5 items)

| run | x / y | DRC items (drawn) | photo design: range (mean), cuts | raw | centre dev DM / DP | photo w DM / DP | cat. | crop |
|---|---|---|---|---|---|---|---|---|
| USB0 diagonal SE, x-y 718.32 / 705.95 (TBE005 / TBE006) | (886-912, 174-200) | 3 (4.42-4.46) | **4.18**-4.54 (**4.40**), 8 | 4.38-4.74 | +0.00 / +0.25 (E1's flare at the first cut) | 4.46 / 4.79 | a | c08_usb0B |
| USB0 horizontal, y 197.15 / 206.02 | x 915-995 | 3 (4.54-4.58) | 4.43-4.82 (4.58), 19 | 4.63-5.02 | -0.01 / -0.00 | 4.31 / 4.28 | a | c08_usb0B |
| USB0 diagonal SE, x-y 801.22 / 788.8 | (998-1010, 197-213) | 3 (4.45-4.49) | 4.50-4.67 (4.57), 3 | 4.70-4.87 | -0.02 / +0.05 | 4.26 / 4.31 | a | c08_usb0B |
| J1.9 / J1.10 pieces, y 404.95 / 413.66 (TBF020 / TBF021, w 3.94) | x 1189-1200 | 5 (4.77-4.85) | 4.72-4.87 (4.77), 3 | 4.92-5.07 | +0.01 / +0.04 | 4.09 / 4.01 | a | c09_usbJ1B |

**Finding (1a, 1b): all 23 runs are faithful (category a).** Both traces of every run lie on their photo centrelines within
0.08 on average (single cuts within ~0.3, except where a cut meets a via flare). The original runs both USB pairs this
tight: run means 4.25-4.97 on F.Cu (single cuts 3.95-5.10) and 4.40-4.77 on B.Cu (4.18-4.87). Nowhere is the drawing
tighter than the photo because of a position. On most F.Cu runs the drawn gap is 0.1-0.5 below the photo's mean. That
comes from the width class: these traces read 3.7-4.3 design on the photo (F.Cu's corrected mean is 4.10-4.16), against
the drawn 4.33. Each edge therefore sits 0.1-0.3 outside the photo's. FL3 is the extreme case: its DM reads 3.69 design,
and the gap is 0.50 under the photo mean. On the NE diagonal FL12 the photo traces read wider (4.5), and **the original is
tighter than the drawing (mean 4.25, single 3.95)**.

### 1c. U3's bond fingers: 17 items

| place | drawn (DRC) | photo design: per-gap medians, all 85 cuts | raw | cat. | crop |
|---|---|---|---|---|---|
| the 17 gaps between fingers 1-18, x 296.8-308.3, y 222.6-372.0 | 4.94 / 4.95 (lands 4.08 at pitch 9.0252) | medians 4.92-5.46 (overall median 5.22); single cuts 4.67-6.15 | 4.47-5.95 | a (drawn 0.0-0.5 under the photo) | c10_u3_top, c11_u3_bottom |

The finger centres are on the photo (within +-0.1). The photo fingers read 3.45-4.0 design (mean ~3.75). The footprint's
4.08 is the raw F.Cu reading, measured in step 3 before the F.Cu offset was known. With the offset the land is 3.88 wide
and the gaps become 5.15, above 5 mil and nearer the photo. That is a land width (q8lb's item), not a clearance question.
The neighbouring land-to-fan-out pairs (drawn 5.01-5.02) read 4.76-5.16 on the photo (U3.12-TFW014 4.79, U3.9-TFW008
4.87). The fan-out trace pairs (drawn 5.08-5.09) read 5.3-6.7.

### 1d. Inner layers: 11 via-to-track spots and the VCE023 / VCE026 pad pair (12 items)

"Pad r" means the photo pad's radius toward the neighbour (the drawn pad is d 19.2, so r 9.6). "Near edge" is the
neighbour's near edge measured from the via centre, photo against drawn.

| layer | spot (nets) | x / y | drawn (DRC) | photo gap: median (range) | pad r photo | near edge photo / drawn | cat. | crop |
|---|---|---|---|---|---|---|---|---|
| In2 | VCW005 (CAM_PCLK) - T2004/2 (CAM_FRAME) | (594.9, 69.0) | 3.55 | **3.51** (3.05-4.03) | 9.92 | 13.14 / 13.15 | a: as tight as drawn (the original's own) | c12_in2_vcw005 |
| In2 | VCE017 (SPIFI_MOSI) - T2006/7 (CAM_PCLK) | (795.5, 267.2) | 3.75 | 4.41 (4.27-4.85) | **8.45** (9.5-10.0 elsewhere) | 13.03 / 13.35 | **b: drawn 0.66 tighter**: the pad's photo edge 1.15 inside the drawn circle on the track side (flattened), the track 0.3 nearer | c13_in2_vce017_vce020 |
| In2 | VCE020 (CAM_FRAME) - T2006/7 | (795.3, 276.0) | 3.85 | 4.49 (4.35-5.06) | **8.76** (9.25-9.9 elsewhere) | 13.26 / 13.45 | **b: drawn 0.64 tighter**: the pad's edge 0.84 inside on the track side, the track 0.2 nearer | c13_in2_vce017_vce020 |
| In2 | VCW020 (I2C0_SDA) - T2007/2 (SPIFI_MOSI) | (732.0, 173.4) | 4.05 | **3.67** (3.25-4.19) | 9.51 | 13.18 / 13.65 | a: photo 0.4 tighter (the track 0.47 nearer the via) | c14_in2_vcw020 |
| In2 | VCE024 (CAM_CTRL) - T2014/3 (BUCK_MODE) | (763.0, 330.9) | 4.45 | 4.43 (4.06-4.77) | 9.55 | 13.98 / 14.05 | a | c15_in2_vce024 |
| In2 | VCW019 (SPIFI_MOSI) - T2006/5 (CAM_PCLK) | (688.8, 161.7) | 4.60 | 4.42 (3.84-6.58) | 9.93 | 14.30 / 14.20 | a | c16_in2_vcw019 |
| In3 | VCW007 (DBGEN) - T3003/5 (P2_9_P1_0) | (731.8, 78.1) | **3.20** | 4.14 (3.59-4.37); vertical profiles x 729.8-733.8: pad edge y 75.75-76.0, track top 79.55-80.0 | **8.97** (8.7-10.5 elsewhere) | 13.06 / 12.80 | **b: drawn 0.94 tighter**: the pad's edge 0.6 inside on the track side, the track 0.1-0.26 farther | c17_in3_vcw007_011_012 |
| In3 | VCW011 (SPIFI_SIO2) - T3003/5 | (700.2, 86.7) | 4.00 | 4.02 (3.81-4.64) | 9.98 | 14.08 / 13.60 | a | c17_in3_vcw007_011_012 |
| In3 | VCW004 (P2_9_P1_0) - T3001/5 (CAM_PCLK) | (574.8, 79.1) | 4.00 | 4.17 (3.60-4.53) | 9.34 | 13.54 / 13.60 | a | c18_in3_vcw004 |
| In3 | VCW012 (RESET_N) - T3003/5 | (732.3, 87.0) | 4.50 | 4.56 (4.18-4.74) | 9.25 | 13.66 / 14.10 | a | c17_in3_vcw007_011_012 |
| In3 | VCW018 (SPIFI_CS) - T3008/2 (SPIFI_MISO) | (681.0, 161.6) | 4.60 | 4.45 (4.04-4.52) | 9.72 | 14.17 / 14.20 | a | c19_in3_vcw018 |
| In3 | VCE026 (DBGEN) - VCE023 (RESET_N), pad to pad | (928.1, 326.5) | 4.60 | **3.42** (3.36-4.09) | VCE026 9.42; **VCE023 10.87 toward VCE026** (9.1-9.8 elsewhere) | -- | a: photo 1.2 tighter (VCE023's pad bulges ~1.3 along the grinding direction: smear?) | c20_in3_vce023_vce026 |

**Finding (1d)**: 9 of 12 spots are faithful. VCW005 (3.51) and VCW020 (3.67) on In2 and the VCE023 bulge on In3 (3.42)
are the original's own tight gaps. Three spots are drawn tighter than the photo by 0.64-0.94: VCE017 and VCE020 on In2,
and VCW007 on In3. In each case **the photo's pad is short on the side facing the track**. It reads r 8.45 / 8.76 / 8.97
there, against r 9.3-10.5 in the other directions, so it looks flattened or shaved. The drawing has a full round 19.2 pad.
The tracks are within 0.1-0.3 of the photo. Track T2006/7 runs between VCE017 and VCE020, so moving it cannot widen both
gaps. A smaller inner pad at those vias can (`dia_inner` is a per-via field).

## 2. The original's smallest copper clearance

### 2a. The photo's tight gaps (design), per layer

| layer | place | photo design | drawn | note | crop |
|---|---|---|---|---|---|
| F.Cu | USB pair NE diagonal FL12 | **3.95**-4.63 (mean **4.25**) | 4.40 | the tightest run on the board's outer layers | c04_usbF_NEdiag |
| F.Cu | USB pair, other 18 runs | run means 4.59-4.97 (single cuts from 4.38) | 4.30-4.82 | (1a) | c01-c07 |
| F.Cu | U3 finger to finger | medians 4.92-5.46 (single cuts from 4.67) | 4.94 | (1c) | c10, c11 |
| F.Cu | U3 finger to the neighbouring fan-out trace | 4.76-5.16 (U3.12-TFW014 4.79, U3.9-TFW008 4.87) | 5.01-5.02 | -- | c10, c11 |
| F.Cu | via to track | from 4.86 (VCW014-TFC016 4.86-5.38; VCE024-TFW016 5.13; VE029 / VE024 - USB 5.30) | 5.26-5.85 | -- | -- |
| B.Cu | USB0 diagonal | **4.18**-4.54 (mean **4.40**) | 4.42 | (1b) | c08_usb0B |
| B.Cu | USB0 run, J1 pieces | means 4.57-4.77 | 4.45-4.77 | (1b) | c08, c09 |
| B.Cu | U2 ball to escape trace (USB0_RREF row F / G, C10, D10, B10, D4, E4) | 4.06-5.16 (G9 median 4.37, F7 4.26, F6 4.41, C10 4.57, D10 4.64, G10 4.66) | 5.53-6.19 | **doubtful**: the photo's balls carry a bright white rim ~1 wide (ground solder or smear) outside the pink copper disc. The cuts read the rim as copper; on the copper disc the gaps are ~5.2-5.6, as drawn. G9 also has a real-looking bump on its top (its circle fit is 0.62 high, d 16.05 raw). Ball sizes are q8lb's item | c21_bcu_g9_row, c22_bcu_f6_f7 |
| B.Cu | U2.J3 - CAM_FRAME (TBD026/2) | 3.6-4.3 read, but a light speck splits the gap; the full gap is 5.7-5.9 | 6.16 | not tight | -- |
| In2 | VCW005 pad - T2004/2 | **3.51** (3.05-4.03) | 3.55 | the original's own | c12 |
| In2 | VCW020 pad - T2007/2 | 3.67 (3.25-4.19) | 4.05 | photo tighter | c14 |
| In2 | VCE017 / VCE020 / VCE024 / VCW019 | 4.41 / 4.49 / 4.43 / 4.42 | 3.75 / 3.85 / 4.45 / 4.60 | (1d) | c13, c15, c16 |
| In3 | VCE023 - VCE026 pads | **3.42** (VCE023's bulge) | 4.60 | doubtful (smear?) | c20 |
| In3 | VCW011 / VCW007 / VCW004 / VCW018 / VCW012 | 4.02 / 4.14 / 4.17 / 4.45 / 4.56 | 4.00 / 3.20 / 4.00 / 4.60 / 4.50 | (1d) | c17-c19 |
| In3 | VCW005 - T3003/2, VCE023 - T3004/4, VCW005 - T3003/3 (drawn 5.5-5.7) | 5.27 / ~5.0 / 5.43 | 5.51 / 5.70 / 5.70 | -- | -- |
| In1 | one net (GND) on all its copper; other-net vias sit in anti-pads (hole clearance 8.63) | no copper-to-copper gap between nets (none within 12 mil in the drawing) | -- | -- | -- |
| In4 | the three plane zones' split bands | 10.3 (rule; step 6a survey: narrow parts 10.28, sd 0.50) | 10.32 | no tighter copper | -- |

Single-cut counts (design): the F.Cu USB pair had 161 good cuts, none below 3.94, 11 below 4.33 (all on FL12) and 20
below 4.5 (14 on FL12; single cuts on FL9 / FL13 / FU4-FU6). The B.Cu USB pairs had 35 cuts: none below 3.94, 2 below
4.33 (both on the USB0 diagonal). U3's fingers: 85 cuts, none
below 4.5. The other outer pairs: 358 cuts, of which only the doubtful ball rims fall below 4.5.

**The original's smallest, per layer (design)**:
- **F.Cu**: 3.95 single, run mean 4.25 (FL12). The other runs and U3 are 4.4-5.0.
- **B.Cu**: 4.18 single, mean 4.40 (USB0 diagonal); ball rims 4.1-4.7 (doubtful).
- **In2**: 3.51 (VCW005); 3.67 (VCW020).
- **In3**: 3.42 at VCE023's bulge (doubtful), otherwise 4.02.
- **In1**: no gap between nets. **In4**: 10.3.

Read together, the outer runs cluster at ~4.25-4.95 (0.11-0.125 mm), and the inner via pads go down to ~3.5 (0.09 mm)
at two spots. The original's smallest overall is ~3.4-3.5 (In2 VCW005, In3 VCE023 / VCE026).

### 2b. Candidate rule values (net-class clearance; the pours keep their own rules)

Moves are counted to the value + 0.05 (A's target) and shared between the two sides unless said otherwise. A run counts
as "breaking the photo match" when the drawing would end up more than ~0.4 wider than the photo's own gap along it.

| rule | items below (drawn) | places | largest move | what cannot move faithfully |
|---|---|---|---|---|
| **3.5** or **0.09 mm = 3.54** | 1 (In3) | VCW007 - T3003/5 (3.20) | 0.35-0.39 | none: the photo gap there is 4.14. Either a smaller In3 pad at VCW007 (`dia_inner` <= 18.4; the photo's r 8.97 on the track side), or the track 0.13 lower (its photo edge) plus a 0.2-0.26 shift (noise level). VCW005 (3.55) passes 0.09 mm by 0.01 |
| **0.1 mm = 3.94** (C's and D's choice) | 4 (In2 3, In3 1) | VCW007 3.20, VCW005 3.55, VCE017 3.75, VCE020 3.85 | VCW007 0.79, VCW005 0.44, VCE017 0.24, VCE020 0.14 | **VCW005**: the photo is 3.51, the original's own, so an exception or a local inner pad rule ~3.5. VCE017, VCE020 and VCW007 are fixable by the photo (4.41 / 4.49 / 4.14), with per-via smaller or shaved inner pads; a track move cannot do it (T2006/7 sits between VCE017 and VCE020, and T3003/5 between VCW007 and VCW011 / VCW012). **No outer item and no move on F.Cu / B.Cu / U3** |
| 4.0 | the same 4 (VCW011 / VCW004 sit at exactly 4.00 and pass) | as 3.94 | as 3.94 | as 3.94 |
| 0.11 mm = 4.33 | 8 (F.Cu 1, In2 4, In3 3) | + FL3 4.30, VCW020 4.05, VCW011 4.00, VCW004 4.00 | FL3 0.08 (noise); VCW007 1.18, VCW005 0.83 | inner: VCW005 (3.51), VCW020 (3.67), VCW011 (4.02) and VCW004 (4.17) are below 4.33 on the photo, so 4 exceptions |
| 4.5 | 42 (F.Cu 28, B.Cu 6, In2 5, In3 3) | 11 F.Cu runs (FU4-FU6, FU8, FU9, FL3-FL6, FL8, FL12) + 2 B.Cu runs + 8 inner | outer <= 0.25 total (FL3; 0.13 per trace); inner up to 1.35 | outer: none (FL12 would be 0.3 wider than its photo mean 4.25: noise level). Inner: 7 of the 8 read below 4.5 on the photo, so exceptions or pad changes |
| **5 mil** (A's way) | all 111 | 23 runs, 17 U3 gaps, 12 inner | F.Cu FL3 0.75 total (0.38 per trace), FL6 / FU8 / FL12 / FU6 0.6-0.67; B.Cu USB0 diagonal 0.63; U3 0.11 (the land width); inner 0.45-1.85 | **FL12** (photo 4.25) and the **USB0 diagonal** (4.40) would be 0.65-0.8 wider than the photo over 30-75 mil; FU6, BU5 and BU6 (photo 4.57-4.60) ~0.45-0.5 wider. Widening the F.Cu pair pushes it into VE029 / VE024 (drawn 5.26 / 5.28 -> ~4.9: a cascade). U3 is fixed by the F.Cu-corrected land width 3.88 (gap 5.15, nearer the photo). **None of the 12 inner spots** can move (photo 3.4-4.6). Also 49 drawn pairs at 5.00-5.2 (U3's fan-out) sit at the edge |

**Board C's choice and B**: C took the original's 0.1 mm (3.94), with nothing moved. D's way was the same: just below the
original's smallest. On B, 0.1 mm clears **every outer-layer item with no move**: F.Cu's smallest drawn is 4.30 and the
photo's is 3.95. It leaves **4 inner-layer via-pad spots**. VCW005 on In2 is the original's own 3.5 and needs a documented
exception or a lower inner value. VCE017, VCE020 and VCW007 are pads that the photo shows short on the track side; a
smaller per-via inner pad matches the photo better there. A one-rule-per-layer-type alternative is outer 0.1 mm with inner
0.09 mm (3.54): then only VCW007 is left, and it is fixable by its pad.

## 3. The board edge

### 3a. The current edge rule

`board.yaml` sets no `edge_clearance`, so draw.py writes KiCad's default `min_copper_edge_clearance` **0.2 mm (7.87)**
into `B.kicad_pro`. `B.kicad_dru` has no edge rule; its 34 rules are pour, plane and `pour_gap` rules. The DRC has no
`copper_edge_clearance` item.

### 3b. Drawn copper to the outline, per layer (closest point per outline piece)

| layer | top | top-left arc | left | bottom-left arc (R 125.05) | bottom | right | right corners |
|---|---|---|---|---|---|---|---|
| F.Cu | **20.80** TH1 land (519.7, 20.8); FID1 21.5; C12 21.7; pour 23.3 | pour 23.46 | H4 ring 26.06 | **H5 ring 21.79** (27.0, 379.7) | track TFC023 28.82 | via VE010 ring 26.99; pour 28.5 | H2 / H3 rings 55-61 |
| In1 | **16.35** plane (top pull-back) | 16.37 | 23.00 | 23.97 | 24.40 | 21.30 | 20.49 |
| In2 | 26.50 VCW001 pad | 122.6 | 98.2 | 145.7 | 59.3 | 154.1 | 247 |
| In3 | 48.70 track | 363.7 | 349.4 | 269.7 | 33.39 T3011 | 57.3 | 205-248 |
| In4 | **16.35** plane | 16.37 | 23.00 | 23.35 | 24.40 | 21.30 | 20.53 |
| B.Cu | **21.25** TH1 land; FID4 21.4; J4 21.7; pour 23.1 | pour 23.33 | H4 ring 26.06 | **H5 ring 21.79** | J1.10 29.32 | J8.1 26.56 (no pour reaches the right side) | 55-61 |

So the closest drawn copper anywhere is **16.35** (In1 / In4, the planes' top pull-back). The outer layers' closest is 20.8
(TH1's land on F.Cu, top). The holes are as follows:
- **H5's plated ring is 21.79 from the bottom-left arc, H4's 26.06 from the left edge** (ring d 53; plated hole edges 28.1 /
  32.3).
- **The unplated holes H6-H13** (d 29.53 = 0.75 mm, no copper) have their hole edges **13.5-16.1 from the outline**: H12
  13.48, H11 13.74, H10 13.93, H9 14.08, H8 15.64, H7 16.14, H6 51, H13 far. These are not copper, so KiCad's copper-edge
  rule does not apply; it is a fab hole-to-edge note for step 9.
- **H1-H3's rings** are 26.2-32 from the edges.

### 3c. The photo at the closest spots

The photo copper edge is measured along the outward normal: its distance to the drawn outline (design), and to the photo's
own board end.

| layer | spot | drawn | photo to the drawn outline (design) | photo board end vs the drawn outline | crop |
|---|---|---|---|---|---|
| In1 | top pull-back, x 418 / 1000 | 16.35 | 16.48 / 16.35 | +2.4 / (dark band) | e03_In1_top |
| In4 | top pull-back, x 1000 / 418 | 16.35 | 16.57 / 17.77 (torn edge) | +4.0 / +1.9 | e04_In4_top |
| In1 / In4 | right | 21.30 | 21.42 / 21.16 | +3.0 / +2.0 | e09_In1_right |
| In1 / In4 | bottom | 24.40 | 24.77 / 24.72 | +1.2 / -1.3 | -- |
| F.Cu | TH1 land, top | 20.80 | 21.03 | (dark band to +8.7) | e01_FCu_TH1_top |
| B.Cu | TH1 land, top | 21.25 | **20.53** (the land's photo edge 0.7 nearer the edge than drawn) | +2.35 | e02_BCu_TH1_top |
| F.Cu / B.Cu | H5 ring to the bottom-left arc | 21.79 | 21.38 / 22.44 | +6.2 / +0.8 | e05_FCu_H5_BLarc, e06_BCu_H5_BLarc |
| F.Cu / B.Cu | H4 ring to the left edge | 26.06 | 25.45 / 26.06 | +7.2 / +1.0 | e07_FCu_H4_left |
| F.Cu / B.Cu | right end (VE010 ring / J8.1) | 26.99 / 26.56 | 26.95 / 26.74 | +1.2 / +1.9 | e10_FCu_right_VE010 |
| F.Cu / B.Cu | bottom (TFC023 / J1.10) | 28.82 / 29.32 | 29.45 / 29.62 | +4.1 / +4.9 | -- |
| In2 / In3 | VCW001 pad (top) / T3011 (bottom) | 26.50 / 33.39 | 29.57 / 33.25 | +1.5 / -0.4 | -- |
| F.Cu | NPTH H9-H12 at the bottom-left | hole edges 13.5-14.1 | -- | -- | e08_FCu_NPTH_bottom |

Every closest spot agrees with the drawing within ~0.7: the pull-backs were measured from the drawn outline in step 6a.
The photos' own board end lies 0-3 (up to ~5-8 where a dark band runs along F.Cu's edge) outside the drawn outline, so
nothing on the photo is closer to the real board end than drawn. **The original's smallest copper-to-edge is ~16.35 (In1 /
In4, top)**, 20.5-21 on the outer layers (TH1), and 21.4 for H5's ring. Unlike C (H5 2.4, a chipped corner), B has no spot
near the edge.

### 3d. Options for the edge rule

| option | value | below it | effect |
|---|---|---|---|
| keep KiCad's default (now) | 0.2 mm = 7.87 | nothing (all >= 16.35) | no change; DRC 0 edge items |
| the original's smallest (D's / C's way) | ~16.3 (0.4 mm = 15.75 fits) | nothing | no fill changes (KiCad would clip nothing: 16.35 > 15.75); documents the original's pull-back |
| fab-friendly | 0.25-0.3 mm (9.84-11.8), or any typical routed-edge minimum (check the chosen fab in step 9) | nothing | no change; every copper item passes with >= 4.5 to spare |
| exceptions | -- | none needed | the NPTH holes' 13.5 hole-to-edge is not a copper item (fab note, step 9) |

## Summary for the method discussion

- **The 82 USB-pair items and the 17 U3 items are faithful (a).** The centrelines are on the photo within 0.08. The
  original runs its USB pairs at 4.25-4.97 (run means, F.Cu) and 4.40-4.77 (B.Cu). The drawn gaps sit 0.1-0.5 under the
  photo's on F.Cu because the 4.33 width class is ~0.2 above F.Cu's corrected trace width. On F.Cu's NE diagonal the
  original is even tighter (4.25 mean, 3.95 single). U3's gaps are 4.94 drawn against ~5.2 on the photo; its 4.08 land
  width is a raw reading (3.88 with the offset: gaps 5.15; q8lb).
- **Inner layers: 9 of 12 are faithful.** VCW005 (In2, 3.51) and VCW020 (In2, 3.67) are the original's own, and so is the
  VCE023 bulge (In3, 3.42, doubtful smear). **Three are drawing errors (b) of 0.64-0.94**: VCE017 and VCE020 (In2) and
  VCW007 (In3). The photo's pads are flattened by 0.6-1.15 on the side facing the track; the drawing's pads are full
  19.2 discs.
- **Rule choice**: **0.1 mm (C / D)** leaves no outer item and needs no move. It leaves 4 inner pad spots: VCW005 as an
  exception, the other three by per-via smaller inner pads, which also match the photo. **0.09 mm** leaves only VCW007.
  **4.5** needs outer moves <= 0.13 per trace plus ~7 inner exceptions. **5 mil** needs moves at all 40 places,
  0.65-0.8 wider than the photo on two runs, a cascade into VE029 / VE024, and leaves 12 inner spots impossible.
- **Edge**: the closest copper is 16.35 (In1 / In4 top pull-back), 20.8 on the outer layers and 21.8 for H5's ring. The
  photo agrees within ~0.7. The current rule (KiCad's 0.2 mm) or any value up to ~0.4 mm passes with no exception. The
  NPTH holes H6-H13 sit 13.5-16.1 from the edge: a fab note, not copper.
