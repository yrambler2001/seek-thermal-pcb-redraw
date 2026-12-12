# Step 3 review, S206_half: reviewer rv3s206h (2026-12-02)

Brief: the orchestrator's `S_rv3_common.md` + `S_rv3s206h.md` (scratchpad) + a follow-up (R3's land length); drafter
p3s206h (`--work p3s206h`). Report as given by the agent (saved by the orchestrator). Scratch scripts and crops
`work\S206_half\views\rv3s206h\` (`<V>`). Measured with `measure.py rect` on every drawn land, plus `edges` / `circle`
cuts, on B.Cu, F.Cu, B.Mask, B.Mask@Parts and XRay; "noise" = within ~0.5 on clean edges.

Two errors and three doubtful points; everything else matches the photos. R3's lands are drawn too long (L17.9 fits it
much better than L21.1); R1 is drawn unfitted (dnp) but has paste.

## Findings

| # | Severity | Place | Measured | Drawn | Suggestion | Crop |
|---|---|---|---|---|---|---|
| 1 | **wrong** | R3, the 100r array (493.1, 293.45), B.Cu | copper lands: left column x 463.2 -> 481.8, right 504.4 -> 522.4: ~18.3 long at a 40.9 pitch (gap 22.6, span 59.2); the copper beyond the outer ends is the trace taper | L21.1: 461.25 -> 482.35 and 503.85 -> 524.95; outer ends overshoot by 1.9-2.5 | R2's L17.9 (within <= 1.3 at every end, vs 2-2.5 for L21.1); exact: 18.3 long at 40.9 | `<V>\F1_R3_land_length.png` |
| 2 | **wrong** (minor) | R1 (365.39, 201.0), B.Cu | - | dnp, both pads with B.Paste | no paste on the unfitted site | `<V>\F2_R1_dnp_paste.png` |
| 3 | doubtful | R1 fitted or empty | under the potting, no photo shows it; on the X-ray two separate blobs, the same for a fitted resistor or empty lands | dnp | keep dnp (S304_half has these lands empty); an assumption | `<V>\F2_R1_dnp_paste.png` |
| 4 | doubtful | X1 pin 1 | no marking on any photo; the X-ray cannot tell | rot 0, pin 1 top-left (327.5, 108.3) | from the nets in step 4 | `<V>\F3_X1_pin1.png` |
| 5 | doubtful | names X1, C11 | no printed designator near the potting; "R1" printed below it at ~(360, 278) | X1, C11 | names by role: provisional (U5, the die, too) | - |

R3 (the follow-up): cuts 2 mil inside each land's long edges, away from the tapers: outer ends R3.4 463.4, R3.1 463.1,
R3.5 522.5 / 522.3, R3.6 522.3; inner ends 481.2-482.2 and 503.9-505.3: ~18.3 long, as S206_full's reviewer found
(18.3-18.7). R2 (L17.9) measures 16.4-17.5 long at a 39.25 pitch: R3's lands ~1 longer and ~0.8 further apart per side;
L17.9 still fits R3 within ~1.

## Checked and right
- **0402s** (C1-C10, C13, R5-R7): every free edge within noise; free instances R6.1 19.05 x 19.10, R7.1 18.89 x 19.23.
  Spot 5: C2's y within 0.3 (top edges 0.6-1.4 lower than drawn, bottom edges match); C6's x: pad 1's right edge 115.2
  vs 115.2, pad 2's left edge 135.5 vs 135.6; R5's x ~+0.4 (noise limit; left edges 636.1 / 636.4, right 654.6 /
  655.3).
- **Values**: all 17 red labels on IMG_9517 match. The left column top to bottom: C1 2u2, C2 1n, C5 1n, C4 2u2, C7 1n,
  C6 2u2; C9 1n, C10 2u2 (labels beside them, colours agree). Body colours on B.Mask@Parts split cleanly: every 2u2
  darker and cooler (red 146-163, red - blue -7..-26), every 1n red 194-198, red - blue +2..+9. Each cap pair (C1/C2,
  C5/C4, C7/C6, C9/C10) is one 2u2 beside one 1n on the copper.
- **Designators**: the column's silk C1, C2, C5 (?), C4, C7, C6 (the "5" half hidden by a via, `<V>\silk_compare.png`;
  every other number taken: ok). C8's silk beside C8, half under the via at (641, 42); C3, R5, U2, R1, TP1 match.
- **U2 (LP5907)**: lands clockwise in the bottom view as the datasheet; pin 1 OUT joins C8.1 and a via; pin 2 GND joins
  C8.2, the GND pour and the exposed pad (the diamond fits); pin 3 EN joins R5.2 and a via (R5.1 on GND); pin 4 IN by a
  loop trace to C3.2 and the via at (681, 137). High confidence. The lower lands' outer ends ~1 inside the drawn ends:
  acceptable.
- **U3 (flash)**: the silk dot at (201, 471) beside U3.1; pin 4 on the GND pour; pins 7 / 8 joined together and to
  C9.1, C10.1 and R2.8 (the supply); pin 5 (SI) through R3's 4-5 resistor to P3.4 (MOSI); pin 1 (CS#) to U4.4. Body
  156 x 118 mil (4 x 3 mm), centred; no exposed-pad opening. High confidence.
- **U4 (SC70-5)**: pin 1 at (411, 495.8); pin 3 GND, pin 5 to C13 (100n) and R6, pin 2 takes nSS through R3 and R6, pin 4
  drives the flash's CS#: a standard single-gate pinout. High confidence.
- **P3**: every land within noise; the plug numbering fits: pins 2, 24 and all four tabs on GND pours; P3.4 / 6 / 10 /
  14 (MOSI, SCLK, nSS, MISO) each through R3 to the flash and U4; pins 12 / 22 (FPA_EN, VIN) each to a via between the
  rows. The right column's lands 0.9 shorter than drawn in total: acceptable.
- **U5 (the die's bond lands)**: exactly 18 fingers, at the drawn y within +-0.3: the 0.233 pitch confirmed; right ends
  match, left ends at 281 vs 281.05. rot 180 right: only fingers 13 and 15 join the die copper, as on B's sensor, so
  land 1 is at the bottom. Traces leave to the left from 1, 2, 4, 7-14, 16; fingers 3, 5, 6, 17, 18 have none (B: 4,
  5, 6, 18 free): for step 4.
- **Under the potting**: nothing of X1, C11, R1 on B.Cu or B.Mask. On the X-ray six visible parts (R6, R7, C13 pairs)
  sit ~(-3.6, +1.0) from their drawn positions; with that offset the X-ray puts X1 at (362.5, 132.0) vs (363.03, 131.83)
  drawn, C11 (366.0, 59.1) vs (366.15, 59.13), R1 (365.3, 201.0) vs (365.39, 201.0). C11 is one continuous bar (a
  fitted capacitor).
- **Paste**: TP1 (17.7 on B.Cu, 17.4 on B.Mask vs 17.25) and U5 none: right; every soldered part has paste.
- **Missing or extra**: every land and mask opening on B.Cu / B.Mask covered; on F.Cu only the bond fingers, TH1 / TH2,
  H1 / H2; no drawn land without copper.
- Accepted as minor: R2's inner lands 0.7-0.9 short at each end; R3's inner lands ~0.5 narrower.

## The orchestrator's routing (2026-12-02)
- 1: R3 to `RARRAY4_0804_END_L17.9` if the fixer's measurement fits it within ~0.7 per end, else a board-own variant
  (~18.3 long at 40.9); the shared `END_L21.1` deleted when no board uses it (S206_full's R29 moves to L17.9 too).
- 2: no change: an unfitted part keeps its paste as drawn, as C's C18 (G5 decides the fab sets' paste for DNP parts).
- 3, 4, 5: as drawn (R1 dnp as on S304_half; X1's pin 1 from the nets in step 4; the names provisional by rule).
