# S206_half step 7, solder mask of both faces: drafter d4a206hm (2026-12-03)

This covers the mask only. The silk and Fab marks belong to drafter d4a206hs, whose in-progress labels and graphics show
up in my builds. Private build: `tools\draw.py S206_half --work d4a206hm --drc`. Crops are in
`work\S206_half\views\d4a206hm\`. Helper scripts are in the scratchpad folder `d4a206hm\`: `prof.py`, `rim.py`,
`rimc.py`, `mkwin.py`, `overlap.py`, `winnets.py` and `drcwin.py`. All values are in mil.

## Files and entries
| File | What |
|---|---|
| `decisions/board.yaml` | `mask_expansion: 2.4`, the board default (the only key I added; the evidence is in its comment) |
| `decisions/parts/bottom.yaml` | `mask:` on 5 parts: P3 1.5, TP1 3.15, U2 0, R3 0, R2 0 (nothing else changed) |
| `decisions/parts/top.yaml` | `mask: 0` on U5 (the bond lands lie inside the F window) |
| `decisions/graphics/mask_top.yaml` | GMT01: one F.Mask window, 86 outline points, 5 holes |
| `decisions/graphics/mask_bottom.yaml` | GMB01 R3, GMB02 R2, GMB03 U2 (the B windows) |

I did not touch the shared footprints, any footprint file, `frame.yaml`, or any silk, label or Fab file.

## Land openings (B; TH also F)
**How I read them.** Each opening was read at the mask edge's light rim. On this board every land opening shows, from
the inside out:
1. tin (V ~250);
2. a dark band of bare laminate (V ~90-100, S ~90);
3. a thin light rim, which is the mask's bevel (V 150-240, S low);
4. the mask itself (S 150-180 over laminate, ~110 over copper).

The edge is the rim's inner foot, where V rises halfway from the dark band to the rim. My `rim.py` takes 7 profiles per
land side over the middle 60 % of the side; `rimc.py` uses rays for round lands. The fab's B shift (-0.25, -0.25) is
removed first.

| Type / part | Reading (n) | Decision |
|---|---|---|
| 0402 (32 lands) | 58 free sides: median 2.46, p10-p90 1.87-2.95. 13 lands with both opposite sides free (shift-independent): median 2.33, range 2.11-2.61 | **board 2.4** |
| TH1 / TH2 rings (pad 61.0) | Opening d 65.6-66.0 on both faces (47-72 rays each), so 2.3-2.5 | board 2.4 |
| U3 USON8 | Pair median 2.6 (25 sides) | board 2.4 (within noise) |
| U4 SC70-5 | Pair median 2.7 (17 sides) | board 2.4 (within noise) |
| TP1 (d 17.3) | Opening d 23.64 (66/72 rays, rms 0.17), so 3.17 | **part 3.15** |
| P3 DF40C | Long sides 1.5: the web between lands is 5.5 on the profiles, and the N / S sides read 1.7 / 1.35. The ends read 2.5-3.0, and the GND lands P3.MP / P3.2 reach ~3.9 at their inner ends | **part 1.5** (the ends come out 1-1.5 short; zoom-only) |
| R2 / R3 / U2 | Every land lies in a window | part 0 |
| U5 bond lands (F) | Inside the F window | part 0 |
| X1, C11, R1 (under the potting) | Unseen | Board default, land openings only (the user's 4a; crop `w_B_potting.png`) |
| H1 / H2 | B side scorched; on F they sit in the gold window | Board default (their land types have no own value) |

**The user should look at the 0402 value.** The survey read 2.9 because its class edge counted the light rim as open,
which puts the edge at the rim's outer foot, ~0.5 further out. Crops `b_c13z.png` and `b_c13zp.png` show the rim and the
bare-laminate band (the second is the parts-on photo, which is clearer).

## Windows
**F, GMT01: one opening.** It is the bare-gold bands over ZF01 plus the olive die window: the die area, the bond lands,
lands 13 / 15's extensions and the olive rectangle below the die. The gold and the olive meet at copper edges with no
mask between them. Edges were measured with `measure.py edgeline`: olive against teal on hue 66, gold against mask on S.
- **Outer edge = ZF01's copper outline.** The mask edge lies on the copper edge within 0.3 (top 16.03, left 14.11,
  right 713.12, bottom 629.06; crop `f_topedge.png`).
- **Left side:** it stops at the gold block's bottom, y 193.1 (the left pour below it is masked copper).
- **Inner outline**, in order:
  - the hook round V006 / V008: NW edge on x+y ≈ 407, top 110.08, right 387.03, bottom 159.24;
  - the fan edge: x 281.34 above a step at y 221.7, then x 278.28 across the bond-land traces (the brief said ~277.5);
  - a 45-degree step to the olive rectangle: x 284.33, bottom 425.63;
  - the tongue slot: x 368.22-401.86, top 397.8;
  - the lower-middle teal area: top 481.25, then x 510.48 straight down to the bottom edge. The copper wedge at
    x 491-510 is masked (crop `f_bot.png`).
- **A notch, not a hole:** the V005 + V007 box (x 609.09 to the right edge, y 103.5-155.1). V005's teal square and
  V007's masked-copper rectangle are one box joined to the edge mask (crop `f_v007r.png`).
- **5 holes** (masked islands):
  - V003: 565.70-598.56 × 42.30-80.40;
  - V009: 565.96-611.25 × 178.96-224.91;
  - V024 / V027, a C shape: 518.60-566.70 × 226.29-393.17, with the olive notch 518.60-540.19 × 258.28-356.83;
  - V018 / V029: 612.22-644.24 × 294.82-406.04;
  - V037: 578.88-609.20 × 428.04-454.00.
- The corners (photo r ~1-3) are drawn square.
- Vias open in the window: V001, V002, V004, V010, V038. All the others are tented.

**B windows** (S 100 edges; design = photo + 0.25):
| Window | Box | Notes |
|---|---|---|
| GMB01 R3 | 461.17-524.99 × 251.79-335.13 | Centred on R3 within 0.02 |
| GMB02 R2 | 16.83-80.19 × 375.25-458.95 | Not centred in x, as the photo |
| GMB03 U2 | 573.20-618.70 × 64.55-128.55 | |

All three have square corners. As on the photo, the U2 window takes in the edges of the V003 / V004 / V005 rings (their
necks to U2.4 etc.). Crops: `w_B_r3.png`, `w_B_r2.png`, `w_B_u2.png`.

## Checks
- **Build:** no PROBLEM line; readback 0 differences.
- **DRC:** the g4 baseline is unchanged (H1 annular 1, track_dangling 2, EX01 excluded).
- **New `solder_mask_bridge`: 199, all from the four windows.** KiCad caps one DRC type at 199 reports: board B also
  showed exactly 199, the per-window split changes from run to run, and a copy with only the F window still gave 199. So
  I counted the exposed copper geometrically instead (`winnets.py`):

  | Window | Copper items exposed | Nets |
  |---|---|---|
  | F | 42 | 12 |
  | R3 | 17 | 9 |
  | R2 | 18 | 6 |
  | U2 | 13 | 5 |

- **`text_height` 22** come from d4a206hs's labels, not mine.

**maskcheck, F, with the frame's classes:**
- WHITE 247 blobs / 8685 mil². None is a missing opening:
  - the bare strip at the outline (not drawn, per the brief);
  - the residue at the top edge, x 152-242 (1046 mil²);
  - pale strips along the masked left pour's copper edges and round its via / TH clearances, where the thin mask over
    the edge reads S ~20-50 (`f_leftstrip.png`, `f_botstrip.png`);
  - the tongue's edges under the slot mask;
  - V003's rounded top-left corner (51 mil², `f_v003_ov.png`).
- OPEN+ 198 blobs / 10174 mil². These are mostly a band of olive 3-7 wide next to every mask edge, which is h 46-54 and so
  falls outside the frame's dark class (h ≤ 45). With `--dark 58 135 160` OPEN+ falls to 3112 mil², which is:
  - the die body and its glue strip above the die (y 211-217): not judged;
  - H2's scorched ring (~1200 mil²);
  - the TH1 / TH2 crescents (~100 each, see below);
  - specks.

  In the die-window box with that class: WHITE 250, OPEN+ 1576 (the die).

**maskcheck, B:**
- WHITE 36767 mil²: the H1 / H2 scorch (~12000), the potting dome's reflections, the silk ink not yet drawn
  (d4a206hs), the fab marks, and the light rims round the openings.
- OPEN+ 11606 mil²:
  - the potting: X1 / C11 / R1 openings drawn where the photo shows the dome, ~5300 (unjudgeable by the brief);
  - the bare-laminate band inside every land opening, which the frame's B classes call mask;
  - the window interiors (brown laminate, h 41-45, S 64-90, V ~100).

  With `--hlam 80 --slam 125` OPEN+ falls to 7231. Adding a B dark class (`--dark 50 100 150`) brings R3 / R2 / U2 down to
  85 / 107 / 103 mil² (edge slivers). The land crops agree at 1x (`b_u3top_ov.png`, `w_B_p3.png`, `b_u2grp_ov.png`).

**Overviews for the reviewer:** `work\S206_half\views\d4a206hm\ov_F.png` and `ov_B.png`. The thin orange lines that cross
the F window in the overlay are the fractured polygon's zero-width bridges to its holes; they are not openings.

## For the user / orchestrator
1. **0402 expansion 2.4 versus the survey's 2.9:** the rim definition, explained above.
2. **P3:** one value per pad, so the long sides are faithful (1.5) and the ends are 1-1.5 short.
3. **F TH1 / TH2 ring openings** sit (+0.9, +0.6) off their pads, while the F window edges sit on the copper within 0.3. It
   is local to the TH openings (probably drill-centred). It was not drawn, because the F fab shift is decided as 0.
4. **Fan edge:** x 281.3 above y 221.7 and 278.3 below it. The brief's 277.5 is the rim.
5. **maskcheck classes:** the frame's F dark class (h ≤ 45) misses the olive within ~5 of every mask edge. A class around
   h ≤ 58 / S ≤ 135 / V ≤ 160 fits. B could use a dark class of h ≤ 50, S ≤ 100, V ≤ 150 for its window laminate. I did
   not change either; that is the orchestrator's call.
6. **H1 / H2 and X1** take the board default (unseen). V003's top corners are rounded r ~3 on the photo but drawn square.
