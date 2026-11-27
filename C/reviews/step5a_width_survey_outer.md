# Board C step 5a: width survey of the outer layers (F.Cu, B.Cu) -- surveyor wso (2026-11-27)

Saved by the orchestrator (the agent could not write the file and returned the report as text). Opus; report only, no
project file changed. Scratch scripts, outputs and crops: `work\C\views\wso\`. All numbers raw `measure.py C` readings
on the registered photos (mil).

## Method
- Spots chosen by eye on bare `view.py` crops (`work\C\views\wso\f_*.png`, `b_*.png`); centreline found with `cut`
  first; widths `width LAYER X Y --angle A --len 10` (A = profile direction across the trace; 45 / 135 on diagonals);
  gaps `width --dark` along the shortest line; rings `circle --rmax 12` on every via of both faces (fits kept with >= 50
  of 72 rays and rms <= 1.3 px; rings joining traces / pours on many rays drop out); cut-back `edges` along 16 rays
  from the fitted ring centre. Helpers `mb.py` / `cb.py` only run measure.py at listed points.
- Otsu thresholds: F.Cu 144-157 (laminate 78-86, copper 213-230); B.Cu 142-159 (71-83 / 211-236); Otsu sits at the
  mid-level everywhere.
- Kinds: thin / mid / wide = plain runs >= 8-10 mil from bends, lands, vias; link = short land-to-via joins (narrowest
  reading); dog = BGA dogbone neck (narrowest, at the ball-to-via midpoint).

## F.Cu widths (groups from `C/netlist/agreed/F.Cu.yaml`)
| x | y | angle | width | thr | dark / light | note |
|---|---|---|---|---|---|---|
| 355.66 | 205 | 0 | 2.55 | 149.5 | 80 / 218 | thin g04 U3.4-VW005 |
| 363.52 | 200 | 0 | 2.91 | 151.5 | 82 / 220 | thin g05 U3.5-VW002 DATA7 |
| 372.54 | 205 | 0 | 2.77 | 151.5 | 82 / 220 | thin g06 U3.6-VW003 |
| 381.39 | 200 | 0 | 2.79 | 152.5 | 83 / 222 | thin g07 U3.7-VW006 |
| 390.31 | 205 | 0 | 2.50 | 151.5 | 82 / 221 | thin g08 U3.8-VW008 |
| 345 | 259.2 | 90 | 2.82 | 148.5 | 79 / 216 | thin g07 run y259 |
| 345 | 287.1 | 90 | 2.89 | 149.5 | 78 / 220 | thin g10 U3.10-VW012 |
| 345 | 316 | 90 | 2.90 | 151.5 | 79 / 223 | thin g13 U3.13 run |
| 345 | 335 | 90 | 2.77 | 150.5 | 78 / 223 | thin g15 U3.15 run |
| 340 | 343.7 | 90 | 2.89 | 148.5 | 79 / 220 | thin g16 U3.16-VW023 |
| 340 | 353.7 | 90 | 2.65 | 148.5 | 79 / 219 | thin g17 U3.17-VW022 |
| 470 | 302.4 | 90 | 2.70 | 149.5 | 79 / 221 | thin g13-15 bundle |
| 470 | 313.4 | 90 | 2.84 | 144.5 | 78 / 213 | thin g13-15 bundle |
| 470 | 323.2 | 90 | 2.60 | 146.5 | 78 / 217 | thin g13-15 bundle |
| 620 | 311.5 | 90 | 2.23 | 150.5 | 78 / 224 | thin g14 U3.14-VCW027 |
| 480 | 431.6 | 90 | 2.95 | 156.5 | 83 / 230 | thin g20 BUCK_MODE y432 |
| 620 | 377.4 | 90 | 2.41 | 149.5 | 80 / 219 | thin g20 y377 |
| 670 | 377.3 | 90 | 2.71 | 148.5 | 82 / 217 | thin g20 y377 |
| 724.6 | 320 | 0 | 2.65 | 152.5 | 84 / 222 | thin g20 VCW024-VCW032 |
| 710 | 294.8 | 90 | 2.43 | 149.5 | 81 / 219 | thin g20 y297 |
| 720 | 247.8 | 90 | 2.37 | 150.5 | 80 / 224 | thin g27 +2V8 U5.8-L6.1 |
| 760 | 247.8 | 90 | 2.57 | 147.5 | 79 / 218 | thin g27 +2V8 |
| 740.9 | 160 | 0 | 2.27 | 151.5 | 80 / 226 | thin g28 SPIFI_SCK |
| 677.8 | 160 | 0 | 2.33 | 151.5 | 83 / 223 | thin g29 SPIFI_SIO3 |
| 882.8 | 190 | 0 | 2.45 | 150.5 | 79 / 224 | thin g32 USB0_RREF x883 |
| 865 | 216.8 | 90 | 2.37 | 147.5 | 79 / 216 | thin g32 y216 |
| 928 | 130 | 45 | 2.51 | 152.5 | 83 / 221 | thin g32 diagonal |
| 904.9 | 340 | 0 | 2.50 | 147.5 | 82 / 215 | thin g37 TMS x905 |
| 940.1 | 400 | 0 | 2.46 | 153.5 | 81 / 226 | thin g37 x940 |
| 836 | 330 | 0 | 2.49 | 150.5 | 82 / 220 | thin g38 TDI x836 |
| 836 | 365 | 0 | 2.54 | 147.5 | 81 / 216 | thin g38 |
| 880 | 391.4 | 90 | 2.69 | 151.5 | 81 / 222 | thin g38 y391 |
| 1000 | 373.5 | 90 | 2.76 | 149.5 | 84 / 217 | thin g36 RESET_N |
| 960 | 341.4 | 135 | 2.75 | 151.5 | 81 / 222 | thin g36 diagonal |
| 1000 | 331.2 | 90 | 2.80 | 149.5 | 82 / 217 | thin g40 USB_DM_CONN |
| 1000 | 323.7 | 90 | 2.73 | 149.5 | 82 / 217 | thin g41 USB_DP_CONN |
| 1056.4 | 380 | 0 | 2.53 | 151.5 | 79 / 223 | thin g40 |
| 1064.25 | 380 | 0 | 2.61 | 151.5 | 79 / 223 | thin g41 |
| 1100 | 420.1 | 90 | 2.98 | 153.5 | 80 / 226 | thin g40 |
| 1100 | 412.4 | 90 | 3.04 | 154.5 | 81 / 226 | thin g41 |
| 1163.4 | 360 | 0 | 2.71 | 151.5 | 81 / 222 | thin g40 |
| 1155.5 | 360 | 0 | 2.97 | 151.5 | 81 / 222 | thin g41 |
| 1148.4 | 300 | 0 | 2.85 | 152.5 | 81 / 223 | thin g40 |
| 1140.5 | 300 | 0 | 2.69 | 151.5 | 80 / 224 | thin g41 |
| 931.2 / 939.0 | 245 | 0 (cut) | 2.47 / 2.82 | 148.5 | 80 / 218 | thin g40 / g41 below J2 |
| 1000 | 281.6 | 90 | 2.47 | 149.5 | 81 / 220 | thin g42 USB0_ID |
| 1060 | 281.5 | 90 | 2.70 | 150.5 | 79 / 222 | thin g42 |
| 975 / 960 / 950 | 337 / 322 / 312 | 135 | 10.61 / 11.10 / 10.91 | 153-155 | 81 / 224 | wide g44 GND band x-y 638 (pour piece) |
| 1000 | 292.8 | 90 | 5.39 | 150.5 | 82 / 220 | mid: strip feeding the VE029 piece (pour) |
| 804.5 | 55 / 92 / 160 / 185 | 0 | 7.99 / 6.07 / 9.00 / 6.83 | 152-154 | 78 / 227 | mid g24 GND strip x801-808 (irregular, pour) |
| 951.5 | 232 / 240 / 245 | 0 (cut) | 7.42 / 7.68 / 7.80 | 151 | 80 / 221 | mid: N3 band (pour piece) |

U3's runs read 3.8-4.4 at x 320 (land end at x 319.55, flare); from x 335 on 2.6-2.9 (cuts at x 335 and 350, 14 runs each).

## B.Cu widths (groups from `B.Cu.west.yaml` / `B.Cu.east.yaml`)
| x | y | angle | width | thr | dark / light | note |
|---|---|---|---|---|---|---|
| 500 | 408.7 | 90 | 2.93 | 154.5 | 80 / 231 | thin g29 CLK0 R4.2-K3 |
| 650 / 700 / 750 | 377.4 | 90 | 2.73 / 2.71 / 2.63 | 151.5 | 78 / 228 | thin CLK0 y377 |
| 470 | 106.9 | 90 | 3.13 | 150.5 | 78 / 227 | thin g16 SHUTTER_A |
| 430 | 106 | 90 | 2.83 | 152.5 | 77 / 229 | thin g16 SHUTTER_A |
| 470 | 78.2 | 90 | 2.89 | 150.5 | 77 / 225 | thin g17 P2_5 |
| 598.7 | 100 | 0 | 2.84 | 151.5 | 78 / 228 | thin g15 SHUTTER_B |
| 563.2 | 67.9 | 135 | 2.50 | 147.5 | 75 / 226 | thin g15 diagonal |
| 542.6 / 552.5 | 205 | 0 | 2.76 / 2.82 | 150-153 | 78 / 226 | thin L5/L2-to-BGA verticals |
| 596.4 | 205 | 0 | 3.54 | 150.5 | 78 / 225 | thin g18 at a jog (2.74 at y 210) |
| 415 | 125.8 | 90 | 2.81 | 147.5 | 78 / 219 | thin g07 VW002-L5.4 |
| 186 | 273.7 | 90 | 2.63 | 154.5 | 78 / 233 | thin g03 CAM_VCC2 |
| 186 | 290.6 | 90 | 2.54 | 153.5 | 77 / 232 | thin g04 CAM_VCC19 |
| 193.5 | 330 | 0 | 2.60 | 154.5 | 79 / 233 | thin g05 CAM_VCC21 |
| 240 | 405.5 | 90 | 2.81 | 154.5 | 83 / 226 | thin g05 y405 |
| 547.4 | 320 | 0 | 2.89 | 152.5 | 80 / 227 | thin g33 P1_17 |
| 894.9 | 320 | 0 | 2.42 | 151.5 | 80 / 227 | thin g27 TCK |
| 849.2 | 305 | 0 | 3.55 | 151.5 | 79 / 226 | thin g28 TDO (single reading) |
| 1000 / 1050 | 281.6 | 90 | 2.68 / 2.59 | 149 | 76 / 224 | thin g43b USB0_ID |
| 884.8 | 240 | 0 | 2.46 | 151.5 | 80 / 226 | thin g43b x884.8 |
| 920 / 900 | 189.9 | 90 | 3.26 / 3.28 | 152.5 | 77 / 228 | thin? g25 USB0_DM |
| 920 / 900 | 197.7 | 90 | 3.34 / 3.07 | 154 | 80 / 227 | thin? g26 USB0_DP |
| 1052.9 | 55 | 0 | 2.42 | 148.5 | 77 / 222 | thin g38 I2C0_SDA |
| 1110 | 31.9 | 90 | 2.61 | 149.5 | 76 / 227 | thin g38 |
| 1235 | 223.4 | 90 | 3.24 | 146.5 | 71 / 223 | thin g50 BUCK_MODE |
| 940 | 442.1 | 90 | 2.74 | 149.5 | 79 / 221 | thin g32 TMS |
| 960 | 407.2 | 90 | 3.17 | 142.5 | 77 / 211 | thin g33 TDI |
| 788 / 819.5 / 851 | 59 | 90 | 2.69 / 2.73 / 2.54 | 145-150 | 75 / 222 | thin g01 A-row links (GND) |
| 851.4 | 152.8 | 90 | 2.93 | 152.5 | 77 / 228 | thin g09 D2-D1 |
| 599.4 | 326.4 | 45 | 2.74 | 150.5 | 78 / 227 | thin g36 K10-J9 |
| 693.9 | 235 | 0 | 2.49 | 152.5 | 79 / 228 | thin g51 F6 tail |
| 990 | 169.7 | 90 | 2.70 | 150.5 | 77 / 227 | thin g34 C21.2-VE011 |
| 1100 | 160 / 170 / 180 | 0 | 4.93 / 4.63 / 4.97 | 151 | 77 / 224 | mid g40 VBUS L3.1-VE008 |
| 60 / 80 / 95 | 301.5 | 90 | 9.29 / 9.20 / 9.06 | 158.5 | 82 / 234 | wide g02 +2V8 VW019-C2.2 |
| 1270 | 268.3 | 90 | 8.82 | 149.5 | 74 / 225 | wide g48 BUCK_SW (11.29 at x 1285 = flare into L8.2) |
| 1207.4 | 255 / 260 / 265 | 0 | 8.78 / 8.70 / 8.58 | 150 | 76 / 224 | wide g51 VIN TP8.1-VE022 |
| 1205 | 189.3 | 90 (cut) | 8.51 | 148.5 | 76 / 221 | wide g49 BUCK_FB (1215 / 1225 / 1237: 10.64 / 9.27 / 10.05 at bend and flares) |

**Dogbone necks (B.Cu), narrowest reading:**
- Thin, n 33, raw 4.08-5.56. VW-side BGA vias: C10 4.46, K10 4.96, B8 4.97, B7 4.95, A7 4.81, A6 5.24, B6 4.63, C7
  5.31, C6 4.74, D6 4.70, E7 4.85, D7 5.11, E6 4.89, F5 4.68, G5 5.05, G7 5.04, H6 4.47, J8 4.80, J7 5.06, K8 4.56, K7
  4.96, H8 4.62, J9 4.66, C9 5.08, K6 4.41. VCE-side: G4 5.10, G3 4.98, F3 4.83, J4 5.56, E3 4.08, F2 5.04, G2 4.99, D1
  4.88.
- Wide, n 8, raw 8.01-9.88: F10-VCW018 VDD 9.24, E5-VCW017 VDD 9.69, K5-VCE028 VDD 9.88, G8-VCW020 GND 9.45, C8-VCW006
  GND 9.35, J6-VCW028 GND 9.27, J3-VCE026 GND 9.45, C2-VCE004 VSSA 8.01.

**Short links, narrowest reading:**
- F.Cu: thin U3.2-VW010 2.95, C12.2-R26.2 2.43, C13.2-L6.2 2.64, U5.5-VCE018 2.95; thin with a land flare U3.19-VW021
  4.33; wide J2.1-VCE014 (VBUS) 9.55, J2.5-VCE015 8.56; U5.1-VCW036, U5.2-VCW037, U5.3-VCE032 11.80 / 12.06 / 11.99
  (the land edge runs straight into the ring).
- B.Cu 2.6-4.6: L5.6-VW004 4.32, L5.7-VW007 2.68, L2.6-VW013 2.94, L2.8-VW018 2.75, TH2-R8.2 2.61, R1.2-VW027 2.92,
  C11.2-VW001 3.69, VE030-J1.5 3.53, VCE027-R3.2 4.59, J1.9-VE034 4.57, VE038-J1.10 3.16, VCE022-R3.4 4.29, L3.2-VE015
  3.58, L3.3-VE017 3.41; in between L2.7-VW016 5.95, VCE023-R3.3 6.57, VE011-L3.8 5.44; wide C1.2-VE010 11.04.

## Noise
Each spot read at 5 places along 3 mil of run (Otsu), then at a fixed mid-level threshold (F 151, B 153) and +-20 grey
levels from it.

| layer | spot | readings along the run | range | fixed thr (Otsu) | thr -20 / +20 |
|---|---|---|---|---|---|
| F | g05 (363.5, 200) | 2.69 2.80 2.91 2.75 2.92 | 0.23 | 2.91 (2.91) | 3.03 / 2.80 |
| F | g13-15 (470, 313.4) | 2.78 2.77 2.84 2.78 2.68 | 0.16 | 2.81 (2.84) | 2.92 / 2.71 |
| F | g40 (1000, 331.2) | 2.99 3.01 2.80 2.90 2.99 | 0.21 | 2.79 (2.80) | 2.97 / 2.66 |
| F | g38 (836, 330) | 2.56 2.47 2.49 2.56 2.42 | 0.14 | 2.49 (2.49) | 2.64 / 2.35 |
| F | g20 (670, 377.3) | 2.52 2.62 2.71 2.61 2.63 | 0.19 | 2.69 (2.71) | 2.83 / 2.57 |
| B | g29 (650, 377.4) | 2.82 2.71 2.73 2.63 2.71 | 0.19 | 2.72 (2.73) | 2.88 / 2.61 |
| B | g16 (470, 106.9) | 3.31 3.27 3.13 3.04 3.04 | 0.27 | 3.11 (3.13) | 3.26 / 2.98 |
| B | g43b (1000, 281.6) | 2.51 2.63 2.68 2.63 2.86 | 0.35 | 2.66 (2.68) | 2.77 / 2.56 |
| B | g25 (920, 189.9) | 3.07 3.02 3.26 3.27 3.23 | 0.25 | 3.26 (3.26) | 3.35 / 3.14 |
| B | g02 wide (80, 301.5) | 9.03 9.07 9.20 9.27 9.15 | 0.24 | 9.23 (9.20) | 9.35 / 9.12 |

Along one run a reading scatters ~+-0.1 (sd), range up to 0.35; a fixed mid-level threshold gives Otsu's width; +-20
grey levels moves a width +-0.10-0.17. Across the board one class scatters more (sd 0.15-0.20). F.Cu reads ~0.2-0.3
narrower in the centre (U5 and JTAG runs 2.27-2.57) than at U3 and the USB pair (2.5-3.0).

## Smallest gaps (raw, `width --dark`)
| layer | gap | kind | where (x, y, angle) |
|---|---|---|---|
| F | 4.76 | trace-trace | USB pair y 323.7 / 331.2 (1000, 327.45, 90) |
| F | 4.88 | land-land | U3.8 / U3.9 (313.35, 273.5, 90) |
| F | 5.06 / 5.10 / 5.28 | trace-trace | USB pair at (1159.5, 360) / (1144.5, 300) / (1060.3, 380), angle 0 |
| F | 5.11 | trace-ring | g28 to VCE006 (745, 137.1, 0) |
| F | 5.12 / 5.93 / 6.07 / 6.17 | trace-trace | U3 fan at y 200; runs at x 335: 6.03 |
| F | 5.21 | trace-ring | g37 to VCE029 (936, 391.5, 0) |
| F | 5.56 | land-land | U3.7 / U3.8 |
| F | 5.72 / 6.32 | trace-ring | g32 to VCE013 / VCE011 |
| F | 5.76 | ring-ring | VCE015 / VCE021; VCE014 / VCE016 7.23 |
| F | 6.11 | trace-ring | g19 to VW025 (334.6, 400.7, 133) |
| F | 6.99 | trace-neck | g40 to N1 |
| F | 7.10 / 7.76 / 7.22 | pad-pour, trace-pour | L6.1 / g24 strip; U1.1 / U1.5; east side of g38 |
| B | 4.49 | trace-trace | USB0_DM / DP (920, 193.8, 90) |
| B | 4.84 | trace-ring | g21 trace x 552.5 to VCW018 (556.2, 231, 0) |
| B | 5.76 | trace-pad | VE016-U4.2 trace to TP8.1 (1220, 226.5, 90) |
| B | 5.77 | trace-ring | D2-D1 trace to VCE007 (851, 148.4, 90) |
| B | 5.94 / 7.70 | trace-ball | x 599 trace to B10 / B9 |
| B | 6.22 / 7.25 | ring-ball | VCE010 to F3; VCW015 to E5 |
| B | 6.83 / 7.02 / 7.25 | ring-pour, pad-pour, pour-pad | VE028; R2.5; TP7.1 |
| B | 7.34 | trace-ball | F6 tail to G6 |
| B | 8.93 | trace-ball | H3 trace to H2 at x 836 (4b read ~3; not confirmed) |

Design gap = raw - offset; the smallest about 4.6 on both faces.

## Per-layer calibration (outer ring diameter)
| layer | type | n | mean | sd | min | max | decided | offset to ADD |
|---|---|---|---|---|---|---|---|---|
| F.Cu | S | 17 | 16.155 | 0.184 | 15.79 | 16.53 | 16.25 | +0.10 |
| F.Cu | L | 62 | 16.046 | 0.189 | 15.57 | 16.40 | 16.25 | +0.20 |
| F.Cu | R | 4 | 18.414 | 0.058 | 18.34 | 18.47 | 18.5 | +0.09 |
| B.Cu | S | 22 | 16.372 | 0.198 | 16.04 | 16.78 | 16.25 | -0.12 |
| B.Cu | L | 60 | 16.327 | 0.144 | 16.03 | 16.64 | 16.25 | -0.08 |
| B.Cu | R | 4 | 18.54 | 0.09 | 18.41 | 18.60 | 18.5 | -0.04 |

Two B.Cu R fits (VW027, VE015) rms 1.2-1.4 px, kept (all four R asked for). S+L by area: F.Cu VW 16.09, VCW 15.99, VCE
16.02, VE 16.22; B.Cu VW 16.42, VCW 16.30, VCE 16.40, VE 16.25. The rings support F.Cu +0.18 and B.Cu -0.09; relative
offsets only (16.25 is the faces' mean: an absolute 16.0 / 16.5 would shift both by -+0.25).

## Cut-back rings
Edge radius toward close other-net copper minus the median radius of rays >= 67.5 deg away. F.Cu (traces 5.1-6.3
away): VW025 +0.02, VCE029 +0.45, VCE006 +0.24, VCE009 +0.28, VCE011 +0.23, VCE013 +0.19, VCE026 -0.10, VW010 +0.07,
VW009 +0.11, VCE020 +0.30. B.Cu: VCE007 +0.02, VW025 -0.23 (-0.33 at 112 deg), VCW018 +0.23, VCW005 +0.09, VCW032
+0.15, VE014 -0.01; toward a ball of another net VCW015 -0.13, VCW009 -0.10. **Board C's outer rings are round**
(within +-0.3), no flat cut-back as on board D.

## Thin necks
| neck | layer | narrowest (x, y) | readings along it | trace or pour neck | what it joins | crops |
|---|---|---|---|---|---|---|
| N1 | F.Cu | (1157.7, 272) **1.47** | y 245 2.54, 255 1.73, 265 1.84, 270 1.41 (cut), 290 1.58, 300 1.82, 310 1.61 | pour neck between g40's clearance (gap 7.0) and L27's dark frame; a 6.3-6.8 finger branches off at y 281 | g02: the NE pour to the pour below L27.2 | neck_N1(_marked).png |
| N2 | F.Cu | (932.3, 287.9) **1.58** | radial from VCE022 at r 16.4: 2.64 / 1.69 / 1.58 / 1.92 / 2.63; ends 5.7-6.1 | pour neck: an arc between VCE022's clearance and the D- trace's clearance | g44: VCE016's pour piece to the band to VE027 | neck_N2* |
| N3 | F.Cu | (1045.1, 291.1) **1.97** | above VE023 2.16, VE024 1.97, VE025 2.27; >= 13.8 between the vias; band at x 951.5 7.42-7.80 | pour necks between g42's clearance and the VDD vias' clearances; the band a steady 7.4-7.8 | the free band end (951.6, 227.3) to the VE029 piece (GND, isolated) | neck_N3* |
| N4 | B.Cu | (360, 451.4) **2.64** | x 355-368: 3.47 / 2.90 / 2.64 / 2.71 / 3.03 / 4.66; x 378-390: 3.15 / 2.81 / 2.81 / 2.99 / 4.93; fixed thr 150 reads +0.04-0.19 | pour strip along the board edge | g01: west pour to the C3.2 / C15.2 / VW025 part | neck_N4* |
| N5 | B.Cu | (352, 408) **2.32** | y 402 4.55 (flare at VW025), 406 2.61, 408 2.32, 410 2.74, 414 2.49, 417 2.78 | **a plain thin trace** (mean 2.59 = B.Cu thin), curved | g01: VW025 to R1.1 | neck_N5* |

No other copper below 2.5 raw except ordinary thin traces at the low end of their class.

## Summary (corrected = raw + offset, F +0.18 / B -0.09)
- F.Cu thin n 48, mean 2.65, sd 0.20, range 2.23-3.04 -> 2.83. No plain mid / wide F.Cu trace: its wide copper is pour
  (g44 band, N3 band, g24 strip, VE029 strip).
- B.Cu thin n 39, mean 2.83, sd 0.30, range 2.42-3.55; core 30 spots 2.69 (sd 0.15) -> 2.60 (all 39: 2.74). USB0_DM /
  DP 3.07-3.34 (4 spots + a noise run 3.02-3.27): own-width candidate. Single readings 3.13-3.24 (SHUTTER_A,
  BUCK_MODE, TDI), 3.54 / 3.55 at jogs.
- B.Cu VBUS 4.63-4.97, mean 4.84 -> 4.75 (own width).
- B.Cu wide plain runs (+2V8, VIN, BUCK_SW, BUCK_FB) n 8, mean 8.87, sd 0.28, range 8.51-9.29 -> 8.78.
- Dogbones thin 4.86 +- 0.29 (n 33), wide 9.29 +- 0.56 (n 8).
- F.Cu rings read 0.27 narrower than B.Cu, but the thin traces read alike on both faces.

## Proposal (the orchestrator decides)
- Offsets F.Cu +0.2, B.Cu -0.1 (hold for traces only to ~+-0.15, far below a class step).
- Thin w 2.75 (every corrected thin mean within 0.15); board A's w 3 is the whole-mil alternative (0.2-0.4 above).
- Wide w 9 (within 0.25 of the corrected supply runs 8.78 and the wide dogbones 9.2).
- Own widths: B.Cu VBUS L3.1-VE008 4.75; USB0_DM / DP 3.1 or thin (orchestrator's call).
- Zones step, not tracks: the F.Cu bands / strips and necks N1-N4 (would vanish with a 3-mil min_width: the user
  decides with the crops); N5 can be a thin GND track.
- Dogbones / short links from the narrowest reading: raw <= ~5.6 thin; >= 8 wide (8 dogbones, C1.2-VE010, J2.1-VCE014,
  J2.5-VCE015, U5.1-3 to their vias); L2.7-VW016 and VCE023-R3.3 thin (neighbours thin); VE011-L3.8 (5.44, GND) thin
  by the rule or wide like the GND copper round it.
- Board A's 3 / 8.5: the thin 3 fits as whole mils; 8.5 is 0.3-0.4 below C's wide runs. Board D's 3.5 / 7.4 / 9.4 do
  not fit (3.5 0.75 too wide, no 7.4 class on C's outer layers, 9.4 0.5 high).

Agent usage: ~303k tokens, 67 tool calls, ~27 min.
