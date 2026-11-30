# Board B step 3: drafter p3bu (U2 and the row below it, 2026-11-30)

Opus; ~239k tokens, 84 tool calls. The drafter's final report, saved by the orchestrator. Private build `draw.py B
--work p3bu --drc`: readback 0, DRC 0 / 0, no PROBLEM lines. Files: `B/decisions/parts/bottom_u2.yaml` (5 parts),
`B/decisions/footprints/BGA100_P0.8_D15.45_BU.yaml` (suffix upper-case as C's `_BE`). Helpers `work\B\p3bu\`.

## Land types

| Name | Used by | C's candidate | B's measurements (B.Cu) | Verdict |
|---|---|---|---|---|
| BGA100_P0.8_D15.45_BU | U2 | BGA100_P0.8_BE (d 14.75 on the 1-mil pattern) | 86 / 100 circle fits; exact 0.8 mm grid rms 0.255 mil vs C's pattern 0.392; per-axis pitch 31.545 / 31.445 (the photo's +-0.16 % stretch), mean 31.495 = 0.8 mm; d median 15.46 (sd 0.43): the two top rows 14.76, rows C-K 15.54 (C saw the same top-row effect) | own (exact metric grid, d +0.7) |
| SMD0402_P40 | C26, C24 | 18.95 square, pitch 40 | C26 pitch 39.73, land ~18.6 x 17.6; C24 39.97, ~18.7 x 17.6 | pitch fits, **land size does not** (height ~1.35 smaller) |
| SMD0402_P39 | C19 | 18.95 square, pitch 39 | pitch 38.8 (right-to-right edges 38.96), land ~18.1 x 17.6 | pitch fits, **land size does not** |
| FID_D28.4 (p3tw's file, d 27.5) | FID5 | d 28.4 | d 27.65 | agrees with p3tw's 27.5 |

- **0402 land size (for the orchestrator)**: all six 0402 lands read 17.5-17.7 tall (vertical cuts at clean spots)
  and 18.1-18.9 wide vs the candidates' 18.95 x 18.95; the candidate files used as the brief says; the drawn lands
  overhang the photo by ~0.7 at top and bottom. C26 is P40 on B (C: P41).

## Placements (bottom)

| Ref | fp | at | rot | pin-1 evidence |
|---|---|---|---|---|
| U2 | BGA100_P0.8_D15.45_BU | (732.10, 194.23) | 180 | wiring: X1's lands run to the right-edge balls of rows 2 / 3: B1 = XTAL1 (873.8, 84.0), C1 = XTAL2 (873.8, 115.5) (datasheet Table 3, TFBGA100) -> A1 = the top-right land in top view (873.83, 52.50), confirmed by the build; no copper / silk / mask / note mark |
| C26 | SMD0402_P40 | (632.98, 396.92) | 0 | non-polar |
| C24 | SMD0402_P40 | (744.13, 396.98) | 0 | non-polar |
| C19 | SMD0402_P39 | (873.30, 397.06) | 0 | non-polar |
| FID5 | FID_D28.4 | (565.72, 420.42) | 0 | bare land, no paste |

- U2's centre matches the step-1 frame exactly. (The brief said C's A1 was top-left in top view; C's files say
  top-right (rot 180, silk A1 mark on the right); B's wiring agrees with C's files.)
- Names by role (provisional until step 4): FID5 (C's name for the bottom fiducial by C26, under FID2 on the top).
- Note labels: no problems in the box ("U2", "C26 100n", "C24 100n", "C19 100n" each on their land pattern; the "L27
  MLF1005G2R2JT000" text runs into U2's square but belongs to the column left of U2).
- Doubtful: C26.1 / C24.1 left edges hidden (pour spokes): x = right edge - half the width (+-0.3); C19.2 left /
  bottom edges hidden (spokes): centre from the free rows; FID5 reads ~1.5 lower on B.Cu than step 2's (565.3, 418.9)
  (the top-face land; the same face offset as H1-H3): step 4a.
- Not placed (outside the list): the 0402 column left of U2 (x ~520-545: R9, C11, unnamed 100n, R22, C14, L27, R8),
  X1 / C20 / C21 right of U2 (x ~930-975).
- Datasheets: LPC4330 present. Check images `work\B\views\p3bu\`: chk_u2_tl / br / tr_bl.png, chk_row.png,
  chk_caps.png, chk_a1_xtal.png, m4_corners.png, ball_corners.png.
