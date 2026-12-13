# Sensor boards: shared manufacturers' 3D models

> 2026-12-13: the user replaced the manufacturers' STEP models by their own recreations built from datasheet dimensions
> (same file names, colours inside; the `_coloured` copies are gone and the decision files name the plain files). The
> recreations are in git; the manufacturers' originals are not (their terms). The rows below describe the originals the
> boards were first fitted to (placement offsets / rotations unchanged).

> 2026-12-10: the boards were renamed A -> Mosaic, B -> Compact, C -> Compact_Pro, D -> Nano (sensor boards
> unchanged). Dated sections keep the letters they were written with; commands and paths use the new names.

> 2026-12-12: the sensor boards were renamed S206_full -> S206_32FPS, S206_half -> S206_8FPS, S304_full -> S304_18FPS,
> S304_half -> S304_9FPS, S304_full_27 -> S304_Nano_27FPS (land types: _S206F -> _S206_32FPS, _S206H -> _S206_8FPS,
> _S304F -> _S304_18FPS, _S304H -> _S304_9FPS, _S27 -> _S304_Nano_27FPS). Every mention here uses the new names, dated
> sections included; paths into the photo sets and the user's own folders keep the old ones, as do the review reports.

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
(`Sensor_COB_*.step`, `Shutter_PaddleCoil_*.step`: published by the user's choice, 2026-12-13); this index is. A board's decision files
reach them as `model: {file: "../sensors_common/models/<name>.step", ...}` (`fa.model_path` = the board folder +
the file), and `draw.py` copies the files in use next to the built board as `3dmodels/`. Downloads are handled as data
only: each into its own new folder, zips unzipped with Python `zipfile` (member paths checked), only the STEP file kept,
checked to start with `ISO-10303-21`.

| Part(s) | File (used?) | Source | Date | Size (bytes), sha256 | Terms (as stated by the source) |
|---|---|---|---|---|---|
| P3 Hirose DF40C-24DP-0.4V(51) (the 24-contact plug; S206_32FPS, S206_8FPS, S304_18FPS, S304_9FPS; S304_Nano_27FPS's `DF40C_24DP_P0.4_S304_Nano_27FPS`) | `Hirose_DF40C-24DP-0.4V.step` (**kept unchanged, no longer used**) = the zip's `DF40C-24DP.stp`, renamed; AP214, OneSpace Designer (CoCreate) export 2006-09-04; one solid, one colour; used unchanged at S4b step 8 (drafter m8s, 2026-12-03), replaced by the coloured copy below at G5 (m9s, 2026-12-03) with the same transform: rotate [-90, 0, 90], offset 3.16 / -0.855 / 0.65 mm (its own frame: length along Z, height along Y with the tails' feet at Y -0.65, width along X) | Hirose's DF40 series product list (`https://www.hirose.com/api/v1/series/DF40/products?numberOfPositions=24`: CL0684-4011-1-51 = DF40C-24DP-0.4V(51)); download `https://www.hirose.com/api/v1/products/CL0684-4011-1-51/documents/model_3d_step/content` (zip `DF40C-24DP-0.4V(51)_CL06844011151_3dstep.zip`, 189351 bytes, sha256 73cec7c130e037c8e172024cd8bd2f4fb2f5fe8c57431fcf112f444d97689256, with a "Read me.pdf") -- downloaded by the orchestrator at the user's G4 answer 7b ("you download"), 2026-12-03 | 2026-12-03 | 653968, 07cc3bdbd582579661ee09d3555c66990ceebd3ada123c61bcbe5ee7cfd0f0e9 | The zip's "Read me.pdf" (as A's DF40C(2.0)-24DS): the model is simplified (use the latest 2D drawing for design); download only for personal, non-commercial use; no distribution, modification or posting without Hirose's written permission. **Must not be redistributed** (not in git; keep it out of anything shared). |
| P3 (as above, all five boards) | `Hirose_DF40C-24DP-0.4V_coloured.step` (**used**, `footprints/DF40C_24DP_P0.4.yaml` and `DF40C_24DP_P0.4_S304_Nano_27FPS.yaml`, the same transform as the row above): a copy of the file above with colours changed only, as board A's J3 copy: the solid's grey -> black (housing, 0.148 0.145 0.145), the 336 faces of the 28 contact tails (12 each; the only contact metal modelled, outside the housing's sides) gold (0.859 0.738 0.496), after Hirose's DF40 catalog p.5 (plug housing LCP black, contacts phosphor bronze, gold plated) and p.14 note 3 (the 4 corner contacts are contacts used as retention tabs); one colour value changed, 344 entities appended (a colour + its styles, 336 STYLED_ITEMs, a presentation representation), a header comment; geometry unchanged (entity-by-entity diff, `work/sensors/m9s/stepdiff.py`); script `work/sensors/m9s/recolour_df40_24dp.py` (adapted from A's m3 `recolour_df40.py`) | made by drafter m9s from the row above **at the user's G5 answer 7b (2026-12-03: "a coloured local copy of Hirose's DF40C-24DP STEP for P3, as A's J3 ... not in git, on all five boards"), for the user's own local use, although Hirose's Read-me forbids modification without Hirose's written permission** (the user knew the terms, as for A's J3) | 2026-12-03 | 671668, 0a6aaa1ce6884c0ec8729bb8efd1987f0c07b22e890b7181ed13cd018bbc5253 | Hirose's terms above. **Must not be redistributed** (not in git; keep it out of anything shared). |
| S206_32FPS U3, S206_8FPS U5 (the 18-wire sensor die) | `Sensor_COB_4.5x3.8mm_WireBond_18_P0.233mm.step` (**used**, `footprints/SENSOR_18P_P0.229_S206_32FPS.yaml`, `SENSOR_18P_P0.233_S206_8FPS.yaml`) = an unchanged copy of B's `pcb/Compact_PN_297_REV_2/models/` file = the user's own model (sensor 2: die 4.50 x 3.80, cap, 18 Au wires to stitches on a 0.233 mm row; 1.665 mm high) | the user's own folder `kicad (1)/kicad/Sensor_COB.3dshapes/` (the user's `generate_sensor_cob.py`); copied by drafter m8s from `pcb/Compact_PN_297_REV_2/models/` (sha256 identical to the user's file) | 2026-12-03 (copy; made 2026-11-29) | 2717612, 02936ca0f150a27962d961462c3c9c31675e62409a7511a9547c33200ded3986 | the user's own |
| S304_18FPS U3, S304_9FPS U5, S304_Nano_27FPS U3 (the 23-wire sensor die) | `Sensor_COB_6.0x5.0mm_WireBond_23_P0.24mm.step` (**used**, `footprints/SENSOR_23P_P0.24_S304_18FPS.yaml`, `_S304_9FPS.yaml`, `_S304_Nano_27FPS.yaml`) = an unchanged copy of C's `pcb/Compact_Pro_PN_714_REV_D/models/` file = the user's own model (sensor 1 at 0.24 mm: die 6.00 x 5.00, cap, 23 Au wires; 1.67 mm high) | the user's own folder `kicad (1)/kicad/Sensor_COB.3dshapes/`; copied by drafter m8s from `pcb/Compact_Pro_PN_714_REV_D/models/` (sha256 identical to the user's file) | 2026-12-03 (copy; made 2026-11-30) | 3641015, 72f843dbd8865054a5e23292cdef5493ca6da3502b60670a733f2b106181aa4f | the user's own |
| TH1 / TH2 shutter coil on all five boards | `Shutter_PaddleCoil_10.0x4.9x5.5mm_P8.00mm.step` (**used**, TH1's own model in each board's `parts/holes.yaml`: pin 1 in TH1 = FLAG-, pin 2 in TH2 = FLAG+) = an unchanged copy of C's `pcb/Compact_Pro_PN_714_REV_D/models/` file = the user's own model (paddle at rest) | the user's own folder `kicad (1)/kicad/Shutter.3dshapes/` (the user's `generate_shutter.py`); copied by drafter m8s from `pcb/Compact_Pro_PN_714_REV_D/models/` (sha256 identical) | 2026-12-03 (copy; made 2026-11-30) | 517214, 4de1c6c210621e02cbc89fbd691b3a42a35300ca8d55245a12d7067ad599db68 | the user's own |
| S304_18FPS L1-L3, S304_9FPS L1-L3 (`ARRAY0804_8P_L23`), S304_Nano_27FPS U1, U2, L3 (`ARRAY0804_8P_Nano_PCB5070_REV_8`): Taiyo Yuden BK20104M121-T (C's / D's part in the same role) | `TaiyoYuden_BK20104M121-T.step` (**used**) = an unchanged copy of board A's `pcb/Mosaic_PCB604_REV_B/models/` file (Open CASCADE 7.8 export, ferrite body + 8 electrodes, coloured) | the user's download `BK20104M121-T (1).stp` (see `pcb/Mosaic_PCB604_REV_B/models/INDEX.md`); copied by drafter m8s from `pcb/Mosaic_PCB604_REV_B/models/` | 2026-12-03 (copy; 2026-11-23) | 275253, 65738bf6d0c159e3bfd5c2601e5fac87500d3cc50b474743f2da9ec4bf128ad3 (= A's, C's, D's file) | none stated in the file |

## Parts on KiCad 10's own models (see each land type's / part's `model` note)

| Part(s) | KiCad model | Exact or closest |
|---|---|---|
| 0402 capacitors (`SMD0402_19x19_P1.0mm`, `SMD0402_P36`) | Capacitor_SMD C_0402_1005Metric | exact (standard 0402 MLCC) |
| 0402 resistors (part-own on `SMD0402_19x19_P1.0mm`: S206_32FPS R5; S206_8FPS R1 (DNP), R5-R7; S304_18FPS R1, R5; S304_9FPS R1 (DNP), R5-R7; `SMD0402_P39`: S304_Nano_27FPS R1) | Resistor_SMD R_0402_1005Metric | exact |
| 0804 4-resistor arrays (`RARRAY4_0804_END_L17.9`, S206_8FPS's `RARRAY4_0804_END_L18.3`, `ARRAY0804_8P_Mosaic_PCB604_REV_B`; S304_Nano_27FPS R2 part-own, z -90) | Resistor_SMD R_Array_Convex_4x0402 | exact (2.0 x 1.0 x 0.35, convex) |
| U2 TI LP5907SNX-2.8 X2SON-4 (`X2SON4_DQN_W10.3`, `X2SON4_DQN_EP`) | Package_DFN_QFN OnSemi_XDFN4-1EP_1.0x1.0mm_EP0.52x0.52mm, z -90 | closest (KiCad's Texas X2SON-4 model is not shipped) |
| U3 Macronix MX25L3233F 8-USON 4 x 3 (`USON8_4x3_P0.8`) | Package_SON WSON-8_4x4mm_P0.8mm scaled 0.75 / 1 / 0.6707, z -90 | closest, scaled to 4.0 x 3.0 x 0.55 |
| U4 SC-70-5 'AG' (`SC70-5_S`) | Package_TO_SOT_SMD SOT-353_SC-70-5, z -90 | exact package |
| X1 4-pad oscillator 2.5 x 2.0 (`XO_4P_2.5x2.0_S`) | Oscillator Oscillator_SMD_SeikoEpson_SG210-4Pin_2.5x2.0mm | closest (part unknown) |

No model (as A-D): the test points, the holes and TH2 (the shutter sits on TH1), S206_32FPS's unfitted J1 FPC lands; the potting dome.

## Not available (KiCad's model used instead)

| Part(s) | Manufacturer's model | Why not used |
|---|---|---|
| U2 TI LP5907SNX-2.8 (DQN) | ti.com links to Ultra Librarian only | third-party portal with login (as A-D) |
| U3 Macronix MX25L3233F (ZB, 8-USON 4 x 3) | not looked up online (a download would need the user's OK) | KiCad's WSON-8 4 x 4 scaled to the datasheet's 4 x 3 x 0.55 |
| U4 'AG' SC-70-5, X1 oscillator, the 0402s, the arrays | parts not identified / no MPN | KiCad's package models |
