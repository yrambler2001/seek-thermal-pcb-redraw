# Step 3 review: board A, bottom side, y 380-725 (review 1)

**Method.** I measured on B.Cu and B.Mask with `measure.py` (`rect --hint`, `edgeline` side fits, `edges`, `circle`). For lands that sit in a pour, I used the `--ch h` hue boundary between tinned and bare copper (tin about 81, bare copper about 30). I also used zoomed `view.py --labels` crops. Pin 1 and designators come from B.Notes. Datasheets used: LP5907 p.3 and p.49-51, TPS62590 p.3 and p.24-26, DF40 catalog p.9. All numbers are in mil, and Δ means measured minus drawn. Images are in `work/A/views/review3d/`.

**Two photo effects that matter for the numbers below:**
- **B.Mask is shifted against B.Cu.** Around x 50-160 the mask photo sits about 1-2.4 mil higher (-y) than B.Cu. For example, the lower U4 pins measure T/B 664.5/690.2 on the mask but 666.8/692.7 on copper. I therefore used B.Cu for positions wherever a copper edge is visible.
- **The real mask openings are larger than the copper on the top and right sides.** Both photos show a 2-4 mil band of dark, speckled laminate on those sides (for example R19, U4 pins, J3). Where a land joins copper on such a side, the exposed (tinned) area therefore reaches past the copper land. This affects the C23 tops and the outer ends of J3.24/22/20/18/4.

## Per part

- **R4: OK.**
  - R4.1 measures L460.4 R479.9 T445.8 B465.5, giving (470.2, 455.6) and a size of 19.5 x 19.6.
  - R4.2 measures (470.0, 495.3), size 19.7 x 20.0. The mask photo agrees within 0.5.
  - Drawn: (470.1, 455.71 / 495.08). Every Δ is 0.3 or less.
  - Two lands, rotation -90.
- **R19: OK.**
  - The copper tops sit against laminate. The bottoms are joined to the trace that runs down to C23, so I took them at the land corners.
  - R19.1: L190.6 R209.9-210.1 T460.3-460.7 B about 480.0, giving (200.3, 470.3), size 19.3 x 19.6.
  - R19.2: L229.7 R249.0-249.2 T460.4 B about 480.5, giving (239.4, 470.5).
  - Drawn: (200.16 / 239.54, 470.10). Every Δ is 0.4 or less.
- **C23: DISAGREE (y position and height of both lands).**
  - **Bottom edge** (copper against laminate, fitted across the full width on B.Cu): C23.1 517.9, C23.2 517.0-517.3. The mask openings agree: 516.5 / 517.3. The drawing has 514.5, so the bottom is about 3 mil short.
  - **Top edge:** the top is joined to the R19 trace in the middle. Laminate at the corners puts the copper top at about 497.0-497.5. The exposed (tinned) area starts higher, at 494.9-496.0 on B.Mask and 495.3 on B.Cu.
  - **x is fine:** C23.1 L190.5-190.7 R209.6-209.9; C23.2 L229.6 R248.8-249.1.
  - **Suggested fix:** draw both copper lands about 19.3 x 20.4, centred at (200.2, 507.4) and (239.3, 507.2). The drawing has 19 x 19 at y 505.0, so the centre is about 2.3 mil too high. If you prefer the exposed-area extent instead, it is y 495.3-517.6 (centre 506.4, about 22.3 tall). Either way the bottom edge belongs at about 517.6.
- **R1: OK.**
  - R1.1 on copper: (151.6, 565.5), size 19.7 x 19.7.
  - R1.2 on copper: (151.85, 604.6), size 19.9 x 19.3.
  - Drawn: (151.7, 565.41 / 604.79). The mask photo reads about 1 mil higher, which is the registration shift.
- **L27: OK.** x is about +0.4 to +0.7.
  - L27.1 on copper: L140.9 R161.0 T642.4 B662.1, giving (151.0, 652.2). The mask gives (151.2, 651.3).
  - L27.2 on copper: L141.5 R160.0 T681.9 B701.3, giving (150.75, 691.6).
  - Drawn: x 150.4, y 652.21 / 691.59.
- **C2: OK.** x is about -0.5 to -0.8, and the lands measure about 20.4 tall against 19 drawn.
  - C2.1 on copper: L478.6 R498.1 T630.5 B650.9, giving (488.35, 640.7), size 19.6 x 20.4.
  - C2.2 on copper: L478.4 R497.75 T669.6 B690.2, giving (488.1, 679.9), size 19.4 x 20.6.
  - Drawn: (488.9, 640.31 / 679.68).
  - Below C2.2 there is an irregular exposed, tinned neck (x 484-493, y 690-697) running into the pour. It looks like mask damage near the board edge, not a land.
- **C14: OK.**
  - C14.1 on copper: L580.6 R599.4 T626.1 B645.9, giving (590.0, 636.0).
  - C14.2 on copper: L580.85 R600.0 T665.9 B685.0, giving (590.4, 675.5).
  - Drawn: (590.0, 636.31 / 675.69).
- **TP7: OK.** A round land. The B.Cu circle fit gives centre (36.03, 558.50), diameter 19.27 (58 of 66 rays); the mask gives diameter 18.9. Drawn: (35.95, 558.50), diameter 18.94.
- **U1 (LP5907 DQN): OK.**
  - **Corner lands:** four lands, each with its inner corner chamfered, plus a centre pad rotated 45°. Part rotation is 0.
    - Edges on copper / mask: U1.1 L521.8/522.4 R533.8/533.4 T626.7/627.1 B644.1/643.9; U1.2 L547.6 R559.7 T627.0; U1.3 L547.3 R559.9 T665.8 B682.9; U1.4 L521.5 R534.1 T664.3-665.4 B682.9.
    - All are within 0.6 of the drawn 12.5 x 17.5.
  - **Chamfers**, measured along the diagonal:

    | Land | Line | Measured | Drawn |
    |---|---|---|---|
    | U1.1 | x+y | 1171.98-1172.22 | 1172.05 |
    | U1.3 | x+y | 1218.8-1219.1 | 1218.65 |
    | U1.4 | y-x | 137.3-137.6 | 137.45 |
    | U1.2 (mask) | y-x | 90.7-92.6 | 90.85 |

    So every chamfer is within about 0.5.
  - **Centre pad:** the distances from (540.6, 654.75) to its four sides are:
    - SE 11.0, SW 11.1, NW 11.0-11.2.
    - NE 11.7-12.0 on copper, where the GND bridge touches it, and 11.3 on the mask.

    That gives a side of about 22.1-22.5 against 22.0 drawn.
  - **Minor:** the centre pad's corners are rounded. Its vertices reach 14.0 from the centre instead of 15.56, which means a corner radius of about 3.5. The drawing has sharp corners.
  - **Pin numbering:** the datasheet's DQN *bottom view* has 1 OUT top-left, 2 GND top-right, 3 EN bottom-right, 4 IN bottom-left, and 5 the thermal pad. A bottom-mounted part seen in top view shows exactly that bottom view, so the drawn 1 TL, 2 TR, 3 BR, 4 BL is correct.
    - The owner's red dot and "1" are at U1.1, and B.Mask has a silkscreen dot at (517, 623).
    - B.Cu shows a copper bridge, under the mask, from U1.2 to the centre pad. That fits pin 2 = GND tied to the thermal pad.
- **U4 (TPS62590 DRV): DISAGREE on pad 7 (the exposed pad); pins 1-6 OK.**
  - **Pins 1-6:** all six copper edges are within 0.5 of the drawing (11.5 x 26.5, pitch 25.59, rows at y 596.9 / 679.9). Examples:
    - U4.1: L50.6 R62.1 T583.4 B610.2
    - U4.4: L101.7 R112.6 T666.7 B692.7
    - U4.6: L50.2 R61.8 T666.9 B693.0
  - **Pad 7 measurement:** the pad sits inside a pour (bare copper all round), so only its tinned area, which is the mask opening, can be measured.
    - B.Cu hue boundary: L55.6-55.9, R109.7-109.9, T621.9-622.9 (average 622.5), B652.5-652.9.
    - B.Mask: L56.0-56.3, R109.6-109.8. Its T/B read 621.3/650.6, about 2 mil high, the same shift as the pins.
  - **Pad 7 size and position:** it measures **53.8 x 30.2 centred at (82.9, 637.5)**. The drawing has 56 x 31 at (81.8, 638.4): the left edge is 2.0-2.2 mil too far left and the bottom edge 1.3 mil too low.
  - **Pad 7 chamfer:** its pin-1 (top-left) corner is **chamfered at 45°**.
    - Copper edge points: (57, 630.0), (58, 629.0), (60, 627.0), (62, 624.6), (63.2, 623.0). They fit the line x+y ≈ 686.5 (686.0 on the mask).
    - Each leg is about 8 mil, running from (56, 630.5) to (64, 622.5).
    - The drawing is a plain rectangle.
  - **Pin numbering:** the datasheet top view has 1 SW, 2 MODE, 3 FB on one side and 4 EN, 5 VIN, 6 GND on the other, running counter-clockwise. A bottom-mounted part appears mirrored in our view, so the order should run clockwise.
    - The drawing goes 1 (56, 597) → 3 (107, 597) → 4 (107, 680) → 6 (56, 680), which is clockwise. Correct.
    - Pin 1 is at the owner's mark (red mark at (48, 578), "1" on U4.1) and next to the pad-7 chamfer.
    - Copper connections agree: U4.6 joins the pour around pad 7 (GND), and U4.4 and U4.5 are joined by copper (EN tied to VIN).
- **J3 (DF40C-24DS): OK.**
  - **Lands:** 24 lands in 2 rows of 12, rotation 180. The measured pitch is 15.71-15.72 (0.399 mm). Widths are 7.6-8.6, against 8.2 drawn.
  - **x centres:**
    - Even row (y 579.3): +0.0 to +0.5 from the drawing.
    - Odd row (y 695.7): -0.2 to -0.6 on copper (-0.3 to -1.2 on the mask).

    The two rows are offset about 0.7 from each other. This is minor.
  - **Land ends:**
    - The outer ends measure 565.0-565.3 (even row, lands not joined at that end) and 709.7-710.6 (odd row). Drawn: 565.1 / 709.9.
    - The inner ends measure 592.0-593.4 (even) and about 682.0-683.5 (odd, taken at the land corners). Drawn: 593.5 / 681.5.
    - So the inner gap is about 89.5 against 88.0 drawn: the drawn lands run up to about 1 mil long at their inner ends. Minor.
    - The land corners are rounded by about 2.
  - **J3.24/22/20/18 and J3.4:** copper continues past their outer end. J3.24/22/20/18 join wide copper there, and J3.4 joins a via trace. Their exposed area runs on to y about 561-562; for J3.4 it is a neck about 7 wide reaching about 557. This is the mask-opening effect described above. The copper lands themselves look uniform, so I see no land change.
  - **Numbering:** the owner's "1" at (405, 700) is next to J3.1 (403.9, 695.7). The odd pins are on the lower row with 2 opposite 1, as specified.
    - Hirose gives no numbering and says "no polarity".
    - DF40C has no retention tabs, so there are no extra lands.
  - **Hirose comparison:** on the board the lands span 145.0 outer and 89.5 inner (3.68 / 2.27 mm). Hirose recommends 3.78 / 2.38 mm. The board does not follow the recommendation, and the drawing correctly follows the board.

## Missing items

None found. I scanned the whole area for exposed white openings on B.Mask (brightness above 215) and for tinned copper on B.Cu. Apart from the drawn lands, every blob is one of these:
- **Silkscreen:** R4, R19, C23, R1, L27, TP7, U4 and U1 text; the U1 pin-1 dot at (517, 623); a mark at (425, 703).
- **Mask damage and residue:** along the bottom edge (y 695-720); a spot at (39, 688), which has bare copper under it on B.Cu; the C2.2 neck and the J3 outer-end extensions described above.
- **Vias:** the four large tented vias at y 500, x 365-445; thermal-relief vias such as the one at (595, 536); and holes of about 4-6 mil at every J1 position. J1 is a top-side part and I did not review it.

Not reviewed: H1 (excluded), and R22.2 / C19.2, which belong to parts centred above y 380.
