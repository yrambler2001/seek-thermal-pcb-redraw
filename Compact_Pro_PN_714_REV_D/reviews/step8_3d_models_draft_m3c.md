# Board C step 8: 3D models, drafter m3c (2026-11-29)

Opus; ~423k tokens, 201 tool calls. The drafter's final report (saved by the orchestrator).

**Result:** 58 of the 80 parts have a 3D model, each body centred on its lands and on the right side; build without a
PROBLEM line, `readback check: 0 differences`. No model, as on A / D, for 22: FID1-FID6, TP1-TP5 / TP7-TP9, H1-H5, J1 (bare
pads), TH1 / TH2 (the coil's terminals; the coil is not on the board).

**Files**
- `model:` lines in 19 footprint files (18 by m3c; `SMD0402_P39_C20` is la8c's new land type for C20: la8c copied the
  model, m3c rewrote its note).
- Own models for 15 parts whose land type carries the capacitor model: top R22, R25, R26, L6, L7, L27; bottom west R9, R5,
  R4, R1, R8; bottom east R10, R11, R24, R19.
- `C/models/`: unchanged copies of A's three files (sha256 identical) and `INDEX.md` (sources, terms, the parts on
  KiCad's models).
- Every entry noted `STEP 8 m3c (2026-11-29)` with the datasheet values and the placement checks. The BGA100 footprint
  file is now all CRLF (6 LF lines converted by the edit; harmless).

| Part(s) | Model | Source |
|---|---|---|
| 0402 capacitors (P39 / P40 / P41 / P39_C20) | C_0402 | KiCad exact |
| 8 + 4 resistors on the 0402 types | R_0402 (part-own) | KiCad exact |
| L6 / L7 / L27 | L_0402 (part-own) | KiCad; sizes Digi-Key (L6 / L7), TDK catalog p.5 (L27) |
| L8 | TDK MLZ2012 1.25 mm outline (2.00 x 1.25 x 1.25, catalog p.1 / p.11) | KiCad exact |
| L1 / L4 | L_0603, 0.8 mm high (unscaled) | KiCad (Digi-Key: max 0.95) |
| U2 | TFBGA-100 | KiCad (as A / D) |
| U5 | WSON-8 6x5 | KiCad (as A / D) |
| U4 | WSON-6 2x2 | KiCad (as D) |
| U1 | OnSemi XDFN4 | KiCad's closest (as D; TI's X2SON-4 model not shipped) |
| X1 | 2016 crystal, z 90, height 0.7 -> 0.651 mm | KiCad, scaled as A / D |
| L3 | ST model, D's transform | A's local model (same MPN) |
| L2 / L5 | Taiyo Yuden, z 90 | A's local model (same MPN) |
| J2 | Amphenol coloured model, A's rotation, y offset -2.7447 mm (C's signal row 23.83 mil above the origin) | A's local model (same MPN) |
| R2 / R3 | 4 x 0402 convex array scaled to 0.60 x 1.40 x 0.35 mm | KiCad's closest (A's choice for its R3) |
| U6 | WSON-8 4x4 scaled 0.625 -> 2.49 x 2.50 mm, z -90, 0.600 mm high (leads on the 0.5 mm pitch, dimple at pin 1) | KiCad's closest |
| U3 | LGA-28 block scaled to 6.00 x 5.00 x 1.60 mm, centre (190.97, 311.10) (the fitted-sensor photos: a bare die glued on the copper, wire-bonded to the 23-land row, outline x 89.2-292.5, y 194.0-428.9) | KiCad's closest |

**Checks:** KiCad's GLB export measured in footprint coordinates; renders `work/C/views/m3c/` (`top.png`, `bottom.png`,
`angle_top.png`, `angle_bottom.png`, `sheet_*`), `glbcheck_final.txt`, `terms_final.txt`. C18 (DNP) is left out of
KiCad's renders. DRC: models add / remove nothing (the counts moved with 8a and the other drafters: final 0 / 0, 3
excluded).

**Doubtful**
- U3: unknown part, one block at 1.6 mm; the 0.75 mm lower step under the bond-pad strip (x ~275-292) needs two models
  per footprint (a tool change); the die reads 5.15 mm across vs 5.00 (`u3_1top*.png`).
- U6: height 0.6 mm (the only value); leads 0.19 x 0.25 mm instead of 0.25 x 0.4.
- L1 / L4: TDK's nominal thickness not read (its page refuses automated reading; checkable in the user's browser:
  product.tdk.com, MPZ1608Y101BTA00); KiCad's 0.8 mm is under the 0.95 maximum.
- R2 / R3: outer terminals ~1.5-2 mil inward of their land centres (still on the lands).
- L3: corner feet ~5.7 mil past C's shorter land feet (hidden under the body).

Nothing downloaded, no terms accepted.
