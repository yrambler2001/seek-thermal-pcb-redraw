# Step 8 research q8c: copper clearances and the board edge (board C)

Research only (no decision file, tool or README changed). Shared build `out/C` (2026-11-28), its DRC `work/C/drc.json`.
All values in mil. **Design gap = raw photo gap - layer offset** (F.Cu +0.2, B.Cu -0.1, In2 -0.5, In3 -0.7, In1 / In4 0).
Crops: `work/C/views/q8c/`, each a pair `<name>_photo.png` (bare photo) / `<name>_drawn.png` (drawing over the photo).

Method:
- Photo gaps: `measure.py C cut LAYER X Y --angle A --len 10 --dark` (and the same cut without `--dark` for the two copper
  plateaus), batched at points I chose: along every tight parallel run every 3-10 mil at the gap's middle, across the
  run; at the via / land spots along rays from the via centre. 118 cuts on the DRC runs, 78 + 217 at the other drawn
  pairs below 7 mil, ~60 at special spots.
- Drawn gaps: the DRC report; to find every drawn pair closer than 7 mil (not only the 55 below 5), KiCad's DRC was run
  on a **copy** of the board in a scratch folder with the net-class clearance set to 7 mil (499 clearance items, 311
  pairs); the gap points / directions from the build's readback (nearest points of the two drawn shapes).
- Board edge: drawn copper-to-outline distances per layer and outline piece from the readback (all pads, vias, tracks,
  fills, teardrops); photo edges by `measure.py C edges` along rays from H5's centre and from the bottom-left arc's
  centre (150.25, 321.76).

## 1. The 55 copper clearance errors

DRC: 55 `clearance` items against the default 5 mil: 40 on F.Cu (37 USB pair, 3 CAM_DATA3 / 4), 13 on B.Cu (11 USB0 pair,
2 BUCK_SW vs U4.7), 2 via-vs-land. They sit at **17 places**. A pair of traces running together counts once (its run).

### 1a. Parallel trace pairs (52 items)

"Centre dev" = photo centreline minus drawn centreline of each trace (mean over the cuts).

| place | layer | items (DRC) | x / y | drawn (DRC) | photo design range (mean) | raw range | cuts | centre dev | cat. | crop |
|---|---|---|---|---|---|---|---|---|---|---|
| USB_DP_CONN / USB_DM_CONN, top run y 227.4 / 219.8 (+ its DP corner) | F.Cu | 5 (4.60 x3, 4.83 x2) | x 1102-1134 | 4.60 | 4.42-4.84 (4.59) | 4.62-5.04 | 7 | 0.00 / +0.02 | a | c1_usbF_top |
| same pair, diagonal x-y 903 / 914 | F.Cu | 3 (4.92) | (1133-1143, 224-235) | 4.92 | 4.76-5.31 (5.05) | 4.96-5.51 | 4 | -0.08 / +0.04 | a | c1_usbF_top |
| same pair, vertical x 1140.5 / 1148.35 | F.Cu | 3 (4.85) | y 237-341 | 4.85 | 4.62-5.02 (4.85) | 4.82-5.22 | 10 | 0.00 / 0.00 | a | c2_usbF_east |
| same pair, diagonal x-y 796.75 / 808.0 | F.Cu | 3 (4.96) | (1145-1158, 343-356) | 4.96 | 4.87-5.57 (5.15) | 5.07-5.77 | 5 | -0.11 / +0.06 | a | c2_usbF_east |
| same pair, vertical x 1155.55 / 1163.35 | F.Cu | 3 (4.80) | y 356-410 | 4.80 | 4.80-4.95 (4.87) | 5.00-5.15 | 7 | -0.04 / +0.03 | a | c2_usbF_east |
| same pair, diagonal x+y 1562.2 / 1573.4 | F.Cu | 3 (4.92) | (1150-1158, 409-415) | 4.92 | 4.65-5.20 (4.91) | 4.85-5.40 | 4 | -0.08 / -0.02 | a | c3_usbF_bottom |
| same pair, bottom run y 412.42 / 420.03 | F.Cu | 6 (4.61) | x 1074-1150 | 4.61 | 4.49-4.76 (4.61) | 4.69-4.96 | 9 (2 more at the via flanks x 1132 / 1139 read 6.4-6.6) | -0.04 / +0.06 | a | c3_usbF_bottom |
| same pair, vertical x 1056.35 / 1064.25 | F.Cu | 3 (4.90) | y 352-403 | 4.90 | 4.85-5.18 (5.00) | 5.05-5.38 | 8 | +0.01 / +0.02 | a | c4_usbF_mid |
| same pair, middle run y 323.65 / 331.3 | F.Cu | 3 (4.65) | x 992-1035 | 4.65 | **4.30**-4.86 (4.52) | 4.50-5.06 | 9 | -0.02 / -0.02 | a (photo tighter) | c4_usbF_mid |
| same pair, vertical x 931.2 / 939.0 (+ top corner) | F.Cu | 5 (4.80 x3, 4.82 x2) | y 227-270 | 4.80 | 4.75-5.38 (4.96) | 4.95-5.58 | 9 | -0.09 / 0.00 | a | c5_usbF_west |
| CAM_DATA3 (TFW007/2) / CAM_DATA4 (TFW006/1-3), diagonal x+y 635.54 / 624.89 | F.Cu | 3 (4.53) | x-y 87-152 | 4.53 | **4.14**-4.81 (4.45) | 4.34-5.01 | 10 | -0.05 / +0.10 | a (photo tighter) | c6_camdata34 |
| USB0_DP / USB0_DM, run y 197.78 / 190.0 | B.Cu | 3 (4.78) | x 894-966 | 4.78 | 4.46-4.89 (4.65) | 4.36-4.79 | 11 | +0.04 / -0.04 | a | c7_usb0B_run |
| same pair, diagonal x-y 765.9 / 776.25 | B.Cu | 3 (4.32) | (966-995, 195-221) | **4.32** | **4.27**-4.68 (4.46) | 4.17-4.58 | 8 | -0.01 / +0.04 | a | c8_usb0B_diag |
| same pair, short run y 226.53 / 219.01 | B.Cu | 5 (4.52) | x 992-1004 | 4.52 | 4.66-5.06 (4.80) | 4.56-4.96 | 4 | -0.15 / +0.11 | a (drawn 0.28 tighter than the photo mean: noise) | c8_usb0B_diag |

Not DRC items but checked on the same pair (drawn 5.13 / 5.17): F.Cu diagonals x-y 668.9 / 657.4 photo 4.83-5.28 (5.01),
x-y 715.35 / 703.8 photo 5.04-5.83 (5.39).

**Finding: every track pair is faithful (category a).** Both traces of every run lie on their photo centrelines
within 0.1 mil on average (single cuts within ~0.45); the drawn widths are the photo's (design 2.8-3.3). The drawn gap
equals the photo's mean within -0.13..+0.28; at the middle F.Cu run and CAM_DATA3 / 4 the photo is even 0.1 tighter than
the drawing. **The original was drawn this tight**: its USB pairs and the CAM fan-out pair run at ~7.5-8.0 mil pitch
(gaps ~4.45-5.15 by run). On B.Cu the USB0 diagonal's two traces converge slightly toward the SE on the photo
(single cuts 4.68 -> 4.27); the drawing keeps them parallel at the mean.

### 1b. Land and via spots (3 places)

| place | layer | items | drawn (DRC) | photo (design) | cat. | what differs | crop |
|---|---|---|---|---|---|---|---|
| BUCK_SW track (TBF013/3, /4, w 9) vs U4.7 (GND) | B.Cu | 2 (3.40) | **3.40** (the land's square bottom-left corner (1276.13, 260.38) over the track's top edge y 263.78) | **5.95-6.05** across the track's diagonal to the land's chamfer (raw 5.85-5.95, 3 cuts); vertical cuts at x 1268-1276: no GND copper above the track at all up to y 246 | **b** | **U4.7's corner**: the photo has a 45-degree chamfer (x - y ~1030.3, ~10.3 deep on the diagonal) that the drawn square land lacks (ZBE03's outline already follows it). The track is right. With the chamfer drawn the gap becomes ~5.85 (computed). A land-shape fix (q8l), not a move. | c9_buck_u47 |
| via VCW019 (P2_2) vs U5.6 (SPIFI_SCK) | F.Cu | 1 (4.64) | 4.64 at 0 deg from the via (towards the land's square bottom-left corner; 4.69 / 4.84 at -5 / -10 deg along the straight edge) | rays from the via: -10 deg **4.83**, -5 deg **4.81**, 0 deg 5.69, +5 deg 7.15 (raw 5.01-7.35) | a at the closest (4.81 vs 4.69); b at the corner (5.69 vs 4.64) | the land's bottom-left corner is rounded on the photo (1.05 more gap at 0 deg). The via is centred (`circle`: (725.78, 232.01)) but its ring reads ~0.3 small, and U5.6's left edge (`rect`: 738.36 raw) lies 0.3 nearer the via than drawn: the two cancel along the straight edge. If U5's corners are etch rounding of a square land, the drawing is the design; if rounded by design (q8l), the gap after the fix is ~4.8 (still < 5). | c10_vcw019_u56 |
| via VE022 (VIN) vs C23.2 (BUCK_FB) | B.Cu | 1 (4.79) | 4.79 at -96.3 deg (the land's square bottom-right corner); 5.05 at -103 deg (bottom edge) | -110 deg **5.48**, -103 deg **5.49**, -96 deg 6.20 (raw 5.38-6.10) | b (mild) | the land's corner is rounded on the photo (~1.4 more on the diagonal), and along the bottom edge the photo gap is 0.4 wider; the via is on its place. Same question as U5: etch rounding (then the drawing is the design) or a rounded land type (q8l). | c11_ve022_c23 |

## 2. The original's smallest copper clearance

### 2a. The photo's tight gaps (design), per layer

Every drawn pair below 7 mil (311 pairs, 17 + ~60 places) was measured at its closest point; the table lists the places
whose **photo** gap is below ~5. "Drawn" = the current drawing at the same place.

| layer | place | photo design | drawn | note | crop |
|---|---|---|---|---|---|
| F.Cu | CAM_DATA3 / 4 diagonal | 4.14-4.81 (mean 4.45) | 4.53 | the run (1a) | c6_camdata34 |
| F.Cu | USB pair, middle run | 4.30-4.86 (4.52) | 4.65 | the run (1a) | c4_usbF_mid |
| F.Cu | USB pair, other runs | 4.42-5.57 (run means 4.59-5.15) | 4.60-4.96 | (1a) | c1-c5 |
| F.Cu | U3 land to land (same part) | 4.51 (U3.11 / 12), 4.67 (U3.8 / 9), 4.68 (U3.6 / 7), 4.77, 4.89 (U3.17 / 18), 5.05, 5.23 | 5.1 | U3's lands read 3.9-4.1 raw wide (4.1-4.3 design) vs drawn 3.9: a land question (q8l). KiCad did not report these land-to-land gaps even in the 7-mil test. | -- |
| F.Cu | SPIFI_SCK (TFC017/2) vs via VCW008 | 4.24 (one cut, y 106) | 5.33 | a local wide spot of the trace (3.44 raw there, 2.2-2.6 above / below): one reading, not a path error | s_f_vcw008 |
| F.Cu | L6.2 vs via VCE010 (VBUS) | 4.62 | 5.10 | land edge 0.37, ring 0.09 closer on the photo | -- |
| F.Cu | via VCW019 vs U5.6 | 4.81 | 4.64 | (1b) | c10_vcw019_u56 |
| F.Cu | SPIFI_SCK vs via VCW009; CAM_DATA2-6 neighbours; CAM_FRAME vs VCW026 | 4.90; 4.94-4.97; 4.96 | 5.00; 5.02; 5.20 | the CAM fan-out runs at 8.02 pitch (5.02) except DATA3 / 4 | -- |
| B.Cu | USB0 pair diagonal / run / short run | 4.27-4.68 (4.46) / 4.46-4.89 (4.65) / 4.66-5.06 (4.80) | 4.32 / 4.78 / 4.52 | (1a) | c7, c8 |
| B.Cu | **C20.1 (GND) vs the XTAL1 trunk** | **3.49**-4.72 (raw 3.39-4.62; 6 cuts x 918-933) | 5.03 | the photo land's bottom edge lies 0.6-1.0 lower than drawn (the land reads ~19.9 x 20.0 vs 18.95: q8l). **If C20.1 is redrawn at its photo size, this gap drops to ~4.1.** | s_b_c20 |
| B.Cu | GND band (ZBE03) under C1.1 (VIN) | **3.72**-4.92 (x 1262-1271; 6.0 at x 1274) | 7.3 (pour rule) | a pour gap (the known difference); C1.1's bottom edge also reads 0.45-0.95 lower than drawn | -- |
| B.Cu | U2.J2 (no net) top vs TDO_SWO (TBE009/3) | 4.31-4.47 over x 835.5-836.6 (5.2 at x 834, 4.8 at 838) | 5.22 | the ball's top reads ~0.9 high over ~2 mil; bright specks round J2 (doubtful) | s_b_u2j2 |
| B.Cu | J1.1 vs TDI (TBE011/2); VCE008 vs TBE003/1; U2.C2 vs VCE007; VCW018 vs g21; U2.J2 vs TBE009/5 | 4.81; 4.90; 4.93; 4.94; 4.94 | 5.04; 5.78; 5.58; 5.43; 5.00 | -- | -- |
| B.Cu | BUCK_SW vs U4.7; VE022 vs C23.2 | 5.95-6.05; 5.48 | 3.40; 4.79 | (1b) | c9, c11 |
| In2 | VCE002 pad (GND) vs DBGEN | 4.97 | 5.33 | the survey's 4.96 | -- |
| In3 | **VCW015 pad (I2C0_SDA) vs SPIFI_MOSI (T3016/2)** | **3.56**-4.16 at x 725-726 (5.4 at 723, 7.2 at 720) | 5.30 | the photo pad bulges ~2 mil down-left beyond the round 16.25 pad | s_in3_vcw015 |
| In3 | **VCW031 pad (CAM_FRAME) vs CAM_ARESET_N (T3013/2)** | **3.60** at x 662.8 (survey 2.95 raw); 4.75-5.64 at x 661-667 | 5.61 | a narrow bump at the pad's bottom (the README's bulge) | s_in3_vcw030_031 |
| In3 | VCW030 / VCE018 / VCE017 / VCW019 pads vs traces | 5.11 / 5.19 / 5.30 / 5.32 | 5.61 / 5.35 / 5.46 / 5.50 | In3 pads read 0.15-0.5 closer (scratched photo) | s_in3_vcw030_031 |
| In1 | one net (GND) on the copper; other-net vias sit in anti-pads (hole clearance 9.6) | -- | -- | no copper-to-copper clearance between nets | -- |
| In4 | VDD / +2V8 slot | 11.3 (first part 21.3) | as photo | the only other-net copper gap; vias as In1 | -- |

The In3 bulges (VCW015, VCW031) are on a scratched, smeared photo: doubtful whether they are etched copper or grinding
smear. They are via-pad shapes (q8l's item); they matter here only if they are drawn.

**The original's smallest, per layer (design):**
- **F.Cu 4.1-4.3** single readings (CAM_DATA3 / 4, the USB pair's middle run); run means 4.45-4.6. Lands of one part (U3)
  4.5.
- **B.Cu 4.3** (USB0 diagonal; mean 4.46); land-to-trace 3.5-4.7 at C20.1 (land larger than drawn); pour-to-land 3.7 under
  C1.1.
- **In2 5.0**; **In3 5.1** (3.6 at two doubtful pad bulges); **In1 / In4** no tight copper gap (slot 11.3, anti-pads).
- Read together: the tight runs cluster at **~4.45-4.65 mil** (means) on both faces with single readings down to ~4.1-4.3
  (noise +-0.3): the original looks designed at a ~4.5-mil (0.11-0.115 mm) clearance; 0.1 mm (3.94) lies just below every
  run.

### 2b. Candidate rule values (net class clearance; the pours keep their own rules)

Drawn places below each value, from the 7-mil test DRC; "move" = the total widening a spot needs to reach the value + 0.05
(A's 5.05 target), shared between the two traces of a pair unless said.

| rule | places below (drawn) | largest move | breaks the photo match? |
|---|---|---|---|
| **3.5** | 1: BUCK_SW / U4.7 (3.40) | none: U4.7's chamfer (land fix) gives ~5.85 | no |
| **0.1 mm = 3.94** (D's way: just below the original's smallest) | 1: BUCK_SW / U4.7 | none (the chamfer) | no. Watch: if q8l draws the In3 pad bulges (3.6), they fall below; C20.1 at its photo size (~4.1) stays above |
| **4.0** | as 3.94 | none | as 3.94 |
| **4.5** | 2: U4.7 (chamfer) + the B.Cu USB0 diagonal (4.32) | USB0 diagonal 0.23 total (0.12 per trace; its photo mean is 4.46) | no. If C20.1 is redrawn at its photo size (~4.1), it needs ~0.45 or an exception |
| **5.0** (A's way, moves to 5.05) | all 17 places (the 55 items) + the near-5 ones (5.00-5.03: SPIFI_SCK / VCW009, TDO_SWO / U2.J2, six CAM fan-out neighbours, C20.1 / XTAL1, DATA2 / VW015 -- inside KiCad's tolerance today) | USB0 diagonal 0.73 (0.37 per trace; one-sided 0.73 > A's 0.65), USB0 short run 0.53, CAM_DATA3 / 4 0.52 **plus a cascade** (DATA2, DATA5, DATA6 and via VW015 sit at 5.02-5.03 beside them: 0.03-0.3 each), F.Cu USB runs 0.09-0.45, via VCW019 0.41 (0.24 if U5.6's corner is rounded), via VE022 0.26 (0 if C23.2's corner is rounded), U4.7 chamfer | per trace <= ~0.37 when split, inside the reading noise; but at six runs (USB0 diagonal / run, CAM_DATA3 / 4, the three F.Cu horizontal runs) the photo's own gap is 4.45-4.65, so the drawing would be **0.4-0.6 wider than the photo over runs 30-70 mil long**. If C20.1 is redrawn at its photo size: ~0.95 needed -> an exception |

## 3. The board edge

### 3a. Drawn copper to the outline, per layer (closest point per outline piece)

| layer | bottom-left cut (R 150.25) | left | right | bottom | top | top-left arc |
|---|---|---|---|---|---|---|
| F.Cu | **H5.1 land 2.39** (20.5, 392.5); pour ZFW01 4.75 (43.3, 420.3) | H4.1 land 16.84 | pour 17.90 | pour 18.60; U5 lands 21.31 | TH1 land 24.79 | 24.38 |
| In1 | plane 5.35 (40.9, 416.7) | 16.63 | 16.46 | 17.66 | 24.60 | 22.57 |
| In2 | pour 6.55 (38.5, 412.1) | 17.02 | 17.51 | 18.66 | 26.01 | 23.77 |
| In3 | pour 9.10 (39.7, 409.5) | 17.05 | 17.54 | 18.24 | 26.11 | 23.45 |
| In4 | plane 7.64 (36.3, 407.4) | 16.67 | 16.87 | 17.42 | 25.15 | 22.84 |
| B.Cu | **H5.1 land 2.39**; pour ZBW01 3.76 (44.0, 422.5) | H4.1 16.84 | pour 18.09 | 18.66; J1 lands 21.35 | 24.79 | 24.45 |

Away from the bottom-left cut nothing comes closer than **16.46** (In1's right pull-back); the pull-backs are the
photo's (step 6a: top 24.7-26.1, bottom 17.6-18.7, left 16.5-17.8, right 16.1-18.0).

### 3b. The photo at the bottom-left cut

The drawn cut is the mean of five photos' black cut-outs (step 2); the photos' own cut-outs there are the pipeline's
hull, not the board end, and spread widely: along rays from H5's centre at 130-175 deg the black starts at r 52.6-55.8
(F.Cu), 37.4-40.9 (F.Mask), 40.9-44.0 (B.Cu), 46-50 (In2), 39.4-41.9 (In3), 30.4-33.4 (In1 / In4, on the drawn cut),
**32.0-33.0 (B.Mask)**; the drawn cut lies at r 30.8-32.9 there.

Pour edges (photo, design) measured from the drawn cut along rays from the arc's centre: F.Cu 4.5 (135 deg; drawn 4.75),
B.Cu 3.9 (134-136 deg; drawn 3.76), In1 4.6-5.2 (138-146 deg; drawn 5.35), In2 ~7-10 ragged (drawn 6.55), In3 ~7.5-9 (drawn
9.10), In4 ~7.8-9 (drawn 7.64): the drawn outlines follow the photo within ~1.

**H5** (land d 56.8 = r 28.4, centre (44.8, 377.9); DRC `copper_edge_clearance` 2.42 to the drawn cut, at 152 deg from H5's
centre). Radial `edges` from H5's centre:

| photo | land's outer edge, r | board end / cut, r | land to board end (design) |
|---|---|---|---|
| F.Cu | 27.1-27.7 raw at 130-170 deg (28.0-28.5 at 100-115 / 180-195 deg): round, ~0.8 short facing the cut | (drawn cut 30.8-31.3) | **3.2-4.1** to the drawn cut |
| B.Cu | **cut back to 25.1-25.6** at 140-180 deg (27.5-29.4 elsewhere) | (drawn cut) | 5.2-6.8 to the drawn cut |
| B.Mask (intact board, mask on) | land visible to 26.9-27.8 at 140-170 deg (as at 100-130 deg) | **black from 32.0-33.0** | **3.6-4.6** from the land's design edge (28.4); this end lies 0.7-1.7 outside the drawn cut |

So the original's H5 land is round (B.Mask shows it whole; the B.Cu cut-back on the ground copper photo is most likely
damage at the chipped corner), and it sits **~3.6-4.6 mil from the board end** where the board end is best seen (B.Mask),
**2.4 from the drawn cut** (the drawn cut sits ~1-1.5 inside B.Mask's end there). Crops: h5_F.Cu, h5_B.Cu, h5_B.Mask (+
h5_F.Mask_photo), and the inner layers bl_In1.Cu / bl_In2.Cu / bl2_In2.Cu / bl_In3.Cu / bl_In4.Cu (drawn only).

### 3c. Options for the edge rule (now 3.5, provisional)

| option | value | below it | effect |
|---|---|---|---|
| keep / the original's smallest (D's way) | 3.5, or 3.75 (B.Cu's pour 3.76 drawn, ~3.9 photo) | **H5's land only** (2.39) | one documented exception for H5 (a named rule as D's `edge_P1_S1_S4`, min ~2.3); no fill changes (at 3.75 KiCad clips nothing: B.Cu's pour is 3.76) |
| H5 included | ~2.3 | nothing | no exception, but a very low board value |
| fab-friendly | 8 mil (0.2 mm) or 10 mil (0.25 mm) (general fab practice for routed edges, ~0.2-0.3 mm: check the chosen fab) | H5's land (exception); the bottom-left pours F.Cu 4.75 / B.Cu 3.76 / In1 5.35 / In2 6.55 / In4 7.64 (and In3 9.10 at 10 mil) | KiCad pulls the fills back along ~100 mil of the chipped cut by up to ~4 mil (no join runs through those edges as far as the outlines show; a fill check would confirm); every other edge passes up to ~16 |
| move the bottom-left cut to B.Mask's end | the cut ~1-1.5 farther out near H5 | H5 then ~3.6-4.6 | changes the step-2 outline (the user chose the photos' mean cut there); with 3.5 no exception left |

## Summary for the method discussion

- **All 52 trace-pair items are faithful**: the original runs its USB pairs and CAM_DATA3 / 4 at 4.45-4.65 mil (run means),
  the drawing reproduces each trace's centreline within 0.1 on average.
- **Three land shapes** cause the rest: U4.7's 45-degree chamfer (3.40 -> ~5.85 when drawn: a drawing error), U5.6's
  and C23.2's rounded corners (4.64 / 4.79 at a square corner; the photo's closest gaps 4.81 / 5.48) -- etch rounding
  or a rounded land type is q8l's question.
- **Rule choice**: 0.1 mm (3.94) or 4.0 clears everything once U4.7's chamfer is drawn, with no move; 4.5 needs one
  0.23 widening (USB0 diagonal); 5 mil needs moves at all 17 places (largest 0.73 total / 0.37 per trace) incl. a cascade
  through the CAM fan-out, and leaves the drawing 0.4-0.6 wider than the photo along six runs.
- **Photo-tighter spots to keep in mind if lands / pads are redrawn**: C20.1 vs XTAL1 (photo 3.5-4.7), the In3 pad bulges
  VCW015 / VCW031 (3.6), U3's lands (4.5-4.9), the pour band under C1.1 (3.7-4.9).
- **Edge**: away from the bottom-left cut every copper is >= 16.46 from the edge; at the cut the pours come 3.76-9.1 and
  H5's land 2.39 (photo: ~3.6-4.6 from B.Mask's board end). 3.5 (or 3.75) with an H5 exception is D's way; a fab value of
  8-10 mil trims the corner's fills and still needs the H5 exception.
