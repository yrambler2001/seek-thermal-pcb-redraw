# Board C step 3: re-review rr2 (changed bottom footprints R2, L2, L5, X1, U6) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Independent re-reviewer: photos + drawing only (no decision
notes, no fixer reports), the shared build after the fixers f1-f5 (commit f9cb633).

Verdict: all five parts pass. Every drawn land within 0.32 mil of its B.Cu land; every part on the whole-mil step
pattern and phase the photos show. Nothing wrong, nothing doubtful; one note on land corners (not from these changes).

## Findings

| sev | place (B.Cu) | measured (B.Cu; masks second) | drawn | suggestion |
|---|---|---|---|---|
| ok | R2 rows (159, 280) | right column, free lands: y 256.30 / 272.42 / 288.26 / 303.03, steps 16.1 / 15.8 / 14.8 (`rect --hint 12,7`); 4Bottom2 16.1 / 15.7 / 15.0; left column (one merged strip, from its top / bottom edges and bulges) the same within 0.1-0.26 | 256.26 / 272.26 / 288.26 / 303.26 (16/16/15) | none; largest 0.23 (R2.8 y) |
| ok | R2 columns | x 148.35 / 170.43 (22.08); free R2.5 11.98-12.01 x 6.97; heights 6.86-6.89 | 148.38 / 170.38 (22.0), 12.15 x 6.88 | none |
| ok | L5 rows (468, 154) | mean of both columns 124.28 / 144.10 / 162.98 / 183.27, steps 19.8 / 18.9 / 20.3; B.Mask 19.9 / 18.75 / 20.1; 4Bottom2 20.0 / 18.8 / 20.2 | 124.15 / 144.15 / 163.15 / 183.15 (20/19/20) | none; largest 0.26 (L5.2, left column) |
| ok | L5 columns (inner ends) | 457.45 / 479.29, gap 21.84 | 457.37 / 479.37, gap 22.0 (pitch 44) | none |
| ok | L2 rows (468, 247) | mean 217.72 / 237.83 / 258.02 / 276.98, steps 20.1 / 20.2 / 19.0; B.Mask 20.0 / 20.1 / 18.8; 4Bottom2 20.0 / 20.1 / 18.9 | 217.94 / 237.94 / 257.94 / 276.94 (20/20/19) | none; largest 0.27 (L2.5) |
| ok | L2 columns (inner ends) | 456.81 / 479.57, gap 22.76; L2's gap - L5's 0.92 (masks 1.0-1.5) | 456.64 / 479.64, gap 23.0 (pitch 45) | none; the two footprints really differ |
| ok | L2 / L5 land size | heights 8.7-9.6 (mean 9.17); all 8 outer ends of each array join traces (L2.6 checked by cuts): length not judged | 22 x 9.3 | none |
| ok | X1 pitch (950, 103) | columns 930.12 / 969.23 = 39.1 (masks 39.16 / 39.07); rows 75.16 / 130.52 = 55.36 (mid-side cuts), 55.15 (rect); masks 55.14 / 55.13 | 930.18 / 969.18 (39), 75.4 / 130.4 (55) | none; largest 0.32 (X1.2 x), 0.28 (X1.1 y); masks <= 0.2 |
| ok | X1 land size | 26.3-27.15 x 28.5-29.0 (mean ~26.6 x 28.8), rounded corners | 26.5 x 28.75, r 5 | none |
| ok | X1 pad numbering | see below | 1 TR, 2 BR, 3 BL, 4 TL | none |
| ok | U6 rows (1060, 75) | left 45.30 / 65.43 / 85.38 / 104.58; right 45.08 / 65.36 / 85.28 / 104.36; mean steps 20.2 / 19.9 / 19.1; B.Mask 20.0 / 19.9 / 19.1; 4Bottom2 20.0 / 19.9 / 19.1 | 45.28 / 65.28 / 85.28 / 104.28 (20/20/19), both columns | none; largest 0.30 (U6.1, its bottom edge joins the pour; its free top edge gives 104.27) |
| ok | U6 columns | free ends: left 1001.53-1027.18 (1014.36), right 1092.38-1118.23 (1105.31), spacing 90.95; free lands 25.75-26.0 x 9.1-9.25 | 1014.32 / 1105.32 (91), 25.9 x 9.1 | none; no centre land on photo or mask, none drawn |
| note | rectangular lands | free R2.5 and U6.4 / U6.5 corner r ~2.2-3.0 (area deficit): etch rounding | sharp rectangles | leave unless rounded corners are decided board-wide |

## Step patterns read (top to bottom, top view)
- R2 16 / 16 / 15 (short step at the bottom: R2.7-R2.8, R2.2-R2.1): matches.
- L5 20 / 19 / 20 (short step in the middle, rows 144 -> 163): matches; `R20_19_20` counts from pad 1 upward.
- L2 20 / 20 / 19 (short step at the bottom): matches; `R19_20_20` counts from pad 1 upward.
- U6 20 / 20 / 19 (short step at the bottom, both columns): matches.
- X1 single steps 39 (columns) x 55 (rows): whole mils, match.

## X1 pad numbering
- Datasheet (XRCGB24M p.3, electrode-side view): (1) top-left and (3) bottom-right = the crystal terminals; (2)
  top-right no-connect, the bottom-left pad strapped to it.
- Bottom side: the board's top view is the electrode-side view, not mirrored; the datasheet view turned 90 deg
  clockwise puts 1 TR, 2 BR, 3 BL, the strapped pad (4) TL = exactly as drawn. The no-connect diagonal (TL-BR) carries
  the strap; no copper between those lands.
- Traces: X1.1 -> C20.2 and U2.B1 (XTAL1 on the TFBGA100, LPC4330 Table 3: B1 = XTAL1, C1 = XTAL2); X1.3 -> C21.1 and
  U2.C1 (XTAL2); X1.2 / X1.4 free on B.Cu with full mask openings.
- The user's dot on B.Notes sits by the top-right land: X1.1.
- U6 in passing: pin 1 bottom-left next to the user's dot, clockwise in top view = counter-clockwise in the part's own
  top view, as the datasheet.

## PNGs (`work\C\views\rr2\`)
R2_bare.png, R2_ov.png, R2_bmask.png, R2_bmask2.png; L25_bare.png, L25_ov.png, L25_bmask.png, L5_left.png,
L2_right.png; X1_bare.png, X1_ov.png, X1_bmask.png, X1_wide.png, X1_route.png, X1_notes.png, xrcgb_p3-03.png; U6_bare.png,
U6_ov.png, U6_bmask.png, U6_notes.png.

Agent usage: ~186k tokens, 61 tool calls, ~9 min.
