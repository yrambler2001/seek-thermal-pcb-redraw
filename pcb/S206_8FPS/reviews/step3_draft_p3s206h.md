# Step 3 draft, S206_half: placement drafter p3s206h (2026-12-02)

Brief: the orchestrator's `S_p3_common.md` + `S_p3s206h.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Private build `--work p3s206h`; scripts `work\S206_half\p3s206h\` (sides2.py, ed.py, X-ray helpers);
images `work\S206_half\views\p3s206h\`.

All 29 parts placed. Private build: no PROBLEM lines, readback 0; DRC 1 (H1's annular width, the burnt hole kept as
measured, the user's 2a).

## Files written
- `decisions\parts\bottom.yaml` (28 parts, component side), `decisions\parts\top.yaml` (the die).
- `README.md`: "Step 3 draft" section (CRLF kept); status row 3 "drafted (p3s206h)".
- No board-own land types, no edits to the shared folder.

How measured: centres from B.Cu (F.Cu for the die). `sides2.py` uses only land sides free of traces and pours, and
pairs sides that mirror each other through the part centre; run twice, the mean where the passes differ by more than
0.15. Where too few sides were free, `measure.py edges` cuts. Every land within ~0.5 per edge of its shared type (the
threshold reads lands slightly small on this photo, as fp3a also found).

## Placement (mil; component-side parts `side: bottom`)

| ref | footprint | at | rot | value | pin-1 evidence |
|---|---|---|---|---|---|
| P3 | DF40C_24DP_P0.4 | 639.91, 319.23 | 270 | DF40C-24DP-0.4V(51) | right row, top contact (fp3a's numbering) |
| U3 | USON8_4x3_P0.8 | 286.57, 532.18 | 0 | MX25L3233F (blank top) | silk dot beside the top-left land |
| U4 | SC70-5_S | 440.53, 531.06 | 0 | SC-70-5 "AG" (unidentified) | top-left land (fp3b) |
| U2 | X2SON4_DQN_EP | 595.60, 96.93 | 0 | LP5907SNX-2.8/NOPB | from the copper (below) |
| TP1 | TP_D17.3 | 419.70, 373.70 | 0 | TP | circle fit, d 17.71 |
| X1 | XO_4P_2.5x2.0_S | 363.03, 131.83 | 0 | oscillator (under the potting) | the type's convention only |
| C11 | SMD0402_19x19_P1.0mm | 366.15, 59.13 | 0 | unknown (under the potting) | - |
| R1 (dnp) | SMD0402_19x19_P1.0mm | 365.39, 201.00 | 0 | unknown (under the potting) | - |
| C1 / C2 | SMD0402_19x19_P1.0mm | 125.66, 302.16 / 126.30, 336.93 | 0 | 2u2 / 1n | - |
| C5 / C4 | same | 126.13, 373.52 / 125.99, 408.57 | 0 | 1n / 2u2 | - |
| C7 / C6 | same | 125.79, 444.73 / 125.38, 478.98 | 0 | 1n / 2u2 | - |
| R6 / R7 | same | 440.64, 421.03 / 440.75, 458.16 | 0 | 22k / 22k | - |
| C13 | same | 439.51, 600.33 | 0 | 100n | - |
| C9 / C10 | same | 140.51, 551.90 / 176.13, 552.01 | 270 | 1n / 2u2 | - |
| C8 | same | 602.16, 39.99 | 0 | 2u2 | - |
| R5 / C3 | same | 644.99, 97.86 / 680.87, 98.33 | 270 | 22k / 2u2 | - |
| R3 | RARRAY4_0804_END_L21.1 | 493.10, 293.45 | 0 | 100r | - |
| R2 | RARRAY4_0804_END_L17.9 | 47.85, 416.84 | 0 | 10r (as B's R2) | - |
| U5 (top) | SENSOR_18P_P0.233_S206H | 287.29, 303.70 | 180 | image sensor (unknown) | below |

- U2's pin 1 (no readable mark): from the copper: the land joined to the thermal pad and the ground pour = pin 2 (GND);
  the land with R5 and a via = pin 3 (enable); the land with C8 and a via = pin 1 (output): rot 0.
- The die U5 lies right of its bond fingers (the mirror of B): B's die turned 180 deg keeps its pad order, so land 1 is
  the bottom finger here; step 4 confirms with the ground and supply lands.

## Names
- From the silk on B.Mask (read mirrored): P3, U2, U3, U4, TP1, R1, R2, R3, R5, R6, R7, C1-C10, C13. The left column
  reads C1, C2, C5, C4, C7, C6 from the top; the top-right labels R5 and C3. C8's label is half under a via (only one
  loop digit shows); C8 is the only number from C1 to C10 not printed elsewhere.
- By role (provisional until step 4): U5 the die (B / C's U3, but this board prints U3 on the flash); X1 the oscillator
  can and C11 the 0402 above it (both under the potting, no designator visible).

## Label problems
The six-cap column's red labels alternate above and below the row; the "1n" between C2 and C1 and the "2u2" past C1's
end do not sit on one part. Decided by body colour (2u2 bodies darker grey-brown, 1n light beige): pairs C1/C2, C4/C5,
C6/C7, each a 2u2 with a 1n, like B's filter pairs. The 16 labels match the 16 visible fitted parts. Crops:
`work\S206_half\p3s206h\vals_bot.jpg` (values photo), `work\S206_half\views\p3s206h\lcol_parts.png` (body colours),
`g_lrow.png`, `g_lrow2.png` (silk).

## Under the potting: X1, C11, R1
No photo shows these lands: from the registered X-ray (registered on the board's mid-plane).
- X1 from the four lands' outer box (the lid hides the inner edges), moved to the component face by the offset measured
  in the same X-ray on the flash, R3, C3 and one component-side trace: (-4.25, +0.8); uncertainty ~+-0.8. S304_half's
  can (363.08, 128.85), shifted by the offset U2, U3, U4 show between the two boards, agrees within 1 mil.
- C11: a fitted 0402 (one continuous bright bar); value unknown (the user labelled the same-place part on S304_half
  "100n").
- R1: an empty-looking land pair right under the printed "R1" below the potting; marked not fitted provisionally
  (S304_half's pair is empty, but the X-ray cannot tell a fitted resistor from an empty pair).
- The second X-ray (from the other side, not registered) confirms the C11-X1-R1 spacing along y within 0.8, but its x
  readings are 2.6-4.7 off: not used.
- C11's value and R1's fitted state are unknown (only the user, from the part or by removing the potting).

## Doubtful places
- C2 y (336.93): few free sides; the two passes gave 336.68 / 337.18.
- C6 x (125.38): from pad 1 only; ~0.6 left of the column's other parts.
- R5 x (644.99): from one free edge minus half the type's land width.
- U2's y and pin 1: the lands run into pours; pin 1 stands until the step-4 netlist.
- U3's part number: the top is blank; MX25L3233F inferred from S304_half's identical marked part.
- P3 is the plug (DP): the user's reference table says receptacle (a stop S1b question).

## Check images (`work\S206_half\views\p3s206h\`)
Composites m_tr, m_p3, m_left, m_u3, m_u4r3, m_blob (X-ray and parts photo), m_die (F.Cu and F.Mask), chk_bcu_all
(every drawn land over B.Cu); each pairs B.Cu with B.Mask@Parts. Every drawn land sits on its photo land and every body
over its lands.
