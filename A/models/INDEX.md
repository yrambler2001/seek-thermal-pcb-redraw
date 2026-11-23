# Board A: manufacturers' 3D models

The model files in this folder are not in git (each manufacturer's own terms); this index is. `draw.py` copies the
files named by the decision files (`model: {file: "models/<name>.step", ...}`) next to the built board as `3dmodels/`.
Downloads were taken only from the manufacturer's own website, unzipped as data only (Python `zipfile`), and only
the STEP file was kept.

| Part(s) | File | Manufacturer page | Download URL | Date | Size (bytes) | Terms (as stated by the manufacturer) |
|---|---|---|---|---|---|---|
| J3 Hirose DF40C(2.0)-24DS-0.4V(51) | `Hirose_DF40C(2.0)-24DS-0.4V.step` (the zip's `DF40C(2.0)-24DS-0.4V.stp`, renamed; AP214, CoCreate export 2014-10-31; sha256 9b28e498fcff737fa190b31bb2387198ca502060750dec84034391d836d4eed4) | https://www.hirose.com/en/product/p/CL0684-4041-2-51 ("3D model (STEP)") | https://www.hirose.com/api/v1/products/CL0684-4041-2-51/documents/model_3d_step/content (zip, 209271 bytes, with a "Read me.pdf") | 2026-11-23 | 964303 | From the zip's "Read me.pdf": the model is simplified (design from the latest 2D drawing); download for personal, non-commercial use only; no distribution, modification or posting without Hirose's written permission. |

## Not downloaded (KiCad's closest model used instead; see `A/reviews/step8_3d_models.md`)

| Part(s) | Manufacturer's model | Why not downloaded |
|---|---|---|
| J2 Amphenol FCI 59453-051110ECHLF | STEP zip linked on https://www.amphenol-cs.com/product/59453051110echlf.html ("3D Model (STP)": https://cdn.amphenol-cs.com/media/wysiwyg/files/3d/s59453-051110echlf.zip) | the file server answers scripts with a browser check (Cloudflare); not bypassed. A person can download it in a browser; J2 has no model until then |
| X1 Murata XRCGB24M000F0L00R0 | offered on Murata's product page only through a SnapEDA plugin | third-party portal |
| L3 ST ECMF02-4CMX8 | st.com links to UltraLibrarian / SamacSys only | third-party portals |
| U1 TI LP5907SNX (DQN) | ti.com links to Ultra Librarian only | third-party portal (login) |
| R3 Panasonic EXB-18V103JX | Panasonic's product pages (CAD data) | the site showed a maintenance page (2026-11-22 and 2026-11-23) |
| L5 / L2 Taiyo Yuden BK20104M121-T | none offered (product page: dimensions, S-parameters, SPICE) | n/a |
| L1 / L4 TDK MPZ1608S121ATAH0 | none offered on TDK's product page | n/a |
