# S304_full step 8 review 1 -- reviewer r8s304f (2026-12-03)

Frozen build `--work b8s304f` (the build before 8b: `--work o8a`). Seen: the photos (F.Cu, B.Cu, F.Mask@Shutter, XRay),
the drawing (readback via `view.py` / `items.py`, the build's `.kicad_pcb` / `.kicad_pro` / `.kicad_dru` / `drc.json`),
`trackcheck.py`, `innercheck.py`, `zonecheck.py`, `measure.py`, kicad-cli renders, a components-only GLB export and the
inner-layer Gerbers of both builds (scratch only). Not opened: decision notes, the drafter's report, other reviews.
Crops: `work/S304_full/views/r8s304f/`.

**Result: 0 wrong, 0 doubtful.** Every step-8 change checks out; the few differences found are model properties or
zoom-level and are listed as ok / known at the end.

## 1. DRC and the 8a rules

- `drc.json`: 1 violation, **excluded** (via_dangling V057 = EXF01), **0 unconnected**. The 5 ignored checks are
  KiCad's defaults (missing_courtyard, track_not_centered_on_via, tuning_profile_track_geometries,
  footprint_filters_mismatch, footprint_type_mismatch), the same list as B / C. o8a had 3 hole-clearance errors (DATA1 /
  DATA2 at V030, +2V8 at V021): gone.
- `.kicad_pro` constraints: clearance 0.100076 mm (3.94, net class too), edge 19.5, hole-to-hole 14.5, hole clearance
  7.5, text 12.0 / 2.8, min track 2.7, via 15.4, annular 4.0, through-hole 6.8. Drawn minimums (shapely on the
  readback, edge line centre as KiCad measures): copper to edge **19.55** (ZB01 / ZF01 / ZJ01 straight sides; H1's land
  21.02), hole to hole **14.63** V039 / V031 (next 14.67 V040 / V039). The rules sit just under the drawn minimums: ok.
- **EXF01 V057** (230.1, 460.0), on the photos: F.Cu, the trace from U3.4 ends on V057 (the F pour keeps a round
  clearance round it; `fcu_V057.png`); B.Cu, the bare ring d ~15.5 alone in a round pocket of the pour (pocket edge r
  ~16.5; `bcu_V057.png`); X-ray, a dark ring all round with no bright direction (no inner join; `xray_V057.png`).
  Drawn: no In1 / In2 copper touches it (innercheck lists it nowhere). Matches the note: ok.
- **`teardrops: false` in the land types** L1-L3 (`ARRAY0804_8P_L23`, 8 lands each), U3 (`SENSOR_23P_P0.24_S304F`, 23)
  and TH1 / TH2 (`MH_PTH_43_61` + its variants): none of these pads carries a teardrop block in the build (same as
  o8a), and no teardrop zone lies within 45 mil of L1-L3 / TH1 / TH2 or on U3's land row. Photo: L1 (both rows), L2 and
  L3 (the trace side) at 12-14 px/mil -- the traces meet the land ends square, the land corners only etch-rounded (~1-2.5
  mil, narrowing, not a flare) (`bcu_L1_leftjunctions.png`, `_rightjunctions.png`, `bcu_L2_leftjunctions.png`,
  `bcu_L3_leftjunctions.png`); U3's fan traces step straight into the bond lands (`fcu_U3_lands_mid.png`); TH1 / TH2: F.Cu
  bare round pads in their clearance rings with no trace, B.Cu the keyhole stems join at full width (areas, decided)
  (`fcu_TH1.png`, `bcu_TH1.png`). Ok.

## 2. The moved supposed In2 tracks

Only these items differ between o8a and b8s304f (readback diff): TK001/5-7, TK007/1-4, TK008/1-3, the TH1 / TH2 pads'
inner layer, the In2 teardrops, the footprints' models. Pads, vias, labels, graphics, mask: identical.

| Track | o8a | b8s304f | Hole clearance (rule 7.5) | Closest other-net copper on In2 |
|---|---|---|---|---|
| DATA1 TK007 (V027 -> V031) | y 296.8 to (600.0, 296.8), 45 deg to (611.5, 308.3) | 1.98-mil 45 deg stub out of V027 to (543.3, 295.4), y 295.4 to (598.6, 295.4), 45 deg to (611.5, 308.3), on to V031 unchanged | V030 6.77 -> **8.17** | V028 pad 6.27, V039 pad 6.87 (both unchanged), V023 pad 9.17 |
| DATA2 TK008 (V032 -> V039) | y 320.2, end step (643.5, 320.2) -> V039 | y 321.4 from (534.5, 321.4) to (644.7, 321.4), end step 4.1 long -> V039 | V030 6.97 -> **8.17** | **V038's pad (DATA3) 5.27** (was 6.47), DATA1 10.34 |
| +2V8 TK001 (the left bus) | x 55.0, y 105 - 318.8 | x 56.0, y 104 - 317.8, both 45 deg ends kept | V021 7.12 -> **8.12** | CAM_VCC21 (x 66) 7.24 (was 8.24) |

- DATA1 / DATA2 sit 13.0 either side of V030's centre (308.4): centred. Every end on its via centre.
- **Joins**: `innercheck` 13 joined, 0 open, 2 single, 0 EXTRA JOIN, 0 loose, 9 same-net -- identical to o8a (only the
  shape counts change, 53 -> 54 tracks, 23 -> 24 zone pieces: the new stub and V039's teardrop). `trackcheck` F.Cu /
  B.Cu: identical outputs for both builds.
- **X-ray**: the DATA pair runs in the P3 field, where every X-ray line is an F / B edge and nothing inner is readable
  (`xray_data12_bare.png`, `xray_data12_b8s304f.png`); the bus runs in the left band where the X-ray shows no inner line
  between y 100 and 280 (`xray_2v8_long.png`), and its left edge (54.6) stays clear of V021's dark halo (ends x ~52;
  `xray_2v8_b8s304f.png` vs `_o8a.png`). No X-ray path to keep, nothing contradicted: ok.
- **Nothing else moved**: filled zones compared polygon by polygon (shapely, both builds): no pour / plane piece on any
  layer differs by more than 0.05 mil^2 (ZF01-03, ZB01-04, ZL01-03, ZJ01, reliefs); B.Cu teardrops 0.06 mil^2 (refill
  noise); In2 teardrops: V027's follows DATA1 (-20.1 / +20.7 mil^2), V033's follows the bus (58.4 -> 65.1 mil^2), V039's
  new (section 4). `zonecheck` F.Cu / B.Cu box (40..170, 190..600) round TH1 / TH2: identical lists for both builds.

## 3. TH1 / TH2 inner pads and the In1 anti-pad

- Drawn: TH1 (FLAG-) flashed on F / B / **In1**, TH2 (FLAG+) on F / B / **In2**, each d **60.72** on every layer; the
  inner Gerbers of b8s304f flash aperture C 1.542288 mm (= 60.72) at TH1 on In1 only and at TH2 on In2 only. Ok.
- Note (no change needed): in the saved `.kicad_pcb` both pads are `*.Cu` with "remove unused layers" in **both**
  builds (KiCad writes every plated pad that way), and o8a's inner Gerbers already flash exactly the same two pads (KiCad
  keeps a plated pad on an inner layer where a track joins it). So the base / IN2 variant types change nothing in the
  board file or the fab output; only the readback (the review tools) now shows the pads.
- **In1 plane anti-pad unchanged**: ZJ01's fill identical in both builds; anti-pad d 76.68 (hole 42.68 + 2 x 17.0,
  `plane_TH_In1`), the In1 pad's own clearance (30.36 + 3.94) lies inside it. X-ray (`measure.py circle XRay`): the
  dark ring's outer edge d **76.58** at TH1, 77.67 at TH2 (`xray_TH1_In1_b8.png`, `xray_TH2_In2_b8.png`). The X-ray
  reads the stacked pads at d 53.5 / 51.2 and the holes at 38.1 / 39.6 (it reads every edge ~2-4 mil small), so the
  inner pad size cannot be read there: the outer size is the decided value. Ok.

## 4. The new In2 teardrop at V039

DATA2's end step (4.1 long) lies inside V039's pad (r 7.75), so KiCad anchors the teardrop on the y 321.4 run, 2.9
above the via centre: the flare spans x 634.0 - 648.2, y 316.6 - 326.0, width at the pad ~9.4 (class max 10.5),
~6.5 long from the pad edge, area 73.9 mil^2 (the other In2 via teardrops 72.5 - 73.2). Skewed like V027's (track 1.4
off centre), otherwise the board's normal via flare (`xray_V039_td.png` vs `xray_V031_td_ref.png`). Ok. (V032 and V038
still have none, as in o8a: their first segments end inside the pad and KiCad drew none; inner, no photo, unchanged.)

## 5. 3D models

Renders `r3d_top.png`, `r3d_bottom.png`, `r3d_angled.png`, `r3d_bottom_angled.png`; positions from the GLB export
(`models.glb`, every model's vertices in board mil). Every model file equals its shared copy (sha256:
sensors_common / C).

| Part | Model | Check |
|---|---|---|
| U3 | C's `Sensor_COB_6.0x5.0mm_WireBond_23_P0.24mm` | die x 299.95 - 496.81, y 182.85 - 419.07; photo die left 299.9 (edge highlight 299.3-300.0, 3 rows), right 497.0, top 181.8 (3 columns), bottom 415.7 + a light band to 419.4: on the photo within ~1 mil. 23 wires, each stitch on its land: y = the land centre (+-0.01), wedge x 278.3 - 282.2 inside the land 269.9 - 284.0, centre = land centre **+3.4 to +3.6** (die side) -- the expected 4.0. Die pads x 304.8 - 308.8 |
| TH1 / TH2 | the user's `Shutter_PaddleCoil_10.0x4.9x5.5mm_P8.00mm` (on TH1) | pins centred on the holes within (-0.04, +0.34) / (+0.04, -0.34) mil (holes 8.04 mm apart, pins 8.00); frame x 5.8 - 199.6 on the F face, nothing under it (U3 starts at x 278); paddle x 333 - 479, y 237 - 457, over the die, 0.53 mm above U3's cap |
| P3 | Hirose's `DF40C-24DP-0.4V` (unchanged) | 28 feet (24 contacts + 4 MP) on the 28 lands: y = the land centres (213.72 - 418.44, 0.4 mm), x 584.6 - 600.1 / 686.1 - 701.6 inside 577.1 - 614.6 / 671.6 - 709.1; body 2.97 x 6.32 mm centred on (643.11, 316.08), B side; the model is symmetric (mirror x / y / 180 deg all match), so pin 1 needs no mark |
| L1-L3 | Taiyo Yuden `BK20104M121-T` (as C / D) | ferrite 0.97 x 2.0 mm centred; 8 electrodes at the land rows' y (0.5 mm pitch), x on the lands' inner ends |
| U2 | KiCad `OnSemi_XDFN4-1EP_1.0x1.0mm` (KiCad's own X2SON-4 1x1 footprint names a model KiCad 10 does not ship; as B / C / D) | body 1.0 x 1.0 mm centred on (599.10, 93.56); corner terminals inside the four lands, EP on U2.5; the pin-1 dot (582.4 - 590.2, 76.8 - 84.7) at U2.1 |
| R2 | KiCad `R_Array_Convex_4x0402` | centred (54.43, 394.89), terminals on the 8 lands |
| C1-C7, C9, C3 / R1, R5 | KiCad `C_0402_1005Metric` / `R_0402_1005Metric` | each centred on its two lands along their axis (C3 / R5 turned -90) |
| TP1-TP18, H1-H3, MW1 | none | right (test lands, holes, the mask-window footprint) |

## Ok / known (no change)

- **U3's stitches against the photo** (F.Cu, the die fitted): the real stitch marks (dark residue along each land's
  centreline) lie at x ~269.7 - 277.2 (lands 23 / 12 / 1: 273.8-276.5, 269.7-274.7, 274.5-277.2), ~3.5 outward of the
  land centre; the model's sit ~6.5 - 8 mil die-side of them, both on the lands (the G4 survey's "~6.5-7 mil die-side").
  The photo's bond balls (circle fits) sit at (305.09, 193.81), (304.86, 297.54), (304.77, 306.91), (304.97, 401.39):
  ~1.9 west of the model's die pads and 1.5 - 1.8 north of the land centres (the real wires slant slightly; the model's
  run straight). Model geometry, the user's C model as decided; zoom-level on the whole die. (`fcu_die_bare.png`,
  `fcu_U3_stitch_zoom.png`.)
- **The shutter's pin blades**: below the board (z -1.0 to -0.3 mm) each pin is a 1.06 x 0.60 mm blade (corner r 24.2
  mil vs the hole's 21.3), tapering inside the board; at the bottom face the corners reach ~1.3 mil into the hole wall.
  The user's model, the same on every board; invisible at 1x.
- **The paddle on the shutter photo** (F.Mask@Shutter, out of focus ~4 mm above the board) spans y 237 - 458 like the
  model's (237 - 457) but reads x ~344 - 515 against the model's 333 - 479: a moving part seen with parallax; the pins
  fix the model. Not judged (`fshutter_all.png`).
- The L1-L3 electrodes reach ~1.5 mil past the lands' inner ends (the land type's inner gap 22.7 vs the body 38.2):
  zoom only.
