# Board Nano_PCB5070_REV_8: manufacturers' and adapted 3D models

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
Downloads and the user's files are handled as data only: each read from its zip with Python `zipfile`, only the STEP
file kept, checked to start with `ISO-10303-21`.

| Part(s) | File (used?) | Source | Date | Size (bytes), sha256 | Terms (as stated by the source) |
|---|---|---|---|---|---|
| P1 Hirose CX60-24S-UNIT (CL0480-0465-0-00) | `Hirose_CX60-24S-UNIT.step` (**kept unchanged, no longer used**: the coloured copy below replaced it on 2026-11-25; one grey solid, placed by its own assembly transform, see the model note in `footprints/P1.yaml`) = the zip's `CX60-24S-UNIT_4800465000_3D_step.stp`, renamed; AP214, PTC Creo Elements/Direct Modeling export 2018-05-23 | the user's download `CX60-24S-UNIT_CL04800465000_3dstep.zip` (596076 bytes, sha256 37406bd3a5270872ebcc7b2559008294378879d41899b338de5344b502c312a6) from hirose.com | 2026-11-23 | 3024356, 78fcddf28d52e12a203354c6bece38e27b3b505ee3767ec33e2535715158ad11 | none in this zip (only the STEP file). Hirose's Read-me in its other model zips (board A's DF40C): personal, non-commercial use only; no distribution or modification without Hirose's written permission. Treated the same: **not to be redistributed**. |
| P1 (as above) | `Hirose_CX60-24S-UNIT_coloured.step` (**used**, `footprints/P1.yaml`): a copy of the file above with colours changed only: the solid's grey (0.451) -> black (0.148 0.145 0.145: the insulators, PA / LCP black), 672 contact faces gold (0.859 0.738 0.496; 24 contacts x 28 faces), 362 faces nickel (0.65 0.65 0.67, a silver grey: KiCad's lighter 'metal grey pins' 0.824 rendered almost white; the stainless, nickel-plated shell and the rear ground tabs), 834 faces left black; after the materials list of Hirose's drawing ADC3-631979 (1 PA black, 2 LCP black, 3 copper alloy gold plated, 4-6 stainless steel nickel). Faces chosen by position in the part's own frame (data only, script `recolour_cx60.py` in the session's scratchpad, m38): gold = every vertex within 0.105 mm across of one contact centre (+-0.25 + 0.5 k mm) and inside the contact rows (y 0.5-1.75); nickel = every vertex within 0.16 mm inside the plug's outline (the shell sheet is 0.15 thick), or at \|x\| >= 3.0 mm and z >= 4.2 mm (the rear tabs). One colour value changed, 1049 entities appended, a header comment; geometry unchanged (checked in the build: the same extents and contact positions as the original) | made by drafter m38 from the row above **with the user's OK (2026-11-25), for the user's own local use, although Hirose's terms forbid modification without Hirose's written permission** (the same decision as board A's J3 copy) | 2026-11-25 | 3077946, a1df2c04afc9ca82e6e053c124ae4ab67e2278d5d44a588de0618eae6af55920 | Hirose's terms above. **Must not be redistributed** (not in git; keep it out of anything shared). |
| U3 ST ECMF02-4CMX8 | `ST_ECMF02-4CMX8.step` (**used**, `footprints/QFN8_2.5x1.2_P0.5.yaml`) = an unchanged copy of board A's `pcb/Mosaic_PCB604_REV_B/models/ST_ECMF02-4CMX8.step` (A's L3; the zip's `ECMF02-4CMX8/3D/ECMF02-4CMX8.stp`, SolidWorks 2018 export, body + 8 leads, coloured) | the user's download `LIB_ECMF02-4CMX8.zip` (SamacSys library package, see `pcb/Mosaic_PCB604_REV_B/models/INDEX.md`); copied from A by drafter m38 (step 8d) | 2026-11-25 (copy; downloaded 2026-11-23) | 390311, 57274c4ef924db69ba03c382fea4e5b85e88f280501e39dc988e49c13401322f (= A's file) | SamacSys `license.txt`: the models must not be distributed in a form usable as a PCB library component, except within your own company. |
| L2 / L5 Taiyo Yuden BK20104M121-T | `TaiyoYuden_BK20104M121-T.step` (**used**, `footprints/ARRAY0804_8P.yaml`) = an unchanged copy of board A's `pcb/Mosaic_PCB604_REV_B/models/TaiyoYuden_BK20104M121-T.step` (Open CASCADE 7.8 export, ferrite body + 8 electrodes, coloured) | the user's download `BK20104M121-T (1).stp` (see `pcb/Mosaic_PCB604_REV_B/models/INDEX.md`); copied from A by drafter m38 (step 8d) | 2026-11-25 (copy; 2026-11-23) | 275253, 65738bf6d0c159e3bfd5c2601e5fac87500d3cc50b474743f2da9ec4bf128ad3 (= A's file) | none stated in the file |
| J3 Hirose DF40C(2.0)-24DS-0.4V(51) | `Hirose_DF40C(2.0)-24DS-0.4V_coloured.step` (**used**, `footprints/DF40C_24DS_P0.4.yaml`) = an unchanged copy of board A's coloured copy (housing black, 576 contact faces gold; geometry = Hirose's; made at the user's request for the user's own local use) | Hirose product page https://www.hirose.com/en/product/p/CL0684-4041-2-51 ("3D model (STEP)"), coloured on board A (see `pcb/Mosaic_PCB604_REV_B/models/INDEX.md`); copied from A by drafter m38 (step 8d) | 2026-11-25 (copy; 2026-11-23) | 994100, e1e21685b1176c4d20f017447395c5c9f509853e8e2d955b21f19e475d4af8ea (= A's file) | Hirose's Read-me: personal, non-commercial use only; no distribution, modification or posting without Hirose's written permission (the colouring was the user's decision on A). **Must not be redistributed** (not in git). |

## Not available (KiCad's model used instead; see the step 8d report `pcb/Nano_PCB5070_REV_8/reviews/step8d_3d_models_draft_m38.md`)

| Part(s) | Manufacturer's model | Why not used |
|---|---|---|
| X1 Murata XRCGB24M000F0L00R0 | Murata's product page offers 3D data only through a SnapEDA plugin | third-party portal (as board A) |
| U1 TI LP5907SNX (DQN) | ti.com links to Ultra Librarian only | third-party portal with login (as board A) |
| U7 onsemi FSUSB42UMX (UQFN10, 523BC) | onsemi's product page: its CAD models open through a third-party viewer that did not open (the orchestrator in the user's browser, 2026-11-25; likely a login portal) | skipped, as the user allowed; KiCad's UQFN-10 model, height scaled to 0.50 mm |
| L8 Murata LQM21PN2R2NGCD | Murata's product page (read by the orchestrator, 2026-11-25: L 2.0 +-0.15, W 1.25 +-0.15, T 0.9 +-0.1 mm) | not downloaded; KiCad's 0805 inductor with its height scaled to 0.9 mm |
| FB1-FB5 TDK MMZ1005Y601CT000 | none known on TDK's product pages (board A: TDK offers none for its beads); TDK's product page gives 1.00 x 0.50 x 0.50 mm (+-0.05; read by the orchestrator, 2026-11-25) | KiCad's 0402 inductor matches |
| U6 Apple MFI343S00176 | none published (Apple MFi part) | KiCad's 4-ball WLP scaled to the user's 1.45 x 1.15 mm |
