# Board D step 7b, bottom side: drafter d7b's report (2026-11-25; saved by the orchestrator)

Three decision files and two footprint marks written. Private build (`tools\draw.py D --work d7b`): no PROBLEM line
for these files, `readback check: 0 differences`.

## Files and entry counts

- `labels/bottom.yaml`: 28 entries, all printed, none hidden: the 27 bottom parts plus P1 (on B.SilkS, mirrored).
  - Size and stroke: the class (h 21.75, t 5.4). The narrow texts R19, C23 and P1 get KiCad's maximum stroke (25 % of
    the width), 4.8-5.4. R9 is h 13.1, t 3.27, from its measured ink height 16.8.
  - Rotation: R25 and R7 rot 90 (read downward), U4 and FB3 rot 270 (read upward), the rest rot 0; directions read
    on the pcb4 back photo and checked with the overlay.
  - Fit: each text's position and width from the build's readback: every drawn text is centred on the printed one
    within 0.02 and 0.5 shorter than the print (ink spread).
- `graphics/mask_bottom.yaml`: GMB01-GMB14 (P1's row-A finger openings).
- `graphics/fab_bottom.yaml`: GFB01-GFB06 on B.Fab.
- `WLCSP4.yaml` (U6): the body box, a rect of line width 5.4, corners from 9 cuts per side; after the silk correction
  its centre is (114.65, 376.20) against U6 at (114.66, 376.15).
- `WSON8_6x5_P1.27.yaml` (U5): the pin-1 dot, filled, r 5.45 (printed ink ~11.4 across).

## Finger openings (`edges --ch s --thr 110`, design = photo + (0.57, 0.21))

- **A2-A11:** the seven fingers without a wide trace have their opening tops at 887.21-887.52: one shared top at 887.60.
  All ten bottoms read 943.26-944.06: one shared bottom at 943.78. x extent = each pad's own opening; bottom corners
  rounded r 2.6 (square ones left small slivers).
- **A4, A9 (VBUS) and A5 (CC):** openings stop at 888.9-889.4, inside each pad's own opening: only the bottom extension.
- **S1 and S2:** opening tops 875.29 / 875.35; no mask edge between the board's side edge and the pad at any height:
  both openings run out over the tongue's sides and past the tip.
- **A1 and A12:** past the tip they run out at measured widths 205.07-218.02 and 421.37-434.66; the webs kept.
- Openings drawn 6 mil beyond the side edges and 4 mil beyond the tip.

## Fab marks (B.Fab, mirrored)

Texts "2433" (h 45.05, t 5.5), "XY-M4" (28.82, 5.5) and "94V-0" (27.74, 5.1), each fitted to its printed box; the filled
triangle (sides fitted on 15 / 16 edge points, rms 0.4-0.5), the dot (d 10.13 -> r 4.82), the UL logo as one traced
outline with its slit and leg notch.

## Doubtful places

- **C3** (522-567, 100-130): worn; its right edge hidden by VU012's rim and a trace's shine: +-1.5.
- **U6 text:** its feet merge with the box's top line (y 350-356): bottom estimated from the other texts' ink height.
- **U4** (11-45, 608-658): the U prints only ~22 tall, the 4 ~34; aligned on their shared letter bottoms at x ~11, so
  the U is drawn ~5 too tall and the 4 ~6.5 too short.
- **FB3:** the F's stem ends at y 699.8 (the survey's 705 included VL068).
- **P1, R1, U1:** KiCad's "1" has a foot the printed one lacks; with the length rule the drawn stem sits 5-7 right of the
  printed stem; fitting the stem instead made the strings 5-8 longer than the print, so the length rule was kept.
- **R25 and U4:** letter edges at x ~10.8-11 touch the shine line along the pour edge.
- **U5:** the U prints ~31 tall, the 5 ~28.
- **Fingers:** A1 / A12 / A4 / A5 / A9's pad-level openings are 0.3-0.7 taller than the photo (the decided pad-level
  expansion, left); a 2-mil sliver on A1's and A8's left sides existed before these entries.
- **Fab marks:** the UL logo's small hole (d ~2.8 at (607.5, 589.9)) not drawn; the triangle's tip cut flat at 562.25.

## maskcheck, whole bottom side

| | WHITE | OPEN+ | SILK+ |
|---|---|---|---|
| before | 57,773 mil^2 (1,181 blobs) | 919 (103) | 0 |
| after | 39,612 (1,339) | 985 (113) | 3,142 (167) |

- ~7,840 mil^2 of the remaining WHITE is the fab marks (B.Fab, not printed: maskcheck cannot match them by design); the
  rest is shine along trace edges and ink spread.
- Per text 60-400 mil^2 WHITE remains (the original's bolder strokes); SILK+ 24-234 mil^2 per text, from the font's
  different letter shapes, not a misplaced text.
- Finger area: SILK+ 0, OPEN+ 166 mil^2 (thin side and corner slivers).

Crops: `work/D/views/d7b/` (`ck*.png`, `ov_*.png`, `mc_after.png`).
