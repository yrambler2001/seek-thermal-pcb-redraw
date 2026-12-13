# Board Mosaic_PCB604_REV_B: manufacturers' and adapted 3D models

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

The model files in this folder are not in git (each source's own terms); this index is. `draw.py` copies the files
named by the decision files (`model: {file: "models/<name>.step", ...}`) next to the built board as `3dmodels/`.
Downloads and the user's files were handled as data only: each copied into its own new folder (zips unzipped with
Python `zipfile`), only the STEP file kept, checked to start with `ISO-10303-21`.

| Part(s) | File (used?) | Source | Date | Size (bytes), sha256 | Terms (as stated by the source) |
|---|---|---|---|---|---|
| J3 Hirose DF40C(2.0)-24DS-0.4V(51) | `Hirose_DF40C(2.0)-24DS-0.4V.step` (**kept unchanged, no longer used**) = the zip's `DF40C(2.0)-24DS-0.4V.stp`, renamed; AP214, CoCreate export 2014-10-31; one grey solid | Hirose product page https://www.hirose.com/en/product/p/CL0684-4041-2-51 ("3D model (STEP)"); download https://www.hirose.com/api/v1/products/CL0684-4041-2-51/documents/model_3d_step/content (zip, 209271 bytes, with a "Read me.pdf") | 2026-11-23 | 964303, 9b28e498fcff737fa190b31bb2387198ca502060750dec84034391d836d4eed4 | The zip's "Read me.pdf": the model is simplified (design from the latest 2D drawing); download for personal, non-commercial use only; no distribution, modification or posting without Hirose's written permission. |
| J3 (as above) | `Hirose_DF40C(2.0)-24DS-0.4V_coloured.step` (**used**): a copy of the file above with colours changed only: the solid's grey -> black (housing, 0.148 0.145 0.145), the 576 contact faces gold (0.859 0.738 0.496), after Hirose's DF40 catalog (housing LCP black, contacts gold plated) and series photo; one colour value changed, 584 entities appended, a header comment; geometry unchanged | made by drafter m3 from the row above **at the user's request (2026-11-23), for the user's own local use, although Hirose's Read-me forbids modification without Hirose's written permission** (the user knew the terms) | 2026-11-23 | 994100, e1e21685b1176c4d20f017447395c5c9f509853e8e2d955b21f19e475d4af8ea | Hirose's terms above. **Must not be redistributed** (not in git; keep it out of anything shared). |
| J2 Amphenol FCI 59453-051110ECHLF | `Amphenol_59453-051110ECHLF.step` (kept as the source, not used) = the zip's `59453-051110ECHLF/3D/59453-051110ECHLF.stp`; Creo Parametric export by Amphenol FCI (header: organisation AFCI, 2023-07-06), one solid, no colours | the user's download `LIB_59453-051110ECHLF.zip` (1891170 bytes; SamacSys library package: `part_info.txt` Manufacturer Amphenol Communications Solutions, Version 2.4, Released 2026-03-23, Downloaded 2026-11-23 16:02:59) | 2026-11-23 | 1078699, c65d20036c0fa1d3cc2686b33f8a5aef1bac22588769abc9988f6ec758ac079f | The zip's `license.txt` (SamacSys): no restrictions on the board designs made with the library parts; no credit needed; the models must not be distributed in a form usable as a PCB library component, except within your own company. |
| J2 (as above) | `Amphenol_59453-051110ECHLF_coloured.step` (**used**): a copy of the file above with face colours added: housing / slider black (0.148 0.145 0.145), contacts gold (0.859 0.738 0.496, 277 faces), hold-down tabs tin (0.824 0.820 0.781, 95 faces), after Amphenol's product page (housing black LCP, contacts gold flash over nickel, photo); 395 entities appended and a header comment; geometry unchanged | made by drafter m3 from the row above (KiCad's own library colours for black body / gold pins / metal pins) | 2026-11-23 | 1097867, 71b1cb97e207e070c8b608d6d4979f1bd571ba85a023cd05654788b4835eaa5f | as the row above (the license forbids only redistribution as a library part) |
| L3 ST ECMF02-4CMX8 | `ST_ECMF02-4CMX8.step` (used) = the zip's `ECMF02-4CMX8/3D/ECMF02-4CMX8.stp`; SolidWorks 2018 export 2021-10-28, body + 8 leads, face colours (dark body, light leads) | the user's download `LIB_ECMF02-4CMX8.zip` (1724136 bytes; SamacSys library package: `part_info.txt` Manufacturer STMicroelectronics, Version 2.1, Released 2017-10-17, Downloaded 2026-11-23 16:06:34) | 2026-11-23 | 390311, 57274c4ef924db69ba03c382fea4e5b85e88f280501e39dc988e49c13401322f | the same SamacSys `license.txt` as for J2 |
| L5 / L2 Taiyo Yuden BK20104M121-T | `TaiyoYuden_BK20104M121-T.step` (used, unchanged) = the user's `BK20104M121-T (1).stp`; header: Open CASCADE STEP processor 7.8, 2026-11-23T17:21:46, author "Author", organisation "Open CASCADE"; an assembly of a ferrite body (dark) and 8 electrodes (silver), already coloured | the user's download | 2026-11-23 | 275253, 65738bf6d0c159e3bfd5c2601e5fac87500d3cc50b474743f2da9ec4bf128ad3 | none stated in the file |

Removed: `KiCad_R_Array_Concave_4x0402_black.step` (KiCad's concave array with a black body, L5 / L2's earlier
stand-in), deleted when the user's Taiyo Yuden model replaced it.

## Checked, not used

| File | Source | Size (bytes), sha256 | Terms | Why not used |
|---|---|---|---|---|
| `DF40C-24DS-0.4V_51_.stp` from the user's `LIB_DF40C-24DS-0.4V_51_.zip` (1846591 bytes; SamacSys: `part_info.txt` Manufacturer Hirose, PartNumber DF40C-24DS-0.4V(51), Version 3.2, Released 2016-01-05, Downloaded 2026-11-23 16:33:11; STEP header: TraceParts S.A., Spatial InterOp 3D, 2023-10-07; one grey solid) | the user's download | 946769, 30b732209e41b4f2beb7fd8d2e02385b34b5265f8ae48a5521962a6868102cf6 | the same SamacSys `license.txt` as for J2 | another variant: DF40C-24DS-0.4V(51) is the receptacle for 1.5 mm stacking height, 1.45 mm high; J3 is DF40C(2.0)-24DS-0.4V(51) (parts list), the 2.0 mm stacking receptacle, 1.95 mm high (Hirose's own model). Same outline (7.4 x 3.38 mm) and lands; also uncoloured. Not copied into this folder. |

## Not available (KiCad's closest model used instead; see `pcb/Mosaic_PCB604_REV_B/reviews/step8_3d_models.md`)

| Part(s) | Manufacturer's model | Why not downloaded |
|---|---|---|
| X1 Murata XRCGB24M000F0L00R0 | offered on Murata's product page only through a SnapEDA plugin | third-party portal |
| U1 TI LP5907SNX (DQN) | ti.com links to Ultra Librarian only | third-party portal (login) |
| R3 Panasonic EXB-18V103JX | Panasonic's product pages (CAD data) | the site showed a maintenance page (2026-11-22 and 2026-11-23) |
| L1 / L4 TDK MPZ1608S121ATAH0 | none offered on TDK's product page | n/a |

J2, L3 and L5 / L2 were first in this list (Amphenol's file server asks scripts for a browser check; ST links to
third-party portals only; Taiyo Yuden offers none); the user supplied models for all three (rows above).
