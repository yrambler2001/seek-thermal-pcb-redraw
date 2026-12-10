# Board B step 5a: outer-layer width survey (F.Cu, B.Cu), surveyor `wso`, 2026-12-01

Report only: no project file changed. Raw tool output for every spot: `work\B\views\wso\rF1.txt`, `r2.txt` (2nd batch, F + B),
`rB1.txt`, `rBd.txt` (dogbones), `rN.txt` (noise); spot lists `sF.txt`, `sB.txt`, `sBd.txt`, `s2.txt`, `sN.txt`.

## Method
- Spots chosen by eye on `view.py` crops (overviews zoom 2, areas zoom 2.6-4, necks zoom 5-14) and the agreed reading's notes, on
  straight runs >= ~8 mil from bends / pads / vias. Helper `work\B\views\wso\mb.py` only runs `measure.py`: `cut --len 12` at the
  spot (nearest plateau = the trace), then `width --len 10` at that plateau's centre, same angle (0 = cut along x, 90 along y,
  45 / 135 diagonals). Widths below = `width --len 10` (Otsu); thr and dark / light levels as printed. No fixed `--thr` was needed
  near the edges (levels stayed ~70-90 / 220-240 everywhere, also at y 25 and y 441).
- Gaps: `width --dark --len 10` with no `--angle` (the tool picks the narrowest direction). Rings: `circle --rmax 13` (first
  light->dark edge with r > 5.5 = outer ring edge). Lands: `rect --hint`. Cut-back: circle fit, then `cut --len 16` through the
  fitted centre toward the other-net copper and across. Necks: `cut` series along the neck / `width` (auto angle).
- About 120 F.Cu and 150 B.Cu readings (incl. dogbones, noise and neck series).

## F.Cu widths (raw, mil; F.Cu ring offset -0.2, see Rings)
| x | y | angle | width | thr | dark / light | note (kind, group, pads) |
|---|---|---|---|---|---|---|
| 318 | 229.8 | 90 | 3.46 | 153.5 | 78/230 | thin, short (20 mil): g18 U3.2-VW013 CAM_VCC2 |
| 314 | 239.7 | 90 | 4.65 | 154.5 | 77/230 | thin: g19 U3.3-VW016 |
| 330 / 419.9 / 446.6 / 446.6 | 274.8 / 244.9 / 200 / 165 | 90 / 45 / 0 / 0 | 3.93 / 4.62 / 4.08 / 4.04 | 155-158 | 78-82/230-233 | thin: g20 U3.7-VW006 CAM_CTRL |
| 330 / 345 / 500 / 600 / 690 / 765 | 283.9 / 283.9 / 314.7 / 314.8 / 314.7 / 287.5 | 90 | 4.07 / 4.10 / 4.98 / 4.51 / 4.41 / 4.67 | 153-158 | 79-84/226-233 | thin: g21 U3.8-VCE020 CAM_FRAME |
| 330 / 345 / 424.5 | 292.8 / 292.9 / 360 | 90 / 90 / 0 | 4.10 / 4.20 / 4.37 | 152-158 | 77-84/229-233 | thin: g22 U3.9-VW026 CAM_DATA0 |
| 330 / 345 / 408.9 | 301.9 / 301.9 / 370 | 90 / 90 / 0 | 4.11 / 4.16 / 4.21 | 153-158 | 77-83/231-233 | thin: g23 U3.10-VW027 CAM_DATA1 |
| 328 | 311.0 | 90 | 4.05 | 157.5 | 80/232 | thin: g24 U3.11-VW020 |
| 325 / 367.1 / 470 / 515 / 570 / 650 / 740 | 319.7 / 380 / 403.8 / 403.4 / 371.5 / 334.5 / 334.5 | 90/0/90/90/45/90/90 | 3.80 / 4.11 / 4.38 / 4.68 / 4.61 / 4.61 / 4.71 | 151-155 | 76-81/227-232 | thin: g25 U3.12-VCE028 CAM_MCLK |
| 322 / 314 | 356.2 / 364.9 | 90 | 3.72 / 3.92 | 151-153 | 77/226-229 | thin: g27 U3.16-VW024, g28 U3.17-VW025 |
| 540 / 630 | 441.2 / 398.7 | 90 / 45 | 4.50 / 4.80 | 155.5-156.5 | 76-79/231-239 | thin: g30 R1.2-VCW028 BUCK_MODE (near bottom edge, Otsu ok) |
| 595.9 / 595.7 / 650 / 660 | 150 / 220 / 66.7 / 273.2 | 0/0/90/90 | 4.74 / 4.45 / 4.50 / 4.50 | 152-160 | 80-86/226-232 | thin: g12 VCW006-U5.6 SPIFI_SCK |
| 618.4 / 653.9 / 653.9 | 185 / 125 / 138 | 0 | 4.16 / 3.34 / 3.48 | 155-158 | 80-82/231-236 | thin: g11b VCW010-U5.7 SIO3 (x654 leg the narrowest plain trace on F) |
| 804.4 / 760 / 740 | 237 / 177.1 / 177.2 | 0/90/90 | 4.11 / 4.07 / 4.07 | 151-158 | 75-81/227-234 | thin: g13 U5.5-VCE017 (short); g10 L6.1-U5.8 +2V8 |
| 862 / 858.2 / 747.6 / 772 / 847.6 | 170.6 / 78 / 60 / 30.6 / 116.4 | 90/0/0/90/135 | 4.37 / 4.72 / 4.51 / 3.59 / 4.27 | 153-160 | 76-87/227-232 | thin: g09 L6.2-VCE007, g07 R26.2-VCE004, g05 x748, g05 R25.2-C12.1, g08 L7.2-VCE006 |
| 826.8 / 826.7 / 880 / 911.7 | 300 / 335 / 384.7 / 335 | 0/0/90/0 | 4.70 / 4.65 / 4.27 / 4.65 | 155-160 | 81-86/227-233 | thin: g39 VCE018-VCE030, g40 VCE021-VCE036 |
| 947.7 / 1000 / 1022 | 342 / 366.1 / 366.4 | 0/90/90 | 4.24 / 4.65 / 4.01 | 153-156 | 79-82/226-233 | thin: g41 VCE023-VE030 |
| 937.6 / 1000 / 1040 / 1078.2 / 938.5 | 165 / 134.4 / 134.4 / 175 / 238 | 0/90/90/0/0 | 4.03 / 4.18 / 4.28 / 4.22 / 4.28 | 155-159 | 80-85/229-234 | thin: g32 USB_DM_CONN J2.2-VE015 / -VE034 |
| 1067.5 / 1150 / 1278.1 / 1278.2 / 1250 | 380 / 415.1 / 300 / 250 / 203.3 | 0/90/0/0/90 | 4.62 / 4.44 / 4.40 / 4.76 / 4.48 | 155-161 | 80-87/227-236 | thin: g32 USB_DM_CONN on to J6.2 |
| 946.5 / 1010 / 1069.2 / 946.8 / 1076.5 / 1140 / 1269.1 | 165 / 143.1 / 180 / 238 / 370 / 406.3 / 300 | 0/90/0/0/0/90/0 | 4.13 / 4.26 / 4.16 / 4.21 / 4.21 / 4.61 / 4.65 | 155-161 | 80-85/225-235 | thin: g33 USB_DP_CONN (y212.4 west of the x1269 corner: 5.35 / 6.52 = corner, excluded) |
| 971.6 / 1040 / 1060 / 1090 | 222 / 272.1 / 272.1 / 272.1 | 0/90/90/90 | 4.02 / 4.47 / 4.46 / 4.60 | 153-156 | 77-79/229-235 | thin: g34 USB0_ID J2.4-VE023 |
| 812.4-813.4 | 60 / 75 / 92 / 110 / 128 / 145 | 0 | 3.58 / 3.81 / 3.92 / 3.51 / 3.85 / 3.61 | 153-158 | 77-80/228-238 | strip g06 (right sides of R26.1 / L7.1 / C13.1); 5.34-5.65 at its ends y 40 / 160 / 175: neck N8 |
| 791.9 / 792.1 / 832.3 / 831.2 / 637.7 / 314 | 83 / 118 / 153 / 48.2 / 115 / 338 | 0 (last 90) | 4.16 / 3.96 / 4.31 / 4.06 / 4.26 / 3.83 | 150-158 | 73-84/219-232 | thin short links (land-land / land-via): R26.1-L7.1, L7.1-C13.1, C13.2-L6.2, C12.2-R26.2, VCW009-C22.1, U3.14-VW022 |
| 665 / 714.5 / 764.5 / 806.2 | 418 / 418.9 / 418.9 / 407.5 | 90/90/90/0 | 8.35 / 7.88 / 8.24 / 8.43 | 154-156 | 80-85/219-221 | wide short links: U5.1-VCW032, U5.2-VCW033, U5.3-VCE033, VCE032-U5.4 GND |
| 912.3 / 991.4 / 1218.3 | 215.6 / 215 / 318.5 | 0 | 8.15 / 7.95 / 10.73 | 150-165 | 75-88/219-237 | wide short links: J2.1-VCE013 VBUS, J2.5-VCE014, VE028-J6.5 |
| 1142 / 1136 / 1130 | 134.2 / 134.8 / 136.1 | 90 | 8.16 / 9.29 / 12.10 | 155-158 | 78-79/230 | wide link g36 VE008-J6.1 VBUS (22 mil long, widens into VE008's flare) |
| 637.5 / 443 | 182.5 / 432.2 | 0 / 90 | 6.37 / 6.83 | 162.5 / 153.5 | 87/234, 79/227 | between: C22.2-VCW022 +2V8, VW033-R1.1 GND (both whole-length flare links) |

No plain wide **run** on F.Cu: F.Cu's wide copper is the pours and the short land / via links above.

## B.Cu widths (raw, mil; B.Cu ring offset +0.2)
| x | y | angle | width | thr | dark / light | note (kind, group, pads) |
|---|---|---|---|---|---|---|
| 107.5 / 107.4 | 216 / 140 | 0 | 4.36 / 4.34 | 150-154 | 71-77/228-232 | thin: g05 VW015-R28.2; g06 VW005-R28.1 (short neck) |
| 460 / 476 | 312.0 / 311.8 | 90 | 4.05 / 3.91 | 152-155 | 72-75/234-235 | thin: g08 C7.1-TP9 +2V8 |
| 480 / 520 / 620 / 700 / 780 | 403.3 / 403.4 / 369.5 / 369.6 / 370 | 90 | 4.00 / 4.00 / 4.33 / 4.32 / 3.96 | 153-156 | 78-80/229-234 | thin: g13 / g28 VW026-U2.K2 |
| 558.7 / 515.7 / 545 | 318 / 170 / 184.6 | 0/0/90 | 3.90 / 4.24 / 4.21 | 151-154 | 72-74/231-235 | thin: g15 R8.1-H10; g18 TH1-R9.1-C11.1-D9 |
| 515.2 / 565 / 600 / 620 | 120 / 149.3 / 130.1 / 130.2 | 0/90/90/90 | 4.17 / 4.28 / 4.09 / 4.25 | 150-154 | 74-77/229-233 | thin: g19 R9.2-D10, g20 VCW013-D8 |
| 638 / 700 / 770 | 224.6 / 224.5 / 224.7 | 90 | 4.14 / 3.97 / 4.04 | 150-155 | 74-75/228-237 | thin between U2 rows F / G: R22.2-U2.F3 |
| 900.5 / 930 / 950 / 795 | 68 / 47.2 / 47.3 / 98.8 | 0/90/90/90 | 4.09 / 4.55 / 3.87 / 4.18 | 150-155 | 68-74/230-236 | thin: g02 B1-X1.1, g03 B2-VCE003 |
| 794.6 / 840 / 858.4 / 890 | 130.5 / 130.2 / 146.9 / 114.4 | 0/90/90/90 | 4.92 / 4.23 / 4.37 / 4.01 | 150-154 | 73-75/227-233 | thin in the ball field: C4-VCE008, VCE006-D3, D2-D1, C1-X1.3 |
| 950 / 985 / 950 / 980 | 197.3 / 197.1 / 206.1 / 205.9 | 90 | 4.24 / 4.04 / 4.25 / 4.00 | 155-158 | 78-82/232-234 | thin: USB0 pair g11 E2-L3.7 USB0_DM, g12 E1-L3.6 USB0_DP |
| 890.9 / 950 / 1010 / 1070 / 1097.3 | 245 / 274.5 / 274.4 / 274.4 / 262 | 0/90/90/90/0 | 4.20 / 4.31 / 4.25 / 4.06 / 4.12 | 152-156 | 77-82/230-233 | thin: g16E F1-VE023 + L3.4 branch |
| 858.4 / 891 / 965 / 880 / 911.8 | 300 / 347 / 414.7 / 287.5 / 325 | 0/0/90/90/0 | 3.72 / 4.11 / 4.49 / 3.75 / 3.93 | 149-155 | 73-79/226-235 | thin: g19 H3-J1.4, g20 H2-R3.1-J1.1 |
| 970 / 995 / 1005 / 1174.3 / 1240 | 403.8 / 245.6 / 163.3 / 200 / 215.5 | 90/90/90/0/90 | 4.45 / 4.33 / 4.30 / 4.19 / 4.23 | 145-156 | 69-78/226-236 | thin: g40 VCE030-J1.3, g41 VCE016-L3.5, g42 VE011-C21.2, g56 strip, g58 VE016-U4.2 |
| 1050 / 1090 / 1100 / 1050.2 | 319.4 / 319.4 / 25.2 / 48 | 90/90/90/0 | 3.55 / 3.47 / 3.20 / 3.82 | 150-153 | 69-76/230-241 | thin, low end: g35 middle band (plain), g43 R10.1-VE003 I2C0_SDA (3.20 at y 25, levels fine) |
| 1107.4 / 1107.6 / 1107 | 157 / 165 / 173 | 0 | 4.96 / 5.37 / 6.24 | 152-155 | 75/231-236 | own-width candidate: g48 VBUS L3.1-VE008 strip (6.24 next to the diagonal's junction) |
| 355 / 362 / 378 (370) | 214.0 / 213.9 / 213.9 | 90 | 7.54 / 7.16 / 7.12 (6.75) | 150-154 | 71-72/231-235 | **mid**: g07 VW013-C17.2 CAM_VCC2 (9.64 at x350 = junction) |
| 313 / 320 / 327 / 298.6 | 290 / 283 / 276 / 311 | 45/45/45/0 | 7.29 / 7.24 / 7.27 / 7.14 | 152-156 | 71-75/233-237 | **mid**: g09 TP2-R2.2 CAM_VCC14 (diagonal and the x299 leg; 8.32 at y305 nearer TP2) |
| 376.8 / 376.7 / 376.8 | 318 / 336 / 325 | 0 | 7.37 / 7.46 / 7.47 | 155-157 | 77/234-236 | **mid**: g10 VW024-R2.1 CAM_VCC16, x376 leg (8.92 at y310 near the NW bend) |
| 255 / 262 / 270 / 315 / 322 / 334 | 355.8 / 355.9 / 355.8 / 368.5 / 368.7 / 368.6 | 90 | 9.23 / 9.29 / 9.24 / 10.12 / 9.22 / 9.22 | 154-159 | 75-80/231-236 | **wide**: g10 C3.2-C15.1-VW024 CAM_VCC16 |
| 262 / 266 / 267.2 / 267.2 | 320.8 / 321.6 / 220 / 230 | 90/90/0/0 | 9.46 / 11.04 / 9.54 / 9.69 | 156-158 | 76-77/236-237 | **wide**: g09 C16.2-TP2 CAM_VCC14 (irregular); g01 VW009-C16.1 GND trace |
| 1135 / 1142 / 1153.4 / 1153.5 / 1207 | 300.4 / 300.2 / 278 / 270 / 282.1 | 90/90/0/0/90 | 9.78 / 9.75 / 9.70 / 9.64 / 9.36 | 154-158 | 78-81/227-235 | **wide**: g34 VDD VE027-C23.1 / TP7-L8.1 (11.4 at C23.1, 10.3-13.4 flaring into L8.1) |
| 1305 / 1315 / 1324 | 167.1 / 167 / 167.2 | 90 | 9.31 / 9.42 / 9.28 | 152-154 | 77-78/228-230 | **wide**: g51 VIN C1.1-U4.4 |
| 1206 / 1210 / 1216 / 1284 / 1290 | 182.4 / 182.4 / 182.5 / 261.5 / 262.1 | 90 | 9.46 / 9.28 / 9.22 / 9.04 / 10.19 | 147-154 | 75-76/221-231 | **wide**: g57 BUCK_FB R24.2-U4.3; g55 BUCK_SW U4.1-L8.2 |
| 472 / 477 / 482 | 240.8 / 240.7 / 240.1 | 90 | 6.15 / 6.48 / 8.88 | 151-152 | 73/227-230 | link (tapers land to land): g16 U1.3-C14.1 VIN_LDO |
| 472 / 477 / 482 / 495.4 | 266.3 / 266.8 / 267.9 / 254.6 | 90/90/90/0 | 6.20 / 7.12 / 9.18 / 6.09 | 151-154 | 70-73/228-233 | links: U1.4-L27.1, C14.1-L27.1 (VIN_LDO); g17 L27.2-VW019 VIN 9.75 |
| 980 / 990 / 1010 ; 1050 / 1070 ; 400.2 | 185.2 / 184.8 / 186.5 ; 262 ; 256 | 90 / 0 | 6.50 / 7.53 / 9.24 ; 6.85 / 6.59 ; 7.12 | 151-158 | 64-80/230-234 | not constant (pour-like bands, step 6): g42 band A C21.2-L3.8 GND, g41 dead-end band, g08 band at R2's right ends |

**U2 dogbones (B.Cu, cut across the neck at its middle, `--len 6`; ball-ring c-c 21-23):** thin, 29 necks: 5.13-6.88, mean 6.16
+- 0.35 (e.g. A10-VCW001 6.65, B8-VCW010 5.73, A7-VCW006 5.75, E6-VCW020 5.83, F5-VCW023 5.97, J1-VCE022 5.13, K3-VCE028 6.02).
Wide, 7: C8-VCW009 9.64, G8-VCW024 9.50, D5-VCE005 9.51, D4-VCE005 9.74, J3-VCE025 9.43 (GND), K5-VCE027 9.32 (VDD),
C2-VCE004 8.16 (VSSA). Longer wide links: E5-VCE009 (VDD, c-c 35.4) 9.83-10.27, F10-VCW021 (VDD, c-c 32.8) 11.0-11.5.

## Noise (raw)
| spot | 5 readings at -2..+2 mil along the run | sd | thr 140 / mid / 170 |
|---|---|---|---|
| F g21 (600, 314.8) | 4.67 4.54 4.51 4.61 4.56 | 0.06 | 4.61 / 4.51 / 4.42 |
| F g32 (1000, 134.3) | 4.20 4.20 4.18 4.14 4.07 | 0.05 | 4.31 / 4.20 / 4.10 |
| F g12 (595.7, 150) | 4.89 4.74 4.74 4.72 4.58 | 0.11 | 4.91 / 4.77 / 4.66 |
| F g39 (826.9, 300) | 4.83 4.79 4.70 4.82 5.04 | 0.12 | 4.83 / 4.71 / 4.61 |
| F g25 (650, 334.5) | 4.71 4.73 4.61 4.61 4.49 | 0.10 | 4.72 / 4.61 / 4.51 |
| B g13 (480, 403.2) | 3.86 3.91 4.00 4.05 3.92 | 0.08 | 4.11 / 4.00 / 3.86 |
| B g16E (1010, 274.4) | 4.33 4.20 4.25 4.14 4.31 | 0.08 | 4.33 / 4.26 / 4.18 |
| B g19 (891, 347) | 4.10 4.02 4.11 4.06 4.25 | 0.09 | 4.19 / 4.11 / 4.01 |
| B g51 (1315, 167) wide | 9.31 9.36 9.42 9.29 9.19 | 0.08 | 9.51 / 9.42 / 9.31 |
| B g34 (1215, 282.5) wide | 9.81 10.10 10.29 10.59 10.86 | (trend: flare into L8.1, not noise) | 10.39 / 10.29 / 9.15 |

One reading scatters +-0.05-0.12 sd (+-0.2 range) along a run; between traces of one kind sd ~0.3. Otsu sits at the mid-level
(fixed mid thr = Otsu within 0.05); 15 grey levels of threshold move a width by ~0.1 (both edges).

## Smallest gaps (raw, `width --dark`, auto angle)
| layer | where | gap | note |
|---|---|---|---|
| F | (942.5, 238) | **4.11** | USB_DM x938 / USB_DP x947 below J2 (smallest F gap) |
| F | (1145, 410.4) / (1072, 380) / (1010, 138.7) / (1273.5, 300) / (1073.75, 175) / (942, 165) | 4.31 / 4.41 / 4.49 / 4.53 / 4.67 / 4.77 | the J2 -> VE015 / VE017 and J6 USB pair, all runs |
| F | (302.5, 288.3) / (302.5, 252.2) | 4.70 / 4.91 | U3 bond lands 8-9, 4-5 |
| F | (345, 288.35) / (345, 297.35) / (330, 279.3) | 4.81 / 4.82 / 5.07 | U3 fan-out trace-trace (9.0 pitch) |
| F | (649.5, 130) / (1216, 405) | 5.02 / 5.48 | C22.1 finger - SIO3 trace; g33 end at VE033 - g32 rise |
| F | (1000.8, 200) / (405.3, 350.5) / (922.3, 195) / (906.4, 303.4) | 7.36 / 7.77 / 8.74 / 8.90 | J2.5 - pour; trace - VW023 ring; J2.1-J2.2 lands; trace - VCE022 ring |
| B | (980, 201.5) / (950, 201.7) | **4.37** / 4.57 | USB0 pair (USB0_DM / USB0_DP), smallest B gap |
| B | (622.2, 229.8) / (790, 146.1) / (622.2, 219.5) | 4.65 / 5.19 / 5.41 | trace - U2 ball (G9, D4, F9) |
| B | (724, 185.4) / (514.5, 152.5) | 5.53 / 5.54 | U2.E6 ball - VCW023 ring; g19 - g18 traces |
| B | (853.5, 303.6) / (800, 146.1) / (906, 303.4) / (917, 314.6) / (556, 343) | 6.05 / 6.11 / 6.17 / 6.40 / 6.62 | trace - ball J2 / D3; trace - rings VCE022, VCE023, VCW027 |
| B | (558.6, 213.5) / (905, 41.8) | 8.18 / 9.51 | F3-R22.2 trace - VCW021 ring (not 3-4 as a reader estimated); g02 - VCE001 |

## Rings (via artwork) and lands
| layer | type | n | mean | sd | min | max | vs decided | offset to ADD |
|---|---|---|---|---|---|---|---|---|
| F.Cu | N | 22 | 15.65 | 0.32 | 15.08 | 16.00 | 15.5 | -0.15 |
| F.Cu | L | 5 | 18.05 | 0.29 | 17.71 | 18.41 | 17.6 | -0.45 |
| B.Cu | N | 20 | 15.25 | 0.32 | 14.48 | 15.66 | 15.5 | +0.25 |
| B.Cu | L | 5 | 17.49 | 0.05 | 17.42 | 17.56 | 17.6 | +0.11 |

N: F VW005 VW015 VW018 VW019 VW023 VCW001 VCW007 VCW013 VCW017 VCW021 VCW025 VCE005 VCE012 VCE022 VCE026 VCE029 VE002 VE007 VE009
VE024 VE027 VE032; B VW006 VW017 VW020 VW025 VW027 VCW003 VCW022 VCW025 VCW032 VCW033 VCE013 VCE014 VCE017 VCE033 VE020 + dogbone vias
VCW001 VCW006 VCE010 VCE024 VCE028. L: VE015 VE016 VE017 VE033 VE034 on both (on F the L rings with traces read 17.9-18.4, the free
VE016 17.71). Weighted by n: **F.Cu reads ~0.2 wide (offset -0.2), B.Cu ~0.2 narrow (offset +0.2)**; F - B = 0.40 (N) / 0.56 (L).
Lands (drawn from these photos in step 3, so only a cross-check): F U5.6 15.89 x 31.20 (drawn 15.45 x 31.05), J2.3 w 11.19 (11.14),
J6.4 h 17.66 (17.65), R1.2 h 17.61 (17.7); B R9.2 17.87 x 17.47 (17.7), U6.3 26.47 x 9.97 (26.8 x 9.94), L3.6 h 7.77 (7.65),
U2 balls (A9 C9 E9 G9 J9 B5 G4 H5) 15.28 +- 0.55 (drawn 15.45). F lands read +0.0..+0.4, B -0.3..+0.2: same sign as the rings.

## Cut-back rings: none (rings round within ~+-0.3)
Circle radius R vs the outer edge toward the close other-net copper (r+) and away / across:
F: VCE030 (g40, E) R 7.74 / r+ 7.76; VCE022 (g40) 7.96 / 7.95; VW026 (g23) 7.94 / 7.99; VW023 (g23) 7.81 / 7.81; VW020 7.97 / 7.94;
VE016 (between the USB DM / DP traces N and S) 8.86 / 9.00, 8.92; VE019 7.82 / 7.87; VW027 R 7.50, r+ 6.94 toward x424.5 but no
other-net copper within 16 mil on that line (across 7.82): one low reading, not a cut-back. B: VCW021 (F3 trace S) 7.81 / 7.76;
VCW027 (g15) 7.74 / 7.92; VCW025 (g15) 7.55 / 7.76; VCE021 / VCE023 / VCE026 (g20 W) 7.80 / 7.83, 7.79 / 7.94, 7.73 / 7.78;
VCE022 (g20 E) 7.83 / 7.93; VCE001 (g02 S) 7.64 / 7.45; VCE036 (g19 N) 7.91 / 7.73. **Board B's outer rings are round (as C).**

## Necks
| neck | layer | narrowest (x, y) | readings along it | trace or pour neck | what it joins | crops (`work\B\views\wso\`) |
|---|---|---|---|---|---|---|
| N1 | B | **3.38** (186.0, 310) | cut 0 at y 306-370: 3.62 3.38 3.67 [spoke] 3.84 3.54 3.54 3.70 3.60 3.47 3.95 [spoke] 3.84 3.45 3.96 | trace-like strip of constant ~3.6 (parallel edges), interrupted by C4.1 / C3.1 side spokes at y 318-322 / 354-358 | C15.2 / VW030 / VW031 pour piece to the big west pour (g01) | neck_N1.png, neck_N1_marked.png |
| N2 | F | **1.33** (1114.4, 239.8) | cut 41 deg: 2.26 1.87 1.59 1.33 1.33 1.76 2.25 2.67 2.82 3.26 3.94 (thr 155: 1.30 min) | pour hairline (g17) between VE017's anti-pad and VE018's upper-left relief | g17 pour on both sides of the clearances (VE018 / VE011 side) | neck_N2.png, neck_N2_marked.png |
| N3 diag strip | F | 4.55 (1264.2, 347.2) | x+y ~1611.5: 4.55 5.03 5.72, 9.49 at the tongue | pour strip of trace width (4.6-5.0) beside the USB traces | g17 right pour -> tongue -> bottom strip | (>= 3.5: no crop) |
| N3 below VE004 | F | 6.02 (1188.2, 108.1) | 6.02, 7.27 (x1181), 7.18 (x1195) | pour neck (the strip y 103-111 between VE004's anti-pad and J6.1's clearance) | g17 top band to the right pour | -- |
| N3 tongue | F | 6.96 (1268, 343.7) | 6.96, 7.95 (1275, 337.6), 9.49 | pour neck | g17 right pour to the diagonal strip | -- |
| N3 x~1053 | F | 9.69 (1053.0, 120.7) | 9.69, 11.63, 11.08 | pour neck (VE005 relief - trace clearance) | g17 top area | -- |
| N3 (1078-1088, 131-141) | F | 14.62 (1083, 136) | 14.6-16.8 | pour neck | g17 top area -> VE014 pour | -- |
| N3 H2 - VE009 / E of VCE032 | F | 13.34 / 12.53 (826.8, 381.5) | 13.3-14.1 / 12.5-17.4 (spots by eye; not lower found) | pour necks | g17 | -- |
| N4 | F | **2.28** (500, 413.6) | y~414: 3.25 (x460), 3.00 (480), 2.28 (500) | dead-end pour sliver | R1.1 (GND) only, dead end | neck_N4*.png |
| N5 | F | **2.52** (704.9, 245.9) | x+y~951: 2.52, 3.21, 7.70 (block) | pour sliver | VCW024's isolated island (strip - block) | neck_N5*.png |
| N6 | F | **1.95** (630, 324.8) | y 324.8: 1.95 (x630), 2.00 (660), 2.06 (700) | constant 2.0 pour sliver between the g21 / g25 clearances | VCW027's isolated island to its extension x720-787 | neck_N6*.png |
| N7 | F | **0.75** (659.5, 383.0) | 0.75, 0.93 | hairline | g17 to an empty pour island x600-645 y410-443 | neck_N7*.png |
| N8 | F | 3.51 (813.0, 110) | 3.58 3.81 3.92 3.51 3.85 3.61; ends 5.3-5.65 | trace-like strip ~3.7 (borderline) | right sides of R26.1 / L7.1 / C13.1 (g06, already joined by the x792 necks) | neck_N8*.png |

Plain traces at the low end of thin (not necks, no crops): F g11b x654 3.34 / 3.48, g18 3.46; B g43 3.20, g35 band 3.47 / 3.55.

## Summary
- **F.Cu raw**: thin 73 spots 4.30 +- 0.33 (3.34-4.98); the U3 fan-out within ~45 mil of U3 reads **4.02 +- 0.28** (n 13) and the
  same traces farther on 4.4-5.0 (g21: 4.07 / 4.10 at x 330 / 345, 4.41-4.98 at x 500-765): narrower near U3 by ~0.35;
  all other thin 4.36 +- 0.32 (n 60); USB DM / DP 4.35 +- 0.21. No plain wide run; wide short links 7.88-8.43 (U5, J2, VCE032)
  and 9.3-12 / 10.7 (J6.1 VBUS, J6.5 links, flared); between: 6.37 / 6.83 (whole-length flare links).
- **B.Cu raw**: thin 49 spots **4.11 +- 0.28** (3.20-4.92), USB0 pair 4.13; **mid 7.32 +- 0.15** (7.12-7.54, n 9: the three sensor
  supply legs into R2's 0.4 mm lands, CAM_VCC2 / 14 / 16); **wide 9.48 +- 0.31** (9.04-10.19, n 21: CAM_VCC16 / CAM_VCC14 feeds,
  VDD, VIN, BUCK_FB, BUCK_SW, a GND trace); own-width candidate VBUS L3.1-VE008 strip 4.96 / 5.37 (C: 4.8 design).
  Nothing between the groups except tapering links (U1 6.1-9.2) and pour-like bands (6.5-9.2, step 6).
- **Dogbones**: thin necks 6.16 +- 0.35 raw at mid-neck (5.13-6.88); wide 8.16-9.74 (7) plus E5-VCE009 / F10-VCW021 ~10-11.5.
- **Offsets (rings)**: F.Cu -0.2, B.Cu +0.2. Corrected: F thin 4.10 (U3 fan-out 3.82, rest 4.16), F links 7.97;
  B thin 4.31, mid 7.52, wide 9.68, dogbone thin 6.36 / wide 9.53. Gaps corrected (raw - offset): F min 4.31, B min 4.17.
- With the ring offsets F's thin traces end 0.2 below B's although the USB nets on both faces should share one width: the ring
  offsets over-separate the faces for traces (raw F - B: rings 0.40-0.56, thin traces 0.19).

## Proposal (the orchestrator decides; combine with `wsi`)
- **Not C's 3 / 9**: B's thin traces read ~4.1-4.3 (C's 2.65-2.8 raw), wide 9.5 raw; 3 would be 1.2 under, 9 0.5-0.7 under.
- **Thin: 0.11 mm = 4.33** (corrected means F 4.10-4.16, B 4.31; both within ~0.2) is the closest round metric value; 0.1 mm =
  3.94 fits only F's U3 fan-out (3.82). Trace + gap pitch (USB pairs 8.7-9.0, U3 fan-out 9.0) is also consistent with 0.1 / 0.125 mm
  (8.86), so if the orchestrator prefers the common 0.1 mm it needs offsets ~0.25 more negative than the rings give. Alternative
  without a round value: `w 4.2` (mean of both faces) with offsets F -0.1 / B +0.1 (makes the thin traces agree, rings split +-0.2).
- **Mid: 0.19 mm = 7.48** (B corrected 7.52; 0.2 mm = 7.87 is 0.35 off) for the CAM_VCC2 / CAM_VCC14 / CAM_VCC16 legs into R2.
- **Wide: 0.25 mm = 9.84** (B corrected 9.68; 0.24 mm = 9.45 equally close). Offset-free check on B: wide - thin = 5.37 raw ->
  0.11 / 0.25 (5.51) or 0.1 / 0.24 (5.51) fit, 0.1 / 0.25 (5.91) does not.
- **Own width**: B VBUS L3.1-VE008 strip ~5.2-5.6 design (2 clean spots; measure 1-2 more when drafting); F's U3 fan-out could keep
  its own ~3.8-3.9 (0.1 mm) near U3 if the drafter sees the step on the photo, else thin.
- **Dogbones / short links** (C's rule): narrowest corrected <= ~6.5-7 -> thin (all 29 thin necks 5.3-7.1 corrected: flare);
  >= ~8 -> wide (the 7 wide + E5 / F10). F links 7.9-8.4 raw (U5.1-3, VCE032-U5.4, J2.1 / J2.5, VE008-J6.1, VE028-J6.5) -> wide;
  C22.2-VCW022 6.37 and VW033-R1.1 6.83 raw are whole-length flare links (land to ring ~4-6 mil) -> thin as on C; B U1.3-C14.1 /
  U1.4-L27.1 / C14.1-L27.1 narrowest 6.1-6.2 raw tapering to 9 at the other land: mid or zone (say so in the report).
- **Necks for the user** (crops above): N1 (B, 3.4-3.9 constant: a thin track would carry C15.2's join), N2 (F hairline 1.3),
  N4-N7 (F slivers 0.75-2.5, all dead ends or isolated islands), N8 (F strip ~3.7, borderline). Rings: round, no cut-back.
