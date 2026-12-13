# Sensor boards steps 1-2: re-review rr12a of the fixes on S304_full_27, S206_full, S304_full (2026-12-02)

Opus; ~279k tokens, 113 tool calls (part 1). The re-reviewer's report (saved by the orchestrator); the same text is in
each of the three boards' `reviews/`.

**Overall:** 6 checks **ok**, 1 **doubtful**: S304_full_27's `canvas_B` (H1 / H2 off by up to 0.95). S304_full's H3 ok
(the brief's coordinates predate the outline redraw's origin shift). Centres: 360-ray circle fits through each layer's
field; "B-F" = B-face ring centre minus F-face ring centre (mil). Scripts `work\<BOARD>\rr12a\`, crops
`work\<BOARD>\views\rr12a\`.

## S304_full_27 (`--work r12s27`)
| Fix | Verdict | Numbers | Crop |
|---|---|---|---|
| Outline: 4 straight edges | ok | Unmasked layers (F / B.Mask@Unmasked, Dirty, NoPlastic), regular sections: left (0) -0.05..+0.25 at y 100-230 / 480-620; right (641.40) F 641.35 / 641.05, B 641.80 / 641.40, Dirty 641.60 / 641.30; top (0) F -0.38 / -0.47, B -0.35 / -0.21; bottom (725.55) F 725.52 / 725.97, B 725.80 / 725.77, Dirty 725.63 / 725.79. Largest 0.47; the earlier 0.85 bottom error gone. Not regular (skipped): a filed step on the left (y 240-460, +2.4 in), the top tab (x 245-450), the bottom tab / notch (x 240-400), a bulge on the right (y 270-440, +1.0). | `B150_*.png` |
| Outline: 4 corners, R 77.97 | ok | Edge distance from the drawn arc centre (median, F / B.Mask@Unmasked): TL 79.08 / 77.60, TR 77.55 / 78.78, BR 77.27 / 78.20, BL 77.59 / 78.10. TL on F (+1.1) on a chipped mask band (F only); TR uneven, differently per face (B +3.0 at 305-310 deg, F -2.8 at 340-345): damage. One radius between the faces is the best fit. | `TL_*.png`, `TR_*.png` |
| `canvas_B` (-1.18, +0.75), H1-H5 | **doubtful** | H1 B-F (+0.35, +0.88) B.Cu, (+0.34, +0.52) B.Mask, (+0.41, +0.35) Dirty; H2 (-0.80, -0.50), (-0.61, -0.24), (-0.48, -0.37) (a horizontal edge cut confirms: F ring centre x 403.22, B.Cu 402.32); H3-H5 lands (mask openings, B.Mask vs F) (+0.03, +0.20), (-0.18, +0.37), (+0.11, -0.19). Mean B.Mask residual over H1-H5 (-0.06, +0.13): the constant is right on average; H1 and H2 miss in opposite directions (no constant brings both within 0.4); their drills show the same local face-to-face shift (H1 drill B-F +0.4, +0.6..0.9). Against the drills the artwork offset is (-1.19, +0.74) at H1, (-1.70, +0.99) at H2. Drawn pads: H1 / H2 on the F rings (<= 0.23); B rings 0.30-0.95 off (H2 B.Cu (-0.78, -0.52)); H3-H5 within 0.4 on both faces. Via rings cannot settle it (on F they are reflections under the mask and move ~(0.9, 0.75) between F.Cu and F.Mask@Shutter). | `H2_B_ring_vs_pad.png` |
| Edge layers / X-rays on `canvas` | ok | *@Unmasked, XRay, XRay@A on `canvas`; B.Numbers on `canvas_B`. | - |

## S206_full (`--work r12s206f`)
| Fix | Verdict | Numbers | Crop |
|---|---|---|---|
| `canvas_B` (+0.805, +0.407): TH1, TH2 | ok | TH1 B-F (+0.10, +0.11) B.Cu, (+0.08, +0.13) B.Mask, (+0.07, -0.07) B.Mask@Parts; TH2 (+0.36, +0.05), (+0.29, +0.15), (+0.30, -0.06). Drawn pads within 0.2 of both faces. | `TH1_*.png` |
| `canvas_B`: via rings | ok | B.Cu-F at 14 vias over the board: 12 within 0.4 (e.g. (400, 438) (-0.35, -0.08); (300, 437) (-0.06, -0.04); (350, 559) (-0.16, -0.08); (165, 539) (+0.21, 0.00); (236, 192) (-0.18, +0.24); (565, 358) (-0.21, +0.17); (645, 136) (-0.14, +0.11); (87, 478) (+0.18, -0.04); (400, 594) (-0.25, -0.25)); the two over 0.4 have noisier B fits ((89, 340) (+0.51, +0.54), (87, 408) (+0.02, +0.46)). The B.Mask openings read y +0.1..+0.8 high (mask registration). | - |

## S304_full (`--work r12s304f`; outline not judged in part 1)
| Fix | Verdict | Numbers | Crop |
|---|---|---|---|
| H3 at the two-face mean, drill 68.32 | ok | holes.yaml / the build (564.62, 544.60) (after the redraw's origin shift; the brief's (563.30, 544.72) predates it). Hole fits (drill frame): F.Cu (564.14, 544.29) d 67.37; F.Mask@Shutter (564.24, 544.26) d 67.50; B.Cu (565.21, 544.96) d 68.95; B.Mask (565.12, 544.93) d 68.85; NoEpoxy (564.86, 544.67); NoEpoxy2 (564.82, 544.40). F.Cu / B.Cu mean (564.68, 544.62), drill 68.16: the drawn hole is right and covers both faces' holes. | `H3_F.Cu.png`, `H3_B.Cu.png` |
| `canvas_B` (+0.01, +0.19): H2, TH1, TH2 | ok | H2 B-F (+0.33, +0.16) B.Cu, (+0.03, -0.03) B.Mask, (+0.11, +0.01) NoEpoxy; TH1 (-0.28, +0.11), (-0.40, -0.02), (-0.34, -0.14); TH2 (-0.17, -0.28), (-0.32, -0.16), (-0.33, -0.19). Drawn pads within 0.25 of both faces. Eight more via rings on the right half within 0.4, except (685, 137) (-0.40, -0.31). | - |
| Edge layers / X-ray on `canvas` | ok | *@Unmasked and XRay on `canvas`; B.Numbers on `canvas_B`. | - |

Notes: some drafter notes showed in the re-reviewer's output (S304_full_27's frame.yaml note block, footprint
`description:` lines, S304_full's `canvas_B` comment); its verdicts rest on its own measurements. One command ran an
empty heredoc through bare `python` (did nothing; stopped). No project files, photos or git touched; no draw.py.

## Orchestrator's routing (2026-12-02)
S304_full_27's `canvas_B`: accepted as is (the constant is right on average; the 0.3-0.95 local misses at H1 / H2 go
opposite ways, so no constant or simple field fixes them; zoom-level). Everything else ok.

## Part 2 (2026-12-02; ~349k tokens, 148 tool calls in all): the added check of S304_full's new outline (733.56 x 649.18, R 78)
The re-reviewer read the board edge as the start of the mask (on the right and bottom the mask edge is the board edge
on both faces). Section medians across the unmasked layers:

| Section | Verdict | Drawn | F faces | B faces | Notes |
|---|---|---|---|---|---|
| Top, x 65-261 / 491-651 | **wrong** | y 0 | 4.6 / 4.1 (F.Mask@Unmasked), 4.3 / 4.1 (shutter) | 3.2 (NoEpoxy), 2.0 / 3.2 (B.Mask@Unmasked) | On F the background runs up to a sharp mask edge at ~4; only B.Mask@Unmasked shows a dark band reaching ~0.5 (the same kind of band is 11 mil wide on the left of the NoEpoxy photo: shadow or side wall, not board). y = 0 matches the tab remnant's level. |
| Left, y 96-243 | **doubtful** | x 0 | 2.41 / 2.51 | 1.69-1.90 | F.Mask@Unmasked shows a uniform dark band from ~-1 to 2.5 outside the mask (blurred on the shutter photo): the edge at ~+2.2 unless that band is bare board. |
| Right, y 463-575 | ok | 733.56 | 733.21 / 732.79 | 733.11-733.46 | a lumpy B-only strip out to ~740 (still on the no-epoxy photos), not drawn: right. |
| Bottom, x 505-663 | ok | 649.18 | 649.47 / 649.31 | 648.31-648.47 | |

Corners (edge distance from each drawn arc centre, r 78): TL 74.8-76.0 (follows top / left), TR 71.8-73.5 (4.5-6.2
inside), BR F 75.8 / B 79.6-81.4 (the lumpy strip), BL 72.8-73.2 (~5 inside: the filed corner). Nothing drawn on a tab
remnant. If the mask reaches the edge on every side, the board is ~731.0 x 645.2 (x 2.2-733.2, y 3.8-649.0).

## Orchestrator (2026-12-02)
The drafter (B.Cu laminate edge on the sanded photo, mean 0.00 at the top; the sensor side "bevelled") and the
re-reviewer (the mask start, ~4 at the top) disagree on whether the strip outside the mask is board. A third reader
(rr12c) settles S304_full's top and left edges on the X-ray (the physical board edge, registered on the drills,
independent of mask and lighting) and the sanded photo.
