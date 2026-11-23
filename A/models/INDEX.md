# Board A: manufacturers' and adapted 3D models

The model files in this folder are not in git (each source's own terms); this index is. `draw.py` copies the files
named by the decision files (`model: {file: "models/<name>.step", ...}`) next to the built board as `3dmodels/`.
Downloads and the user's zips were handled as data only: each copied into its own new folder, unzipped with Python
`zipfile`, and only the STEP file kept (checked to start with `ISO-10303-21`).

| Part(s) | File (used?) | Source | Date | Size (bytes), sha256 | Terms (as stated by the source) |
|---|---|---|---|---|---|
| J3 Hirose DF40C(2.0)-24DS-0.4V(51) | `Hirose_DF40C(2.0)-24DS-0.4V.step` (used) = the zip's `DF40C(2.0)-24DS-0.4V.stp`, renamed; AP214, CoCreate export 2014-10-31 | Hirose product page https://www.hirose.com/en/product/p/CL0684-4041-2-51 ("3D model (STEP)"); download https://www.hirose.com/api/v1/products/CL0684-4041-2-51/documents/model_3d_step/content (zip, 209271 bytes, with a "Read me.pdf") | 2026-11-23 | 964303, 9b28e498fcff737fa190b31bb2387198ca502060750dec84034391d836d4eed4 | The zip's "Read me.pdf": the model is simplified (design from the latest 2D drawing); download for personal, non-commercial use only; no distribution, modification or posting without Hirose's written permission. **So it is used as it is (grey), not recoloured.** |
| J2 Amphenol FCI 59453-051110ECHLF | `Amphenol_59453-051110ECHLF.step` (kept as the source, not used) = the zip's `59453-051110ECHLF/3D/59453-051110ECHLF.stp`; Creo Parametric export by Amphenol FCI (header: organisation AFCI, 2023-07-06), one solid, no colours | the user's download `LIB_59453-051110ECHLF.zip` (1891170 bytes; SamacSys library package: `part_info.txt` Manufacturer Amphenol Communications Solutions, Version 2.4, Released 2026-03-23, Downloaded 2026-11-23 16:02:59) | 2026-11-23 | 1078699, c65d20036c0fa1d3cc2686b33f8a5aef1bac22588769abc9988f6ec758ac079f | The zip's `license.txt` (SamacSys): no restrictions on the board designs made with the library parts; no credit needed; the models must not be distributed in a form usable as a PCB library component, except within your own company. |
| J2 (as above) | `Amphenol_59453-051110ECHLF_coloured.step` (**used**): a copy of the file above with face colours added: housing / slider black (0.148 0.145 0.145), contacts gold (0.859 0.738 0.496, 277 faces), hold-down tabs tin (0.824 0.820 0.781, 95 faces), after Amphenol's product page (housing black LCP, contacts gold flash over nickel, photo); 395 entities appended and a header comment; geometry unchanged | made by drafter m3 from the row above (KiCad's own library colours for black body / gold pins / metal pins) | 2026-11-23 | 1097867, 71b1cb97e207e070c8b608d6d4979f1bd571ba85a023cd05654788b4835eaa5f | as the row above (the license forbids only redistribution as a library part) |
| L3 ST ECMF02-4CMX8 | `ST_ECMF02-4CMX8.step` (used) = the zip's `ECMF02-4CMX8/3D/ECMF02-4CMX8.stp`; SolidWorks 2018 export 2021-10-28, body + 8 leads, face colours (dark body, light leads) | the user's download `LIB_ECMF02-4CMX8.zip` (1724136 bytes; SamacSys library package: `part_info.txt` Manufacturer STMicroelectronics, Version 2.1, Released 2017-10-17, Downloaded 2026-11-23 16:06:34) | 2026-11-23 | 390311, 57274c4ef924db69ba03c382fea4e5b85e88f280501e39dc988e49c13401322f | the same SamacSys `license.txt` as for J2 |
| L5 / L2 Taiyo Yuden BK20104M121-T | `KiCad_R_Array_Concave_4x0402_black.step` (used): a copy of KiCad 10's `Resistor_SMD.3dshapes/R_Array_Concave_4x0402.step` (kicad StepUp 2017) with its white body colour changed to black (one COLOUR_RGB, 0.895 0.891 0.813 -> 0.148 0.145 0.145) to show the ferrite body, plus a header notice of the change; geometry unchanged | made by drafter m3 from KiCad's library (Taiyo Yuden offers no 3D model) | 2026-11-23 | 297563, d0b20f0ac6c3f6dd0194cd1fffae8999241a0fc78a67b62ce484ee7c083e91c6 | The model's header: GPL-3 or later, with an exception for designs that use it (modification allowed; the change is noted in the file). KiCad's libraries: CC-BY-SA 4.0 with a design exception (kicad.org/libraries/license). |

## Not available (KiCad's closest model used instead; see `A/reviews/step8_3d_models.md`)

| Part(s) | Manufacturer's model | Why not downloaded |
|---|---|---|
| X1 Murata XRCGB24M000F0L00R0 | offered on Murata's product page only through a SnapEDA plugin | third-party portal |
| U1 TI LP5907SNX (DQN) | ti.com links to Ultra Librarian only | third-party portal (login) |
| R3 Panasonic EXB-18V103JX | Panasonic's product pages (CAD data) | the site showed a maintenance page (2026-11-22 and 2026-11-23) |
| L5 / L2 Taiyo Yuden BK20104M121-T | none offered (product page: dimensions, S-parameters, SPICE) | n/a |
| L1 / L4 TDK MPZ1608S121ATAH0 | none offered on TDK's product page | n/a |

J2 and L3 were first in this list (Amphenol's file server asks scripts for a browser check; ST links to third-party
portals only); the user downloaded both packages (rows above).
