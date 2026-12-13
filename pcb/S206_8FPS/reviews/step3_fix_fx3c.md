# Step 3 fix fx3c: S206_half under the potting -- the user's S1b answer 2a and the user's screenshot (2026-12-02)

Brief: the orchestrator's `S_fx3_common.md` + `S_fx3c.md` (scratchpad; updated after the user's "screenshot is same as
xray, except on screenshot there is no components, but on xray there is cap and crystal oscillator"). Report as given by
the agent (saved by the orchestrator). Build `--work fx3c`; scripts `work\S206_half\fx3c\`.

All three fixes are done. The private build is clean: readback 0, no PROBLEM lines, DRC 1 / 0, the known H1 annular
ring.

1. **C11's value: done.** `decisions\parts\bottom.yaml` line 22: `value: "100n"` (was "unknown (under the potting)"),
   plus a "Step 3 fix (fx3c)" note line: the user's S1b answer 2a, as S304_half's C11, provisional. R1 (line 23)
   unchanged, `dnp`.
2. **The screenshot: registered and compared** (`work\S206_half\inputs\src\user_screenshot_under_epoxy_20261202.png`,
   read-only, 258 x 256 px).
   - Registration: mirrored into top view, an **affine** fit to 9 vias outside the potting (B.Cu `measure.py circle`
     against a sub-pixel ring fit on the screenshot): V4 (582.6, 58.1), V5 (617.5, 58.7), V6 (681.1, 137.2), V8 (39.0,
     486.4), V9 (86.3, 478.8), V10 (164.6, 478.6), V11 (157.2, 591.3), V12 (493.5, 496.5), V13 (482.5, 599.3); rms
     0.65 mil (max 0.95). A similarity leaves rms 2.75 (the photo ~1 % anisotropic, 1.2 deg shear). 3.867 / 3.830 mil
     per px (`work\S206_half\fx3c\fit.json`). The holes are poor features (light through a hole shifts with the
     viewing angle; H1's eyelet flange is off its hole on our unit too).
   - Under the potting the screenshot's three vias fall within 0.2-2.3 mil of our X-ray's barrels:

     | Via | Screenshot (mil) | X-ray (mil) |
     |---|---|---|
     | PV1 | (300.7, 124.7) | (300.5, 124) |
     | PV2 | (372.8, 145.7) | (370.5-371.4, 145.0-145.7) |
     | PV3 | (413.3, 59.6) | (413.7, 59.4) |

   - **X1's four lands sit where the drawing has them** (four separate bright lands, no can; 50 % crossings):

     | Land | Screenshot (mil) | Drawn (mil) |
     |---|---|---|
     | X1.1 | (330.2, 109.8) | (327.5, 108.3) |
     | X1.2 | (401.7, 108.4) | (398.5, 108.3) |
     | X1.3 | (400.9, 156.3) | (398.5, 155.3) |
     | X1.4 | (330.4, 156.2) | (327.5, 155.3) |

     A common +2.4..+3.2 x / +0.1..+1.5 y, under one pixel (~+2.4 / +0.6 after the via bias); spacing 71.0 x 47.2 vs
     the type's 71.0 x 47.0. Sizes not comparable at this resolution. Nothing moved.
   - C11 (doubtful on the screenshot's unit): one light bar 42 x 16 mil centred (374.3, 58.9), no dark gap, bright
     ends; two bare lands would show a ~5 px gap: it looks like a part body, undecidable at ~3.85 mil / px.
   - R1 not visible (the flex edge at y ~175; R1's lands y 191.5-210.5).
   - **Traces and vias under the potting, for step 4** (board mil; widths ~4-6 mil, an estimate):
     1. C11.1 -> X1.1: a diagonal (347.0, 71.8) -> (328.4, 94.8).
     2. C11.2 -> X1.2: a diagonal (388.8, 71.8) -> (399.9, 94.8).
     3. C11.2 -> via PV3 (413.3, 59.6): a short trace at y ~59, x 393.7-405.3; nothing else leaves PV3.
     4. X1.1 -> X1.4: vertical at x ~328.7, y 120.8-145.7.
     5. X1.4 -> via PV1 (300.7, 124.7): down to (302.3, 141.9), then right to X1.4's top-left (321.9, 145.7).
     6. X1.3 -> via PV2 (372.8, 145.7): a short trace at y ~146-147, x 381-394.
     7. PV2 runs on down through (370.3, 159.9) and (359.2, 174.4), under the flex, toward R1.1 (345.7, 201), as
        S304_half's reviewer read it (X1.3 -> via "3" -> R1).
     8. This fits an XO with pin 1 OE tied to pin 4 VDD, pin 2 GND (C11.2, PV3), pin 3 OUT (PV2); step 4 decides.
     Our X-ray faintly shows the two diagonals (1, 2) and the path toward R1.1 (7) too.
3. **X1 and C11 fitted on our unit: done.** Both stay fitted. X1 (line 21) gains the brief's line plus the screenshot
   numbers and the wiring; C11 (line 22) gains the brief's line, qualified ("shows the same lands bare" may not hold for
   C11 on that unit).
4. **README: done** (CRLF kept): an Inputs bullet for the screenshot; four Step-3 lines after fx3b's; the status row.

Build: `draw.py S206_half --work fx3c --drc`: 29 footprints, readback 0, no PROBLEM lines, DRC 1 / 0 (H1, known);
C11 reads "100n" in the .kicad_pcb.

Crops (`work\S206_half\views\fx3c\`): `pot_compare_shot_xray.png` (the warped screenshot beside the X-ray of the potting
area, 200 x 200 mil, drawn lands magenta, crosses at the other panel's vias: the main comparison),
`pot_shot_lands.png`, `pot_xray_lands.png`, `shot_whole_lands.png`, `pv1_xray.png`, helpers `full_BMaskParts.png`,
`tr_` / `bl_` / `br_BMaskParts.png`.

Open points (the agent's): C11 on the screenshot's unit looks fitted (contradicts "no components" for C11 only; our unit
unchanged); R1's note still calls its fitted state open; SENSORS.md still lists fx3c as open.

## The orchestrator (2026-12-02)
- C11 on the screenshot's unit: not routed. It does not change our unit (C11 fitted, the user's reading of the X-ray);
  the qualified note stays.
- R1's note: closed by the orchestrator (the user's 2a: not fitted, provisional).
- SENSORS.md updated (fx3c done).
- For step 4: the trace / via list above is the only copper evidence under the potting (the sanded photo still has the
  potting there); S206_half's via drafter and readers get this report.
