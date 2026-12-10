# Step 7c review: board B bottom solder mask (reviewer r7bmb)

Independent review of the bottom mask (B.Mask) of the frozen build `r7xm` against the mask photos: 2Bottom (`B.Mask`,
"photo 1", the main one) and 4Bottom2 (`B.Mask@4Bottom2`, "photo 2", cross-check). The drafters' reports and the step 7b
files were not read. Crops (photo with `--overlay none` beside the drawing with `--overlay auto --fill`):
`work/B/views/r7bmb/*_pair.png`; whole-side compare `mc_all.png`; eight tile sheets `tile_t1..t8_sheet.png` (maskcheck
picture over the photo with the drawn openings).

**Result: 25 checked items ok, 0 doubtful, 0 wrong.** Nothing to change. A few zoom-only differences are listed as ok with
a note. Every maskcheck blob of 20 mil^2 or more is explained below; none is a missing or wrong opening.

## How it was measured

- Photo positions are the registered photo; the drawing sits on the photo after the fab's mask shift (-1.29, +0.22), so
  **design = photo + (1.29, -0.22)**. All "design" values below are the measured photo edge converted this way.
- Edges: `measure.py B edgeline <photo> X1 Y1 X2 Y2 --angle 0|90 --ch s --thr 120 --len 3 --step 1` (one profile per mil
  along each side, corners kept 5 mil away), the median of the profile crossings; for the chamfers, tabs, TH1 and J3:
  `measure.py B edges ... --ch s --thr 120` along chosen lines and `cut ... --dark --ch s --thr 120`. Saturation 120
  splits mask (S 165-223) from everything inside an opening (S 0-75).
- Land openings: `cut --dark --ch s --thr 120` across each land at 5 parallel offsets per axis (expansion = (opening -
  land) / 2, registration-free), `circle --ch s --thr 120` for round lands.
- Small helper scripts only batched these commands at points I chose (no thresholding or contour work of my own).

## 1. Windows and special openings (mask graphics)

Per side: photo 1 median edge -> design vs drawn (difference); photo 2 difference in brackets.

| entry | left | right | top | bottom | verdict |
|---|---|---|---|---|---|
| GMB01 X1 | 920.03 -> 921.32 vs 921.29 (+0.03) [-0.17] | 990.19 -> 991.48 vs 991.46 (+0.02) [+0.21] | 53.76 -> 53.54 vs 53.52 (+0.02) [-0.20] | 142.39 -> 142.17 vs 142.24 (-0.07) [-0.14] | ok |
| GMB02 R2 | 353.52 -> 354.81 vs 354.73 (+0.08) [-0.02] | 393.53 -> 394.82 vs 394.79 (+0.03) [-0.32] | 226.88 -> 226.66 vs 226.65 (+0.01) [-0.17] | 285.79 -> 285.57 vs 285.58 (-0.01) [-0.61] | ok |
| GMB03 U1 | 406.53 -> 407.82 vs 407.65 (+0.17) [-0.08] | 467.39 -> 468.68 vs 468.62 (+0.06) [-0.02] | 232.99 -> 232.77 vs 232.80 (-0.03) [+0.08] | 276.34 -> 276.12 vs 276.19 (-0.07) [-0.59] | ok |
| GMB04 R3 | 937.75 -> 939.04 vs 938.96 (+0.08) [+0.42] | 978.22 -> 979.51 vs 979.47 (+0.04) [-0.16] | 293.95 -> 293.73 vs 293.72 (+0.01) [+0.09] | 352.82 -> 352.60 vs 352.57 (+0.03) [-0.50] | ok |
| GMB05 U4 | 1242.84 -> 1244.13 vs 1244.06 (+0.07) [+0.04] | 1359.82 -> 1361.11 vs 1361.07 (+0.04) [+0.11] | 182.47 -> 182.25 vs 182.37 (-0.12) [-0.02] | 253.61 -> 253.39 vs 253.43 (-0.04) [-0.21] | ok |
| GMB06 U6 left | 1004.16 -> 1005.45 vs 1005.45 (0.00) [-0.20] | 1036.13 -> 1037.42 vs 1037.42 (0.00) [+0.28] | 33.61 -> 33.39 vs 33.41 (-0.02) [-0.76] | 107.24 -> 107.02 vs 106.95 (+0.07) [-0.48] | ok |
| GMB07 U6 right | 1094.81 -> 1096.10 vs 1096.09 (+0.01) [-0.22] | 1126.62 -> 1127.91 vs 1127.89 (+0.02) [+0.08] | 33.29 -> 33.07 vs 33.15 (-0.08) [-0.31] | 107.27 -> 107.05 vs 107.03 (+0.02) [-0.50] | ok |

Rectangular windows: every side within 0.17 on photo 1 (30-100 profiles per side); photo 2 within 0.76 (it reads the
whole board ~0.3-0.7 higher / smaller in y, as the survey found). U4 sits in the bottom-right region where 2Bottom is
curved: both photos agree there within 0.21. The corners are the meeting points of these sides; the photo's corner
rounding (r ~1-2) is not drawn, not visible at 1x. On the crops (`x1_pair`, `r2u1_pair`, `r3_pair`, `u4_pair`,
`u6_pair`) each window lies on the printed one at 1x; inside: brown laminate, no webs, R3's VDD track and U1's GND neck
exposed, U4's EP / U4.6 copper exposed, as drawn.

**GMB08 L3** (photo 1 -> design vs drawn): base left 1015.31 -> 1016.60 vs 1016.59, right 1082.96 -> 1084.25 vs 1084.24,
top 181.16 / 180.87 / 181.02 (x 1017-1029 / 1046-1053 / 1069-1081) -> 180.94 / 180.65 / 180.80 vs 180.78, bottom 252.32 /
252.27 / 252.23 -> 252.10 / 252.05 / 252.01 vs 252.08; tab 1 top 177.04 -> 176.82 vs 176.82, right side (`edges` at
y 178 / 179 / 180) 1042.96 / 1043.06 / 1043.39 -> 1044.25-1044.68 vs 1044.39; tab 3 bottom 256.23 -> 256.01 vs 256.01,
right side 1043.45 / 1042.84 / 1043.25 -> 1044.1-1044.7 vs 1044.54; tab 4 bottom 256.14 -> 255.92 vs 255.93, sides
1054.8-1054.98 -> 1056.09-1056.27 vs 1056.19 and 1065.75-1066.05 -> 1067.04-1067.34 vs 1067.14; tab 2 (sloped, vertical
`edges` from inside) at design x 1056.5 / 1058 / 1060 / 1062 / 1064 / 1065.5 / 1067 / 1067.8: 180.37 / 179.65 / 178.62 /
177.47 / 176.60 / 176.31 / 177.19 / 178.47 vs drawn 180.42 / 179.65 / 178.63 / 177.60 / 176.58 / 176.33 / 176.90 / 179.04.
**ok**. Notes: the left sides of tabs 1 and 3 read 1-2 further out at S 120 (design 1030.6-1032.6 vs 1033.59 / 1033.09)
because the outside there is a thin bright mask over a trace that reads below 120; on `l3_pair` the tabs sit on the
printed ones at 1x. Photo 2 reads the whole window 0.3-0.8 higher (base top -0.4 / -0.6, bottom -0.3 / -0.7, tabs -0.3 /
-0.8): the photo's y spread, not the drawing.

**GMB09 J1.1 octagon**: left 949.84 -> 951.13 vs 951.16, right 982.14 -> 983.43 vs 983.40, top 372.53 -> 372.31 vs
372.30, bottom 397.10 -> 396.88 vs 396.86; chamfers on 45-degree `edges` through each corner (3 parallel profiles 1.5
apart): UL x+y 1329.26 / 1329.02 / 1329.17 -> 1330.24 vs 1329.95 (+0.29), UR x-y 602.74 / 602.57 / 602.89 -> 604.25 vs
604.36 (-0.11), LR x+y -> 1373.05 vs 1373.17 (-0.12), LL x-y -> 560.93 vs 560.99 (-0.06). Photo 2: sides -0.06 / -0.21 /
-0.07 / -0.61, chamfers +0.34 / -0.41 / -0.54 / +0.57. **ok** (`j1_1_pair`: the octagon on the printed one, J1.1's oval
land inside it, J1.2-J1.10 ovals).

**GMB10 TH1 bottom opening**: rays every 30 degrees from the drawn centre (515.50, 47.87) (photo + shift), first
open -> mask crossing beyond r 24 that is followed by mask: photo 1 r 33.73 / 32.21 / 30.92 / 28.93 / 32.15 / (38.48) /
33.21 / 32.94 / 31.19 / 28.93 / 30.97 / 32.22 at 0 / 30 / ... / 330 deg vs drawn 33.11 / 31.91 / 30.76 / 28.93 / 31.99 /
32.82 / 33.16 / 32.69 / 31.09 / 28.93 / 30.84 / 32.14: within 0.3 except 0 deg (0.6: a rim blip at the edge) and 150 deg
(the outside is mask over the B.Cu trace, S ~110, which reads open at 120; photo 2 there 33.33 vs 32.82). **ok**
(`th1_pair`: the drawn outline on the outer edge of the dark rim). Note: photo 2 reads the left / upper-right part 0.9-2.6
larger (180-330 deg: 34.2 / 33.6 / 32.2 / 29.9 / 33.2 / 34.7); photo 1, the main photo, agrees; not visible at 1x.

## 2. Land-type openings

Expansion per side, photo 1 [photo 2], per land the median of 5 cuts per axis (x / y) or a circle fit; drawn value in the
heading.

| land type (drawn) | measured | verdict |
|---|---|---|
| 0402 (2.6), 10 lands over the side | C5.1 2.88 / 3.26 [2.45 / 2.88], C3.2 3.18 / 2.43, C16.1 3.03 / 3.11, C24.2 3.24 / 3.06 [2.93 / 2.77], R10.2 2.31 / 2.67, C23.2 3.10 / 3.52 [3.01 / 3.46], C18.2 2.63 / 2.44, R28.1 2.57 / 2.56, C21.2 3.63 / 2.51 [3.67 / 3.12], L27.1 2.91 / 3.10 | ok: spread 2.3-3.6, mean ~2.9 including cuts that run out along trace exits (C21.2 x, C23.2 y); the cuts with clean mask both sides give 2.3-3.1. The survey's filtered mean 2.6-2.7 holds; nothing shows at 1x (tiles, `c20_pair`, `r10_pair`, `c_1087_pair`) |
| U2 balls (2.2), 11 balls | A1 1.64 [1.86], A10 2.00 [2.15], C3 1.97 [2.64], C8 2.06 [2.66], E5 2.44 [2.30], F6 2.19 [2.24], H8 2.81 [1.99], J2 2.50 [2.41], K1 2.54 [2.39], K6 2.30 [2.12], K10 2.25 [2.17] | ok: means 2.2 / 2.3; A1 the smallest on both (not enlarged, as drawn); photo 1's row gradient (A small, K large) is the photo's |
| TP (2.9) | TP1 3.12 [2.80], TP3 2.29 (rms 4.8 px) [2.61], TP7 3.28 [3.14], TP8 3.47 [2.89], TP9 2.63 [2.65] | ok: means 3.0 / 2.8 |
| FID (2.5) | FID4 2.30, FID5 3.13, FID6 2.60 (photo 1) | ok: mean 2.7 on the bottom (the class is shared with the top's 2.35); 0.2 is zoom-only |
| J1 ovals (2.6) | J1.3 2.46 / 2.62, J1.5 2.55 / 2.65, J1.9 2.62 / 2.51, J1.10 2.74 / 2.56 | ok |
| J4-J9 ovals (2.7) | J5.1 2.40 / 2.96, J7.1 1.48 (cuts split by the via) / 3.19, J8.1 3.03 / 2.27, J9.1 2.56 / 2.77; J4.1 split by its via hole (`j4_pair`: on the printed one at 1x) | ok |
| J3 (3.2) | across, `cut --angle 45` at 6 points along the axis away from the via: photo 1 23.08 / 20.94 / 21.35 / 21.37 / 22.73 / 21.18 (land 17.2 -> ~2.1), photo 2 22.74 / 22.82 / 23.32 (-> ~2.9); along, `edges` from the centre to both ends: 39.82 + 41.6 = 81.4 (land 76.2 -> 2.6) | ok with a note: the drawn opening (23.6 wide) is 0.3 (photo 2) to 1.1 (photo 1) per side wider than measured; on `j3_pair` the outline lies on the printed opening at 1x. If the orchestrator wants it nearer the photos, J3's class could follow J4-J9 (2.7); not needed |
| L1 / L4 0603 (2.7) | L1.1 3.02 / 2.21, L4.2 3.05 / 5.96 [3.02 / 4.21] | ok: L4.2's y is the scuffed mask below its opening (damage, section 3) |
| L8 0805 (2.85) | L8.1 3.27 / 2.80, L8.2 3.05 / 2.85 | ok |
| Q1 SOT523 (2.5) | Q1.1 2.27 / 2.95, Q1.2 2.34 / 2.55, Q1.3 2.84 / 3.07 | ok (x ~2.5 / y ~2.9 as the survey) |
| H1-H3 (2.95) | H1 2.62 [2.87], H2 no fit (stain) [3.12], H3 3.40 [3.30] | ok |
| H4 / H5 (2.65) | H4 bad fit (stain) [2.70], H5 2.73 [2.52] | ok |
| TH2 (2.6) | photo 1 no fit [2.66] | ok |
| H6-H13 (0) | frayed white hole rims, not compared (the brief's exclusion) | ok |

No land opening is offset or sized differently enough to show at 1x on the tiles.

## 3. maskcheck over the whole side

`maskcheck.py B B --work r7xm --png .../mc_all.png`: 291 WHITE (12636 mil^2), 137 OPEN+ (1796 mil^2), 7 SILK+ (63 mil^2);
125 blobs of 20 mil^2 or more, all looked at on the eight tiles (`--box` per tile with `--png`, beside the photo with
the drawn openings) and the zoom crops named. None is a missing, extra or wrong mask opening:

- **Glints along copper edges under the mask** (thin bright bands where the mask runs over a pour or trace edge;
  thickness 2-4, half on drawn copper): e.g. (118.8, 44.1) round J3, (235.7, 23.7) / (327.0, 24.5) / (1123.1, 22.8) along
  the pours' top edges, (389.1, 68.2) the pour's left edge, (201.9, 122.5) round H1's clearance, (80.1, 211.0) / (82.7,
  367.8) round H4 / H5, (366.3, 211.0), (330.0, 269.8), (369.0, 348.7), (164.1, 169.0), (146.3, 209.6), (479.1, 64.3)
  TH1's trace, (476.8, 263.2) / (475.0, 237.5) U1's trace exits, (815.6, 26.2) / (655.1, 25.7) / (722.4, 25.9) / (755.9,
  26.1) the GND pour's top edge inside U2, (592.5 / 621.4 / 653.1, 348.5) the scalloped pour edge below U2's bottom row,
  (1006.7, 114.8) the pour edge below U6 (`u6_dot_pair`), (1036.2 / 1059.5 / 1075.0, ~114), (1082.3, 81.8), (992.2,
  176.9), (1095.5, 179.7), (1222.7, 181.0), (1303.4, 163.5), (1305.8, 180.0), (1338.3, 171.7), (1087.6, 344.7) /
  (1086.5, 334.9) (`c_1087_pair`: the trace between two 0402 openings) and the other thin bands: not a finding (glint).
- **Hole rims of H6-H13** (frayed white rims): (219.4, 435.3), (124.0, 432.7), (76.6, 417.7), (83.9, 135.3), (53.6,
  142.5), (35.2, 255.4), (33.5, 318.0), (302.6, 155.1) (H13): not a finding. (Thin bands on drawn copper near them, e.g.
  (121.2, 244.4), (56.4, 251.6), (31.7, 146.6), (38.4, 112.0), are pour-edge glints as above.)
- **Left-end bare strip** (x 0-6): (1.7, 275.8), (3.5, 139.4), (3.4, 197.7): not drawn (the user's choice), not a
  finding. The bottom edge strip (1254.3, 472.0) is the board-edge bevel: not a finding.
- **Damage / debris / stains**: (269.3, 333.5) a white speck on photo 1 only (`level --ch s` 55; photo 2 244 = mask);
  (52, 318) a white mark by H8 on both photos (S 37 / 32), off copper: stray ink or lifted mask, not an opening;
  (269.9, 424.2) and the scratches at (183, 412) / (205-215, 410): copper-coloured scratches through the mask;
  (1197.7, 357.6) the scuff under L4.2's opening; (884.7, 181.1) U2.E1's finish run out along its trace: not findings.
- **Photo-1-only reflections**: (915.3, 119.7) left of X1's window (S 59 on photo 1, 158 = mask on photo 2) and C21.1's
  "bump" (931-936, 142-148) (S 71 vs 170) (`x1_bl_pair`): not openings, not findings.
- **Along U2's printed outline** (WHITE (610.8, 371.1), (846.8, 371.1), (888.9, 371.1); the 7 SILK+): the edge of the
  printed silk line against the drawn silk / the pour edge under it: the silk reviewer's matter, not a mask finding.
- **OPEN+** (137 slivers, thickness 2-4.4, the largest (425.8, 21.1) 128.6 mil^2 at J4's top, (1155.2, 28.2) R10.1,
  (711.8, 48.1) and other U2 row-A balls, (1015.1, 35.0) U6 left's top, (922.1, 23.0) C20.1, (265.5, 34.0) / (282.6, 49.5)
  FID4, (194.4, 27.3) / (229.2, 68.4) H1, (1099.2, 105.1) U6 right's corner, (529.1, 22.8) TH1's top): all lie just
  inside drawn openings on the **dark laminate rim** of the opening, whose saturation is between maskcheck's WHITE limit
  (92) and the mask (165+): `level --ch s --r 0.5` 104 (C20.1), 106 (J4 top), 100 (U6 left top), 130 (FID4). The S-120
  edges put the photo's opening edges on the drawn ones (sections 1-2; `c20_pair`, `j4_pair`, `r10_pair`,
  `u6r_bl_pair`): not findings.

## 4. DRC items of the bottom (`work/B/drafts/r7xm/drc.json`)

The bottom's mask items are all `solder_mask_bridge`, from the eight shared windows (KiCad coordinates converted to mil):
X1 (921.3, 53.5) XTAL1 with X1's other lands; R2 (354.7, 226.7) CAM_VCC16 track with R2's lands; U1 (407.7, 232.8) GND
neck with U1's lands; R3 (939.0, 293.7) the TCK_SWCLK track leaving R3.4 and the VDD track with R3's lands; U6 left
(1005.5, 33.4) GND; U6 right (1096.1, 33.2) U6.6 I2C0_SCL / U6.8 VDD; U4 (1244.1, 182.4) BUCK_SW with U4's lands; L3
(1016.6, 180.8) all eight lands (VBUS, USB_DM_CONN, USB_DP_CONN, USB0_ID, GND, USB0_DP, USB0_DM). On the photo each of
these is one opening over all those lands and the copper named (crops of section 1; R3.4's trace runs inside R3's window
to its bottom edge, U1's GND neck and U4's BUCK_SW / GND copper show silver inside theirs): the original's own bridges,
**ok**. J1.1's octagon and TH1's opening make no item. No other mask item on the bottom (the remaining bottom items are
copper clearances and a dangling via: step 8). The one F.Mask bridge listed with a B.Cu item, at H6 (67.3, 137.3), is the
top side's.

## Counts

- ok: 25 (10 windows / special openings, 14 land types, 1 DRC check); doubtful: 0; wrong: 0.
- maskcheck: all 125 blobs >= 20 mil^2 explained (glints, H6-H13 rims, the left-end strip, damage / debris, photo-1-only
  reflections, silk edges, the dark laminate rim in openings); none is a mask finding.
- Notes (zoom-only, no change needed): J3's class 3.2 is 0.3-1.1 per side above the photos; L3's tab-1 / tab-3 left sides
  unreadable at S 120 (thin bright mask outside); TH1 on photo 2 reads 1-2.6 larger at the upper left; photo 2 reads the
  windows up to 0.8 smaller in y; FID bottom mean 2.7 vs class 2.5.
