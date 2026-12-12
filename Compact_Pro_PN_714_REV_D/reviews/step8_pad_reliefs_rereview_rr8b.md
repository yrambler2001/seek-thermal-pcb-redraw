# Step 8, pad thermal pockets: independent re-review rr8b (build r8z)

Reviewer `rr8b`. I worked from the photos and the r8z drawing only (`view.py`, `items.py`, `measure.py`). I did not
open the decision files or the other reviews.

Offsets (DRAFTING.md): copper reads 0.1 wider on B.Cu and 0.2 narrower on F.Cu. So a single pocket edge shifts
about 0.05 (B.Cu) or 0.1 (F.Cu), and a design gap = the raw gap + 0.1 (B.Cu) or - 0.2 (F.Cu). The numbers below are
raw photo readings unless they say "design". Edges come from `measure.py edgeline` (a straight-line fit along the
edge) and `measure.py cut --dark` (profiles across the gap, both edges at once). Noise is about 0.5.

Crops are in `work/C/views/rr8b/`. For each pad there is `<pad>_ov.png` (16x, with the drawing), `<pad>_bare.png`
(16x, photo only) and `<pad>_1x.png` (about the photo's own scale). `all4_1x.png` puts all four 1x crops side by side.

**Result: all four spots ok.** No drawn pocket edge differs from the photo by more than about 0.3 on the sides that
were fixed, and nothing looks wrong at 1x on any of the four pads. Two small notes are at the end; neither is part
of this fix.

## 1. C2.1 (B.Cu): N side — ok

The drawing has the N pockets' top edge at y 244.19 and the land's top edge at 252.59, a gap of 8.40. The S pockets'
gap is 9.45.

- **N pockets' top (pour) edge**, edgeline over the straight parts:
  - W pocket, x 103.5-111.5: 244.31 (rms 0.11), which is design 244.26.
  - E pocket, x 126.9-133.3: points 244.04-244.32, mean 244.17, which is design 244.12.
  - Drawn: 244.19. The difference is 0.07 or less.
- **Gap above the land**, vertical `cut --dark` (raw width and edges):

  | x | raw width | edges |
  |---|---|---|
  | 110.9 | 8.52 | 244.22-252.74 |
  | 111.3 | 8.45 | 244.20-252.65 |
  | 111.5 | 8.38 | 244.26-252.64 |
  | 126.7 | 8.51 | 244.21-252.72 |
  | 127.1 | 8.71 | 244.09-252.80, at the land's corner |

  That is design 8.5-8.6 against the drawn 8.40. Most of the 0.1-0.2 difference is on the land's top edge (photo
  252.64-252.73 against the drawn 252.59). The pocket edge itself is on the drawn line.
- **Spoke end:** at x 112.5 the photo reads 244.40-252.41 and the drawing 244.35-252.44, so the W pocket's spoke end
  matches. At x 125.3-125.8 the photo's top edge reads 244.8-244.9 instead of about 244.2. That is about 0.6 at one
  point: the E pocket's spoke end is slightly rounder on the photo. You cannot see it at 1x.
- **S side (unchanged), for comparison:** the raw gap reads 9.33-9.64 (x 111.0 / 111.4 / 125.6 / 126.2 / 126.9),
  which is design 9.4-9.7 against the drawn 9.45. The bottom edge reads 280.16 for the W pocket and about 280.5 for
  the E pocket, against the drawn 280.00. Fine.
- At 1x (`c2_1_1x.png`) both N pockets lie on the photo's pockets.

## 2. C26.1 (B.Cu): W arm of the SW pocket — ok; E arm reads about 0.6 wider than drawn (at the noise limit)

The drawing has the W pour edge at x 587.78 and the land's W edge at 595.99, a gap of 8.21. The E pour edge is at
623.38 and the land's E edge at 613.93, a gap of 9.45.

- **W arm, pour edge.** Edgeline down x ~588, horizontal profiles, y 408.5-418:
  - On the straight part (y 411.5-417.5) it reads 587.73-588.03, mean 587.83. That is design 587.78, exactly the
    drawn 587.78.
  - Above y 411 the edge bends E: 588.1 at 411, 588.4 at 410 and 589.3 at 409. That is where the W track's pour and
    flare meet the pocket, and the drawn pour outline follows the same bend.
- **W arm, gap.** At y 410.9 a horizontal cut reads 588.14-596.52, raw 8.38 (with the land's corner). At y 410.2 the
  land's W edge reads 596.0. The design gap is about 8.2-8.3 against the drawn 8.21. Ok.
- **E arm, my reading:**
  - Pour edge, SE pocket: 624.02, from an edgeline over y 409.5-417 (16 points, rms 0.06).
  - Pour edge, NE part beside the land: 624.2-623.9 over y 393-395. It reads 624.9 at y 389, where the pour finger
    rounds.
  - Horizontal cuts give these pour edges: 624.01 and 623.98 (y 393.8 and 394.6), 623.94, 623.99 and 624.0
    (y 409.4, 410.2 and 410.9).
  - The pour edge is therefore design about 624.05 against the drawn 623.38: **about 0.6-0.7 farther E on the
    photo**, the same along both the NE part and the SE pocket.
  - The land's E edge reads 613.9-614.3 (drawn 613.93).
  - The design E gap is about 9.9-10.0 (raw cuts 9.49-10.16), against the drawn 9.45.
  - At 24x (`c26_1_e_arm_ov.png`) this shows as a thin dark sliver outside the drawn E edge. At 1x
    (`c26_1_1x.png`) you cannot see it.
  - This is at the noise limit. If the orchestrator wants it exact, the E edge would move to about 624.0. I do not
    think it needs a fix.
- **S edges (context):** the SE pocket's bottom reads 420.3-420.6 against the drawn 420.58. Ok.

## 3. R22.1 (F.Cu): W and E pockets — ok

The drawing has the W pour edge at 946.17 (gap 10.06 to the land's W edge at 956.23) and the E pour edge at 982.48
(gap 8.31 to the land's E edge at 974.17).

- **W pour edge:**
  - SW pocket: 946.11 from an edgeline over y 45.2-52.8 (rms 0.11). That is design 946.21 against the drawn 946.17.
  - NW arm: cuts at y 29.8, 30.6 and 31.2 give 945.74, 945.97 and 945.95. That is design 945.84-946.07 against
    946.17. Above y 29 the edge flares out to meet the pour edge at y 26, as drawn.
- **E pour edge:**
  - SE pocket: 982.54 from an edgeline over y 45.2-52.8 (rms 0.04). That is design 982.44 against the drawn 982.48.
  - NE arm: cuts give 982.72, 982.73 and 982.55, which is design 982.45-982.63.
- **Gaps (horizontal cuts, raw):**

  | side | where | y | raw gap | design gap | drawn |
  |---|---|---|---|---|---|
  | E | NE arm | 30.6 / 31.2 | 8.41 / 8.28 | 8.1-8.2 | 8.31 |
  | E | SE pocket | 45.6 / 46.3 / 47.0 | 8.28 / 8.25 / 8.64 | 8.1-8.4 | 8.31 |
  | W | NW arm | 29.8 / 30.6 | 10.34 / 10.11 | 9.9-10.1 | 10.06 |
  | W | SW pocket | 45.6-47.0 | 9.56-10.02 | 9.4-9.8 | 10.06 |

  On the W side next to the SW pocket the photo's land edge reads 955.85-956.0 against the drawn 956.23, so that
  gap reads a little narrower. The pocket edge itself is on the drawn line.
- **So the pockets really do sit about 0.9 W of the land, as drawn.** The spokes sit where they are drawn:
  - W spoke: centre y 37.95-38.08, raw 6.6-7.3.
  - E spoke: centre y 37.9-38.04, raw 6.85-7.9.
  - S spoke: centre x 964.75-964.88 against the drawn 965.2, raw 6.7-7.0.
  - The drawn spokes are 6.9 wide.
- At 1x (`r22_1_1x.png`) everything lies on the photo.

## 4. C14.1 (F.Cu): N side — ok

The drawing has the N pockets' top edge at 241.93 and the land's top edge at 250.38, a gap of 8.45.

- **Top (pour) edge:** NW pocket 241.77 (x 1204.8-1212.5, rms 0.09); NE pocket 241.78 (x 1226.5-1234.2, rms 0.08).
  That is design 241.87-241.88 against the drawn 241.93. The difference is 0.05.
- **Vertical gap cuts, raw:**

  | pocket | x | raw gap |
  |---|---|---|
  | NW | 1211.5 | 8.54 |
  | NW | 1212.1 | 8.50 |
  | NW | 1212.6 | 8.31 |
  | NE | 1226.4 | 8.28 |
  | NE | 1227.0 | 8.33 |
  | NE | 1227.6 | 8.46 |

  The edges are about 241.82-241.93 and 250.2-250.36. That is design 8.1-8.35 against the drawn 8.45: within
  0.1-0.3, mostly from the land's top edge (photo 250.2-250.36, design 250.1-250.26, drawn 250.38).
- Context: the S gap at x 1227.4 reads raw 8.98 (design 8.8) against the drawn 9.25 (not part of this fix).
- At 1x (`c14_1_1x.png`) both N pockets lie on the photo.

## Notes (not part of this fix, for the orchestrator)

- **R22.1, S spoke's inner corners** (`r22_1_s_spoke_ov.png`, 30x). Between the land's SW corner and the S spoke,
  the photo has a larger fillet than the drawn r 3.5 spoke end. Vertical cuts across the SW pocket's top:

  | x | photo top edge (raw) | drawn top edge |
  |---|---|---|
  | 956.8 | 48.2 | 47.12 |
  | 957.4 | 48.6 | 47.12 |
  | 959.0 | 48.5 | 47.12 |

  That is about 1.1-1.5 more copper. On the E side (SE pocket, x 970.3-973) it is only 0.5-0.7. It is uneven,
  probably the etch at that corner. You cannot see it at 1x. I would leave it.
- **C26.1, E arm:** about 0.6-0.7 wider on the photo than drawn (see spot 2). This is at the noise limit, and it is
  only a fix if the orchestrator wants the E side exact too.

## Orchestrator's routing (2026-11-29)

All four ok. C26.1's E arm (+0.6-0.7, at the noise limit, not visible at 1x) and R22.1's SW corner / C2.1's E spoke end (zoom-level): accepted (no over-polishing). Pad pockets closed.
