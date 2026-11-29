# Board C step 8: 3D models, independent review (r8m)

Reviewed: build `r8x` (`work/C/drafts/r8x/C.kicad_pcb`), every part's `model` entry as built (readback), KiCad 10's 3D library,
`C/models/INDEX.md`, the datasheets. Method: kicad-cli GLB export of the built board (with `--grid-origin`, so GLB x / z = board
x / y in mm), every model's vertices measured per part in board mil (size, centre, height above its board face; the metal feet
clustered and compared with each land); kicad-cli renders (top, bottom, angled top, angled bottom, crops per part) in
`work/C/views/r8m/` (`top_big.png`, `bottom_big.png`, `angled_top.png`, `angled_bottom.png`, `r_*.png`); U3's body on the
photos with U3 fitted (`F.Mask@3Top2`, `F.Mask@1Top`), with U3 removed (`F.Mask`) and its etched corner marks on `F.Cu`
(`measure.py edges`).

Models sit at the board's component surface (top 1.595 mm, bottom -0.085 mm in the GLB, the same for every part); "h" below is
the height above / below that surface.

## Findings

### W1 -- U3's model is off-centre on its body outline (top, U3 at (313.35, 306.01))

- **Photo**: the original marks U3's body with four etched L-shaped corner marks in the copper under U3 (`F.Cu`, `measure.py
  edges`): left marks x 91.6-100.2 (TL, at y 195) / 91.1-99.8 (BL, at y 415); top arms y 182.4-189.7 (TL, x 105) / 182.9-190.0
  (TR, x 288); bottom arms y 418.3-425.7 (BL) / 418.8-426.4 (BR); right marks' inner edge x 293.0-293.6 (y 194-416), the TR arm
  reaching x 301.3. The marks' frame: centrelines x 95.7 .. ~297.4, y 186.2 .. 422.3 (6.00 mm tall), **centre (196.5, 304.25)**.
  The fitted sensor on `F.Mask@3Top2` / `@1Top` agrees: body left edge x ~95, right edge ~296-297 (`u3_tl.png`, `u3_br.png`),
  top rim from y 187.0 (x 150) / 186.9 (x 230) / 188.2 (x 190), bottom ~425.5; glue fillet 183.2 .. 429.3 at x 150: body centre
  ~(196, 306). With U3 removed (`F.Mask`, x 230) the residue square runs y 185.4 .. 421-426.
- **Drawing**: the model (KiCad `LGA-28_5.2x3.8mm_P0.5mm`, scaled to 6.00 x 5.00 x 1.6 mm, offset (-3.108452, -0.129286, 0))
  spans x 92.54 .. 289.40, y 192.99 .. 429.21: **centre (190.97, 311.10)**, i.e. (-5.5, +6.9) mil = (-0.14, +0.17) mm from the
  marks' centre (from the fitted body: about (-5, +5)). In the top render (`r_u3_top.png`) both top corner marks lie fully
  exposed above the body and the TR mark beside it, while the bottom marks are hidden under it: visible at 1x on a crop of the
  part. (KiCad's model offset y is positive towards the board's -y: the -0.129 mm moves the body 5.09 mil **down**; it may
  have been meant the other way.)
- **Fix**: centre the body on the marks' frame: U3 model offset **x -2.968 mm, y +0.045 mm** (-116.85 / +1.76 mil from the
  footprint origin; KiCad's +y = towards the board's top), rotation and scale unchanged. The fitted body's photo centre
  (196, 306) agrees within 2 mil (y offset 0 would also do); the marks are on the board plane, the photographed top is 1.6 mm
  above it, so the marks are the better reference.

### D1 -- U3's width: 5.00 mm drawn, the photos show ~5.12 (top, U3)

- **Photo**: the marks' centreline frame is 201.7 mil = **5.12 mm** wide (x 95.7 .. 297.4) and 6.00 mm tall; the fitted
  body reads x ~95 .. ~296.5 = ~5.15 mm (`F.Mask@3Top2`), its height ~6.05.
- **Drawing**: scaled to 6.00 x 5.00 x 1.6 mm (the size the model index gives as the user's). The 6.00 matches; the 5.00 is
  ~0.12 mm (3 mil per side) short of what the board shows.
- **Proposal**: keep the user's 5.00 unless the user wants the photo's width; if so, the model's y scale (its 3.8 mm side,
  which the 90-degree rotation turns along the board's x) 5.12 / 3.8 = **1.347368** instead of 1.315789, with W1's centre.
  Doubtful only because the size is the user's stated value; after W1 the difference is 3 mil per side.

## Checked and found right

| Part(s) | Model (rule) | Size L x W x H measured on the GLB vs datasheet | Placement |
|---|---|---|---|
| U2 LPC4330FET100 (bottom) | KiCad TFBGA-100 9.0x9.0 P0.8 (KiCad's package; no NXP-specific model) | 9.000 x 9.000 x 1.102 (balls 0.01 into the surface) vs SOT926-1 9.0 (8.9-9.1), A max 1.2, A1 0.3-0.4 + A2 0.65-0.8 | centred (0.00 mil); A1 dot over land A1 (866.9, 58.9); silk outline around it |
| U5 W25Q32JVZPIQ (top) | KiCad WSON-8-1EP 6x5 P1.27 EP3.4x4.3 (KiCad's footprint cites this Winbond datasheet: exact) | 6.000 x 4.980 x 0.750 vs D 6.00, E 5.00 (4.90-5.10), A 0.75 | centred; pin rows on the 5 mm sides as the datasheet; dot over land 1 (646.6, 434.5) |
| U4 TPS62590DRV (bottom) | KiCad WSON-6-1EP 2x2 P0.65 EP1x1.6 (KiCad's footprint for TI's DRV WSON-6: exact) | 2.000 x 1.980 x 0.820 vs DRV0006 2.0 (1.9-2.1), 0.7-0.8: 0.02 over the max in KiCad's own model, noise | centred; dot over land 1 (1253.5, 250.4) |
| U1 LP5907SNX-2.8 (top) | KiCad OnSemi XDFN4 1.0x1.0 EP0.52 (closest: KiCad's own Texas_X2SON-4_1x1mm footprint names a model file that KiCad 10's library does not contain; TI's model only via a login portal) | 1.000 x 1.002 x 0.385 vs DQN0004A 0.95-1.05, 0.4 max (DQN's diamond EP vs the model's square one is under the body: invisible) | centred (0.34 mil, noise); corner leads on lands 1-4; dot over land 1 (1190.9, 368.1) |
| U6 MFI337S3959 (bottom) | KiCad WSON-8 4x4 P0.8 scaled 0.625 / 0.625 / 0.7317 (closest: no KiCad 2.5x2.5 8-lead 0.5-pitch model; no published model) | 2.500 x 2.487 x 0.600 vs 2.5 x 2.5 x 0.6 max; lead pitch 0.5 (19.69 mil; feet within 0.7 mil of every land centre); the scaled leads are 0.19 x 0.25 against the datasheet's 0.25 x 0.4, under the body, only their end faces show: noise | centred; dot over land 1 (1014.3, 106.0) |
| J2 Amphenol 59453-051110ECHLF (top) | the manufacturer's STEP (SamacSys), coloured on A | 4.000 x 3.600 x 0.900 vs C = (n+3) x 0.5 = 4.0, F 3.6 (C type), 0.9 +-0.1 | x centred; front edge y 334.45 vs the recommended layout's housing line 1.65 mm beyond the hold-down lands (268.45 + 65.0 = 333.45): 1 mil; tails on the 5 signal lands, tabs on the MP lands; No.1 contact at land 1 (left) |
| L3 ECMF02-4CMX8 (bottom) | the manufacturer's STEP (ST via SamacSys) | 2.500 x 1.200 x 0.520 (body raised 0.02 by the offset: leads at 0, body underside 0.02) vs D 2.50, E 1.20, A 0.50 (0.45-0.55), A1 0.02 | centred; 8 leads at 0.5 pitch on the 8 lands (corner leads' centres 193.8 / 252.9 vs lands 193.84 / 252.84); the model's one odd corner lead at land 1 (no top dot in ST's model) |
| L2 / L5 BK20104M121-T (bottom) | the manufacturer's STEP (Taiyo Yuden) | 2.000 x 1.000 x 0.450 vs 2.0 / 1.0 / 0.45, P 0.5, E1 0.25 | centred; terminals 0.25 wide at 0.5 pitch, within 0.7 mil of every land centre (lands 20 / 20 / 19 mil) |
| X1 XRCGB24M000F0L00R0 (bottom) | KiCad Crystal_SMD_2016-4Pin, height scaled 0.7 (closest: Murata's model only via a third-party portal) | 2.000 x 1.600 x 0.651 vs W 2.0, L 1.6, T 0.65 +-0.05 | centred on the 4 lands; long side along the lands' 2.13 mm span; no polarity (datasheet) |
| L8 MLZ2012M2R2HT000 (bottom) | KiCad L_TDK_MLZ2012_h1.25mm (exact) | 2.02 x 1.25 x 1.25 vs 2.0 x 1.25 x t 1.25 | centred, terminals on both lands |
| L1 / L4 MPZ1608Y101BTA00 (bottom) | KiCad L_0603_1608Metric (TDK has no bead models) | 1.6 x 0.8 x 0.8 vs 1.6 / 0.8 / 0.8 +-0.15 | centred, terminals on both lands |
| L6 CIM05U601NC, L7 MMZ1005S601CT000, L27 MLF1005G2R2JT000 (top) | KiCad L_0402_1005Metric | 1.0 x 0.5 x 0.5 vs 1.0 x 0.5 x 0.5 (+-0.05; MLF1005 catalog p.5) | centred, terminals on both lands |
| R1, R4, R5, R8-R11, R19, R22, R24-R26 (0402, no MPN) | KiCad R_0402_1005Metric (exact for a standard 0402) | 1.0 x 0.5 x 0.35 | centred (0.00 mil), both lands |
| R2 / R3 4 x 0201 arrays (no MPN) | KiCad R_Array_Convex_4x0402 scaled 0.6 / 0.7 / 1.0 (closest: KiCad has no 4 x 0201 array) | 1.4 x 0.6 x 0.35 (the 4 x 0201 array size) | centred; the scaled terminals sit at 0.385 / 0.35 / 0.385 mm pitch against the lands' ~0.406: the outer terminals' centres 1.45 mil inside the land centres, every land still under its terminal (land 2 of R2 0.9 mil past it): noise |
| 27 capacitors C1-C27 (0402) | KiCad C_0402_1005Metric | 1.0 x 0.5 x 0.5 | all centred (C20 0.12 mil: its own land), both lands; C18 (DNP) has the model but its `dnp` attribute keeps it out of the renders, as an unfitted part should be |
| all modelled parts | -- | -- | right side (top parts above, bottom parts below the board), every model seated (lowest point 0.000 mm from its surface; U2's balls -0.010), checked on the angled renders |

**Parts without a model, right to have none:** FID1-FID6 (fiducials), H1-H5 (mounting holes), TP1-TP5, TP7-TP9 (test
points), J1 (bare 2 x 5 pads), TH1 / TH2 (the off-board shutter coil's wire terminals: no part on the board), MW1 (board-only
mask-window footprint).

## Orchestrator's routing (2026-11-29)

W1 (U3's model centred ~0.14 mm left / 0.17 mm low of its etched corner marks) -> a fixer (re-check the centre on the marks and the fitted-sensor photos, then the offset). D1 (U3 5.12 vs 5.00 mm wide): **kept** at 5.00, the user's stated size (6.00 x 5.00 x 1.6 mm, U3's part note); fab / user note only.
