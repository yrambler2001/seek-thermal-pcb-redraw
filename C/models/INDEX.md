# Board C: manufacturers' 3D models

The model files in this folder are not in git (each source's own terms); this index is. `draw.py` copies the files
named by the decision files (`model: {file: "models/<name>.step", ...}`) next to the built board as `3dmodels/`.
All three are unchanged copies of board A's local files (sha256 identical to `A/models/`), made by drafter m3c
(step 8, 2026-11-29) because board C has the same parts (the MPNs in `parts C.txt`). Nothing was downloaded for C.

| Part(s) | File (used?) | Source | Date | Size (bytes), sha256 | Terms (as stated by the source) |
|---|---|---|---|---|---|
| J2 Amphenol FCI 59453-051110ECHLF | `Amphenol_59453-051110ECHLF_coloured.step` (**used**, `footprints/FPC_59453_5P_P0.5.yaml`) = an unchanged copy of board A's coloured copy (Amphenol FCI's Creo STEP from the user's SamacSys download, face colours added on A: housing / slider black, contacts gold, hold-down tabs tin; geometry unchanged; see `A/models/INDEX.md`) | the user's download `LIB_59453-051110ECHLF.zip` (SamacSys library package, 2026-11-23); coloured on board A by drafter m3; copied from A by drafter m3c | 2026-11-29 (copy; downloaded 2026-11-23) | 1097867, 71b1cb97e207e070c8b608d6d4979f1bd571ba85a023cd05654788b4835eaa5f (= A's file) | SamacSys `license.txt`: no restrictions on board designs made with the parts; the models must not be distributed in a form usable as a PCB library component, except within your own company. |
| L3 ST ECMF02-4CMX8 | `ST_ECMF02-4CMX8.step` (**used**, `footprints/QFN8_2.5x1.2_P0.5_BE.yaml`) = an unchanged copy of board A's `A/models/ST_ECMF02-4CMX8.step` (A's L3, D's U3; SolidWorks 2018 export, body + 8 leads, coloured) | the user's download `LIB_ECMF02-4CMX8.zip` (SamacSys library package, see `A/models/INDEX.md`); copied from A by drafter m3c | 2026-11-29 (copy; downloaded 2026-11-23) | 390311, 57274c4ef924db69ba03c382fea4e5b85e88f280501e39dc988e49c13401322f (= A's and D's file) | the same SamacSys `license.txt` as for J2 |
| L2 / L5 Taiyo Yuden BK20104M121-T | `TaiyoYuden_BK20104M121-T.step` (**used**, `footprints/ARRAY0804_8P_R19_20_20.yaml` and `ARRAY0804_8P_R20_19_20.yaml`) = an unchanged copy of board A's `A/models/TaiyoYuden_BK20104M121-T.step` (Open CASCADE 7.8 export, ferrite body + 8 electrodes, coloured) | the user's download `BK20104M121-T (1).stp` (see `A/models/INDEX.md`); copied from A by drafter m3c | 2026-11-29 (copy; 2026-11-23) | 275253, 65738bf6d0c159e3bfd5c2601e5fac87500d3cc50b474743f2da9ec4bf128ad3 (= A's and D's file) | none stated in the file |

## Not available (KiCad's model used instead; see each footprint's `model` note)

| Part(s) | Manufacturer's model | Why not used |
|---|---|---|
| U3 image sensor (unknown part, bare die wire-bonded to the land row) | none known (no MPN, no datasheet) | KiCad's LGA-28 block scaled to the user's 6.00 x 5.00 x 1.6 mm |
| U6 Apple MFI337S3959 (PG-USON-8-1, 2.5 x 2.5 mm) | none published (Apple MFi part) | KiCad's WSON-8 4 x 4 scaled 0.625 (leads on the 0.5 pitch), height 0.6 mm (the drawing's maximum) |
| U1 TI LP5907SNX-2.8 (DQN) | ti.com links to Ultra Librarian only | third-party portal with login (as A / D); KiCad's OnSemi XDFN4 |
| X1 Murata XRCGB24M000F0L00R0 | Murata's product page: 3D data only through a SnapEDA plugin | third-party portal (as A / D); KiCad's 2016 crystal, height scaled to 0.65 mm |
| R2 / R3 4-resistor arrays (no MPN) | unknown part | KiCad's 4 x 0402 convex array scaled to the 4 x 0201 size (A's R3) |
| L1 / L4 TDK MPZ1608Y101BTA00, L7 TDK MMZ1005S601CT000 | TDK offers no 3D models for its beads (A / D); TDK's product pages refuse automated reading | KiCad's L_0603 / L_0402 (sizes from Digi-Key's listings) |
| L6 Samsung CIM05U601NC | obsolete; Samsung's page gone (A) | KiCad's L_0402 |
| L8 TDK MLZ2012M2R2HT000, L27 TDK MLF1005G2R2JT000 | not needed | KiCad 10 ships TDK's MLZ2012 h1.25 outline (exact); KiCad's L_0402 is MLF1005's size |
