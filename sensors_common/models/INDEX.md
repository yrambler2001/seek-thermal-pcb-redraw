# Sensor boards: shared manufacturers' 3D models

The model files in this folder are not in git (each source's own terms); this index is. A board's decision files
reach them as `model: {file: "../sensors_common/models/<name>.step", ...}` (`fa.model_path` = the board folder +
the file), and `draw.py` copies the files in use next to the built board as `3dmodels/`. Downloads are handled as data
only: each into its own new folder, zips unzipped with Python `zipfile` (member paths checked), only the STEP file kept,
checked to start with `ISO-10303-21`.

| Part(s) | File (used?) | Source | Date | Size (bytes), sha256 | Terms (as stated by the source) |
|---|---|---|---|---|---|
| P3 Hirose DF40C-24DP-0.4V(51) (the 24-contact plug; S206_full, S206_half, S304_full, S304_half; S304_full_27's `DF40C_24DP_P0.4_S27`) | `Hirose_DF40C-24DP-0.4V.step` = the zip's `DF40C-24DP.stp`, renamed; AP214, OneSpace Designer (CoCreate) export 2006-09-04; one solid, one colour; placement and use decided in S4b (step 8) | Hirose's DF40 series product list (`https://www.hirose.com/api/v1/series/DF40/products?numberOfPositions=24`: CL0684-4011-1-51 = DF40C-24DP-0.4V(51)); download `https://www.hirose.com/api/v1/products/CL0684-4011-1-51/documents/model_3d_step/content` (zip `DF40C-24DP-0.4V(51)_CL06844011151_3dstep.zip`, 189351 bytes, sha256 73cec7c130e037c8e172024cd8bd2f4fb2f5fe8c57431fcf112f444d97689256, with a "Read me.pdf") -- downloaded by the orchestrator at the user's G4 answer 7b ("you download"), 2026-12-03 | 2026-12-03 | 653968, 07cc3bdbd582579661ee09d3555c66990ceebd3ada123c61bcbe5ee7cfd0f0e9 | The zip's "Read me.pdf" (as A's DF40C(2.0)-24DS): the model is simplified (use the latest 2D drawing for design); download only for personal, non-commercial use; no distribution, modification or posting without Hirose's written permission. **Must not be redistributed** (not in git; keep it out of anything shared). |
