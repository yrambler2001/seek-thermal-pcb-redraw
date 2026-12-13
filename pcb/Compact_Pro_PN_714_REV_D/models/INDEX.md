# Board Compact_Pro_PN_714_REV_D: manufacturers' and the user's 3D models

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
The first three are unchanged copies of board Mosaic's local files (sha256 identical to `pcb/Mosaic_PCB604_REV_B/models/`), made by
drafter m3c (step 8, 2026-11-29) because board Compact_Pro has the same parts (the MPNs in `parts C.txt`). Nothing
was downloaded for Compact_Pro.

| Part(s) | File (used?) | Source | Date | Size (bytes), sha256 | Terms (as stated by the source) |
|---|---|---|---|---|---|
| J2 Amphenol FCI 59453-051110ECHLF | `Amphenol_59453-051110ECHLF_coloured.step` (**used**, `footprints/FPC_59453_5P_P0.5.yaml`) = an unchanged copy of board A's coloured copy (Amphenol FCI's Creo STEP from the user's SamacSys download, face colours added on A: housing / slider black, contacts gold, hold-down tabs tin; geometry unchanged; see `pcb/Mosaic_PCB604_REV_B/models/INDEX.md`) | the user's download `LIB_59453-051110ECHLF.zip` (SamacSys library package, 2026-11-23); coloured on board A by drafter m3; copied from A by drafter m3c | 2026-11-29 (copy; downloaded 2026-11-23) | 1097867, 71b1cb97e207e070c8b608d6d4979f1bd571ba85a023cd05654788b4835eaa5f (= A's file) | SamacSys `license.txt`: no restrictions on board designs made with the parts; the models must not be distributed in a form usable as a PCB library component, except within your own company. |
| L3 ST ECMF02-4CMX8 | `ST_ECMF02-4CMX8.step` (**used**, `footprints/QFN8_2.5x1.2_P0.5_BE.yaml`) = an unchanged copy of board A's `pcb/Mosaic_PCB604_REV_B/models/ST_ECMF02-4CMX8.step` (A's L3, D's U3; SolidWorks 2018 export, body + 8 leads, coloured) | the user's download `LIB_ECMF02-4CMX8.zip` (SamacSys library package, see `pcb/Mosaic_PCB604_REV_B/models/INDEX.md`); copied from A by drafter m3c | 2026-11-29 (copy; downloaded 2026-11-23) | 390311, 57274c4ef924db69ba03c382fea4e5b85e88f280501e39dc988e49c13401322f (= A's and D's file) | the same SamacSys `license.txt` as for J2 |
| L2 / L5 Taiyo Yuden BK20104M121-T | `TaiyoYuden_BK20104M121-T.step` (**used**, `footprints/ARRAY0804_8P_R19_20_20.yaml` and `ARRAY0804_8P_R20_19_20.yaml`) = an unchanged copy of board A's `pcb/Mosaic_PCB604_REV_B/models/TaiyoYuden_BK20104M121-T.step` (Open CASCADE 7.8 export, ferrite body + 8 electrodes, coloured) | the user's download `BK20104M121-T (1).stp` (see `pcb/Mosaic_PCB604_REV_B/models/INDEX.md`); copied from A by drafter m3c | 2026-11-29 (copy; 2026-11-23) | 275253, 65738bf6d0c159e3bfd5c2601e5fac87500d3cc50b474743f2da9ec4bf128ad3 (= A's and D's file) | none stated in the file |
| U3 image sensor (bare die, wire-bonded) | `Sensor_COB_6.0x5.0mm_WireBond_23_P0.24mm.step` (**used**, `footprints/SENSOR_23P_P0.24.yaml`) = an unchanged copy of the user's own model (sensor 1, regenerated at 0.24 mm pitch for board C's lands: 6.00 x 5.00 x 1.67 mm with cap and 23 Au wire bonds) | the user's own updated folder `kicad (1)/kicad/Sensor_COB.3dshapes/` (the user's `generate_sensor_cob.py`, measured from their photos); copied 2026-11-30 at the user's request | 2026-11-30 (copy; made 2026-11-30) | 3641015, 72f843dbd8865054a5e23292cdef5493ca6da3502b60670a733f2b106181aa4f | the user's own |
| (superseded) | `Sensor_COB_6.0x5.0mm_WireBond_23_P0.25mm.step` (not used since 2026-11-30: the user's 0.25 mm version) | the user's folder `kicad/kicad/Sensor_COB.3dshapes/` | 2026-11-30 (copy; made 2026-11-29) | 3391167, 66b2d2cb3ebb78583fa83aed0b0b6b9732900dfade177cc7d99f632682445ba3 | the user's own |
| TH1 / TH2 shutter coil (mounted in the two holes) | `Shutter_PaddleCoil_10.0x4.9x5.5mm_P8.00mm.step` (**used**, TH1's own model in `parts/top.yaml`: pin 1 in TH1, pin 2 in TH2) = an unchanged copy of the user's own model (paddle at rest) | the user's own folder `kicad/Shutter.3dshapes/` (the user's `generate_shutter.py`); copied 2026-11-30 at the user's request | 2026-11-30 (copy; made 2026-11-30) | 517214, 4de1c6c210621e02cbc89fbd691b3a42a35300ca8d55245a12d7067ad599db68 | the user's own |
| (the same shutter, energised) | `Shutter_PaddleCoil_10.0x4.9x5.5mm_P8.00mm_paddle_energised.step` (not used: one model per part; the paddle swung 37.7 deg) | as above | 2026-11-30 | 164140, b564222c3f93969f4539f7a5fed05c95463862febe198b32640b0503b794aae0 | the user's own |

## Not available (KiCad's model used instead; see each footprint's `model` note)

| Part(s) | Manufacturer's model | Why not used |
|---|---|---|
| U6 Apple MFI337S3959 (PG-USON-8-1, 2.5 x 2.5 mm) | none published (Apple MFi part) | KiCad's WSON-8 4 x 4 scaled 0.625 (leads on the 0.5 pitch), height 0.6 mm (the drawing's maximum) |
| U1 TI LP5907SNX-2.8 (DQN) | ti.com links to Ultra Librarian only | third-party portal with login (as A / D); KiCad's OnSemi XDFN4 |
| X1 Murata XRCGB24M000F0L00R0 | Murata's product page: 3D data only through a SnapEDA plugin | third-party portal (as A / D); KiCad's 2016 crystal, height scaled to 0.65 mm |
| R2 / R3 4-resistor arrays (no MPN) | unknown part | KiCad's 4 x 0402 convex array scaled to the 4 x 0201 size (A's R3) |
| L1 / L4 TDK MPZ1608Y101BTA00, L7 TDK MMZ1005S601CT000 | TDK offers no 3D models for its beads (A / D); TDK's product pages refuse automated reading | KiCad's L_0603 / L_0402 (sizes from Digi-Key's listings) |
| L6 Samsung CIM05U601NC | obsolete; Samsung's page gone (A) | KiCad's L_0402 |
| L8 TDK MLZ2012M2R2HT000, L27 TDK MLF1005G2R2JT000 | not needed | KiCad 10 ships TDK's MLZ2012 h1.25 outline (exact); KiCad's L_0402 is MLF1005's size |
