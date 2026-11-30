# Board B step 4a: via reviewer rvcw, area CW (546 <= x < 746) (2026-11-30)

Opus; ~189k tokens, 55 tool calls. The reviewer's final report, saved by the orchestrator. Build `--work v4a`; crops /
scripts `work\B\views\rvcw\`. **Complete, every via N; one borderline position (VCW031, 0.54 off on F.Cu)**; all others
within noise.

| Severity | Place | Measured | Drawn | Suggestion |
|---|---|---|---|---|
| **wrong (borderline)** | VCW031 F.Cu, ring hidden in a relief, arcs on the pocket edges | arc fit from 12 `edges` lines (`chords.py`): (705.66, 395.28-395.30) d 15.79 rms 0.17, 15 / 24 points (same from 3 start points); `circle F.Cu --rmax 14` (705.60, 395.22) d 15.86, 44 rays; diagonal-chord crossing (705.63, 395.43) | (706.0, 395.7), off (+0.34, +0.42), 0.54 | move to **(705.7, 395.3)** (note) |
| ok | VCW003 F.Cu, in the top pour | F arcs (pour-edge notches, ring bottom) (694.98-695.2, 30.64-30.69); B ring (694.63, 32.14) d 14.92, 72 rays, minus the local B - F of VCW006 / 007 (-0.25, +1.22) = (694.88, 30.92) | (694.9, 31.0) | keep (the F arcs alone y ~30.7) |
| ok | VCW002 F.Cu, ring hidden in copper | F arcs (612.09, 31.74) d 15.63 rms 0.19; F hole minus the usual offset (611.95, 31.67); B ring (612.04, 32.86) minus the top-left B - F (+0.15, +1.70) y 31.16 | (611.8, 31.7) | keep (two of three agree) |
| ok | VCW022 F.Cu, in copper (In4: in the plane with a 4-pocket relief) | B ring (637.24, 193.99) d 15.12 rms 0.07 minus the median B - F of VCW009 / 014 / 018 / 021 / 023 / 024 (-0.09, +0.98) = (637.33, 193.01); fixed-d fit of the F west arcs (637.57-637.66, 193.12-193.25) | (637.5, 193.1) | keep |
| ok | VCW026 F.Cu, relief petals + pour edge | F arcs (700.75, 287.61-287.70) d 16.10 rms 0.16 | (700.8, 287.8) | keep |
| ok | not vias | F.Cu (668, 259) a small stain (no hole on B / In1); In1 (581.1, 371.3), In1 (760.7, 52.7), In4 (759.9, 367.9) oval pockets in the plane laminate (no hole on F / B) | none | none |

**VCW031 note**: the drafter's route (B ring minus the local B - F) gives B ring (706.17, 397.27) d 15.81 minus the mean
B - F of VCW030 / 032 / 033 (+0.25, +1.81) = (705.92, 395.46); but B - F scatters ~+-0.4 locally (VCW028 +1.19 vs
VCW030 +1.62), so F's own arcs are the better evidence; in the crop the drawn circle cuts into the bottom pockets and
stands clear of the top ones.

**Position statistics** (`circle F.Cu --rmax 14 --at`): free F ring (28 vias, 47-72 rays) median |offset| 0.05, max
0.24 (VCW001 -0.04 / +0.24; arc fit +0.27). Hidden / partial (5, by F arcs): VCW002 0.30, VCW003 0.33, VCW022 <= 0.25,
VCW026 <= 0.2, VCW031 0.54. B - F ring (28 free): median (-0.14, +1.11), dx -0.48..+0.51, dy +0.70..+1.92 (~+1.6-1.9 at
the top-left VCW001 / 004 / 005 and the bottom row VCW030 / 032 / 033, +0.7-1.3 inside U2's field): use nearby vias'
offsets for hidden rings, not the global +1.1.

**Type check**: all 33 N. F ring d (>= 55 rays) 14.88-15.98, median 15.52; B 14.62-15.98 (VCW029 18.66 through its neck
to C26.1; arc fit 15.5); holes F 5.6-8.0, B 6.5-8.2; none near L. U2's rows at x 668-732 read smaller on F
(14.88-15.40): at fixed thresholds 130 / 155 / 180 they stay ~0.9 below the vias in pour reliefs (VCW013 / 025 / 004 /
028: 15.87-16.18 vs 14.87-15.19 at 155); on B the same vias read 15.3-15.5 at 155, as the others (15.08-15.77): the
same artwork, the F difference from the surroundings (isolated ring on bare laminate vs ring in a dark relief).

**Completeness**: `holes` on F.Cu and B.Cu over (531, 0)-(761, 472), d 4-12: 34 holes per face = the 33 VCW + VW019 one
to one. 16 tiles 132 x 122 zoom 4 on F and B, bare and with overlay. Every via shows a hole / barrel on In1-In4 (circle
at each hole point; close-ups of the bright-centre cases on In2 / In3 and of VCW016 on In1 / In4): none blind. U2's
west fan-out: every via between balls (x ~606 / 637.6 / 669 / 700.5 / 732); no ball taken for a via (balls x
590.4-747.9), none missing. No duplicates (VW019 534.9 vs VCW013 / 017 / 021 558.6-558.8; VCW 731-732 vs VCE 762-764).

PNGs (`work\B\views\rvcw\`): `tile_F.Cu_{596,711}_{60,175,290,412}.png`, `tile_B.Cu_*`; `hidden1.png` (VCW002 / 003 /
022), `hidden2.png` (VCW031 / 026 + In4 spokes), `VCW031_F.png` (zoom 14, "meas"); `inner_u2top.png`, `innerchk.png`;
`spots.png`. Scripts `batch.py`, `chords.py`, `inner.py`, `tiles.py`, `quad.py`, `strip.py`.
