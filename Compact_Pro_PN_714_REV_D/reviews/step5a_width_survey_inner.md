# Board C step 5a -- width survey of the inner layers (In1-In4), agent `wsi`, 2026-11-27

Report only (nothing in the design changed). Spots chosen by eye on `view.py` crops and from the agreed reading's notes;
every number from `tools\measure.py C ...` (registration applied). A helper (`work\C\views\wsi\mb.py`) only ran
`measure.py` at my listed points and collected the printed numbers; `parse_e.py` / `stats.py` only did arithmetic on
them. Raw outputs: `work\C\views\wsi\*.out`.

## Method

- **Widths**: `width LAYER X Y --angle A --len 10` (A across the run: 0 vertical, 90 horizontal, 45 for x+y = const,
  135 for x-y = const), Otsu threshold of the +-10 mil window; `cut` where a reading looked odd (finds the axis, shows
  scratch splits). Spots on straight runs, >= ~8 mil from bends / pads / vias where the run allowed.
- **Noise**: 6 spots per layer at 0 / -1.5 / +1.5 mil along the run, plus the same spot at a fixed `--thr` = mid of the
  printed dark / light levels; 3 spots per layer also at mid -+25 grey levels.
- **Gaps**: `width --dark --len 10` at the middle of the gap, angle along the shortest line.
- **Via artwork**: `edges` along a diameter (+-21 / 22 mil) through the via centre at two angles chosen to miss the
  traces / spokes of that via (In2 / In3 pads at 45 / 135 where spokes are N/E/S/W, In1 / In4 at 0 / 90 through the
  relief gaps); the crossings give each side's radius: pad = the outer light->dark edge nearest r 8.5; anti-pad / relief
  outer = the dark->light edge at r 11.5-19; barrel = the outermost light->dark edge at r 3.3-7.5 (the drilled hole's
  light disc). `circle` was not usable: the dark hole speck in the pads becomes its first circle and it re-centres on it.
  Spokes: `width --len 8` across the spoke at r 12-13. Trimmed pads: pad radii in 8 directions (4 diameters).
- Levels: In2 laminate 100-140 (higher, 130-140, in the U2 laminate field: see-through), copper 216-241, Otsu 164-187;
  In3 laminate 108-145, copper 220-239, Otsu 162-187. In1 / In4 laminate 87-106, copper 222-240.

## 1. Track widths (raw readings)

One row per group (values in the order of the x / y lists; the runs and angles in the note / angle columns; `*` =
excluded, reason in the note; per-run rows in `work/C/views/wsi/tables.md`).
Group ids = the agreed reading (`C/netlist/agreed`); H2 = In3's netless wide stub (no group, header note).

#### In2.Cu

| x | y | angle | width | thr | dark / light | note (group, run) |
|---|---|---|---|---|---|---|
| 420/432/350/380/320/320/320/320/320/340/360/320/320/320/340/360 | 417/405/437/437/200/250/300/350/400/148.4/128.4/345/355/330/437/437 | 45/90/0 | 3.32/3.04/4.47/3.64/3.61/3.89/4.16/2.58*/3.76/3.54/3.17/2.38*/4.18/2.76*/3.37/3.90 | 166.5-179.5 | 110-129 / 220-231 | i2g02 diag x+y837, y437, x320, diag x+y488,  (* excluded: scratch along trace; scratch along trace (split 2.41+2.12)) |
| 404/480/550/600 | 345/311/311/311 | 0/90 | 3.74/4.18/3.45/3.36 | 172.5-178.5 | 118-128 / 225-233 | i2g03 x404, y311 |
| 678.8/688.8/688.8/709.5/709.5/709.5/709.5/688.8 | 160/230/255/320/370/340/300/210 | 0 | 3.21/3.50/3.29/2.77/2.68/3.24/3.37/3.73 | 175.5-186.5 | 123-140 / 226-233 | i2g04 x678.8, x688.8, x709.5 |
| 677.7 | 240/310/380 | 0 | 3.98/3.23/3.11 | 176.5-181.5 | 126-133 / 223-230 | i2g05 x677.7 |
| 710/741/741/741 | 140/220/300/380 | 0 | 2.95/3.03/3.82/3.10 | 172.5-182.5 | 122-140 / 222-231 | i2g06 x710, x741 |
| 770/791/803.5/846.8/875/895 | 120/190/265/385/325.5/325.5 | 90/0 | -*/3.19/3.69/3.17/3.20/3.01 | 167.5-182.5 | 103-129 / 217-238 | i2g07 y120, x791, x803.5, x846.8, A3 y325.5 (* excluded: off axis (no plateau)) |
| 771.8/771.8/818.7/850/880 | 215/245/392/440.7/440.7 | 0/90 | 3.22/3.39/2.88/3.45/3.29 | 171.5-186.5 | 115-136 / 216-241 | i2g08 x771.8, x818.7, y440.7 |
| 800/870/944/944/944 | 59.5/59.5/150/230/300 | 90/0 | 3.62/3.39/2.82/3.41/3.39 | 168.5-169.5 | 103-119 / 219-234 | i2g09 y59.5, x944 |
| 851 | 163/174 | 0 | 3.54/3.51 | 172.5-175.5 | 115-118 / 228-233 | i2g11 -,  |
| 1010/1030/1070/1085/1120/1170/1200 | 240.6/240.6/263/278/332.5/351.2/351.2 | 90/135 | 9.33/8.97/9.43/9.47/9.13/9.29/9.40 | 166.5-172.5 | 100-109 / 229-238 | i2g12 y240.6, diag x-y807, diag x-y787.5, y351.2 |
| 1196.5 | 210/235/255 | 0 | 9.75/9.67/9.71 | 166.5-174.5 | 100-116 / 232-234 | i2g13 x1196.5 |

#### In3.Cu

| x | y | angle | width | thr | dark / light | note (group, run) |
|---|---|---|---|---|---|---|
| 800/815/900/980/1035 | 95/80/61/61/61 | 45/90 | 4.15/3.32/3.36/3.33/3.61 | 169.5-175.5 | 111-124 / 225-230 | g02 diag x+y895 -, diag x+y895, y61 |
| 800/820/900/980/1030 | 125.6/105.6/86/86/86 | 45/90 | 3.23/3.77/3.84/3.60/3.82 | 174.5-176.5 | 118-124 / 227-231 | g03 diag x+y925.6 -, diag, y86 |
| 757/757/790/920/1010 | 215/235/157.5/121/121 | 0/45/90 | 4.21/4.20/3.50/3.41/3.98 | 170.5-185.5 | 115-143 / 224-233 | g04 x757 -, x757, diag x+y947.5, y121 |
| 760/803/803/865/950/1030/1150/850/875 | 342/300/210/152/134/134/152.5/152/152 | 90/0/135 | 3.64/3.28/3.26/0.53*/3.66/3.75/3.79/3.40/3.88 | 170.5-182.5 | 108-135 / 228-235 | g05 y342 -, x803, y152, y134, diag x-y997.5 (* excluded: scratch split) |
| 960/1000/1060/906/860/1125/1141/1141/1141/940/980/1020/1040/1080/1141/1141/1141/1141/1141/1141/1141/1118/1130/1105/1115/1125/905.5/875 | 148.6/148.6/148.6/200/184/164/230/270/300/148.6/148.6/148.6/148.6/148.6/210/220/240/260/280/290/310/157/169/356/346/336/225/184 | 90/0/135/45 | 5.90*/9.74/9.47/8.04*/3.58/9.25/7.28*/9.13/5.88*/9.37/8.59/9.30/9.74/9.38/8.54/8.65/8.24/8.71/8.79/8.64/9.41/9.70/8.99/9.98/9.67/6.61*/10.76*/3.62 | 169.5-179.5 | 109-125 / 224-236 | g06 y148.6, strip x906, branch y184, diag x-y961, x1141, diag x+y1461 (* excluded: edge eaten (cut 7.26, neighbours 8.5-8.7); pour-like strip; scratch split; scratch split (5.90+3.27); scratch split (5.91+2.60); strip flare at VCE014) |
| 600/640/680/620/630/645/655/665/675/685 | 137/177/217/157/167/182/192/202/212/222 | 135 | -*/-*/4.29/4.05/3.61/3.52/2.95/3.53/3.26/4.82* | 175.5-184.5 | 120-137 / 226-232 | g07 diag x-y463 -, diag, diag x-y463 (* excluded: bend / flare; off axis) |
| 590/625 | 191/226 | 135 | 3.90/3.94 | 176.5 | 120-123 / 230-232 | g08 diag x-y399 -, diag |
| 545/585/605 | 259/312/332 | 135 | 4.14/3.25/3.79 | 175.5-181.5 | 113-132 / 231-239 | g09 diag x-y286 -, diag x-y273 |
| 547.5/547.5/620/700/780/835/835 | 315/345/382.5/382.5/382.5/320/265 | 0/90 | 3.80/3.82/2.18*/4.20/3.57/3.85/3.98 | 171.5-185.5 | 120-145 / 220-233 | g10 x547.5 -, x547.5, y382.5, x835 (* excluded: scratch split (1.60+2.17, total 4.1)) |
| 526.5/526.5/650/740/851 | 320/370/441/441/320 | 0/90 | 4.21/3.74/3.23/3.87/3.30 | 176.5-182.5 | 123-139 / 221-232 | g11 x526.5 -, x526.5, y441, x851 |
| 588/646.7/737/578/583/593/598/603 | 346/372/328/336/341/351/356/361 | 135/90 | -*/4.20/3.66/3.10/2.52/3.31/2.51/3.86 | 174.5-184.5 | 119-136 / 229-236 | g12 diag x-y242 -, y372, y328, diag x-y242 (* excluded: off axis) |
| 720/750 | 311 | 90 | 3.27/3.22 | 181.5-184.5 | 131-138 / 231-231 | g13 y311 -, y311 |
| 741/741/768 | 215/250/277.5 | 0/90 | 4.28/3.18/3.51 | 178.5-182.5 | 125-139 / 224-234 | g14 x741 -, x741, y277.5 |
| 790/815/900/970/1020/785/795/800/805/810/820/825 | 119/94/73.5/73.5/73.5/124/114/109/104/99/89/84 | 45/90 | 5.14/6.52/9.55/7.14*/8.69/6.81/6.48/7.26/4.58/6.40/6.95/6.33 | 171.5-179.5 | 112-125 / 229-234 | H2 diag x+y909 dead end, diag, y73.5, diag x+y909 (* excluded: scratch split (7.14+1.80)) |

Also: i2g07's short E run read by `cut` at (765, 115) a90: plateau at y 122.16, 3.47 (the spot (770, 120) lies on its
SE bend). H2 straight run by `cut` a90 at x 880 / 930 / 950 / 990: 8.85 / 9.24 / 9.24 / 8.63 (levels show the lower
half of H2 is copper: `level` r 1 at (950, 76.5) 237, laminate 108-134).

**Per group (raw, excluded spots left out)**

| layer | class | n | mean +- sd | range | per group (mean) |
|---|---|---|---|---|---|
| In2 | thin | 50 | 3.43 +- 0.38 | 2.68-4.47 | i2g02 3.70 (13), i2g03 3.68 (4), i2g04 3.22 (8), i2g05 3.44, i2g06 3.23, i2g07 3.29 (6), i2g08 3.25 (5), i2g09 3.33 (5), i2g11 3.52 |
| In2 | wide | 10 | 9.42 +- 0.25 | 8.97-9.75 | i2g12 (VCE015-VE028) 9.29 +- 0.18 (7); i2g13 (VE009-VE022) 9.71 +- 0.04 (3) |
| In3 | thin | 60 | 3.63 +- 0.40 | 2.51-4.29 | g02 3.55, g03 3.65, g04 3.86, g05 3.58 (8), g06 branch 3.60, g07 3.60 (7), g08 3.92, g09 3.73, g10 3.87 (6), g11 3.67 (5), g12 3.31 (7), g13 3.25, g14 3.66 |
| In3 | wide | 20+6 | 9.16 +- 0.49 | 8.24-9.98 | g06 y148.6 run 9.37 (7), x1141 leg 8.76 +- 0.35 (8), diagonals 9.0-10.0 (5); H2 straight 9.03 +- 0.36 (6) |
| In3 | between | 9 | 6.27 +- 0.87 | 4.58-7.26 | H2's diagonal leg x+y ~909 (773-836) only |

- In2's thin traces in pour channels (i2g02, i2g03: 3.7) read ~0.4 wider than those in the U2 laminate field (3.2-3.3);
  the field's laminate is brighter (130-140), its Otsu threshold ~10 levels higher (~ -0.2 mil). All thin.
- In3: the grinding scratches run SE (along x-y = const): traces in that direction (g07, g12 diagonals) scatter 2.5-4.3;
  several wide spots are split by scratches (excluded, listed).

## 2. Noise

| layer | spot | Otsu at 0 / -1.5 / +1.5 along | fixed thr (mid) | thr mid-25 / mid+25 |
|---|---|---|---|---|
| In2 | (320, 250) i2g02 | 3.89 / 3.29 / 3.98 | 3.89 (170) | |
| In2 | (600, 311) i2g03 | 3.36 / 3.89 / 3.56 | 3.36 (179) | 3.90 / 3.05 |
| In2 | (944, 230) i2g09 | 3.41 / 3.13 / 3.50 | 3.43 (167) | 3.70 / 3.06 |
| In2 | (741, 300) i2g06 | 3.82 / 3.56 / 4.28 | 3.82 (183) | |
| In2 | (851, 163) i2g11 | 3.54 / 3.27 / 3.58 | 3.54 (171.5) | |
| In2 | (1170, 351.2) i2g12 wide | 9.29 / 9.31 / 9.04 | 9.28 (169) | 9.55 / 9.12 |
| In3 | (980, 86) g03 | 3.60 / 4.12 / 3.86 | 3.61 (174) | 3.91 / 3.08 |
| In3 | (547.5, 315) g10 | 3.80 / 3.77 / 3.96 | 3.81 (180) | |
| In3 | (720, 311) g13 | 3.27 / 3.39 / 3.25 | 3.27 (184.5) | |
| In3 | (900, 61) g02 | 3.36 / 3.26 / 3.75 | 3.35 (176) | |
| In3 | (1040, 148.6) g06 wide | 9.74 / 9.68 / 9.60 | 9.75 (170.5) | 10.14 / 7.47 (scratch) |
| In3 | (1141, 260) g06 wide | 8.71 / 6.11 (scratch) / 8.59 | 8.71 (175.5) | |

Along a run one reading scatters +-0.2-0.35 (triples span 0.14-0.72 on thin traces, 0.1-0.3 on wide ones), a bit more
than the +-0.2 of the brief. The fixed mid-level threshold equals Otsu here (|diff| <= 0.02: Otsu sits at the mid-level);
+-25 grey levels move a thin reading by -+0.3-0.4, a wide one by -+0.2.

## 3. Smallest gaps (raw dark widths, `width --dark`)

| layer | x | y | angle | gap | between |
|---|---|---|---|---|---|
| In2 | 756.5 | 63.5 | 90 | **4.46** | VCE002 pad (GND, i2g10) - L trace i2g09 (DBGEN) |
| In2 | 846.7 | 436.5 | 90 | 5.05 | VCE033 pad (RESET_N) - T_e i2g08 (TMS_SWDIO) |
| In2 | 1204.2 | 214.4 | 0 | 5.07 | VE016 bare barrel (BUCK_MODE) - i2g13 wide (VIN) |
| In2 | 860 | 445.7 | 90 | 5.94 | T_e - bottom pour strip |
| In2 | 885.7 | 436 | 90 | 6.21 | VCE034 pad (GND) - T_e |
| In2 | 550 | 316 / 306 | 90 | 6.26 / 7.94 | i2g03 - pour S / N |
| In2 | 314 | 300 | 0 | 6.70 | i2g02 - pour W |
| In2 | 1170 | 360 | 90 | 6.76 | i2g12 wide - pour S |
| In2 | 674 | 168.9 | 0 | 6.93 | VCW013 pad (SPIFI_CS) - T_a (SPIFI_MISO) |
| In2 | 870 | 52 | 90 | 6.96 | L trace - pour N |
| In2 | 683.2 | 230 | 0 | **7.60** | T_a - T_b (trace-trace) |
| In2 | 738.5 / 747 | 400 / 263.8 | 0 | 8.15 / 8.35 | T_c - pour finger / VCE017 barrel |
| In3 | 662.8 | 368 | 90 | **2.95** (`cut --dark` 367.8-370.8) | VCW031 pad (CAM_FRAME) - g12 (CAM_ARESET_N): doubtful, see 5 |
| In3 | 630.6 | 367.5 | 90 | **4.41** | VCW030 pad (P1_15) - g12 trace |
| In3 | 720 | 306 | 90 | 4.87 | g13 trace - P_S pour island |
| In3 | 752 | 284.5 | 90 | 5.49 | g14 bend - P_S east arm |
| In3 | 950 | 66 | 90 | **5.54** | g02 y61 - H2 (trace-trace) |
| In3 | 905 | 244 | 90 | 5.66 | VCE014 pad (VBUS) - VCE016's GND pour |
| In3 | 620 | 377.5 | 90 | 5.78 | g12 y372 - g10 y382.5 |
| In3 | 800 | 102 | 45 | 5.95 | g02 diagonal - H2 diagonal |
| In3 | 950 | 81 | 90 | 5.99 | H2 - g03 y86 |
| In3 | 788.8 | 250.5 | 90 | 6.25 | VCE018 pad - P_E1 island |
| In3 | 799 | 220 | 0 | 7.09 | g05 x803 - P_E1 |
| In3 | 858.6 | 224.1 | 135 | 7.31 | VCE013 pad - pour NE |
| In3 | 1000 / 950 | 140 / 127.5 | 90 | 8.19 / 9.35 | g05 - g06 wide / g04 - g05 |

## 4. Via artwork (raw diameters; n = readings, 2 per via)

| layer | item | type | n (vias) | mean | sd | min | max |
|---|---|---|---|---|---|---|---|
| In2 | pad | L | 34 (17) | 16.75 | 0.41 | 15.78 | 17.97 |
| In2 | pad | S | 12 (6) | 17.13 (16.97 w/o VW009's 18.90) | 0.65 | 16.17 | 18.90 |
| In2 | anti-pad | L / S / R | 19 (10) / 2 / 2 | 30.86 / 30.87 / 33.50 | 0.58 | 29.86 | 32.32 |
| In2 | relief outer (45 deg) | L / S | 4 / 4 | 34.92 / 34.79 | 0.76 / 0.95 | 33.69 | 35.93 |
| In2 | spoke (N/E/S/W, r 12.9) | L+S | 10 (3) | 7.50 | 0.27 | 7.02 | 7.90 |
| In2 | barrel | S / L / R | 6 / 24 / 10 | 9.12 / 11.11 (median 10.99) / 10.94 | 0.25 / 0.53 / 0.42 | 8.69 | 13.36 |
| In3 | pad | L | 33 (17) | 17.02 (median 16.97) | 0.73 | 15.66 | 19.39 |
| In3 | pad | S | 18 (9) | 17.02 | 0.52 | 16.21 | 18.12 |
| In3 | pad | R | VE016 only | 17.9 (free radii 8.2-9.4: d ~18.0) | | 17.60 | 18.18 |
| In3 | anti-pad | L / S / R | 16 (9) / 3 / 4 (3) | 30.69 (median 30.49) / 30.30 / 32.85 | 1.32 | 27.98 | 33.68 |
| In3 | relief outer (45 deg) | L / S | 4 / 6 | 34.42 / 36.12 | 0.48 / 1.36 | 33.79 | 38.17 |
| In3 | spoke (N/E/S/W) | L+S | 12 (4) | 7.59 | 0.54 | 6.84 | 8.91 |
| In3 | barrel | S / L / R | 4 / 26 / 4 | 9.04 / 10.49 (median 10.62) / 10.49 | 0.70 / 0.76 | 8.10 | 11.61 |
| In1 | anti-pad | L / S / R | 18 (10) / 10 (5) / VE015 1, VW027 2 | 27.29 / 25.17 / 27.82, VW027 25.23 | 0.27 / 0.45 | 24.27 | 27.82 |
| In1 | relief: inner copper d / outer d | L (6 vias) | 12 / 10 | 20.25 (median 20.45) / 35.12 | 1.05 / 0.22 | | |
| In1 | relief: inner / outer | S (VW014) | 2 / 2 | 18.70 / 33.06 | | | |
| In1 | spoke (45 deg, r 12) | L+S | 28 (7) | 5.60 | 0.47 | 5.02 | 7.33 |
| In1 | barrel | S / L / R | 4 / 14 / 2 | 8.32 / 10.29 / 8.8 (VW027), 10.0 (VE015) | 0.44 / 0.71 | 7.77 | 11.26 |
| In4 | anti-pad | L / S / R | 20 (10) / 10 (5) / 4 (3) | 27.26 (median 27.11) / 25.98 (median 25.41) / 27.05-27.82 | 0.76 / 1.38 | 24.85 | 29.63 |
| In4 | relief: inner / outer | L (6 vias) | 12 / 8 | 20.30 / 35.02 | 0.38 / 0.44 | | |
| In4 | relief: inner / outer | S (VW019) | 2 / 2 | 18.52 / 33.17 | | | |
| In4 | spoke (45 deg) | L+S | 27 (7) | 5.47 | 0.46 | 4.76 | 6.60 |
| In4 | barrel | S / L / R | 8 / 20 / 4 | 8.77 / 10.66 / 10.4-10.75 | 0.24 / 0.26 | 8.34 | 11.04 |

- Vias joining nothing on In2 / In3 have **no pad**: only the barrel's light disc (S 9.1, L 10.5-11.0) in a dark field
  or in a round anti-pad (crops `in2_vcw010.png`, `in2_ta.png`); all four R vias are bare on In2; on In3 only VE016 has
  a pad. In2 / In3 anti-pads are the same for S and L (pad-based); In1 / In4 anti-pads and reliefs follow the drill
  (S - L = -1.7..-2.1, as the drills 6.2 / 8.05): anti-pad - finished hole = 19.2 (L 27.3 - 8.05, S 25.3 - 6.2).
- Plane reliefs (In1 / In4, crop `in1_rel.png`): four rounded gap bars N / E / S / W, **spokes on the diagonals**
  (NE / SE / SW / NW), copper ring inside d 20.3 (L) / 18.6 (S), gap 7.4 / 7.25, spokes 5.5 at r 12.
- In2 / In3 reliefs: spokes N / E / S / W (the reading's notes), 7.5-7.6 wide at r 12.9; gap pad -> pour ~9.0 (raw).

## 5. Trimmed pads

Pad radius in 8 directions (raw; the side facing the other-net trace in bold):

| layer | via (net) | close trace | N | NE | E | SE | S | SW | W | NW | gap |
|---|---|---|---|---|---|---|---|---|---|---|---|
| In2 | VCE002 (GND) | L, N | **8.56** | 8.48 | trace | 8.66 | 8.09 | 8.03 | 8.07 | 8.49 | 4.46 |
| In2 | VCE033 (RESET_N) | T_e, S | trace | 8.18 | 8.22 | 8.15 | **8.38** | 8.39 | 8.76 | 8.51 | 5.05 |
| In2 | VCE034 (GND) | T_e, S | pour | 8.16 | 8.43 | 8.44 | **8.40** | 8.31 | 8.34 | 8.35 | 6.21 |
| In2 | VCW013 (SPIFI_CS) | T_a, E | 8.41 | 8.86 | **8.36** | 8.39 | trace | 8.22 | 8.41 | 8.54 | 6.93 |
| In3 | VCW030 (P1_15) | g12, S | 8.32 | 8.13 | 8.24 | 8.39 | **8.75** | 8.78 | 8.79 | 8.63 | 4.41 |
| In3 | VCW031 (CAM_FRAME) | g12, S | neck | 8.69 | 8.01 | 8.91 | **10.50** | 8.64 | 8.54 | 8.55 | 2.95 |
| In3 | VCE017 (CP_RST) | g14, W | trace | 8.72 | 8.69 | 8.42 | 9.02 | 8.91 | **8.46** | 8.33 | ~5 |
| In3 | VCE018 (SPIFI_MOSI) | g05, E | 8.13 | 8.69 | **8.91** | 8.64 | 8.86 | trace | 8.34 | 8.32 | ~4.3 |
| In3 | VCE020 (P0_0) | g10, W | 8.63 | 8.31 | 7.48 | 7.83 | trace | 8.79 | **8.53** | 9.05 | ~5.5 |
| In3 | VCE024 (CAM_ARESET_N) | g05, S | 7.97 | 8.50 | 8.53 | 8.42 | **8.92** | 8.41 | trace | 8.00 | ~6 |
| In3 | VCE025 (CAM_FRAME) | g05, E / S | 8.34 | 8.04 | **8.65** | 8.75 | **8.54** | 7.62 | 8.34 | trace | ~5.4 |

**No trimmed pad**: on every via with a close other-net trace the radius toward the trace is within +-0.3 of its other
radii (D's cut-back was ~1.5). Odd radii away from traces: VCE020 E 7.48 / SE 7.83 (smeared, ragged pad, crop
`in3_vce020.png`), VCW012 SE 7.18 / W 9.47 and VCW021 SW 7.12 / NE 9.33 (In3 pads reading ~1 off-centre), VCE025 SW 7.62.
**Doubtful**: VCW031's In3 pad reads r 10.5 toward S (a bulge toward g12, crop `in3_vcw031.png`), leaving 2.95 to the
other-net trace (the step-4 reader read 3.9-4.4); its neighbour VCW030 keeps 4.41 with r 8.75.

## 6. TH1 / TH2 (edges at 0 / 90 deg, +-45)

| layer | TH1 (508.6, 55.4) | TH2 (468.5, 369.1) |
|---|---|---|
| In1 | no pad; anti-pad d 56.2 / 56.9 | no pad; anti-pad 58.3 / 54.6 (mean 56.5) |
| In2 | light ring d 42.1 / 43.0 around a dark core ~36.6; clearance d 74.7 (merges with the top pull-back) | **pad d 61.6 / 62.0**, dark core 39.1-39.4, clearance d 74.6 / 75.1 |
| In3 | light ring d 42.7 / 43.5 around a dark core ~31; clearance 74.3 (N side merged with the pull-back) | no pad (barrel arc only on the S side r 19.4-21.3); anti-pad d 75.0 / 75.7 |
| In4 | no pad; anti-pad 57.3 / 56.9 | no pad; anti-pad 57.7 / 57.1 |

TH1's ring on In2 / In3 (d ~43) is the size of the drilled hole (finished d ~41), with light residue inside (the coil
wire was soldered there): most likely the barrel, not a pad (step 4a's r4v called it "small pads"). On In2 / In3 the TH
clearance is ~75 with or without a pad; on the planes ~57.

## 7. Summary: offsets and corrected means

- **In1 vs In4**: the same plane artwork reads the same (anti-pad L 27.29 / 27.26, S 25.17 / 25.41; relief outer
  35.12 / 35.02, inner 20.25 / 20.30; spokes 5.60 / 5.47): relative offset 0 +- 0.1.
- **In2 vs In3**: In3 reads copper ~0.2 wider: thin traces +0.20 (3.63 vs 3.43), L pads +0.22, anti-pads -0.17 (dark);
  against: the 6 vias with pads on both layers -0.12 and the barrels (In3 -0.4 L / -0.1 S). Support: +0.15 +- 0.15.
- **Inner vs outer**: the inner pads read 16.75 (In2) / 16.97 (In3) for S and L alike, the outer rings 16.14-16.18 (F)
  / 16.33-16.42 (B) (decided 16.25): +0.5 / +0.7, the size of a reading offset (board A: inner ~17 vs 16.5 -> -0.5), not
  the 2.4 of board D's larger inner pads. With **In2 -0.5 / In3 -0.7** (to ADD to copper readings, subtract from gaps):
  pads 16.25 / 16.27 = the outer ring; thin traces 2.93 / 2.93 on both layers (agree exactly); In2 anti-pad 31.4,
  relief gap 9.6, pad-to-pour 7.55 -- the same numbers as board A's decided pour rules (anti-pad 31.5, relief gap 9.6,
  ring clearance 7.5). So I read C's inner pads as **only reading larger**.
- **Planes**: no feature of known size; In1 = In4; the barrels (one drill through all layers) read L 10.29 / 11.11 /
  10.49 / 10.66 and S 8.32 / 9.12 / 9.04 / 8.77 (In1 / In2 / In3 / In4): planes ~0.4-0.8 narrower than In2, so with In2
  at -0.5 the planes sit at about 0 (In4) to +0.3 (In1); barrel edges are rough (sd 0.3-0.7). Supported: **0 +- 0.3**.
- **Corrected means (design = raw + offset)**: In2 thin 2.93 +- 0.38 (groups 2.72-3.20), wide 8.92 (i2g12 8.79,
  i2g13 9.21); In3 thin 2.93 +- 0.40 (groups 2.55-3.22), wide g06 8.46 (y148.6 run 8.67, x1141 leg 8.06, diagonals
  8.3-9.3), H2 straight 8.33, H2 diagonal 5.57 +- 0.87. Smallest gaps (design): In2 4.96 (VCE002-L), trace-trace 8.1;
  In3 5.11 (VCW030-g12; VCW031 3.65 doubtful), trace-trace 6.2 (g02-H2).

## 8. Proposal (the orchestrator decides; combine with `wso`'s outer numbers)

- **Offsets**: In2 -0.5, In3 -0.7 (or one -0.6 for both if one value is preferred: the In2 / In3 difference is barely
  above noise); In1 / In4 0.
- **Inner width classes**: **thin w 3** (all signal traces of both layers: design 2.55-3.22 per group, raw <= ~4.5);
  **wide w 8.6** (pooled design mean of In2 + In3 wide runs, 36 spots: In2 8.9, In3 8.5; if the outer survey finds a
  wide class at 8.5 or 9, use that one -- every inner wide run is within +-0.6 of either). Own-width candidates:
  i2g13 (VIN, 9.21, n3, 0.4 above i2g12) and g06's x1141 leg (8.06, n8, scratched) -- I would keep both in the wide
  class; H2's diagonal leg (5.6, n9, scattered) is the only run between the classes: H2 joins nothing (a netless stub),
  so either own width 5.6 for that leg or draw H2 as a small no-net zone (step 6).
- **Inner via pads**: one size for In2 + In3, **d 16.25 = the outer ring** for S and L (no separate `dia_inner`):
  S = L on both layers, and the offset that makes them 16.25 also makes the thin traces of both layers agree. **R**:
  18.5 (the R anti-pads read 2.2-2.6 larger than L's, as the rings differ by 2.25); VE016's In3 pad (the only R pad)
  reads ~18.0 raw (17.3 design) beside a trace flare: doubtful. If the offsets are not adopted: 16.9 (raw mean).
- **Trimmed pads**: none to draw; check VCW031's In3 pad bulge toward g12 (gap 2.95) by eye.
- **Planes / pours for step 6** (raw = design for the planes): In1 / In4 anti-pad = finished hole + 19.2 (L 27.3, S
  25.3; R like L, except VW027 on In1 at 25.2 = S-like: check VW027's drill there); thermal reliefs with spokes on the
  diagonals, 5.5 wide, copper ring d 20.3 (L) / 18.6 (S) -- larger than the 16.25 via pad, so KiCad needs a per-layer
  via size on In1 / In4 or a relief gap of ~9.4 from a 16.25 pad (outer d 35.1 / 33.1); TH1 / TH2 anti-pad ~57.
  In2 / In3 pours: anti-pad of unconnected vias ~31.4 design (S = L; R ~33.6-34.0), relief outer ~35.4 (gap 9.6 to the
  16.25 pad), spokes N / E / S / W 7.0 / 6.9 design; TH clearance ~75 with or without pad; TH2's In2 pad d 61.8 raw
  (~61.3 design); TH1's In2 / In3 ring (~43) read as barrel, not pad.

Raw outputs, per-run tables and crops: `work/C/views/wsi/` (*.out, tables.md, *.png).
