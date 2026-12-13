# Board B step 8: 3D models, independent review (r8m)

Reviewed: the frozen build `r8y` (every step-8 change), every part's `model` entry as built (readback), `B/models/INDEX.md`,
the datasheets. Method: kicad-cli GLB export of the built board (grid origin = the board's top-left corner, so GLB x / z =
board x / y), every model's vertices measured per part in board mil (size, centre against its lands, height above its board
face; U3's materials and stitches per finger; the shutter's pin tips and its height bands); kicad-cli renders (top, bottom,
angled top; part crops calibrated to board mil) next to the photos: U3 on the fitted-sensor photos `F.Mask@3Top2` /
`F.Mask@1Top` (`measure.py edges`), the pin-1 marks on the user's notes photos (`B.Notes`, `F.Notes`). The bottom photos
(`B.Mask`, `B.Mask@4Bottom2`) and the top photos other than U3 show bare lands (parts removed), so pin 1 is checked against
the lands' identities and the user's red pin-1 marks. Crops: `work/B/views/r8m/` (`m_<ref>.png` = photo | render,
`notes_pin1.png`, `u3_*`, `r_u3_*`, `top.png`, `bottom.png`, `angled_top.png`).

Models sit on the component surface (GLB top face 1.595 mm, bottom face -0.085 mm, the same for every part); "h" = height
above / below that face.

**Result: 0 wrong, 1 doubtful (a question for the user), 18 ok.**

## Doubtful

### D1 -- U3: the user's model has a longer die-to-stitch distance than B's sensor (top, U3 at (302.54, 297.32))

- **Photo** (`measure.py edges` across the die strip and the free fingers at y 246.3 / 283.5 / 319.5 / 355.5; down the die's
  left / top / bottom sides; both fitted-sensor photos):
  - the die's left edge x 127.4-128.6 (3Top2 127.5 / 128.6 / 127.7 at y 240 / 297 / 350; 1Top 126.9 / 127.4 / 128.3); its
    right edge ~279-280 (the bright die-edge lines at 277.3-278.6, the pour's copper showing from 280.1-281.3 on); the die is
    ~151.5 mil = 3.85 mm wide, centre x ~203.7 (the etched marks' centre 203.2);
  - the die's bond pads x ~270.4-274.8 (1Top y 246.3: 270.70-274.83; 3Top2 y 319.5: ~269.3-273.3);
  - the stitches (the darker gold core inside each silver finger): x 300.6-302.0 (3Top2) / 300.9-302.5 (1Top), centres
    300.98-301.90, mean ~301.4 = ~1.1 mil west of the land centre (302.54);
  - so B's stitches lie ~21.9 mil = **0.556 mm** outside the die edge.
- **Drawing** (GLB): die x 127.55-277.15, y 206.97-384.13 (3.80 x 4.50 mm), centre (202.35, 295.55) = 0.85 west / 2.05 north
  of the marks' centre (the y is fixed by the stitch row, centred on the finger row); die pads x 268.5-272.4; stitch boxes
  x 305.89-308.26 (centre 307.07) on every finger, 29.9 mil = **0.76 mm** outside the die edge; along the row -1.26 (finger 1)
  .. +1.26 mil (finger 18), 0.15 per finger, every stitch on its 3.94-wide land; each wire's loop runs on east to x 311.9
  at h 0.14-0.34 mm, i.e. ~3.6 mil past the outer tips (308.26) of the free fingers 4, 5, 6, 13, 15, 18 in a top view
  (`r_u3_strip_n.png` next to the photo `u3_strip_n_photo.png`).
- **What it costs**: the model's die-to-stitch distance is ~8 mil (0.2 mm) longer than B's, so any placement is off by ~8
  mil in total between the die and the stitches:
  - **as drawn**: the die's left edge on the photo's (0.35 mil), its right edge 2.3 short (the model's die is 3.80 wide,
    the real one ~3.85), its pads ~2 mil west of the photo's; the stitches 5.7 mil east of the real ones (still on the
    lands, at their outer ends), the wire loops 3.6 mil past the free fingers' tips;
  - **stitches centred on the fingers** (die 4.53 mil west): stitches 1.1 east of the real ones, loops inside the lands;
    but the die's left edge 123.0 (4.9 west of the photo's, over the west marks' arms 121-129), its right edge 272.6 (7 short,
    a band of bare pour between die and slot that the photo does not have), its pads ~6.5 west of the photo's.
  - **stitches on the real stitches** (die 5.7 west): worse again for the die.
- **Verdict on the placement: ok** (see O16): the drawn placement keeps the large visible element (the die, its pad strip)
  on the photo and the stitches on their lands; all the differences are 0.06-0.15 mm, zoom-level. From the top the shutter's
  paddle hides most of the die anyway (0.535 mm above its cap); what shows is the pad strip, the wires and the fingers.
- **Doubtful only as a question for the user** (the user's choice 9a: "as it is"): the only way to have both right is a B
  variant of the user's model from the user's generator (as C got its P0.24 variant): die 3.85 x 4.50, 18 wires on B's
  0.2292 mm pitch, stitches **0.556 mm** outside the die edge (x ~301.4 with the die edge at ~279.5), the die centred on the
  marks. Nothing for a fixer to change otherwise.

## Checked and found right

| # | Part(s) | Model (rule) | Size L x W x H on the GLB vs datasheet | Placement, side, pin 1 |
|---|---|---|---|---|
| O1 | 27 capacitors 0402 (bottom 23: C1, C3-C11, C14-C21, C23, C24, C26-C28; top 4: C12, C13, C22, C25) | KiCad C_0402_1005Metric (exact) | 1.000 x 0.500 x 0.500 (standard MLCC 1.0 x 0.5 x 0.5) | every one centred on its two lands (0.00 mil), rot 0 / -90 as its lands, on its side (bottom h -0.085..-0.585, top 1.595..2.095) |
| O2 | 11 resistors 0402 (R1, R25, R26 top; R8-R11, R19, R22, R24, R28 bottom) | KiCad R_0402_1005Metric (exact) | 1.000 x 0.500 x 0.350 | all centred 0.00, right side |
| O3 | L6 / L7 (CIM05U601NC, top), L27 (MLF1005G2R2, bottom) | KiCad L_0402_1005Metric (exact) | 1.000 x 0.500 x 0.500 | centred 0.00 |
| O4 | L1 / L4 (MPZ1608Y101BTA00, bottom) | KiCad L_0603_1608Metric (exact) | 1.600 x 0.800 x 0.800 vs TDK T 0.8 | centred 0.00 |
| O5 | L8 (MLZ2012M2R2HT000, bottom) | KiCad L_TDK_MLZ2012_h1.25mm (exact) | 2.020 x 1.250 x 1.250 vs 2.0 x 1.25 x 1.25 | centred 0.00 on its two lands (`m_L8.png`) |
| O6 | U2 LPC4330FET100 (bottom) | KiCad TFBGA-100 9.0x9.0 P0.8 (exact package) | 9.000 x 9.000 x 1.112 (balls 0.01 into the face) vs SOT926-1 9 x 9, A max 1.2 | centred 0.00; the A1 dot over land A1 (874.2, 51.6), north-east in top view (`m_U2.png`; U2 is off the bottom photos) |
| O7 | U4 TPS62590DRV (bottom) | KiCad WSON-6-1EP 2x2 (exact package) | 2.000 x 1.980 x 0.820 vs 2.0 x 2.0, 0.8 max (KiCad's own model 0.02 over: noise) | centred; the dot over land 1 (1261.3, 243.3), west-south = the user's red corner mark on B.Notes (`m_U4.png`, `notes_pin1.png`) |
| O8 | U6 MFI337S3959 (bottom) | KiCad WSON-8 4x4 scaled 0.625 / 0.625 / 0.7317 (closest, as C) | 2.500 x 2.487 x 0.600 vs 2.5 x 2.5, 0.6 max | centred; the dot over land 1 (1021.5, 99.2), west-south = the user's red dot (x ~1020, y ~119) |
| O9 | U1 LP5907 X2SON-4 (bottom) | KiCad OnSemi XDFN4 1.0x1.0 (closest: KiCad's Texas X2SON-4 model not shipped) | 1.002 x 1.000 x 0.385 vs 1.0 x 1.0, 0.4 max | centred; the dot over land 1 (419.6, 266.5), west-south = the user's red corner mark |
| O10 | U5 S25FL032P USON 5 x 6 (top) | KiCad WDFN-8-1EP 6x5 P1.27, z scaled 0.625 (closest) | 5.000 x 6.000 x 0.500 vs UNE008 D 5.00 / E 6.00 BSC, A 0.45-0.50-0.55; contacts on the 5 mm sides as the datasheet | centred; the dot over land 1 (654.0, 426.9), south-west = the user's red dot (x ~622, y ~431) and the photo's silk dot |
| O11 | X1 XRCGB24M000F0L00R0 (bottom) | KiCad Crystal_SMD_2016-4Pin, z scaled 0.7 (as C) | 1.600 x 2.000 x 0.651 vs 2.0 x 1.6, 0.65 +-0.05; the 2.0 side along the lands' 1.4 mm axis | centred 0.00; the model has no pin-1 feature (four equal terminals), so the user's red dot at the north-east (land 1) has nothing to match |
| O12 | L3 ECMF02-4CMX8 (bottom) | ST's model (A's local copy, the same MPN) with A / C / D's transform | 1.200 x 2.500 x 0.520 (with the 0.02 lift) vs 1.2 x 2.5 x 0.5 | centred 0.00; leads on all 8 lands (rows +-9.8 / +-29.5 mil); the corner feet are alike, no visible pin-1 mark (the user's red dot is at land 1, north-east) |
| O13 | Q1 MMBT3906 SOT-523 (bottom) | KiCad SOT-323 scaled 0.762 / 0.8 / 0.682 (closest: no SOT-523 / SOT-416 / SC-75 / SC-89 model in KiCad 10, checked) | 1.600 x 1.600 x 0.750 vs C 1.60 / H 1.60 / K 0.75; body 0.95 wide vs 0.80 (one scale per axis; zoom-level) | leads 1 / 2 on the west lands, 3 on the east land, pin 1's dot south-west; leads 1.04 apart vs the lands' 1.00 (0.8 mil each, on the lands) |
| O14 | R2 / R3 4 x 0201 arrays (bottom) | KiCad R_Array_Convex_4x0402 scaled 0.6 / 0.7 (closest, as A / C) | 0.600 x 1.400 x 0.350 vs EXB18V 1.4 x 0.6, T 0.35 | 8 terminals on the 8 lands; centre 0.29 mil from the lands' (noise) |
| O15 | J2 Amphenol FCI 59453-051110ECHLF (top) | the manufacturer's model (A's coloured local copy, the same MPN) | 4.000 x 3.600 x 0.900 vs 4.0 x 3.6 x 0.90 | the 5 tails on lands 1-5 (y 195), the hold-down tabs on the MP lands (x 880-886 / 1018-1024, y 231-253), body south of the tails as on A / C (`m_J2.png`) |
| O16 | U3 sensor (top), placement | the user's own model as it is (the user's 9a) | die 3.80 x 4.50, 1.665 high; pad row towards the fingers (rotate z 90) | die over the etched marks (0.85 W / 2.05 N of their centre) and on the photo's die (left edge 0.35 mil, right edge 2.3 short); every stitch on its finger, drift +-1.26 mil; the model's irregular die-pad pattern matches the photo's at both row ends (render y 218.1 / 226.0 / 236.3 / 244.2 / 252.1 / 261.4 .. 344.0 / 352.1 / 363.8 / 373.4 vs photo ~218 / 226 / - / 243 / 250 / 260 .. ~344 / 351 / 361 / 370), so finger 1 is at land 1, not mirrored. See D1 for the model's own stitch distance |
| O17 | the shutter on TH1 / TH2 (top) | the user's own model (the user's 9a), unchanged copy = C's | 12.03 x 10.01 mm over the frame and paddle, 7.0 mm high (the user's model) | pin tips (0.92 mm below the bottom face) at (515.56, 47.32) and (475.85, 362.14): **0.28 mil** from the TH1 / TH2 hole centres; pin 1 in TH1 = SHUTTER_B, pin 2 in TH2 = SHUTTER_A (nets as C; C's holes lie the same way round: TH1 north, TH2 south, U3 west; z 90.205 vs C's 90.31 = the holes' 0.1-degree difference); the paddle over U3, its lowest point 0.535 mm above U3's cap (U3's wires up to h 0.87); the frame's base x 398.7-592.9, y 7.7-401.9 clears R1 by 19.4 mil and C22 / U5 / C25 by 35-45 mil; nothing else on the top under it; the pin tips below the board clear R9 / R8 by 23-28 mil; hairpins 1.06 x 0.60 mm in 41.3-mil (1.05 mm) holes, drawn uncompressed (as C) |
| O18 | the parts without a model (36) | -- | -- | FID1-FID6, H1-H13, TP1-TP4 / TP7-TP9, J1 (2 x 5 bare pads) and J3-J9 / J6 (bare / soldered pads, no part: step 4a), TH2 (the shutter's pin 2), MW1 (the board-only mask footprint): exactly the expected set; 57 of the 92 parts modelled |

## The drafter's report, read at the end

Everything it claims was confirmed above (the 57 modelled parts, the pin-1 dots, the 0.28-mil pin offsets, the paddle
0.53 mm above U3, R1 the closest part to the frame, the stitch drift +-1.26, the wire loops 3.6 mil past the free fingers'
tips, Q1's 0.95-wide body). One refinement: the report puts B's stitches "at x ~302, the finger centre"; measured they sit
at x ~301.0-301.9 (mean ~301.4), ~1.1 mil west of the land centre, which makes B's die-to-stitch distance 0.556 mm (D1).
