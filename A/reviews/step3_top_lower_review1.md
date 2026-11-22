# Step 3 review: top side, y 380 to 725 (independent review 1)

Scope: L7, C13, L6, L3, L2, R2, J1, L1, L4, J2, R24, C1, L8 (H1 skipped). I also checked C20, because its centre is at y = 383.
Method: I measured the copper photo (F.Cu) and used the mask photo (F.Mask) as a cross-check. The tools were `measure.py edges/width` plus two read-only helpers in the scratchpad: per-side profile scans of each drawn pad, and radial outline comparison for J1.
Views are in `work/A/views/review3b/`. All numbers are in mil. "Copper" means the 50 % edge on F.Cu.

Note on the mask photo: compared with the copper photo, it is offset locally by up to about 2 mil.
- Near R24, C1 and L8 the offset is +2.0 to +2.5 in y and about -0.7 in x.
- Near L3, J2 and the 0402s it is +0.5 to +1.8 in y.

So I took positions from the copper photo. Mask openings are larger than the copper by about 1 mil per side at J2's contacts and by 0.5 to 1.5 at L2. Elsewhere the mask openings and the copper agree to within about 0.5.

## Per part

- **L7: OK.** Copper L7.1 is 191.1..209.4 x 421.4..440.1 (centre 200.25, 430.8). L7.2 is 230.4..248.7 x 421.4..440.0 (centre 239.55, 430.7). The drawn pads are 19 x 19 at 200.41 / 239.79, y 430.8. The lands measure about 18.3 x 18.7, a rectangle with about 2 mil etch rounding. The owner's red dot at (167, 413) sits beside the "L7" label, at L7's left end. It is consistent with L7.1 being the left pad (no polarity matters).
- **C13: OK.** C13.2 copper is 230.4..248.4 x 460.6..479.2 (centre 239.4, 469.9). C13.1 has its right side at 209.7 and its bottom at 478.2; its other sides are joined to traces. Drawn: 200.51 / 239.89, y 469.5. All differences are 0.5 or less.
- **L6: OK.** L6.1 copper is 191.0..209.5, top 497.4 (centre x 200.25). L6.2 is 230.4..248.3 x 497.5..515.9 (centre 239.35, 506.7). Drawn: 200.31 / 239.69, y 506.6. The right edges are about 0.9 inside the drawn edges; the centres are within 0.35.
- **R2: OK.** R2.1 copper is 489.8..508.4 x 446.9..465.8 (centre 499.1, 456.35). R2.2 is 489.35..508.1 x 486.0..504.5 (centre 498.7, 495.25). Drawn: (498.9, 456.21 / 495.58). Differences are 0.35 or less.
- **R24: OK.** R24.1 copper is 144.4..162.35 x 554.7..573.1 (centre 153.4, 563.9; drawn 563.41, so +0.5). R24.2 is 144.4..162.1 x 593.6..611.9 (centre 153.25, 602.75; drawn 602.79).
- **C1: OK.** C1.1 copper is 144.3..162.3, bottom 658.1 (drawn 658.31). C1.2 has its left side at 144.1 and spans 679.0..697.6 (centre y 688.3; drawn 688.19).
- **L1: OK.** L1.1 copper is 184.2..218.3 x 545.2..575.4. L1.2 is 184.0..218.2 x 599.3..629.8. So the lands are 34.1 x 30.3 at (201.25, 560.3) and (201.1, 614.55). Drawn: 34 x 30.5 at (201.35, 560.25 / 614.75). Rectangles.
- **L4: OK.** L4.1 copper is 413.0..447.0 x 546.3..576.7. L4.2 is 412.8..447.0 x 601.2..631.4. Drawn: 34 x 30.5 at (429.95, 561.65 / 616.15). Differences are 0.3 or less.
- **L8: OK.** L8.1 copper is 56.0..109.5 x 581.8..626.9 (53.5 x 45.1). L8.2 is 55.8..109.4 x 643.8..689.7 (53.6 x 45.9). Drawn: 54 x 45.5 at (82.5, 604.15 / 666.65). The left edges are about 0.5 inside the drawn edges; nothing above 0.6.
- **J2: OK.** It has 5 contacts plus 2 side lands, at rotation 0.
  - Contacts are 10.7 to 10.9 wide (drawn 10.8). Their centres are 278.8 / 298.25 / 317.85 / 337.65 / 357.2 (drawn 278.63 / 298.31 / 318.00 / 337.69 / 357.37).
  - The inner (bottom) ends are at 599.4 to 600.0 (drawn 599.7). The outer (top) ends are visible only on J2.4 and J2.5, at 566.4 to 566.5 (drawn 565.7, so +0.8). The other contacts' outer ends run into traces.
  - Side lands: the left one is 240.0..259.1 x 610.5..648.5 (19.1 x 38.0, centre y 629.5). The right one is 376.7..395.8 x 611.6..649.7 (19.1 x 38.1, centre y 630.65). Both are drawn at y 630.0, so they are off by -0.5 and +0.65.
  - Pin 1: there is no owner mark. The Amphenol 59453 drawing (sheet 5, "Recommended PCB layout, component side") puts No. 1 at the left when the fixing tabs are below the contacts. That is the orientation on this board, so J2.1 at x 278.6 is correct.
  - The board's lands are not the datasheet's (contacts 0.3 x 1.4 mm, tabs 0.52 x 1.0 mm, C = 4.0 mm). The board measures contacts of 10.8 x 33.5 and tabs of 19.1 x 38.0, 155.8 apart overall. The drawing follows the board, which is correct.
- **J1: OK.** It has 10 lands, in 2 columns of 5 at 50 pitch.
  - A radial fit of 24 rays per land, starting outside the via hole, gives these copper results:
    - Centre shifts are 0.45 or less on every land except J1.2, at +0.35 x and +0.36 y.
    - Size differences ("grow") are -0.3 to +0.1 per side.
    - The rms is 0.2 to 0.5. The exceptions are J1.6 and J1.8, where the thermal spokes leave fewer usable rays: the rms is 0.6 to 0.7 and the grow +0.4 to +0.6.
  - J1.2 to J1.10 are ovals (stadiums, 18.5 x 25.9) and match.
  - J1.1 is a rounded rectangle: copper 535.0..554.6 x 373.65..400.4 (19.6 x 26.75; drawn 19.5 x 26.5). Its corners look more rounded than drawn: the radius is about 6 to 7 against 4 drawn, a difference of at most 1.2 at the corners. That is minor.
  - Numbering is 1 top-left, 2 top-right, 3 row-2 left ... 10 bottom-right, as the owner described. The owner's red dot at (548, 357), just above J1.1, agrees.
- **L2: OK (minor note).** It has 8 lands at rotation 90.
  - Copper widths are 8.5 to 8.8 (drawn 9.0). The x centres are 375.0 / 394.8 / 414.5 / 434.1 on top and 375.05 / 394.7 / 414.6 / 434.1 on the bottom (drawn 375.07 / 394.76 / 414.44 / 434.13).
  - Bottom row: 468.1..488.6 (drawn 468.35..488.35).
  - Top row: inner edges at 445.4 (drawn 445.05). The outer (top) edges measure 423.9 ± 0.2 on the corners away from the trace joints, against 425.05 drawn. So the top-row lands look about 1.1 longer at their outer end (about 21.5 long against 20). This is borderline; please check.
  - Numbering: there is no owner mark and no numbering in the BK20104 datasheet. The drawn numbering (1 bottom-left, counter-clockwise, so pairs 1-8 ... 4-5 face each other across the part) is a reasonable convention.
- **L3 (ST ECMF02-4CMX8): DISAGREE, shape and width.** Position, count, pitch and pin 1 are right.
  - 8 lands at 19.69 pitch. The x centres measure 278.7-278.8 / 298.1-298.65 / 317.9-318.05 / 337.65-337.8 (drawn 278.97 / 298.66 / 318.34 / 338.03), so they are 0.2 to 0.4 to the left.
  - Ends:
    - Top row: outer end 435.1 to 436.0 on the mask (drawn 436.1); inner end 459.6 to 460.8 on copper (drawn 460.5).
    - Bottom row: inner end 477.3 to 477.9 on copper (drawn 478.5, so -0.9); outer end 501.9 to 502.5 on the mask (drawn 502.9).
  - (a) **Width.** Over the middle of each land, the copper width is about 6.6 to 8.9, mostly 7 to 7.5. The mask gives 6.3 to 9.6, mostly about 7.5. Drawn: 9.0. For comparison, L2's lands are drawn at the same 9.0 and measure 8.7 with the same method. The datasheet land is 0.20 mm (7.9). I suggest about 8.
  - (b) **Corner lands are L-shaped, not rectangles** (datasheet Fig. 21 shows L-shaped corner lands). At the inner end of each corner land there is a tab that sticks outward, away from the part centre:
    - L3.8: left edge 272.2 to 272.4 against 275.0 to 275.4 above, over y 455.3..460. The tab is about 3 out and 5 tall.
    - L3.5: right edge 343.8 to 344.4 against 341.2, over y 454.8..460.0.
    - L3.4: right edge 344 to 345 against 341.3, over y 477.4..483. It is separated by a notch from the trace that leaves at y 485 to 490.
    - L3.1: left edge 273.3 to 273.6 against 275.4, over y 478..482. This tab is small, about 2 out.
  - The board's tabs are smaller than the datasheet's 0.2 x 0.2 mm foot. They are seen on both F.Cu and F.Mask; the views are `L3_left_*` and `L3_right_F.Cu`.
  - There is no centre land. Pin 1 is bottom-left (L3.1). The owner's red "1" dot and a white silkscreen dot at (268, 491) are both beside L3.1.
  - The ST pinout (p.1, dot = pin 1: VBUS, D-, D+, ID down one side, then GND, D+, D-, GND) numbered counter-clockwise matches the drawn order: 1 to 4 run left to right on the bottom row, and 5 to 8 run right to left on the top row. It also matches the flow-through routing: 2 and 7, and 3 and 6, face each other and leave down and up respectively.
- **C20 (extra, top edge of area): OK.** C20.2 copper is 113.8..132.2 x 374.1..392.4 (centre 123.0, 383.2). C20.1 has its right side at 92.8 and spans 374.2..392.7. Drawn: (83.61 / 122.99, 383.2).

Shape: every drawn rectangular land matches a rectangle on the photo with ordinary etch rounding (radius about 2), except for the J1.1 corners and the L3 corner lands noted above.

## Missing items

None found. Everything else on F.Cu and F.Mask in y 380..725 is one of these:
- Ordinary vias, including the pour vias with thermal spokes at (507, 632), (569, 640), (506, 672) and (570, 672).
- Thermal spokes.
- Silkscreen. The white blobs on F.Mask at (240..266, 565..588) left of J2, (52, 618), (95..140, 560..575), (125..140, 650), the "PCB..." text at the bottom right, and the line at y about 398 all cover laminate on F.Cu, so they are silkscreen and not lands.
