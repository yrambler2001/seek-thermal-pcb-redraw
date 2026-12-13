# Board Compact_PN_297_REV_2: manufacturers' and the user's 3D models

> 2026-12-13: the user replaced the manufacturers' STEP models by their own recreations built from datasheet dimensions
> (same file names, colours inside; the `_coloured` copies are gone and the decision files name the plain files). The
> recreations are in git; the manufacturers' originals are not (their terms). The rows below describe the originals the
> boards were first fitted to (placement offsets / rotations unchanged).

> 2026-12-10: the boards were renamed A -> Mosaic, B -> Compact, C -> Compact_Pro, D -> Nano (sensor boards
> unchanged). Dated sections keep the letters they were written with; commands and paths use the new names.

> 2026-12-12: the camera boards were renamed after their silkscreens: Mosaic -> Mosaic_PCB604_REV_B, Compact ->
> Compact_PN_297_REV_2, Compact_Pro -> Compact_Pro_PN_714_REV_D, Nano -> Nano_PCB5070_REV_8 (land types
> ARRAY0804_8P_Mosaic / _Nano likewise). Commands, paths, file names, pair names and titles use the full names;
> 'Mosaic', 'Compact', 'Compact_Pro' and 'Nano' in prose = that board. Product and firmware names (Seek Compact,
> Compact Pro, Nano 200 / 300, Mosaic 8.108.1.19 ...) and the pair ref prefixes Mosaic_ / Nano_ are unchanged, as are
> the review reports.

> Layout (2026-12-13): the boards' source folders are `pcb/<board>/` (inputs.yaml, decisions/, netlist/, reviews/,
> models/, README.md) and `pcb/sensors_common/`; the docs are in `docs/` (METHOD.md: the method, conventions,
> tools and board Mosaic_PCB604_REV_B's record; DRAFTING.md, SCHEMATIC.md, SENSORS.md, FIRMWARE.md); generated
> files go to `output/` and `work/<board>/`; `selftest/`, `tools/`, `schematic/`, `schematic_common/`,
> `datasheets/` and `photo/` are at the root (tools/paths.py `board_dir`). The review reports keep the paths of
> their day (`<board>/...` there = `pcb/<board>/...`, a root-level doc = `docs/...`, README.md = docs/METHOD.md).

The model files in this folder are not in git (each source's own terms), except the user's own models
(`Sensor_COB_*.step`, `Shutter_PaddleCoil_*.step`: published by the user's choice, 2026-12-13); this index is. `draw.py` copies the files
named by the decision files (`model: {file: "models/<name>.step", ...}`) next to the built board as `3dmodels/`.
All four are unchanged copies (sha256 checked against their sources), made by drafter m3b (step 8, 2026-12-01). Nothing
was downloaded for Compact; no terms were accepted.

| Part(s) | File (used?) | Source | Date | Size (bytes), sha256 | Terms (as stated by the source) |
|---|---|---|---|---|---|
| U3 image sensor (bare die, wire-bonded, 18 fingers) | `Sensor_COB_4.5x3.8mm_WireBond_18_P0.233mm.step` (**used**, `footprints/SENSOR_18P_P0.229_tw.yaml`) = an unchanged copy of the user's own model (sensor 2: die 4.50 x 3.80 mm, cap, 18 Au wire bonds to stitches on a 0.233 mm row; 1.665 mm above the board) | the user's own folders `kicad (1)/kicad/Sensor_COB.3dshapes/` and `kicad/kicad/Sensor_COB.3dshapes/` (the same file in both; made by the user's `generate_sensor_cob.py` from their photos); the user's choice 9a for B (2026-12-01) | 2026-12-01 (copy; made 2026-11-29) | 2717612, 02936ca0f150a27962d961462c3c9c31675e62409a7511a9547c33200ded3986 | the user's own |
| TH1 / TH2 shutter coil (mounted in the two holes) | `Shutter_PaddleCoil_10.0x4.9x5.5mm_P8.00mm.step` (**used**, TH1's own model in `parts/top_west.yaml`: pin 1 in TH1, pin 2 in TH2) = an unchanged copy of the user's own model (paddle at rest), identical to `pcb/Compact_Pro_PN_714_REV_D/models/` | the user's own folder `kicad (1)/kicad/Shutter.3dshapes/` (the user's `generate_shutter.py`); the user's choice 9a for B | 2026-12-01 (copy; made 2026-11-30) | 517214, 4de1c6c210621e02cbc89fbd691b3a42a35300ca8d55245a12d7067ad599db68 (= C's copy) | the user's own |
| L3 ST ECMF02-4CMX8 | `ST_ECMF02-4CMX8.step` (**used**, `footprints/QFN8_2.5x1.2_P0.5_bs1.yaml`) = an unchanged copy of board A's `pcb/Mosaic_PCB604_REV_B/models/ST_ECMF02-4CMX8.step` (SolidWorks 2018 export, body + 8 leads, coloured) | the user's download `LIB_ECMF02-4CMX8.zip` (SamacSys library package, see `pcb/Mosaic_PCB604_REV_B/models/INDEX.md`); copied from A by drafter m3b | 2026-12-01 (copy; downloaded 2026-11-23) | 390311, 57274c4ef924db69ba03c382fea4e5b85e88f280501e39dc988e49c13401322f (= A's, C's and D's file) | SamacSys `license.txt`: no restrictions on board designs made with the parts; the models must not be distributed in a form usable as a PCB library component, except within your own company. |
| J2 Amphenol FCI 59453-051110ECHLF | `Amphenol_59453-051110ECHLF_coloured.step` (**used**, `footprints/FPC_59453_5P_P0.5_te.yaml`) = an unchanged copy of board A's coloured copy (Amphenol FCI's Creo STEP from the user's SamacSys download, face colours added on A: housing / slider black, contacts gold, hold-down tabs tin; geometry unchanged; see `pcb/Mosaic_PCB604_REV_B/models/INDEX.md`) | the user's download `LIB_59453-051110ECHLF.zip` (SamacSys library package, 2026-11-23); coloured on board A by drafter m3; copied from A by drafter m3b | 2026-12-01 (copy; downloaded 2026-11-23) | 1097867, 71b1cb97e207e070c8b608d6d4979f1bd571ba85a023cd05654788b4835eaa5f (= A's and C's file) | the same SamacSys `license.txt` as for L3 |

## Parts on KiCad 10's own models (see each footprint's / part's `model` note)

| Part(s) | KiCad model | Exact or closest |
|---|---|---|
| 27 capacitors (0402) | Capacitor_SMD C_0402_1005Metric | exact (standard 0402 MLCC) |
| R1 R8 R9 R10 R11 R19 R22 R24 R25 R26 R28 (0402) | Resistor_SMD R_0402_1005Metric (part's own) | exact |
| L6 / L7 Samsung CIM05U601NC, L27 TDK MLF1005G2R2JT000 (0402) | Inductor_SMD L_0402_1005Metric (part's own) | exact (1.0 x 0.5 x 0.5) |
| L1 / L4 TDK MPZ1608Y101BTA00 | Inductor_SMD L_0603_1608Metric | exact (TDK catalog T 0.8) |
| L8 TDK MLZ2012M2R2HT000 | Inductor_SMD L_TDK_MLZ2012_h1.25mm | exact (TDK's own outline) |
| U2 NXP LPC4330FET100 | Package_BGA TFBGA-100_9.0x9.0mm_Layout10x10_P0.8mm | exact package |
| U4 TI TPS62590DRV | Package_SON WSON-6-1EP_2x2mm_P0.65mm_EP1x1.6mm | exact package |
| U1 TI LP5907SNX-2.8 (DQN) | Package_DFN_QFN OnSemi_XDFN4-1EP_1.0x1.0mm_EP0.52x0.52mm | closest (KiCad's Texas X2SON-4 model is not shipped) |
| U5 Spansion S25FL032P, USON-8 5 x 6 | Package_DFN_QFN WDFN-8-1EP_6x5mm_P1.27mm_EP3.4x4mm, height scaled to 0.50 mm | closest (same body, pitch and pad) |
| U6 Apple MFI337S3959 (PG-USON-8-1) | Package_SON WSON-8_4x4mm_P0.8mm scaled 0.625 / 0.625 / 0.7317 | closest, scaled (as C) |
| X1 Murata XRCGB24M000F0L00R0 | Crystal Crystal_SMD_2016-4Pin_2.0x1.6mm, height scaled 0.7 | closest height (as C) |
| R2 / R3 4-resistor arrays (1.4 x 0.6 mm class) | Resistor_SMD R_Array_Convex_4x0402 scaled 0.6 / 0.7 | closest, scaled (as A / C) |
| Q1 MMBT3906 (SOT-523) | Package_TO_SOT_SMD SOT-323_SC-70 scaled 0.762 / 0.8 / 0.682 | closest, scaled (KiCad's own SOT-523.step is named by its footprint but not shipped) |

## Not available (KiCad's model used instead)

| Part(s) | Manufacturer's model | Why not used |
|---|---|---|
| U6 Apple MFI337S3959 | none published (Apple MFi part) | KiCad's scaled WSON-8 (as C) |
| U1 TI LP5907SNX-2.8 (DQN) | ti.com links to Ultra Librarian only | third-party portal with login (as A / C / D) |
| X1 Murata XRCGB24M000F0L00R0 | Murata's product page: 3D data only through a SnapEDA plugin | third-party portal (as A / C / D) |
| L1 / L4 TDK MPZ1608Y101BTA00 | TDK offers no 3D models for its beads | KiCad's 0603 matches the catalog size |
| L6 / L7 Samsung CIM05U601NC | obsolete; Samsung's page gone (A) | KiCad's 0402 matches |
| U5 S25FL032P (USON 5 x 6) | not looked for (obsolete part; the datasheet names no model) | KiCad's WDFN 6x5 with the same pad, height scaled |
| Q1 MMBT3906T (SOT-523) | not looked for (Diodes / onsemi may offer one; a download needs the user's OK) | KiCad's SOT-323 scaled to the SOT-523 outline |
| R2 / R3 (no MPN) | unknown part | KiCad's scaled 4 x 0402 convex array |
