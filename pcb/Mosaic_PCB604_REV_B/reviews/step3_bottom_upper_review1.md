# Step 3 review: bottom side, y 0..400 (independent, review 1)

Scope: C24, R9, C25, R8, C3, U5, R26, R25, C12, C19, R22, R3 (all bottom side). I checked the drawing in `work/A/readback.json` with items.py and view.py. I measured lands with measure.py on B.Cu and B.Mask. Pin 1 comes from B.Notes and the Winbond datasheet, and the R3 check also used the Bourns CAY10 datasheet. The views are in `work/A/views/review3c/`.

On the B.Mask photo the openings sit about 1 mil off the copper (x -1..+0.5, y -0.6..+1, it varies), so B.Cu edges are the main evidence. B.Mask was used where a land joins a trace or a pour.

**Verdict: no DISAGREE.** All 72 lands are present, with the right count, arrangement and rotation. Every centre is within 0.9 mil of the photo. One borderline size point is noted under R26/R25/C12.

## Per part

**C24 (pads at 194.31 / 233.69, y 41.50): OK.**
- C24.1 sits in a pour with thermal spokes on both sides. Copper x 184.8-204.1 (profiles at y 35 and y 49), so centre x is 194.4-194.5. Copper y 32.6/32.7 to 50.8/51.9 (profiles at x 186 and x 202).
- C24.2 copper 223.85-243.02, so centre x 233.44 and width 19.2. Top edge 33.2 at the corners (32.2 by rect), bottom 50.9, so centre y is about 41.9.
- Pad 1 is on the left (not polarized).

**R9 (265.71 / 305.08, y 41.90): OK.**
- Copper 256.20-275.51 (centre 265.86) and 295.30-314.79 (centre 305.05). Widths 19.3 and 19.5.
- y 32.2-32.7 to 50.5-51.0, so centre y is about 41.7.

**C25 (350.91 / 390.29, y 41.90): OK.**
- Copper 341.51-360.94 (centre 351.23) and 380.37-400.01 (centre 390.20).
- Top 32.2/32.4. The bottom edges are hidden by the necks to the vias. Top plus a 19.4 height gives a centre y of about 41.9.

**R8 (422.41 / 461.79, y 41.90): OK.**
- Copper 412.80-432.12 (centre 422.46) and 452.13-471.80 (centre 461.96).
- Top 32.2/32.4. Bottoms are hidden by the via necks.
- R8.2 is joined to C3.1 by a short trace at y about 44, which fits them being separate parts.

**C3 (493.91 / 533.29, y 42.40): OK.**
- Both lands are clean on the photo. C3.1 copper box is (493.79, 42.38), 19.4 x 19.4. C3.2 is (533.33, 42.48), 19.2 x 19.5.
- B.Mask agrees within 0.6.

The top-row pairing is right: the B.Notes and silkscreen labels sit centred under the drawn pairs (centres 214 / 285 / 371 / 442 / 514).

**U5 (W25Q32JVZPIQ WSON-8 6x5, rot 0, 8 lands 33.5 x 17.5): OK.**
- Left column (copper): x 268.5-268.8 to 301.8-302.0, so centre x is about 285.3 (drawn 285.25). Width 33.1-33.3.
  - Centre y for pads 1..4 is 249.57 / 199.66 / 149.51 / 99.82. Drawn is 249.85 / 199.85 / 149.85 / 99.85, so the difference is at most 0.35.
  - Height 17.6-18.0.
- Right column: x 484.0-485.1 to 517.3-517.6, so centre x is 500.6-501.2 (drawn 500.85).
  - Centre y for pads 5..8 is 100.03 / 150.08 / 200.00 / 250.06.
  - Height 16.8-17.5.
- B.Mask agrees within 0.5. For example U5.1 measures 268.54-301.89 x 241.31-258.06 on the mask.
- Pitch is 49.9 (drawn 50.0) and the row-to-row distance is 215.5 (drawn 215.6). The pad span is 6.32 mm outer and 4.62 mm inner. That covers the datasheet terminals (D 6.00, L 0.60, terminal span 4.8-6.0 mm, p.69).
- There is no exposed-pad land on the board: the centre is solder mask over vias and traces. The drawing has none either, which is consistent.
- U5.4 and U5.8 join traces on their right side. U5.1 joins a trace at its top-right corner.
- Pin 1: the owner's red "1" and dot on B.Notes are on the land at (285, 250), which is drawn U5.1.
- Numbering: 1 to 4 runs up the x 285 column and 5 to 8 runs down the x 501 column. Pin 1 is opposite pin 8 and pin 4 is opposite pin 5. That is clockwise in top view, which is the datasheet's counter-clockwise top view (Fig 1b, p.6: 1 /CS top-left, 4 GND bottom-left, 5 DI bottom-right, 8 VCC top-right) mirrored, as it should be for a bottom-mounted part.

**R26 (69.16 / 108.53, y 301.30), R25 (68.26 / 107.64, y 340.70), C12 (x 140.10, y 301.61 / 340.99): OK, with a minor size note.**

Copper centres compared with the drawing:

| Pad | Copper centre | Difference from drawn |
|---|---|---|
| R26.1 (thermal land in pour) | (68.9, 301.2) | -0.3, -0.1 |
| R26.2 | (107.9, 301.3) | -0.6, 0.0 |
| R25.1 | (67.7, 340.3) | -0.6, -0.4 |
| R25.2 | (107.9, 340.7) | +0.3, 0.0 |
| C12.1 | (140.2, 301.45) | +0.1, -0.2 |
| C12.2 | (140.0, 340.88) | -0.1, -0.1 |

R25.1 is (68.1, 340.9) on the mask.

Size note: in x these six lands measure 19.3-21.4 on copper (mean about 20.2). The drawing has 19. R26.1 is the widest at 21.4 on copper (58.2-79.6), but its mask opening is about 19.5 (58.6-78.1). Heights are 19.2-19.7. That is about +1 mil in width, at the noise level. I would not change it.

Pairing:
- The copper shows R26.2 and C12.1 on one island (joined by a bridge at y about 298-304). R25.2 and C12.2 are on a second island.
- So a horizontal part between the x 108 and x 140 lands would be shorted. The drawn pairing (R26 = top row, R25 = bottom row, C12 = vertical right column) is the only one that fits both the copper and the label positions: R26 above-left, R25 below-left, C12 above the right column.
- Pad 1 is on the left for the resistors and at the top for C12 (not polarized).

**C19 (x 280.90, y 349.91 / 389.29, rot -90): OK.**
- C19.1 copper 271.24-290.35 x 339.58-359.92 (the top joins a trace), so the centre is (280.79, 349.75). The mask gives (280.80, 349.61), 19.0 x 19.7.
- C19.2 is a thermal land in the pour: 270.93-290.99 x 379.25-399.60, centre (280.96, 389.41).
- Pad 1 is at the top.

**R22 (x 359.20, y 348.91 / 388.29, rot -90): OK.**
- R22.1 copper (359.26, 348.99), 19.35 x 19.33. The mask gives (359.36, 348.75).
- R22.2 is a thermal land in the pour: (359.01, 388.22), 19.7 x 19.3.
- Pad 1 is at the top.

**R3 (8 lands 11 x 8.5, 15.75 pitch, columns at x 558.7 / 582.7): OK on the lands. Pin 1 cannot be checked.**
- Copper centres compared with the drawing, using rect plus vertical profiles at x 554.5 / 563 / 578 / 587:

| Pad | Copper x | Copper y | Drawn y | Copper size |
|---|---|---|---|---|
| R3.1 | 558.71 | 359.93-360.4 | 360.02 | 11.3 x 8.9 |
| R3.2 | 559.0 | 343.9-344.8 | 344.27 | |
| R3.3 | 558.2 | 328.2-328.4 | 328.53 | |
| R3.4 | 558.61 | 313.3-313.6 | 312.78 | 11.0 x 8.0 |
| R3.5 | 582.34 | 312.4-312.8 | 312.78 | 10.75 x 8.5 |
| R3.6 | 583.0 | 328.5-328.7 | 328.53 | |
| R3.7 | 583.0 | 344.3-345.2 | 344.27 | |
| R3.8 | 582.42 | 360.2-360.8 | 360.02 | 11.5 x 8.4 |

- All are within 0.8. The photo pitch is about 15.8 (0.40 mm) and the column spacing is 24.0.
- The four left lands are joined by short vertical traces (a common bus).
- On B.Mask the openings here are bigger than the lands: about 14.5 wide, extending about 3 mil toward +x on both columns. Only the tinned area matches the copper. So for R3 the photo's mask expansion is not 0. This does not affect the lands.
- Pin 1: B.Notes has no red pin-1 mark at R3, and there is no silkscreen mark.
  - The drawn numbering puts 1 at bottom-left (558.7, 360.0), runs 1 to 4 up the left column and 5 to 8 down the right column, with opposite pairs 1-8 / 2-7 / 3-6 / 4-5. That matches the CAY10 isolated circuit and is mirror-consistent.
  - It cannot be checked against the photos. It is immaterial for an isolated array.
- At a 0.40 mm pitch, R3 is not the 0804 / 0.5 mm CAY10 in `datasheets/resistor-array`. The footprint name "ARRAY0404" does not fit a 1.2 mm pad span either. The lands match the photo regardless.
- Cosmetic: R3 has no B.Fab outline in the readback, while every other part has one.

## Missing / undrawn items in the area
- **No missing SMD lands.** The B.Notes designators in the area are exactly these 12 parts. Every exposed-copper opening on B.Mask in y 0..400 is either one of the 72 drawn lands or a via.
- Not lands, for information only:
  - No vias are drawn anywhere in this area yet.
  - Four vias at x about 125 (y about 84, 122, 157, 196) have an unusually large mask relief, about 31 dia around a 17 dia ring.
  - There are edge half-holes along x about 0 (y about 285-390) and x about 645 (y about 305-395). They have no copper on B.Cu, so they are not bottom lands. They belong to the outline/holes step.
