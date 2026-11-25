# Step 8b review `r8r`: via ring flats and thin GND strips (board D)

Independent review from the photos and the drawing only (shared build `work\D`, `readback.json` / `drc.json`); the
step-8b drafter reports, the other reviews and the decision files were not opened. All numbers in mil, design units
(F.Cu / B.Cu raw = design; In2 widths -0.4, In3 -0.7).

**Method.** Ring edges were measured along radial rays from each drawn via centre (2.5 deg steps, 144 rays per via
layer) with `measure.py`'s own profile / crossing code, batched by a small helper
(`<scratchpad>\r8r\rays.py`; threshold = Otsu of a 16-mil window at the via, as `measure.py circle`; band +-2 px):
first light->dark beyond r 5 = ring edge, next dark->light = neighbour edge. The drawn edges along the same rays come
from `readback.json` (via ring at its `dia_by_layer` plus the `PZF_` / `PZB_` fill; other-net pads, tracks, rings,
fills). Values below are 3-ray medians at the ray of the drawn closest approach; every finding was re-measured with
`measure.py edges` on single rays / lines (quoted), looked at in `view.py --overlay auto [--fill]` crops
(`work\D\views\r8r\`), and checked for photo registration (robust circle fit of the photo ring, chords through the
centre). Gaps are along the ray (the ray through the via centre and the neighbour's nearest point is the normal).

**Overall.** All 67 changed via layers (F.Cu 30, B.Cu 37) measured; on 65 of them the fill forms a flat (77 flat
sectors at close copper; VU071 F.Cu and VL022 B.Cu form none, W1). Over the 77: drawn ring edge minus photo
ring edge median +0.01, mean |.| 0.15; drawn gap minus photo gap median +0.04, mean |.| 0.18. The flats are drawn
where the photo has them and the pad-zone clearances reproduce the photo gaps. Where a flat is off by > 0.4, the gap
is still right and the **neighbour** is drawn off its photo edge by the same amount (U2 balls that read larger toward
the via, thin tracks whose near edge reads wider, a track bend): the fill puts the flat at "drawn neighbour - photo
gap", so it inherits the neighbour's error (W1, W2). Two flats have a shape the round-ring + clearance model does not
give (W3, W4). Three vias left round have a real flat facing close copper (W5).

## Findings

### W1 -- flat too shallow / not formed: neighbour drawn short of its photo edge (gap right, ring 0.4-1.0 proud)

| via, layer, ray | neighbour | ring edge photo / drawn | neighbour edge photo / drawn | gap photo / drawn |
|---|---|---|---|---|
| VU071 F.Cu 155-165 deg | U2.F3 | 7.27-7.38 / 7.87-7.90 (**0.5-0.6**) | 11.90-12.17 / 12.64-12.86 | 4.6-4.9 / 4.8-5.0 |
| VU018 F.Cu 0-15 deg | U2.J9 | 6.56-6.92 / 7.53-7.84 (**0.6-1.0**) | 10.84-11.64 / 11.65-12.41 | 4.3-4.9 / 4.1-4.6 |
| VL022 B.Cu 355-5 deg | TBM003/2 | 7.39-7.47 / 7.87-7.89 (**0.4-0.48**) | 11.23-11.67 / 11.85-11.89 | 3.84-4.2 / 3.96-4.03 |
| VU074 B.Cu 355-5 deg | TBW010/1 | 7.30-7.43 / 7.75-7.77 (**0.34-0.47**) | 12.27-12.45 / 12.72-12.76 | 4.96-5.0 / 4.97-5.0 |
| VU062 F.Cu 127.5-142.5 (borderline) | U2.H4 | 7.05-7.23 / 7.46-7.54 (0.3-0.48) | 11.36-11.70 / 11.98-12.26 | 4.2-4.7 / 4.5-4.7 |
| VU025 F.Cu 127.5-142.5 (borderline) | U2.C8 | 7.18-7.37 / 7.61-7.72 (0.32-0.43) | 11.2-11.7 / 11.97-12.29 | 3.8-4.5 / 4.4-4.6 |
| VL043 F.Cu 175-180 (borderline) | TFM012/1 | 7.25-7.35 / 7.65 (0.3-0.42) | 12.16 / 12.74 | 4.81 / 5.09 |
| VU068 B.Cu 270-275 (borderline) | TBM001/11 | 6.72-6.78 / 7.13-7.15 (0.35-0.43) | 11.73 / 12.02 | 4.94 / 4.89 |

Evidence (examples): `measure.py D edges F.Cu 360.6 335.3 345.565 340.772` (VU071, 160 deg): ring 7.27, U2.F3 11.90;
drawn 7.87 / 12.64; crop `VU071_F_fill.png` shows the photo's flat inside the round fill and the ball's photo rim
outside the drawn ball. `edges F.Cu 415.6 148.4 431.357 151.178` (VU018, 10 deg): ring 6.56, J9 10.92 (drawn 7.53 /
11.65); between them a speckled stain (not copper) gives spurious edges at 15 deg (`VU018_F_e.png`).
`edges B.Cu 613.6 448.5 629.6 448.5` (VL022): ring 7.43, track 11.35-15.45 (photo track 4.1 wide, drawn 3.5 at
11.85-15.34); the photo ring is centred +0.2 x, so its flat is 0.64 deep from its own centre. Photo ring centres of
VU071 / VU018 / VL022 within 0.2 of the drawn centres (not registration). U2 balls: F3 photo circle (340.87, 341.94) r
8.45 vs drawn (340.63, 341.77) r 8.36.

Fix (orchestrator's choice, coordinate with the land review `r8l`): either correct the neighbour where the photo
shows it (ball bumps of F3 / J9 / H4 / C8 toward these vias 0.4-0.8; TBM003/2's and TBW010's near edges) and keep
the clearances, or keep the neighbours and raise that neighbour's pad-zone clearance to (drawn neighbour distance -
photo flat r): PZF_VU071 to U2.F3 ~5.3, PZF_VU018 to U2.J9 ~5.1, PZB_VL022 to TBM003/2 ~4.4, PZB_VU074 to TBW010/1
~5.4 (the drawn gap then reads 0.45-0.9 wider than the photo's). The borderline rows need nothing on their own.

### W2 -- flat too deep: neighbour drawn nearer than its photo edge (gap right)

- **VU018 F.Cu 235-245 deg, toward TFN003's bend (409.6, 135.7):** `edges F.Cu 415.6 148.4 ...` at 235 / 245 / 255:
  photo ring 7.46 / 7.21 / 7.07, drawn 6.84 / 6.75 / 6.89 (**0.46-0.62 too deep** at 235-245); photo track edge 13.79 /
  12.78 / 13.55 vs drawn 13.37 / 12.33 / 13.25 (bend drawn 0.3-0.45 nearer); gaps photo 6.34 / 5.57 / 6.48 vs drawn
  6.53 / 5.58 / 6.36. Crop `VU018_F_nw.png`. Fix: lower PZF_VU018's clearance to TFN003 from 5.62 (fill-to-track
  distance read off the fill) to ~5.15, or move TFN003's bend 0.4 away.
- **VL025 B.Cu 215-235 deg, toward TBM015/1** (borderline): photo ring 7.52 / 7.33 / 7.33, drawn 6.90 (0.43-0.62 deep
  from the drawn centre; 0.25-0.4 after the photo ring's own -0.2 offset); track photo 13.11 / 12.83 / 13.14 vs drawn
  12.52 / 12.33 / 12.52; gaps 5.59 / 5.50 / 5.82 vs 5.62 / 5.43 / 5.62. Fix only if the track is corrected (step 5).

### W3 -- VL028 F.Cu (117.2, 492.0): drawn "roof" instead of the photo's one straight flat

The photo ring is flattened on top **horizontally** at y 484.75 +-0.05 (r 7.25; x 115.5-120), facing the gap between
FB5.1 and FB5.2; the drawing has two oblique flats aimed at the square land corners (112.7, 481) and (121.8, 481) and a
spike between them. `edges F.Cu X 489 X 478` (photo top edge) vs the drawn edge on the same columns:

| x | 112 | 113.5 | 115 | 116 | 117.2 | 118.5 | 120 | 121.5 | 123 |
|---|---|---|---|---|---|---|---|---|---|
| photo y | 486.22 | 485.40 | 485.10 | 484.91 | 484.74 | 484.75 | 485.03 | 485.54 | 486.10 |
| drawn y | 486.37 | 485.77 | 485.09 | 484.85 | **484.23** | 484.87 | 485.31 | **486.16** | **486.68** |

So 0.5 proud at the spike and 0.6 too deep toward FB5.2 (0.37 toward FB5.1). Cause: PZF_VL028's clearances (fill 5.37
/ 5.42 to the lands) are photo gaps to the photo's rounded land corners (photo gap along 247.5 deg 5.88, FB5.1 photo
edge 1.2 farther than the drawn square corner) applied to square corners; the ring (dia 14.5) itself already sits 4.63
/ 4.73 from them. Fix: outline PZF_VL028 as the d 15.82 circle cut by the line y = 484.75 (ring dia 14.5 already
tops at 484.75) with clearances that no longer cut it (drawn gap to the square corners then ~4.0); or round FB5's
corners per the land review and keep a single flat.

### W4 -- VU059 B.Cu (234.3, 294.6): photo flat continues as a straight 45-deg chamfer at 25-45 deg

The photo ring's lower-right is cut along x + y = 538.5 (points (238.5, 300.13), (240, 298.36), (241, 297.63) from
`edges B.Cu X 296 X 312`); the drawn fill follows TBM001's hump at (244, 305.55) with clearance 5.22 and ends at
x + y ~ 539.7: drawn edge y 300.47 / 299.75 / 298.72 at x 238.5 / 240 / 241 (**0.34 / 1.39 / 1.08 too far** vertically,
0.6-1.0 radially at 30-45 deg). TBM001 itself is in place (photo top edge 305.81 / 304.87 vs drawn 305.54 / 305.06); the
photo's chamfer sits 6.05 from the hump, not at the 5.2 photo gap of the straight part. Ray table: 30 / 35 / 40 deg
photo 7.09 / 6.83 / 6.86, drawn 7.86 / 7.86 / 7.79. Crop `VU059_B_fill.png`. Fix: cut PZB_VU059's outline along
x + y = 538.5 (keep ring dia 13.9 -- it pokes 0.16 past that line, noise -- and the 5.22 clearance elsewhere).

### W5 -- missed flats (round vias with a photo flat facing close copper)

| via, layer | facing | photo ring edge vs round 7.91 | gap photo / drawn | proposed |
|---|---|---|---|---|
| VL060 F.Cu (330.3, 663.5), up | TFM011/9 | top edge y 656.09 vs drawn 655.59 at x 330.3 (flat x ~328-332.5 at r ~7.45; 0.5 deep) | 4.95 / 4.45 | dia_layers F.Cu 14.9 + PZF_VL060 clearance 4.95 to TFM011/9 |
| VU016 B.Cu (504.6, 136.1), up | TGB015/1 (GND strip) | top edge 128.67 vs drawn 128.19 at x 504.6 (r 7.43; 0.48) | 4.47 / 4.20 | dia_layers B.Cu 14.85 + PZB_VU016 clearance 4.47 to TGB015/1 |

Commands: `edges F.Cu X 660 X 648` at x 326 / 328 / 330.3 / 332.5 / 334.5 (VL060; photo ring fit offset (-0.04,
+0.05), so not registration); `edges B.Cu 504.6 136.1 504.6 118` (VU016: ring 7.43, strip 11.90-15.06). VU016's ring
lies on U5.5's land; the photo shows almost no ring bulge above the land's top edge (`VU016_B.png`).

### Doubtful

- **D1 VL062 B.Cu toward VL058 (215 deg):** photo ring 7.30-7.53 (edges along the line of centres: VL062's near edge
  7.30 from its centre, VL058's 7.46), drawn 7.91 / 7.29; photo gap 5.31 vs drawn 4.87. Relative to the photo ring's own
  centre (+0.06, +0.20) the flat is only 0.25-0.3. A flat (dia ~15.0, pad-zone clearance 5.3 to PZB_VL058 -- the
  pad-zone-to-pad-zone rule RB04 3.94 would otherwise apply) would match; within noise either way.
- **D2 VL041 B.Cu toward TBM017/4 (0 deg):** photo ring 7.49-7.62 (0.29-0.42 small), gap 4.94-5.15 vs drawn 4.59-4.61
  (`edges B.Cu 342.2 550.7 358.2 550.7`). Borderline missed flat.
- **D3 flats wider than the photo's at their ends** (the clearance gives a straight flat parallel to the neighbour; the
  photo's is shorter): VU007 F.Cu 200-210 deg drawn 7.34-7.78 vs photo 8.25-8.40 (photo ring full there, `VU007_F_nw.png`);
  VU059 F.Cu 292.5 deg drawn 7.09 vs photo 7.61 (toward U2.C5; the deepest point 315 deg matches); VL029 B.Cu 150 deg 7.55
  vs 7.07 (the other way). Each < 2 mil^2, zoom-only; not worth a change.
- **D4 photo ring flats with nothing within 7 mil** (outside the user's rule; left round): VU062 F.Cu toward U2.J5
  (300-322 deg: 7.30-7.43, gap 8.0-8.4), VU035 B.Cu toward the GND pour (37.5 deg: 7.33, gap 9.2), VU071 B.Cu toward the
  GND pour (25-30 deg: 7.21-7.26, gap 8.9-9.4), VU025 B.Cu toward TBN012/4 (80 deg: 7.30, gap 8.4). For the record only.
- **D5 gaps off > 0.4 with the ring right (neighbour issues, land review):** VL007 B.Cu vs R3.5's corner (ring 6.79 /
  photo 6.71-6.86 right; drawn gap 4.23 min, 4.47 along 105 deg vs photo 5.05-5.29: the square corner of R3.5 is 0.9 nearer
  than the photo's), VL067 F.Cu vs L8.1 (0 deg: 5.23 vs 6.10, L8.1 0.69 nearer), VL058 B.Cu vs VL065 and VL060 B.Cu vs
  TBM020/8 (drawn gaps 0.4-0.47 wider than the photo's; rings within 0.3).

## The fill round the flats (task 3)

- `zonecheck.py D F.Cu|B.Cu --box` (+-20 around each of the 67 changed via layers, default tol 1): no MISSING / EXTRA
  blob caused by a flat or a pad zone. The blobs >= 5 mil^2 in those boxes are elsewhere: F.Cu (362.5, 103.4) EXTRA 7.6
  = the cap of VU007's wide VDD track starting at (360, 100.5) sticking ~0.7 out of the photo copper (step-5 track end,
  not 8b); VL048 F (316.2, 614.0) 7.1, VL033 F (331.1, 536.0) 4.9, VL067 F (45.3, 686.9) 5.0, B.Cu VL022 box (598.9, 432.0)
  6.4, VL036 B (375.1, 533.3) 9.6 (teardrop flare), VL046 B (391.7, 594.8) 6.2 (flare), VL048 B (343.8, 600.6) 6.5, VU025 B
  box (278.0, 152.8) 17.0 -- all 10-24 mil from the via, unrelated to the flats.
- **GND pour anti-pads** round the changed vias stay 8.8 from the round ring: drawn pour edge 16.72-16.75 from the via
  centre on every ray (18 via layers with >= 10 pour rays, `<scratchpad>\r8r\ap.py`). Photo pour edge medians: VL024 F
  16.60, VL028 F 16.49, VL033 F 16.96, VL048 F 16.73, VL068 F 16.69, VU036 F 16.62, VU070 F 16.75, VL035 B 16.77, VL036 B
  17.01, VL058 B 16.82, VL068 B 16.81, VU028 B 16.84, VU035 B 16.68, VU063 B 16.64 (within 0.3); VL058 F 17.32 (14 rays,
  noisy), VL056 B 17.24, VU036 B 17.19, VU068 B 17.22 (0.45-0.5 larger on the photo on short
  arcs, the pour rule's own spread, not from the flats). The photo's anti-pads follow the round ring, not the flat, as
  the model says.
- **Reliefs:** only VU061 F.Cu (JF023) and VL043 B.Cu (JB011) of the GND vias with a flat have relief keep-outs; both
  match the photo (crops `relief_VU061_F.png`, `relief_VL043_B.png`; zonecheck clean). U2's GND balls G5 / K6 / J6 / A5
  next to VU053 / VU054 / VU048 and FB5.1 next to VL028: `zonecheck --tol 0.6` boxes clean except FB5's land bottoms
  (EXTRA 1.1-1.4 thick along y 481: the lands, not the relief). A harmless fill speck of ZF01 sits inside U2.G5's land
  at (378.5, 280) (same net, under the land).

## The four thin strips (task 4)

| strip | photo (command) | drawn | gaps | verdict |
|---|---|---|---|---|
| In2 TGI2009, right of VL022 | `cut In2.Cu --at 627.5,444..453 --angle 0 --len 6`: waist at y 448.5 centre 627.46, raw 2.46 -> **2.06**; 3.21 / 2.93 raw at 446 / 451, 3.6-3.8 at 444 / 453; level 230 vs laminate 123-132 | x 627.46, w 2.1, y 443-454, fill joins above 445 / below 452 | left edge design 626.43 vs drawn 626.41 (VL022 anti-pad), right 628.49 vs 628.51; strip to VL022's hole 9.93 | right; a real joined neck |
| In3 TGI3005, (477-487, 370.9) | `cut In3.Cu --at 479..486,371 --angle 90`: waist at x 482.35 centre 370.99, raw 3.80 -> **3.10**; 3.3-3.6 design within +-1.5 | y 370.87, w 3.5, x 477.4-487.3 | to VL014's pad 6.88 drawn vs 6.83 photo (`edges In3.Cu 482.35 357.3 482.35 392`); to VL006's hole 8.93 (anti-pad edge 0.33 lower on the photo) | right (thin class; the waist is 0.4 narrower over ~2 mil); real neck (level 238) |
| In3 TGI3006, (598-604, 483-489) | `cut In3.Cu --at ... --angle 45 --len 8` (6 spots): centre x+y 1087.15-1087.53, raw 4.24-4.48 -> **3.54-3.78** | x+y 1087.37, w 3.6 | to T3004/7 (J3_1) 7.07 drawn vs 6.94-7.06 photo; to VL031's anti-pad 11.73 from its artwork centre vs 11.55 photo | right; real neck |
| B.Cu TGB021, under R4.2 | `cut B.Cu --at ... --angle 76 --len 7` (5 spots): centres within +-0.1 of the axis, raw **2.40-2.82** (mean 2.62) | (465, 512.99)-(481.5, 508.88), w 2.5, ends inside both pours | to VL037's ring 8.30 vs 8.34 photo; to R4.2's square corner 5.05 (photo corner rounded, gap there >= 6.1) | right; real neck |

## DRC findings left at vias / tracks (task 5, `work\D\drc.json`)

| pair (drawn) | photo gap | what is drawn off |
|---|---|---|
| VL036 ring / L2.2, F.Cu (376.7, 526.1): 3.61 | 3.69 at y 525, 3.75 at y 523.5 (`edges F.Cu 372 Y 384 Y`); 4.26 at y 526.1 (L2.2's rounded corner) | the ring's right side reads flat at x 376.2 (0.4 inside the drawn ring at y 524-526; photo ring centre on the drawn one) and L2.2's left edge reads 380.0 vs 380.32 (`rect`); net the same 3.7 as the photo: **the original is below 3.94 here** (exception or a move) |
| VU029 ring / TGF002, F.Cu (619.2, 173.6): 3.89 | 3.83-4.02 (rays 355-20 deg) | nothing beyond noise (ring 0.19 proud at 0 deg); the original's spacing, a 0.05-0.1 move clears it |
| C19.1 / TBM014, B.Cu (287.9, 438.4): 3.77 | >= 5.1 on the diagonal (`edges` on 7 parallel lines) | C19.1's square corner (the photo corner ~1.05 inside along the diagonal) + track edge 0.44 farther on the photo |
| C23.1 / TBW015, B.Cu (92.9, 585.3): 3.91 | ~4.5 | C23.1's square corner (0.73) |
| J3.22 / TBS003, B.Cu (252.9, 591.7): 3.61 | ~4.4 | J3.22's square corner (0.77) + track edge 0.52 farther |
| R6.2 / TBW010, B.Cu (48.15, 365.8): 3.64 | along the land's side 3.4-4.1 (y 352-362.5; 3.4 where the track bulges at y 360-362.5), 4.5 at the rounded corner | nothing clearly off (track 44.03-44.90 vs 44.51, land 48.15-48.35 vs 48.15): the original's own spacing |

(The two copper_edge findings, P1.S1 / S4, are not at vias or tracks.)

## Checked and found right

| check | what | result |
|---|---|---|
| drawn flats, F.Cu (30) | VL019, VL024, VL033, VL048, VL058, VL067, VL068, VU003, VU007, VU008, VU014, VU016, VU036, VU038, VU048, VU053, VU054, VU059, VU060, VU061, VU063, VU069, VU070 (+ the findings above) | flat depth within 0.35 at the closest approach, gaps within 0.4; includes the U2-ball flats at B5 (VU048), C4 / C5 (VU059), C10 (VU014), E3 (VU068), E5 (VU060), F3 (VU069), F5 (VU061), G6 (VU053), J5 (VU063), K3 (VU070), K5 (VU054), and U3.4 (VL048), U3.5 / U3.6 (VL033), L8.1 (VL067); the ball flats F3 (VU071), J9 (VU018), H4 (VU062), C8 (VU025) and FB5 (VL028) are findings |
| drawn flats, B.Cu (37) | VL003, VL007, VL029, VL035, VL036, VL043, VL046, VL048, VL049, VL050, VL054, VL056, VL057, VL058, VL060, VL064, VL068, VL077, VU005, VU006, VU007, VU008, VU013, VU025, VU028, VU035, VU036, VU038, VU061, VU062, VU063, VU064 (+ findings) | same; includes U5.3 (VU025), U5.6 (VU035, VU036), U5.7 (VU038), R3.5 (VL007, ring right, see D5), and 30+ track-facing flats |
| no flat drawn where the photo is round | all 67 | only VL028's spike / oblique flats (W3) and the flat ends of D3 |
| missed flats | 120 round via layers (F.Cu 63, B.Cu 57) with other-net copper within 7 mil, 190 sectors | round within 0.4 except W5 (VL060 F, VU016 B) and D1 / D2 (VL062 B, VL041 B); VL001 F at X1.4 0.36 (gap 4.95 vs 5.03), VU029 F 0.19, VL036 F 0.31-0.4 at L2.2 (DRC row) |
| pad-zone fills vs photo | zonecheck 67 boxes | no blob from a flat / pad zone |
| pour anti-pads round changed vias | 15 via layers | 8.8 from the round ring, as the photo |
| strips | 4 | centre, width, ends, joins, gaps right |

Helper scripts (batching `measure.py`'s profile / crossing functions at chosen rays; drawn geometry from
`readback.json`): `<scratchpad>\r8r\rays.py`, `tab.py`, `summ3.py`, `chords.py`, `drawn_line.py`, `ap.py`, `zcbatch.py`;
outputs `tabF.txt`, `tabB.txt`, `roundF.txt`, `roundB.txt`, `zcF.txt`, `zcB.txt` in the same folder.

## Orchestrator's decisions (2026-11-25)

- **W1 / W2 (flats too shallow / deep where the neighbour is drawn off its photo edge): not adopted.** The pad zones'
  rules are the photo gaps, so the gaps are right; the 0.4-1.0 residual of the ring's flat comes from the neighbour's own
  drawn edge (a ball of the one ball type, a track of its class / centreline), visible only zoomed. Raising or lowering
  the rules would trade a right gap for a right ring edge.
- **W3 (VL028 F.Cu: one straight flat at y 484.75): adopted** (rf8 re-measures and draws the pad zone's outline cut
  straight).
- **W4 (VU059 B.Cu: straight 45-degree cut x + y ~538.5): adopted** (rf8 re-measures and draws the outline cut).
- **W5 (missed flats VL060 F.Cu toward TFM011, VU016 B.Cu toward TGB015): to rf8** to re-measure (rf8 had them borderline:
  only ~0.3 below the via's own ring); drawn if the flat and the gap difference hold.
- D1-D5: not changed (borderline / zoom only / outside the 7-mil scope; D5's land corners are at the etch baseline per
  la8 and r8l).
- The strips: confirmed (no change).
- The DRC spots: step 8c (VL036 / L2.2: the original's gap 3.69 is below 0.1 mm: a noise-level ring flat or move, else
  an exception for the user; R6.2 / TBW010, VU029 / TGF002, C19.1, C23.1, J3.22: track moves of <= ~0.65 by the photo).
