# Board A, step 2 review: outline and non-part holes (reviewer 1)

Scope: Edge.Cuts outline (drawn as 0..640 x 0..725 mil, four R80 corners) and H1 (PTH, drill 91, round pad 138.93 on all 6 copper layers, `*.Mask`, `remove_unused_layers no`, no net).
Method: my own measurements with measure.py / view.py, plus small scratch scripts that sample the photos through tools/fa.py (edge profiles along rays, circle and arc fits). I did not read the drafter's notes. My views are in `work/A/views/review2/`.

How precise the numbers are:
- Frame scale is right. The 0.8 mm BGA on F.Cu measures 31.50 mil per pitch in x and 31.53 mil in y.
- Between layers, registration is about +-2 mil at the board edges.
- Each photo also has its own distortion near the edges: about +-1.5 mil on In4 and up to +-3 mil on In1 (In1 is keystoned).

## 1. Outline

### 1a. Copper pull-back (plane or pour edge to the drawn edge), measured mid-side

| layer | left | right | top | bottom | pour W | pour H | H-W |
|---|---|---|---|---|---|---|---|
| In4 (plane) | 17.2 | 18.1 | 16.9 | 22.6 | 604.6 | 685.5 | 80.9 |
| In1 (plane, keystoned) | 16.7 | 18.4 | 13.5-22 | 18-26 | 604.9 | ~686 | ~81 |
| F.Cu | 14.5 | 15.6 | 16.2 | 18.7 | 609.9 | 690.1 | 80.2 |
| B.Cu | 15.3 | 15.9 | 14.1-15 | 15.0 | 608.9 | 695.6 | 86.7 |

The drawn outline has H-W = 85.

### 1b. Physical edges (threshold 50 against the black background)

- **Top and bottom edges** are straight (rms 0.05-0.4) and look intact.
  - Top edge: F.Mask 1.4, F.Cu 1.3, B.Cu 0.4, B.Mask -1.9, In4 -0.6, In3 2.3.
  - Physical height: F.Mask 725.6, B.Cu 725.7, B.Mask 725.7, In3 725.8, In4 724.1-724.6. F.Cu reads 720.7 (it is also keystoned).
- **The sides are bowed**, not straight.
  - Width at y 80-140 (near the top corners, least damaged): F.Mask 643.7-648.0, B.Mask 644.0-646.9, In4 646.4-649.4, F.Cu 641.7-644.6, In3 642.4-643.9, B.Cu 638.9-642.0.
  - Width at y 290-420: 653-656 (sanded tab nubs, see 3c).
  - Width at y 600-650: 635-645 (sanded).

### 1c. Verdicts

- **Height 725, top y=0, bottom y=725: OK** (+-2).
  - The physical height on four layers is 725.6 between straight, intact-looking edges.
  - The vertical centre of pours and physical edges is 361-364; the drawn centre is 362.5.
  - On F.Cu, In4 and In1 the bottom pull-back is 2-6 mil larger than the top one. I read this as pour asymmetry or registration, not as a reason to move the bottom edge, because the physical edge is at 725.6.
- **Width 640: DISAGREE** (moderate confidence).
  - Best estimate: W = 644.5 +-2, with the left edge at x = -2.8 (drawn 0) and the right edge at x = 641.7 (drawn 640). The pours are centred at x = 319.45 on F.Cu, In4 and B.Cu; the drawn centre is 320.
  - Reason (a): the three layers with clean pull-back (In4 and In1 planes, F.Cu) all give H-W = 80.2-81.4.
    - For H = 725 that means W = 643.6-644.8.
    - At that width the pull-back is the same on all four sides: 20.0 on In4 and In1, 17.4 on F.Cu.
    - With W = 640, the side pull-back on those layers is 2-2.5 mil smaller than the top/bottom pull-back.
  - Reason (b): near the top corners, F.Mask, B.Mask, F.Cu and In4 are 644-649 wide. Grinding cannot widen a board.
    - With a 640 outline, the fab would have had to route 2-4 mil oversize per side in x but about 0 in y (height is 725.6).
    - With a 644.5 outline, the whole picture fits one route offset of about +3 mil in x.
  - Reason (c): the mouse-bite rows (see 3c) are centred at x = -2.2 and x = 642.0, i.e. 644.2 apart. That puts them on the edges of a ~644 board, which is the usual placement.
  - Counter-evidence: the B.Cu pour (H-W = 86.7; side pull-back 15.6 against 14.5-15 at top and bottom) and B.Cu's own physical width near the top (639-642) both fit 640.
  - Please re-check with In4 and F.Cu before deciding.
- **Straight sides: OK.**
  - The design edges should be straight lines, and the drawn ones are.
  - The pour edges are straight to within 0.2-0.6 deg, which is photo distortion.
  - The physical bow and the chamfered bottom-right corner (In4, up to 5 inside the arc) are damage.
- **Corner radius 80: OK** (+-3).
  - Physical corners lie on average 79.4 from the drawn arc centres (6 layers x 4 corners, range 74-85). The diagonal-gap radii are 66-89, mean 78. Damage only makes the apparent radius larger.
  - The TL plane/pour arcs are clean on 5 layers, with r = 61.1-62.9. Adding the pull-back (17-20) gives R = 79-82.
  - The In4 TL arc centre is at (77.9, 79.0), which fits a left edge near -2 better than one at 0.
  - If the width changes, keep R80. R = 2.0 mm (78.7) cannot be told apart.
- **Metric fit: UNSURE.** The 0.8 mm BGA suggests a metric design, so 16.4 x 18.4 mm (645.7 x 724.4) would also be within the errors.

## 2. Mounting hole H1

- **Centre: OK** (difference <= 1.1).
  - Copper pad centres: F.Cu (94.2, 480.9), B.Cu (93.8, 481.4), In2 (94.9, 480.3), In3 (94.3, 480.8). Mean (94.3, 480.85).
  - Drill centres: F.Cu (95.3, 479.9), B.Cu (94.4, 481.1), F.Mask (95.0, 480.5), B.Mask (94.4, 481.5).
  - The drawn centre (95, 480) equals the F.Cu drill centre, which is 1.4 off its own pad (drill wander). (94.3, 480.9) is the better design value.
- **Drill 91: OK.**
  - Outer surfaces: F.Cu 90.7-91.3, F.Mask 90.5, B.Mask 90.3. In1 reads 90.8.
  - B.Cu, In2 and In3 read 92-93.4 because the hole edges are chipped there.
  - The hole is plated: the barrel is visible, and there is copper around it on 5 layers.
- **F.Cu pad 138.9: OK.** Measured 138.8-139.4 at thresholds 130 and 160 (rms 0.4).
- **B.Cu pad: DISAGREE** (minor, 2 mil).
  - B.Cu measures 140.8-141.2. In2 is 140.4 and In3 141.2; the mask openings are 139.5 (F) and 140.2 (B).
  - Suggest 140-141 on B.Cu, or 140 on every layer if one size is wanted.
- **Inner layers: DISAGREE.** The drawing has a 139 pad on all four inner layers. The photos show:
  - In1: a 106 pad (7.5 ring) with a thermal relief to the In1 plane: gap about 8 (relief outer diameter about 122), 4 spokes about 12 wide at 45/135/225/315 deg.
  - In4: no pad. The plane is cleared to a diameter of about 114 (about 11.5 clearance around the hole), so H1 is not connected on In4.
  - In2: about a 140 pad. In3: about a 141 pad.
- **Net: UNSURE** (for a later step). H1 is connected, not netless:
  - Thermal spokes about 7-8 wide: one at 0 deg on F.Cu; at 0 deg and 270 deg (up) on B.Cu and In2; at 270 deg on In3.
  - The 4 x 45 deg relief on In1.
  - It belongs to the In1 plane's net, probably GND.

## 3. Missing items and edge features

- **Other holes: OK, nothing missing.**
  - I scanned for dark round blobs of 12-200 mil on F.Cu, B.Cu, In1, In4, F.Mask and B.Mask, and checked the full-board views.
  - Apart from H1 there are only vias and part pads (for example, the oval through-hole connector pads at x 540-600, y 380-700).
  - No tooling holes, NPTH, slots or internal cut-outs.
- **Castellations or edge plating: OK, none.** Copper is pulled back at least 12 mil from the edge on every layer (the smallest is the In3 top pour, 12.6-13).
- **Small holes in rows at the left and right edges: these are mouse bites. Not part of the board design.**
  - What they are: breakaway-tab perforations, NPTH. No copper ring on any layer, and the plane/pour pull-back next to them is unchanged. The white halos in the mask photos are what you get when a hole is drilled through solder mask.
  - Layout: 7 holes per side at y = 279, 306.5, 334, 361.4, 388.7, 416.5, 444.
    - Pitch 27.5 (0.70 mm).
    - The rows are centred at y 361.6, which is the board's mid-height.
  - Size and position (measured on B.Mask): diameter 18-19 (about 0.47-0.5 mm). Centres at x = -2.2 and 642.0, on the edge line, so only the inner halves remain.
  - They explain the barrel-shaped physical sides: the tab nubs were sanded down, leaving +5-8 at y 290-420.
  - Recommendation:
    - Do not add them to this board's Edge.Cuts or as holes.
    - Do not let the bulge widen the outline.
    - If the panel matters, record them as a note on a user layer (tab positions y 270-455 on both sides).
- **Top and bottom edges: OK.** They are straight with no bites (routed edges). There is a dark wedge in the laminate band on B.Cu at x 176-199, y 8-15; it is a mark, not a notch.
- **Note for the zone step: UNSURE.**
  - The edge pull-back looks layer-specific: In1/In4 planes about 20 (about 17.5 if the width stays 640), F.Cu about 17, B.Cu about 15.
  - It is not one global value, so the zone outlines or clearances need to reproduce that.
