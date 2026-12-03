# Sensor boards: shared manufacturers' 3D models

The model files in this folder are not in git (each source's own terms); this index is. A board's decision files
reach them as `model: {file: "../sensors_common/models/<name>.step", ...}` (`fa.model_path` = the board folder +
the file), and `draw.py` copies the files in use next to the built board as `3dmodels/`. Downloads are handled as data
only: each into its own new folder, zips unzipped with Python `zipfile` (member paths checked), only the STEP file kept,
checked to start with `ISO-10303-21`.

| Part(s) | File (used?) | Source | Date | Size (bytes), sha256 | Terms (as stated by the source) |
|---|---|---|---|---|---|
| P3 Hirose DF40C-24DP-0.4V(51) (the 24-contact plug; S206_full, S206_half, S304_full, S304_half; S304_full_27's `DF40C_24DP_P0.4_S27`) | `Hirose_DF40C-24DP-0.4V.step` = the zip's `DF40C-24DP.stp`, renamed; AP214, OneSpace Designer (CoCreate) export 2006-09-04; one solid, one colour; **used unchanged** since S4b step 8 (drafter m8s, 2026-12-03): `footprints/DF40C_24DP_P0.4.yaml` and `DF40C_24DP_P0.4_S27.yaml`, rotate [-90, 0, 90], offset 3.16 / -0.855 / 0.65 mm (its own frame: length along Z, height along Y with the tails' feet at Y -0.65, width along X) | Hirose's DF40 series product list (`https://www.hirose.com/api/v1/series/DF40/products?numberOfPositions=24`: CL0684-4011-1-51 = DF40C-24DP-0.4V(51)); download `https://www.hirose.com/api/v1/products/CL0684-4011-1-51/documents/model_3d_step/content` (zip `DF40C-24DP-0.4V(51)_CL06844011151_3dstep.zip`, 189351 bytes, sha256 73cec7c130e037c8e172024cd8bd2f4fb2f5fe8c57431fcf112f444d97689256, with a "Read me.pdf") -- downloaded by the orchestrator at the user's G4 answer 7b ("you download"), 2026-12-03 | 2026-12-03 | 653968, 07cc3bdbd582579661ee09d3555c66990ceebd3ada123c61bcbe5ee7cfd0f0e9 | The zip's "Read me.pdf" (as A's DF40C(2.0)-24DS): the model is simplified (use the latest 2D drawing for design); download only for personal, non-commercial use; no distribution, modification or posting without Hirose's written permission. **Must not be redistributed** (not in git; keep it out of anything shared). |
| S206_full U3, S206_half U5 (the 18-wire sensor die) | `Sensor_COB_4.5x3.8mm_WireBond_18_P0.233mm.step` (**used**, `footprints/SENSOR_18P_P0.229_S206F.yaml`, `SENSOR_18P_P0.233_S206H.yaml`) = an unchanged copy of B's `B/models/` file = the user's own model (sensor 2: die 4.50 x 3.80, cap, 18 Au wires to stitches on a 0.233 mm row; 1.665 mm high) | the user's own folder `kicad (1)/kicad/Sensor_COB.3dshapes/` (the user's `generate_sensor_cob.py`); copied by drafter m8s from `B/models/` (sha256 identical to the user's file) | 2026-12-03 (copy; made 2026-11-29) | 2717612, 02936ca0f150a27962d961462c3c9c31675e62409a7511a9547c33200ded3986 | the user's own |
| S304_full U3, S304_half U5, S304_full_27 U3 (the 23-wire sensor die) | `Sensor_COB_6.0x5.0mm_WireBond_23_P0.24mm.step` (**used**, `footprints/SENSOR_23P_P0.24_S304F.yaml`, `_S304H.yaml`, `_S27.yaml`) = an unchanged copy of C's `C/models/` file = the user's own model (sensor 1 at 0.24 mm: die 6.00 x 5.00, cap, 23 Au wires; 1.67 mm high) | the user's own folder `kicad (1)/kicad/Sensor_COB.3dshapes/`; copied by drafter m8s from `C/models/` (sha256 identical to the user's file) | 2026-12-03 (copy; made 2026-11-30) | 3641015, 72f843dbd8865054a5e23292cdef5493ca6da3502b60670a733f2b106181aa4f | the user's own |
| TH1 / TH2 shutter coil on all five boards | `Shutter_PaddleCoil_10.0x4.9x5.5mm_P8.00mm.step` (**used**, TH1's own model in each board's `parts/holes.yaml`: pin 1 in TH1 = FLAG-, pin 2 in TH2 = FLAG+) = an unchanged copy of C's `C/models/` file = the user's own model (paddle at rest) | the user's own folder `kicad (1)/kicad/Shutter.3dshapes/` (the user's `generate_shutter.py`); copied by drafter m8s from `C/models/` (sha256 identical) | 2026-12-03 (copy; made 2026-11-30) | 517214, 4de1c6c210621e02cbc89fbd691b3a42a35300ca8d55245a12d7067ad599db68 | the user's own |
| S304_full L1-L3, S304_half L1-L3 (`ARRAY0804_8P_L23`), S304_full_27 U1, U2, L3 (`ARRAY0804_8P_D`): Taiyo Yuden BK20104M121-T (C's / D's part in the same role) | `TaiyoYuden_BK20104M121-T.step` (**used**) = an unchanged copy of board A's `A/models/` file (Open CASCADE 7.8 export, ferrite body + 8 electrodes, coloured) | the user's download `BK20104M121-T (1).stp` (see `A/models/INDEX.md`); copied by drafter m8s from `A/models/` | 2026-12-03 (copy; 2026-11-23) | 275253, 65738bf6d0c159e3bfd5c2601e5fac87500d3cc50b474743f2da9ec4bf128ad3 (= A's, C's, D's file) | none stated in the file |

## Parts on KiCad 10's own models (see each land type's / part's `model` note)

| Part(s) | KiCad model | Exact or closest |
|---|---|---|
| 0402 capacitors (`SMD0402_19x19_P1.0mm`, `SMD0402_P36`) | Capacitor_SMD C_0402_1005Metric | exact (standard 0402 MLCC) |
| 0402 resistors (part-own on `SMD0402_19x19_P1.0mm`: S206_full R5; S206_half R1 (DNP), R5-R7; S304_full R1, R5; S304_half R1 (DNP), R5-R7; `SMD0402_P39`: S304_full_27 R1) | Resistor_SMD R_0402_1005Metric | exact |
| 0804 4-resistor arrays (`RARRAY4_0804_END_L17.9`, S206_half's `RARRAY4_0804_END_L18.3`, `ARRAY0804_8P_A`; S304_full_27 R2 part-own, z -90) | Resistor_SMD R_Array_Convex_4x0402 | exact (2.0 x 1.0 x 0.35, convex) |
| U2 TI LP5907SNX-2.8 X2SON-4 (`X2SON4_DQN_W10.3`, `X2SON4_DQN_EP`) | Package_DFN_QFN OnSemi_XDFN4-1EP_1.0x1.0mm_EP0.52x0.52mm, z -90 | closest (KiCad's Texas X2SON-4 model is not shipped) |
| U3 Macronix MX25L3233F 8-USON 4 x 3 (`USON8_4x3_P0.8`) | Package_SON WSON-8_4x4mm_P0.8mm scaled 0.75 / 1 / 0.6707, z -90 | closest, scaled to 4.0 x 3.0 x 0.55 |
| U4 SC-70-5 'AG' (`SC70-5_S`) | Package_TO_SOT_SMD SOT-353_SC-70-5, z -90 | exact package |
| X1 4-pad oscillator 2.5 x 2.0 (`XO_4P_2.5x2.0_S`) | Oscillator Oscillator_SMD_SeikoEpson_SG210-4Pin_2.5x2.0mm | closest (part unknown) |

No model (as A-D): the test points, the holes and TH2 (the shutter sits on TH1), S206_full's unfitted J1 FPC lands; the potting dome.

## Not available (KiCad's model used instead)

| Part(s) | Manufacturer's model | Why not used |
|---|---|---|
| U2 TI LP5907SNX-2.8 (DQN) | ti.com links to Ultra Librarian only | third-party portal with login (as A-D) |
| U3 Macronix MX25L3233F (ZB, 8-USON 4 x 3) | not looked up online (a download would need the user's OK) | KiCad's WSON-8 4 x 4 scaled to the datasheet's 4 x 3 x 0.55 |
| U4 'AG' SC-70-5, X1 oscillator, the 0402s, the arrays | parts not identified / no MPN | KiCad's package models |
