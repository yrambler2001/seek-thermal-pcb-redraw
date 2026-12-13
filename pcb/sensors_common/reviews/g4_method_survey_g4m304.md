# G4 method survey, S304_full + S304_half -- agent g4m304 (2026-12-03)

Report only: nothing in the board files was changed, drawn, built or committed. Brief: `S_g4m_common.md` (boards
S304_full and S304_half, compared where they share a construct). Overlays from the frozen step-6 builds (`--work s3c`).
Scripts (they only sample the registered photos at points / lands / vias I chose, or batch `tools/measure.py` /
`tools/view.py`): `work/sensors/g4m/g4m304/` -- `openings.py` (per land: the mask edge on the HSV saturation channel
and the land's own copper edge in the opening, 9 profiles per side), `summ.py` (medians per land group), `viacheck.py`
(ring / band colour of every via on both mask photos), `silkbox.py` (silk ink boxes and strokes), `gaps.py` (the
drawing's smallest copper gaps, copper-to-outline, hole-to-hole, hole clearance from the s3c read-back), `hsv.py`,
`edgeprof.py`, `flip.py` / `montage.py` (crops). Outputs beside them (`f_B_open.json`, `h_B_open.json`, `f_vias.txt`,
`h_vias.txt`, `gaps.txt`); scratch crops in `views_tmp/`. Crops: `work/sensors/views/g4m/S304_*.png` (list at the end).

Units mil. "margin" = mask edge minus land edge, outwards positive. "shift" = the opening's centre minus the land's
centre (the fab's printed-mask registration; positive = +x right / +y down in top view). The mask on both boards is
blue: mask S 150-210 (h 95-108) over copper and laminate; openings: solder / finish S 0-35 (V ~255), bare laminate in
an opening S 50-100 (olive h 30-55 on the sensor side, dark residue h ~90-100 on the component side), silk S 20-45
(V 225-255). A saturation threshold of 120 separates mask from everything open on both faces of both boards.

---------------------------------------------------------------------------------------------------------------------

## S304_full (PCB2436 REV3, + A = C)

### 1. Mask photos and registration
- **F.Mask = the F.Cu photo** (3_Top_No_Shutter, `canvas`): the same file, so the openings and the copper share one
  registration; TH2 / TH1 hole centres on it (122.21, 237.05) / (82.91, 551.22) vs drawn (122.34, 236.92) / (83.07,
  551.11): within 0.2.
- **B.Mask** (6_Bottom_No_Components, `canvas_B`): the solder-coated land copper seen inside the openings sits on the
  drawn lands (from B.Cu) within ~0.1-0.2 per side: L1-L3 / P3 / 0402 lands read top -0.3 / bottom -0.5 / free sides
  -0.2..-0.4 (the solder edge, threshold grey 170; symmetric). **No per-photo field is needed** (no `rgmb`): `canvas_B`
  is right for B.Mask; `B.Mask@Parts` / `@NoEpoxy*` are not needed for step 7.
- **The fab's mask shift** (`frame.yaml fab_shift`, measured, not drawn):
  - **B.Mask mask (-0.26, -2.09)**: circle fits of the 17 round test-land openings TP1-TP17 (S channel, thr 120):
    dx median -0.26 (-0.45 .. +0.23), dy median -2.09 (-2.43 .. -1.75). Cross-checks: L1-L3 rectangular openings dy
    -1.95 / -1.96 / -1.60 (top margin 5.0, bottom 1.15; n 8 clean pairs), 0402 dx -0.39 (n 6), R2 dx -0.15 (n 4).
    **P3's own openings sit at dy -1.16** (top 3.75, bottom 1.45, n 13 pairs, every pin alike) -- 0.9 lower than every
    other land type around it (TP15 / TP16 / TP1 / TP6 next to P3 read -1.7 .. -2.5); P3's copper on the same photo is
    centred on the drawn lands (top -0.3, bottom -0.5), so P3's opening is the fab artwork's own construct, not a
    registration error. Crop `S304_full_B_openings_shift.png` (TP14 / TP15 / L3: rims above, none below).
  - **F.Mask mask (~0.0, -1.6)**: only two land openings on the sensor side (TH2 (+0.18, -1.63), TH1 (-0.25, -1.56));
    a thin sample, but the same sense and size as the B side.
  - **Silk**: no printed outline or mark centred on a part on either face (designators and texts only): **taken as
    printed** (as C's top, A's bottom).
- **maskcheck classes**: the defaults (`smax` 55, laminate rule S <= 130 with h >= 75) call the sensor side's olive
  laminate (h 30-55, S 50-100) MASK. Proposed `frame.yaml maskcheck: {F.Mask: {smax: 120}, B.Mask: {smax: 120}}`
  (mask S >= 150 everywhere; the white copper-edge rims under the mask, S 50-90, are thinner than the 1.5 tolerance).

### 2. Mask openings
- **Land openings (B), per land type** (openings.py; expansion = (opposite margins) / 2 on lands where both sides are
  clean, spread <= 1.5):

  | Land type (parts) | n lands | expansion (mil) | notes |
  |---|---|---|---|
  | `TP_D18.3` (TP1-TP17) | 17 | **3.22** (r 12.07-12.73 on d 18.24) | the cleanest sample (circle fits) |
  | `ARRAY0804_8P_L23` (L1-L3) | 24 | y **3.1** (2.9-3.3), x **2.6** (inner ends 2.5-2.75) | outer ends spoilt by traces |
  | `SMD0402_19x19_P1.0mm` (C1-C7, C9, C3, R1, R5) | 20 | x **2.9** (2.5-3.0), y ~3.1 (2.6-4.0) | the left column's pad 2 opening shows its pour relief pockets inside (no special shape: crop `work/sensors/g4m/g4m304/views_tmp/f_c22.png`) |
  | `RARRAY4_0804_END_L17.9` (R2) | 8 | x **2.74** (2.67-3.06) | |
  | `DF40C_24DP_P0.4` (P3, 24 + 4 MP) | 28 | y **2.6** (2.3-2.7), x ~3.4 (outer ends) | own centre (dy -1.16, above); web between openings 3.3 |
  | `X2SON4_DQN_W10.3` (U2) | 5 | ~0.5-1.0 (x 0.9-1.4) | near land size; the -2.1 shift puts mask 2 mil over the lower lands' bottoms |
  | `TP_PourMask_D25.2` (TP18), H1 `MH_PTH_94_146`, H3 `MH_PTH_68_87` | 3 | **0** | mask-defined lands (the gold disc = the opening) |
  | TH1 / TH2 `MH_PTH_43_61` | 2 | F **3.2** (r 33.49 / 33.61 on 30.33); B ~3-4 | TH2's keyhole neck to TP2 and TH1's to TP17 are UNDER the mask (crops `work/sensors/g4m/g4m304/views_tmp/th2_both.png`, `th1_full.png`): no keyhole opening |
  | H2 `MH_PTH_66_80` | 1 | B ~3-4 (the gold ring r 40, rim to ~44); F: on the edge of the die window | |

  One expansion for the whole board would be ~3.0 (TP 3.2, L 3.1 / 2.6, 0402 2.9-3.1, R2 2.7, P3 2.6); U2 is the
  only clear outlier (~0.5-1.0).
- **Windows** (mask graphics):
  - **F: one big window**, simply connected (it reaches the board edge; no island inside): the cream field (bare copper
    pour: the top band x ~290-570 from the top edge down to y ~180, round H1), **the die / bond-land window** (left edge
    straight at x ~263.5 from H2's ring down to y ~410, a 45-degree corner, bottom y ~425-428 out to x ~430; the 23 bond
    lands, the die strip and the die inside), then the lower-right field (diagonal ~(430, 430) -> (450, 460), x ~445 down
    to the bottom edge) and the right edge strip x ~715-733 below y ~450; the masked blocks (left half with the fan; top
    right x ~570-735, y 0-200; right middle x ~530-720, y ~210-450 with a 45-degree top-left corner) all touch the edge.
    Straight sides, 45-degree steps, small rounded corners: ~25-35 points to trace. The olive bands along the top / bottom
    right / right edge are this window running to the edge (copper pulled back, no mask), not an edge pull-back. Crops
    `S304_full_F_mask_overview.png`, `S304_full_F_die_window.png`.
  - **B: none** (every land has its own opening; U2's diamond EP its own opening; no shared window).
- **Vias** (`viacheck.py`, 67 vias): **F: 61 tented, 6 open** -- V002, V003, V060, V063, V065, V066, all inside the F
  window (cream rings, no mask); **B: all 67 tented** (green / gold rings, not solder-white like the lands); V014 / V015
  lie half inside P3.MP's openings (their lower halves solder-white). `via_tent: both`; the open ones are opened by the
  window graphic, nothing per via.
- **Board edge**: the mask reaches the routed edge on the masked parts of both faces (blue to within 0-1 of the outline
  at the left / top / bottom, F and B; `edgeprof.py`): no pull-back to draw.
- **Damage (not drawn)**: B bottom-left corner scraped (x ~20-80, y ~570-646), the epoxy end on B.Mask@Parts.

### 3. Silkscreen
- **F (sensor side): nothing printed.**
- **B (component side)**, crops `S304_full_B_silk_bottomview.png` (mirrored back = as seen from below) and
  `S304_full_B_silk_marks.png`; all texts run along y (turned 90 deg; mirrored in top view):
  - **Designators printed: 16** -- C1 C2 C5 C4 C7 C6 (left column), C9, C3, R5, U2, R1, R2, P3, L1, L2, L3 (step 3's
    names). **Not printed: 24** -- U3 (the die), TP1-TP18, H1-H3, TH1 / TH2.
  - Ink: cap height (x extent) **15.75-16.75** (C9 16.0, U2 15.75, L2 16.75, L3 16.0, R1 17.75 merged, C3 / R5 15.75),
    stroke ~4.0-4.5 (ridge estimate) -> drawn `h + t` = ink - 0.5 ~ 15.5 = **h 12.4, thick 3.1** (KiCad's 25 % cap) --
    **C's designator class**. The "C" glyphs of C1-C6 are clipped round the via rings beside them (V026 / V035 / ...:
    the fab's own clipping at tented vias; not drawn, as C).
  - **Board text "PCB2436" / "REV 3"** (two lines, bold sans): cap ink **41.3** (x 215.5-256.75 and 262-304), stroke
    ~7.5, lines y 233-459.75 (226.75 long) and 270.25-421 (150.75) -> h ~33.8 / thick 7.0 in KiCad's stroke font
    (narrower letters than the original's filled sans).
  - **Fab marks** (the same fab as C: C has "JK1", triangle, "94V-0", "3321"): the UL logo (36.75 x 55.25), "JK" 26.75,
    "1" 27.75, a filled triangle (29 x 29.5), "94V-0" (ink 24), the date code **"1320"** (digits 29.5-30) at x ~145-216,
    y ~24-221. **On the component side**, so B.Fab (B / C had theirs on the top: F.Fab).
  - No part outlines, no pin-1 marks.

### 4. Step-8 research (evidence only)
- **DRC now** (s3c `drc.json`, rules: clearance 4.5, min track 2.7, via 15.4 / hole 6.8, KiCad's defaults otherwise):
  **1 item, `via_dangling` V057 (U3_4)**; 0 unconnected. V057 ends the F.Cu trace from die land U3.4; on B.Cu it sits
  alone in a round pocket of the pour and no inner layer joins it (crop `S304_full_DRC_V057_dangling.png`): the
  original's dead end -> a documented exclusion (as C's EXC03 VCW023, B's EXB04).
- **The drawing's minimums** (`gaps.py` on the s3c read-back, teardrops given their item's net):
  - copper gaps: **B.Cu 4.90** (L1.8's square corner vs the MCLK track TB028: the photo reads ~6.8 there, its land
    corner rounded), 4.92-5.14 (the ARESET_N / FRAME / GND runs beside P3; photo 5.10-5.32, B.Cu `--dark`); **F.Cu 4.95** (TF011 vs U3.8), the bond lands 5.19 apart (0.24 mm
    pitch); In1 6.86, In2 6.03. Nothing under 4.9: a 0.1 mm (3.94) clearance, as B / C / D, gives no item.
  - copper to the outline **19.55** (the F / B / In1 pours' straight sides; H1's pad 21.0; In2's VIN track 26.3).
  - hole to hole **14.63** (V039-V031 drill edges); hole edge to the outline 32.2.
  - hole edge to other-net copper **6.77** (In2 track TK007 past V030's bare barrel; via pads only where joined), 6.97,
    7.12, then 9.3+. B / C's 7.5 would list 3 items, all on the supposed In2 (not faithful copper: a nudge there is
    free) -- or set the rule at 6.7.
  - vias S 6.9 / 15.5 (annular 4.3), L 8.6 / 18.5: above KiCad's annular 4.0; TH 9.0, H2 7.3, H3 9.15, H1 26.
  - silk: every designator (h 12.4) and the board text will raise `text_height` (KiCad's 0.8 mm) and `text_thickness`
    items: set the minimums at the class (as B / C).
  - mask: the F window holds the 23 bond lands (several nets) and the pour: `solder_mask_bridge` items ->
    `mask_windows_allow_bridges: true` (as B / C).
- **Teardrops**: `teardrops/main.yaml` has 48 `teardrop: false` -- L1-L3 (24), U3.1-U3.21 (20 of the 23: not U3.3, U3.22,
  U3.23), TH1 / TH2, TP2 / TP17 (the keyholes). Proposal: `teardrops: false` in `ARRAY0804_8P_L23` (used only by
  the 304 pair, every land false on both boards), in `SENSOR_23P_P0.24_S304F` (board type) and in this board's own
  `MH_PTH_43_61` (TH1 / TH2 only); TP2 / TP17 stay per pad (`TP_D18.3` is shared with TPs that have teardrops).
- **Land shapes (SENSORS "Land shapes (step 8)")**: the L1-L3 lands read 21.1-22.1 x 8.7-9.3 on B.Cu (rect --hint, raw)
  vs 23.0 x 9.25 drawn, corners rounded on the photo; with a 0.1 mm clearance no DRC item depends on it (a fidelity
  choice, shared with S304_half).

### 5. 3D models
| Part(s) | Proposal | Source / precedent |
|---|---|---|
| C1-C7, C9, C3 (0402 C), R1, R5 (0402 R) | KiCad `C_0402_1005Metric` / `R_0402_1005Metric` | exact (A-D) |
| L1-L3 (0804 8-terminal bead / filter arrays on the camera lines) | the user's `TaiyoYuden_BK20104M121-T.step` (A's local copy, used on C's L2 / L5 and D's L2 / L5, the same role: CAM_DATA lines through 0804 4-line bead arrays) | C / D |
| R2 (10 R x 4, 0804) | KiCad `R_Array_Convex_4x0402` (2.0 x 1.0 mm: unscaled; convex / concave from the @NoEpoxy photos) | A / C used it scaled for smaller arrays |
| U2 LP5907 X2SON4 | KiCad `OnSemi_XDFN4-1EP_1.0x1.0mm` | closest (A-D) |
| U3 the die (23 bonds, 0.24 mm) | **the user's `Sensor_COB_6.0x5.0mm_WireBond_23_P0.24mm`** (C's): die on the photo 5.04 x 5.94 mm (edges 298.6 / 497.0, 181.8 / 415.5) vs the model's 5.00 x 6.00; rotate so the pad row faces the land row (here the die is right of the lands: rotate z 270 = C's 90 + 180) | C |
| TH1 / TH2 | **the user's `Shutter_PaddleCoil_10.0x4.9x5.5mm_P8.00mm`**, pin 1 in TH1, as C: holes 8.042 mm apart (pins 8.06); the die centre sits 281 mil from the TH line and 27 mil along from TH2's end -- C's 278 / 27.7: the same geometry, so the paddle comes over the die exactly as on C | C, B |
| P3 DF40C-24DP-0.4V(51) plug | **no model available**: A's local Hirose file is the mating receptacle DF40C(2.0)-24DS (A's J3); KiCad 10 ships no DF40 model; Hirose's own STEP for the DP plug needs a download (the user's OK; Hirose's terms as for A's DS) | A |
| TP1-TP18, H1-H3 | none | A-D |

- **The die model's stitches**: on the photo the wedge stitches sit at x ~273 on the lands, ~25.6 mil (0.65 mm) from the
  die edge; the model's stitches are 0.485 mm (19.1) from its die edge: placed by the die, each stitch falls ~6.5 mil
  die-side of the real one, still on its land (land x 269.9-284.0). The same kind of zoom-level difference as B's (the
  user: a B variant later). Crop `S304_half_F_bondwires_vs_full.png` (both boards).

### 6. What does not fit B / C's method; risks
- The sensor side is **mostly open**: one large traced window (not a local die window as B / C's U3) -- more points,
  but no new construct.
- The **fab marks are on the component side** (B.Fab, not F.Fab).
- **P3's openings** have their own centre (0.9 lower than the rest): if drawn centred like every land type, maskcheck
  will show a ~1-mil OPEN+ / WHITE pair on every P3 land (zoom level; no over-polishing).
- The shared land types carry **per-board mask expansions** (S304_full ~3, S304_half ~1.7-2.0, see the comparison):
  the `mask:` cannot live in `sensors_common/footprints/` -- `board.yaml mask_expansion` per board + a part's `mask` for
  the outliers (U2, P3).
- Risk: maskcheck with the default classes on the F side (olive = mask) -> wrong WHITE / OPEN+ lists; set `maskcheck`.

---------------------------------------------------------------------------------------------------------------------

## S304_half (PCB1887 REV3, "QVGA", + A = C)

### 1. Mask photos and registration
- **F.Mask = the F.Cu photo** (3_Top_No_Shutter): one registration. **B.Mask** (4_Bottom_No_Components, `canvas_B`): the
  land copper in the openings sits on the drawn lands within ~0.3 (top -0.5 / bottom +0.05: the photo's lands ~0.27
  lower; x mixed +-0.4 per land = step-3 placement scatter, e.g. R2's lands ~0.4 left, L1-L3's ~0.35 right): under a pixel
  at 1x. **No per-photo field needed.**
- **The fab's mask shift** (not drawn):
  - **B.Mask mask (+0.4, +1.1)**: L1-L3 dy +0.94 / +1.19 / +1.00 (n 15 pairs; top margin 0.8, bottom 3.0), R2 (+0.46,
    +1.26), 0402 (+0.28, +1.48), U4 (+0.41, +1.59), P3 dy +0.98 (n 17), U3 (flash) (+0.73, +0.56); the opposite sense
    to the sister S304_full (-0.26, -2.09). Crop `S304_half_B_openings_shift.png` (L3: rims below).
  - **F.Mask mask (-0.24, +0.42)**: TH2 (-0.31, +0.36), TH1 (-0.16, +0.47) (two openings).
  - **Silk**: no reference (the flash's pin-1 dot is not a centre reference): taken as printed.
- maskcheck classes as S304_full (`smax: 120` on both photos).

### 2. Mask openings
- **Land openings (B)** -- about 1 mil smaller than the sister's on every shared type:

  | Land type (parts) | n | expansion (mil) | notes |
  |---|---|---|---|
  | `ARRAY0804_8P_L23` (L1-L3) | 24 | y **1.9** (1.7-2.0), x ~1.95 (inner ends: left column 2.5-3.3, right 1.1-1.2 -> x shift +0.75) | |
  | `SMD0402_19x19_P1.0mm` (C1-C5, C8, C10, C13, R5-R7) | 26 | x **1.7** (1.4-2.0), y ~1.2-1.5 | C11 / R1 in the potting window (0) |
  | `ARRAY0804_8P_A` (R2) | 8 | x **2.1** (1.8-2.8), y 1.8 | |
  | `DF40C_24DP_P0.4` (P3) | 28 | y **1.0** (0.8-1.4), x ~2.1 | web 6.4 |
  | `USON8_4x3_P0.8` (U3 flash) | 8 | x **2.3**, y 1.6 | U3.2 / U3.3 bottoms run into the grey film under the flash (residue) |
  | `SC70-5_S` (U4) | 5 | ~1.7-1.95 | |
  | `TP_D18.3` (TP1) | 1 | ~1.6 | |
  | TH1 / TH2 `MH_PTH_42.6_60.9` | 2 | F **2.0** (r 32.28 / 32.56 on 30.45), B ~2 (round, no keyhole) | |
  | H1 `MH_PTH_59.1_64.0` | 1 | burnt on both faces (the 2a pad) | |
  | `X2SON4_DQN_EP` (U2), `XO_4P_2.5x2.0_S` (X1), C11, R1 | 11 | **0** (in windows) | |
- **Windows** (mask graphics):
  - **F: open except mask islands.** Open: the cream bare-copper pour (top-left round H1, the top band, the right side,
    the bottom band) and the olive copper-free circle (the F keep-out ZF03, r 295) with the die and the bond lands. Masked:
    (1) the left island with the fan, its top strip over the die (x ~260-370, y 160-200) and the stepped lower part under
    the die (x ~300-450, y ~460-560), touching the left edge; (2) the top-right block (x ~560-735, y 0-165, diagonal lower
    left edge), touching the edges; and **free-standing islands inside the open area** (holes in the opening): (3) the
    right island (x ~530-610, y ~200-470, stepped), (4) the L-shaped one right of it (x ~610-690, y ~260-370), (5) the
    V054 island (x ~460-500, y ~430-530). Straight edges, 45-degree steps, corners r ~1-2. **The opening has holes**: the
    tool's mask graphics are simple polygons (no `holes`; zones have them). Either a small tool change (a graphics `poly`
    with `holes`, fractured for KiCad) or the drafter cuts the open area into hole-free pieces along a line through the
    free islands. Crop `S304_half_F_mask_overview.png`.
  - **B: U2's window** (one rectangle x ~572-617, y ~67-125, bare laminate between the lands; as B's U1 / U4 windows) and
    **the potting circle** (mask open inside: bare traces, X1 / C11 / R1 lands, vias V001 / V008 / V009 open; its edge on
    the B.Cu keep-out ZB03, r 118.6 about (363.45, 128.59) -- the drafter checks the mask edge against it). Crop
    `S304_half_B_windows.png`.
- **Vias** (68): **F: 62 tented, 6 open** -- V001, V002, V012, V052, V067, V068 (the clover-relief vias in the open
  cream pour); **B: 65 tented, 3 open** in the potting window (V001, V008, V009). `via_tent: both`. The silk is printed
  **over** tented vias here (V014, V019, V037, V041, V045 ...: ink across ring and hole), unlike S304_full (clipped):
  nothing to draw either way.
- **Board edge**: mask to the edge on both faces (left, top, right); the bottom middle (x ~400) is bare for the last ~5
  mil = the over-filed dip (damage, step 2's note), not a pull-back.
- **Damage (not drawn)**: the scorched patches round H1 (x ~100-210, y ~20-140) and H2 (x ~590-730, y ~520-640) with
  exposed copper and burnt mask on B; the potting residue; the hand-made wire loop at X1.

### 3. Silkscreen
- **F: nothing printed.**
- **B** (crops `S304_half_B_silk_bottomview.png`, `S304_half_B_silk_marks.png`), all texts turned 90 deg, bolder and
  bleeding ink:
  - **Designators printed: 19** -- C1, C2, C3, C4, C5, C8 (an unreadable ink blob, step 3), C10, C13, R2, R5, R6, R7, L1,
    L2, L3, P3, U2, U3 (with a **pin-1 dot**), U4. **Not printed / not visible: 9** -- U5 (die), X1, C11, R1 (under the
    potting: nothing readable, fx3b), TP1, H1, H2, TH1, TH2.
  - Ink cap height **20-24** (most 20-21.5), stroke ~6 with bleed -> drawn h + t ~ 20: **h ~16, thick 4.0** (a class of
    its own, ~1.3 x the sister's 15.5).
  - **Board texts "PCB1887" / "REV 3"** (ink 41-41.5, stroke 6.7-8.0; h ~33.5 / thick 7.0) and **"QVGA"** (ink ~59,
    stroke ~10.8; h ~48 / thick 10.3), the designer's (silk).
  - **Fab marks**: UL logo (mostly burnt), "JK1", triangle, "94V-0", date code **"1519"** at x ~190-245, y ~20-200 ->
    B.Fab.
  - Part marks: U3's pin-1 dot (footprint graphic); no outlines.

### 4. Step-8 research (evidence only)
- **DRC now** (s3c, clearance 5.0): **7 items** -- `annular_width` H1 (2.45 = (64.0 - 59.1) / 2, the burnt pad as
  measured: the user's S1a 2a) and **6 `clearance`**: L3.6 / TB022 4.28, L3.7 / TB023 4.29, L3.5 & L3.4 / TB017 (DATA3)
  4.47, L1.6 / TB020 4.68, L1.7 / TB021 4.68. The photo at the same six spots (B.Cu, `--dark`, narrowest cut): 4.28 /
  7.4 / 5.15 / 6.7 / 5.3 / 4.31 -- the photo's land corners are rounded where the drawn ones are square; the original's
  own tightest gaps there are 4.28-4.31. At 0.1 mm (3.94) all six go; the drawing's minimum is 4.28. Crop `S304_half_DRC_L3_H1.png`.
- **The drawing's minimums**: copper gaps B.Cu 4.28, F.Cu 5.00, In1 6.02, In2 5.88; copper to the outline **9.63** (the
  F pour's TL corner arc r 54 next to the burnt H1; straight sides F 12.65 / B 13.2), In1 11.5, In2 23.2; hole to hole
  **15.68**; hole edge to other-net copper **6.00** (In2 TK016 past V028), 6.60 (TK001 past V008), 7.62, 7.87.
- **H1 annular**: a documented rule for H1 only (min 2.4, as C's VE012 / VE013 rules) or an exclusion -- the same answer
  as S206_half's H1 (both the user's 2a).
- **Teardrops**: 47 `teardrop: false` -- L1-L3 (24) and U5.1-U5.23 (23): into `ARRAY0804_8P_L23` and
  `SENSOR_23P_P0.24_S304H` (`teardrops: false`), the per-pad entries removed.
- Text / mask items after step 7 as S304_full (text minimums at the class; the F open area and B's U2 / potting windows
  -> `mask_windows_allow_bridges`).

### 5. 3D models
| Part(s) | Proposal | Source / precedent |
|---|---|---|
| 0402 C / R (C1-C5, C8, C10, C11, C13, R5-R7; R1 not fitted) | KiCad `C_0402` / `R_0402` (R1 none: dnp) | exact |
| L1-L3 | the user's Taiyo Yuden `BK20104M121-T` (as S304_full, C, D) | C / D |
| R2 (`ARRAY0804_8P_A`, 10 R) | KiCad `R_Array_Convex_4x0402` unscaled | A / C |
| U2 LP5907 X2SON4 | KiCad `OnSemi_XDFN4-1EP_1.0x1.0mm` | closest |
| U3 MX25L3233F 8-USON 4 x 3 mm | KiCad `WSON-8_4x4mm_P0.8mm` scaled to 4 x 3 (no 4 x 3 USON / WSON in KiCad 10) | closest, scaled (as B's / C's flash and U6) |
| U4 SC70-5 ("AG") | KiCad `SOT-353_SC-70-5` | exact package |
| X1 4-pad oscillator 2.5 x 2.0 | KiCad `Oscillator_SMD_SeikoEpson_SG210-4Pin_2.5x2.0mm` | closest (exact size) |
| U5 the die | **the user's `Sensor_COB_6.0x5.0mm_WireBond_23_P0.24mm`** (die ~4.8-4.9 x 6.03 mm on the photo: x ~297-491.6, y 180.0-417.4) | C |
| TH1 / TH2 | **the user's shutter** (holes 8.046 mm apart; die centre 282 mil from the TH line, 27 along from TH2: C's geometry) | C |
| P3 | none available (as S304_full) | - |
| TP1, H1, H2 | none | A-D |

- Stitches at x ~270 on the lands, ~26 mil (0.66 mm) from the die edge (~296): the same 0.65 mm as S304_full; placed by
  the die, the model's stitches fall ~7 mil die-side, at the lands' die-side ends (land x 265.9-278.3). A 304 variant
  (stitches 0.65 mm out) would fit both boards: the user's generator, later (as B).

### 6. What does not fit B / C's method; risks
- **The F mask is islands on an open side**: the opening has holes (tool change or hole-free pieces) -- the one new
  construct of the pair.
- The **mask expansion is ~1 mil smaller** than the sister's on every shared land type, and the fab shift has the
  opposite sense: two different mask prints; nothing can be shared across the pair except the method.
- Silk over tented vias (not clipped) and bleeding ink: the class from the ink box at 50 %, the stroke at KiCad's cap.
- Risk: the potting-circle window on B and the burnt patches: the drafter must not trace the scorched mask edges (damage).

---------------------------------------------------------------------------------------------------------------------

## The pair compared (shared constructs)

| Construct | S304_full | S304_half |
|---|---|---|
| Mask fab shift B / F | (-0.26, -2.09) [17 TPs] / (~0, -1.6) [2] | (+0.4, +1.1) [~45 lands] / (-0.24, +0.42) [2] |
| L1-L3 opening (`ARRAY0804_8P_L23`) | y 3.1, x 2.6 | y 1.9, x ~1.95 |
| 0402 opening | ~2.9-3.1 | ~1.5-1.7 |
| P3 opening | y 2.6, own centre (dy -1.16 vs -2.09) | y 1.0, x ~2.1 |
| TH1 / TH2 (F) | 3.2 | 2.0 |
| Sensor-side mask | one big window (simply connected) | islands, 3 free-standing (holes) |
| Component-side windows | none | U2's window, the potting circle |
| Open vias F / B | 6 / 0 (+2 half in P3.MP openings) | 6 / 3 |
| Designators printed / class (ink) | 16 / ~16 (h 12.4, t 3.1 = C's) | 19 / ~20-21 (h ~16, t 4.0) |
| Board text | PCB2436 / REV 3 (ink 41.3) | PCB1887 / REV 3 (41-41.5), QVGA (59) |
| Fab marks (B.Fab) | UL, JK1, triangle, 94V-0, 1320 | UL (burnt), JK1, triangle, 94V-0, 1519 |
| DRC at s3c | 1 (V057 dangling) | 7 (H1 annular, 6 L-array clearances at 5.0) |
| Drawing minimum gap / edge / hole-hole / hole clearance | 4.90 / 19.55 / 14.63 / 6.77 | 4.28 / 9.63 / 15.68 / 6.00 |
| Die / shutter models | C's die model, the user's shutter: fit (C's geometry) | the same |

---------------------------------------------------------------------------------------------------------------------

## 7. Proposals for the G4 method (both boards; lean, as the user's G3 1b)

**Before S4a (orchestrator, from this survey; no agent):** `frame.yaml fab_shift` per board (B.Mask mask as above,
F.Mask mask as above, silk 0 / 0 "taken as printed") and `maskcheck: {F.Mask: {smax: 120}, B.Mask: {smax: 120}}`;
`board.yaml via_tent: both`, `mask_min_web: 0`, `mask_expansion` per board (S304_full 3.0, S304_half 1.8) as the
default for every land with its own opening, the outliers as part / pad values (`mask` in parts.yaml: S304_full U2 ~0.7,
P3 2.6; S304_half P3 1.0; mask-defined lands 0: TP18, H1, H3); no `mask:` in the shared land types. Optional small tool
change: graphics `poly` with `holes` (for S304_half's F islands; probably S206_half / S206_full too -- see their
surveys).

**S4a (step 7), per board: one drafter (both faces), one reviewer, fixers ~5 findings each:**
- drafter d7s304f: F window (one traced polygon, H2's edge, the die window), TH1 / TH2 checks; B land openings checked
  with maskcheck (part values only where a land type misses at 1x); silk `labels/bottom.yaml` (16 printed at h 12.4 /
  t 3.1, rot 90 / 270 mirrored; 24 hidden), `graphics/silk_bottom.yaml` (PCB2436 / REV 3), `graphics/fab_bottom.yaml`
  on B.Fab (UL, JK1, triangle, 94V-0, 1320); `labels/top.yaml` U3 / TH / H hidden.
- drafter d7s304h: F open area minus the islands (holes or pieces), TH openings; B windows U2 + potting circle; silk (19
  printed at h ~16 / t 4.0, 9 hidden; U3's pin-1 dot: `USON8_4x3_P0.8` is shared with S206_half -- in the type if
  S206_half prints the same dot, else a board graphic), PCB1887 / REV 3, QVGA; fab marks on B.Fab.
- reviewers r7s304f / r7s304h (maskcheck + crops at 1x), fixers as needed; review pages per board.
- Rough count for the pair: 2 drafters + 2 reviewers + 2-3 fixers (+ re-reviews) = **~7-8 agents**.

**S4b (step 8):**
- 8a (orchestrator, tested on copies): clearance **0.1 mm** on both (no item on either; the drawing's minimum 4.90 /
  4.28, the photo's 4.28-4.31 at S304_half's L1 / L3); `edge_clearance` the drawing's minimum (S304_full 19.5,
  S304_half 9.6 -- the F pour's TL corner -- or 13.2 with the corner as a documented exception); `hole_to_hole` 14.5 /
  15.5 (or B / C's 13.5); `hole_clearance` 6.7 / 6.0 (only the supposed In2 is below B / C's 7.5) or nudge those In2
  tracks; text minimums at each board's designator class; `mask_windows_allow_bridges: true`; exceptions: S304_half H1
  annular (rule for H1 only, 2.4); exclusion S304_full V057 (via_dangling). Teardrops into the land types
  (`ARRAY0804_8P_L23`, `SENSOR_23P_P0.24_S304F` / `_S304H`, S304_full's `MH_PTH_43_61`), the per-pad entries removed.
- 3D models: **one drafter for the pair** (the same parts: 0402, L1-L3 Taiyo Yuden, R2 array, U2, the die and the
  shutter as C; S304_half's U3 / U4 / X1 from KiCad), one reviewer; nothing downloaded (P3 none, or the user's
  download).
- Optional: one drafter for the `ARRAY0804_8P_L23` land shape (shared by the pair), if the user wants the rounded
  corners / shorter ends (no DRC item depends on it).
- Rough count: **~3-5 agents** for the pair. Then DRC 0 / 0 with the decided exclusions; the user's review in KiCad.

**Decisions for the user (the pair):**
1. Designators **as printed** (16 / 19; the TPs, the dies, the holes, X1 / C11 / R1 hidden) -- recommended, these boards
   print their own -- or added for the missing ones (B's 4b).
2. The fab marks (UL, JK1, triangle, 94V-0, date codes 1320 / 1519) **on B.Fab, not printed** (as B / C's 6a).
3. The sensor-side mask as traced graphics: S304_half's islands need **openings with holes** (tool change) or hole-free
   pieces (no tool change).
4. Mask expansions **per board as measured** (S304_full ~3, S304_half ~1.8; P3 / U2 their own), not unified across the
   sister pair.
5. Step 8: clearance 0.1 mm, the other rules at the drawing's minimums, H1's annular rule, V057's exclusion; the dies on
   **C's sensor model as is** (stitches ~6.5-7 mil die-side, on the lands) or a 304 variant later; P3 **without a model**
   or with Hirose's DP plug STEP downloaded by the user.

---------------------------------------------------------------------------------------------------------------------

## Crops (`work/sensors/views/g4m/`)

| File | Caption |
|---|---|
| `S304_full_F_mask_overview.png` | Sensor side: the drawn openings (none yet but TH / lands at 0) over the photo; the one big window (cream field, die window, edge bands); the 6 open vias marked |
| `S304_full_F_die_window.png` | The bond-land window: mask edge x ~263.5, H2's ring, the die strip, the bottom band |
| `S304_full_B_openings_shift.png` | TP14 / TP15 / L3: openings shifted ~2.1 up (rims above, none below), expansion ~3 |
| `S304_full_B_silk_bottomview.png` | Component side mirrored back (as seen from below): every printed designator and text readable |
| `S304_full_B_silk_marks.png` | Fab marks UL / JK1 / triangle / 94V-0 / 1320 and the board text PCB2436 REV 3 |
| `S304_full_DRC_V057_dangling.png` | V057: the F.Cu trace from U3.4 ends in it; alone in a pour pocket on B.Cu (the original's dead end) |
| `S304_half_F_mask_overview.png` | Sensor side: open pour + copper-free circle with mask islands (3 free-standing); the 6 open vias marked |
| `S304_half_B_openings_shift.png` | L3 / bus: openings shifted ~1.1 down (rims below), expansion ~1.9 |
| `S304_half_B_windows.png` | U2's one window (bare laminate) and the potting circle (mask open: bare traces, open vias V001 / V008 / V009) |
| `S304_half_B_silk_bottomview.png` | Component side mirrored back: the 19 printed designators, PCB1887 REV 3, QVGA, the fab marks |
| `S304_half_B_silk_marks.png` | Fab marks (UL burnt) JK1 / triangle / 94V-0 / 1519, PCB1887 REV 3, QVGA |
| `S304_half_DRC_L3_H1.png` | The L3.6 / L3.7 clearance spots (drawn 4.28 / 4.29, photo 4.28) and H1's 2.45 annular ring |
| `S304_half_F_bondwires_vs_full.png` | Both boards: stitch-to-die-edge ~0.65 mm vs the user's C model's 0.485 mm |
