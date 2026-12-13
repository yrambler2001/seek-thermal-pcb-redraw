# Step 3 review, S304_half: reviewer rv3s304h (2026-12-02)

Brief: the orchestrator's `S_rv3_common.md` + `S_rv3s304h.md` (scratchpad) + a follow-up (the sister S206_half's
printed R1 / C8); drafter p3s304h (`--work p3s304h`). Report as given by the agent (saved by the orchestrator). Crops
`work\S304_half\views\rv3s304h\` (each: the photo, then the drawing, a cross on the spot).

Nothing mis-placed or mis-oriented; every land the photos show is drawn, every drawn land on a photo land. Mostly
names: the empty site under the potting should be R1 (a resistor site), not C16; the 2u2 at top right C8, not C14.
Process slip (the reviewer's own): its note filter did not strip multi-line notes, so it saw the notes of
`SMD0402_19x19_P1.0mm_POT` and `XO_4P_2.5x2.0_S`; all potting-area measurements were taken before that, and its verdict
differs from the drafter's.

## Findings

| # | Severity | Place | Measured (tool) | Drawn | Suggestion | Crop |
|---|---|---|---|---|---|---|
| 1 | wrong (name) | C16 (362.1, 201.1) B.Cu | the sister S206_half prints **R1** at (365, 272), right below the same land pair; here the spot (360-398, 250-272) is under a clear potting film: two white silk fragments, nothing readable, nothing against R1. Parts photo and values photo: bare tinned lands = unfitted. Wiring: X1.3 -> centre via (the user's number 3) -> C16.1; C16.2 -> a trace right, then down between L1's columns: a series element on the clock line = a resistor site (like C's R4 on MCLK) | C16, "DNP", cap | rename **R1** (dnp, provisional, from the sister's silk); R1 unused here | F1_C16_R1_silk.png |
| 2 | wrong (name) | C14 (600.8, 35) | the ink blob right of C14.2 ~30 x 30 with a via at its left edge = S206_half's legible "C8" blob; 30 mil fits a 2-glyph label (C1 28, C10 38 here); the values photo shows "C" + one round glyph, partly under the red "22k" | C14 | rename **C8** (2u2 stays) | F2_C14_C8_silk.png |
| 3 | doubtful -> shared type | C15 / C16 lands (`_POT` 17.6 x 17.7) | 4 lands, both axes (`width` / `rect`): 17.1-18.05, the same on B.Cu and B.Mask; the potting area is not sanded, so both photos see the top surface; like for like on B.Mask other 0402 lands read 18.0-18.9 (median 18.65): ~0.95 = ~0.5 per side, at the edge noise; epoxy against the land edges | own type | the shared `SMD0402_19x19_P1.0mm` at the same centres (the drafter's 1.1-1.5 gap compared unsanded with sanded lands); not visible at 1x | F3_POT_lands.png |
| 4 | minor (zoom only) | L1 / L3 right columns, outer ends (x ~489.5) | `edges` on 12 rows each: free outer ends 488.7-490.9 (L1, median 489.5), 488.6-491.2 (L3), vs drawn 491.4 / 491.3; inner ends within 0.4; L2's right column fits (363.5 vs 364.0); land lengths on this board 21.0-22.2 vs the type's 23 | ARRAY0804_8P_L23 | accept (no over-polishing), or a board variant ~21.8 long, inner ends kept | F4_L1_L3_right.png |
| 5 | doubtful (silk) | C5 label (140, 455) B.Mask | a solid lobe, no counter: fits "5" better than 6 / 8; hidden under the red "2" on the values photo; C8 is taken by #2 | C5 | keep C5 | F5_C5_silk.png |
| 6 | minor (paste) | C16 / R1 lands | dnp, but its pads carry B.Paste | paste on | no paste on the unfitted site | F6_C16_paste.png |
| 7 | remark (names) | C15 (363.2, 57) | no silk under the potting on either half board; S206_half's drafter named the same cap C11 | C15 | one name across the two half boards | - |

## Specific spots
1. Potting area: X1's three visible lands fit the type (B.Mask X1.2 21.8 wide); X1.4: on B.Mask the solder ring of the
   wire loop has its outer edge on the drawn box's left, right and bottom within ~0.5 (`x1l_BMask.png`): drawing it as
   the design is ok. X1's pin order is supported by the wiring: X1.2 -> C15.2 and a via the user numbered "1" (GND, the
   same number as P3's corner tabs); X1.3 -> via "3" -> C16 / R1 (the output); the hand-made loop ties X1.1 to X1.4 (OE
   tied to VDD). The "100n" label sits beside C15 (beige body), left of the can: ok.
2. Silk: C5 #5. R6 reads "R6" (the values photo's second glyph has an open top, the microscope digit a single counter:
   6, not 8; moderate). C14 #2. Values against IMG_9519: all 13 red labels match (1n C2; 10r R2; 2u2 C1, C4, C5, C10,
   C14, C3; 22k R5, R6, R7; 100n C15, C13); none missing or extra.
3. U2: B.Cu shows the diamond joined to U2.2 (top right) and the left pour (GND); U2.1 isolated (OUT); U2.3 toward R5
   (EN) = the datasheet's DQN bottom view 1 OUT, 2 GND, 3 EN, 4 IN, clockwise from top left: ok, sure. U3: the moulded
   dot at the body's top left (228, 490): U3.1 top left right; U3.4 joins the pour (GND), U3.7 / U3.8 tied (HOLD# to
   VCC): ok, sure. U4: "-AG-" shows vertically flipped; with the 3-pin row at the text's foot, pin 1 top left (410.1,
   492.7), an ejector dimple near it: ok, moderate (no datasheet).
4. U5: 23 lands; centres (`edges` at x 274) 195.51 ... 402.93 vs drawn 195.53 ... 403.41 (pitch 9.43 vs 9.45): ok.
   Land 1 at the bottom is right: bottom end upward 1 joined to the copper right of the row (GND), 2 trace, 3 bare, 4
   trace; top end downward 23 / 22 bare, 21 trace, 20 joined right, 19 trace, 18 joined right, 17 trace = C's U3 list
   (1 / 18 / 20 GND, 2 / 19 / 21 VCC, 3 / 22 / 23 no net, 4 TP, 17 MCLK), consistent with C's die left of its row at rot
   0. Land height 3.7-5.6 vs 4.18 (gold noise): ok. No paste: ok.
5. R2: medians over 12 profiles: inner ends 47.8 / 70.6, gap 22.8 vs 23.31 (noise; the 21.97 came from single centre
   lines); outer ends 27.6 / 89.8 vs 27.48 / 90.78 (the right column ~1 short, zoom-only): ok. C3: the outer ends sit
   in wide necks to the pour (they read long); at 18x C3.2 is 105.3-124.3 with clean sides; inner ends 84.2 / 105.4,
   pitch ~40.0: ok, noise.
6. Uncovered: none (B.Mask, B.Cu). On F.Mask the two small bright spots at (461, 421) and (320, 182) are trace ends into
   the copper under the die (step 4 / 6). TP1 18.43 measured vs 18.24 drawn, no paste: ok.

## Checked and right
- P3: lands within 0.4; free tabs 37.3-37.9 x 7.2-7.9; pin 1 at top right three ways: P3.2 and P3.24 joined to the
  left corner tabs (GND; the tab vias carry the user's "1"); P3.7 to a via numbered "1"; P3.18 / P3.20 to vias numbered
  15 / 14, the shutter's TH numbers = FLAG- / FLAG+ in the plug column.
- 0402s C1, C2, C4, C5, C10, C13, C14, R5, R6, R7 within ~0.5; clean lands 18.5-19.8 (fits 19 x 19). U3 lands 12.1-13.3
  x 32.3-33.6, columns and rows within 0.5. U4 lands 22.6-23.7 x 22.9-25.2, the middle 14.5. L1-L3 inner ends and rows
  ok. Designators against the silk / values photo: L1, L2, L3, U2, U3, U4, P3, C1, C2, C3, C4, C10, C13, R5, R6; U5
  provisional by rule.

## The orchestrator's routing (2026-12-02)
- 1, 2: rename C16 -> R1 (dnp), C14 -> C8 (the sister's printed names; the cross-board naming rule, SENSORS.md).
- 3: back to the shared `SMD0402_19x19_P1.0mm`; the board-own `_POT` type deleted.
- 4: decided with S304_full's review (the same shared type there): a board variant only if both boards' free ends
  agree.
- 5: keep C5.
- 6: no change: an unfitted part keeps its lands as drawn, paste included, as C's C18 (`dnp: true`); whether a fab set
  leaves paste off DNP parts is G5's. (The reviewer brief's "unfitted footprints without paste" was the orchestrator's
  slip.)
- 7: one name for the fitted 0402 under the potting on both half boards (S206_half C11, S304_half C15): the cross-board
  naming batch.
