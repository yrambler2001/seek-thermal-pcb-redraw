# Board C step 3: re-review rr1 (changed top footprints U1, U3, J2, U5) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Independent re-reviewer: photos + drawing only (no decision
notes, no fixer reports), the shared build after the fixers f1-f5 (commit f9cb633).

Verdict: nothing wrong in the four changed footprints; two doubtful points (U1 land column widths, U5 row spacing);
one note outside the brief (the copper left of U3). All numbers F.Cu, mil, local 50 %-level edges (measure.py-style
profiles batched by `work\C\views\rr1\prof.py`), drawn values from items.py / readback.json. The frame is a plain
similarity, so the photo's x / y difference is not corrected: on U2 (B.Cu, frame_points.yaml) x reads 8.1561 px/mil,
y 8.1315: y distances read ~0.16 % short, x ~0.14 % long.

## Findings

| sev | place | measured | drawn | suggestion |
|---|---|---|---|---|
| doubtful | U1 land columns, x widths | left column (U1.1, U1.4) x 1184.5-1197.6, w 13.05 (13.5 at y 330); right column (U1.2, U1.3) 1211.0-1222.75, w 11.75; consistent on all 4 lands, 6+ profiles each | all four 12.0; the left column's inner edge 0.65 inside the photo edge, the right column's outer edge 0.25 beyond | centres fine (+0.10 / -0.14); per-column widths (13.0 / 11.75) or keep 12.0 as the common type; not visible at 1x; original or etching cannot be told |
| doubtful | U5 row spacing (y) | 216.45 +- 0.15 (top edges 216.45, bottom 216.46); corrected for the y scale ~216.8 | 216.6 | raw 0.45 / 0.55 from 216 / 217, = 5.50 mm (216.54); corrected 0.2 from 217; the scale uncertainty (~0.3 %, ~0.65 mil) exceeds the gap between the candidates: keep 216.6 (217 would stay within 0.4) |
| ok | U1 diamond, 3 free edges | UL x+y 1539.25 (drawn 1539.26); UR x-y 869.75 (869.60); LL x-y 838.09 (838.20); side 22.39 (22.2); centre 853.92 in x-y (853.90) | side 22.2, centre (1204.43, 350.53) | ok; the sharp drawn vertices stand 1.45-2.0 beyond the photo's rounded corners (r ~4; the outer corners of the four U1 lands retreat 0.9-1.4): etch rounding |
| ok | U1 chamfers | U1.4 x+y 1531.28 (1531.09); U1.3 x-y 877.10 (876.85); U1.1 x-y 830.59 (830.45); U1.2 merged, reads 1577.39 at x-y 845 (1577.49) | | all within 0.18, measured square to the edge |
| ok | U1 gaps to the diamond | U1.4 5.64 (5.78), U1.3 5.20 (5.13), U1.1 5.30 (5.48) | | |
| ok | U1 inner land ends | U1.4 bottom 340.6, U1.3 bottom 340.5 (340.65), U1.1 top 360.0 (359.99), U1.2 top 359.4-359.5 (359.99) | | U1.2's top reads 0.5 high: all fillet into the diamond merge; accept |
| ok | U3.22 / U3.23 (the two lands without traces) | height 3.4 against 3.98 for the others; U3.23 centre -0.60 | type 3.9 | probably isolated lands etching narrower; keep the common type |
| note (outside the brief) | the large copper left of the U3 row (x < 304), a mask opening on F.Mask | not a drawn pad | | step 3 land or zones step? (orchestrator: decided earlier, a GND pour + one mask opening, steps 6 / 7) |

## Step patterns and largest offsets
- U1: column pitch 25.82 (drawn 26.06; 0.65 mm = 25.59, whole mil 26); largest land offset 0.65 (the left column's
  inner edge: a width effect, not position).
- U3: all 23 centres measured; height 3.98 median (3.9 drawn); left ends 307.22 (307.15), free right ends 319.4-319.7
  (319.55); U3.1 merged into the pour above: centre from its bottom edge. Best whole-mil pattern = the drawn one
  (10/9/10/9/10/9/10/9/9/10/9/10/9/10/9/10/9/9/10/9/10/9, phase 0.359-0.421): rms 0.255 vs 0.335 for the next, 0.42
  for an exact 0.24 mm pitch; still best with a free photo scale (0.117 vs 0.193) and with the y correction. Best
  offset 202.02, drawn 202.01. Residuals +0.3 at the top -> -0.3 at the bottom (the row reads ~0.4 % short): U3.1
  +0.31, U3.2 +0.29, U3.22 -0.29, U3.23 -0.61; largest mid-row U3.4 +0.50; with the y correction max 0.45.
- J2: contact steps 19.91 / 20.00 / 18.90 / 19.90 = 20/20/19/20 as drawn; contact centre offsets +0.17 / +0.07 /
  +0.07 / -0.03 / -0.13; width 11.50 mean (11.32 / 11.78 / 11.71 / 11.67 / 11.01; drawn 11.53); top 184.36 (184.32),
  bottom ~220.6 (220.80). Tabs: left (875.94, 248.79) 19.59 x 39.30, right (1013.19, 248.88) 19.87 x 39.55; drawn
  (875.97 / 1012.97, 248.80) 19.70 x 39.30; relative to J2.1 at -29.20 / +108.05 (drawn -29 / +108). Largest offset
  0.22 (right tab).
- U5: column steps 50.11 / 49.87 / 50.05 (top row), 50.10 / 50.04 / 50.20 (bottom) vs drawn 50; largest x offset -0.22
  (U5.1); row centres 217.93 / 434.40 (drawn 217.9 / 434.5); lands ~16.1 x 32.4 (drawn 16.15 x 32.4); no exposed pad,
  nothing missing or extra.

## PNGs (`work\C\views\rr1\`)
U1 u1_cols_marks.png, u1_cols_z30.png, u1_ov.png, u1_bare.png; U3 u3_top_ov.png, u3_bot_ov.png, u3_end_top.png,
u3_end_bot.png, u3_1_bare.png, u3_mask.png; J2 j2_ov.png; U5 u5_ov.png.

Agent usage: ~196k tokens, 66 tool calls, ~11 min.
