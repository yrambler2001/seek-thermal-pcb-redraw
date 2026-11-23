# Board D: manufacturers' and adapted 3D models

The model files in this folder are not in git (each source's own terms); this index is. `draw.py` copies the files
named by the decision files (`model: {file: "models/<name>.step", ...}`) next to the built board as `3dmodels/`.
Downloads and the user's files are handled as data only: each read from its zip with Python `zipfile`, only the STEP
file kept, checked to start with `ISO-10303-21`.

| Part(s) | File (used?) | Source | Date | Size (bytes), sha256 | Terms (as stated by the source) |
|---|---|---|---|---|---|
| P1 Hirose CX60-24S-UNIT (CL0480-0465-0-00) | `Hirose_CX60-24S-UNIT.step` (not used yet: parts are step 3, 3D models later) = the zip's `CX60-24S-UNIT_4800465000_3D_step.stp`, renamed; AP214, PTC Creo Elements/Direct Modeling export 2018-05-23 | the user's download `CX60-24S-UNIT_CL04800465000_3dstep.zip` (596076 bytes, sha256 37406bd3a5270872ebcc7b2559008294378879d41899b338de5344b502c312a6) from hirose.com | 2026-11-23 | 3024356, 78fcddf28d52e12a203354c6bece38e27b3b505ee3767ec33e2535715158ad11 | none in this zip (only the STEP file). Hirose's Read-me in its other model zips (board A's DF40C): personal, non-commercial use only; no distribution or modification without Hirose's written permission. Treated the same: **not to be redistributed**. |
