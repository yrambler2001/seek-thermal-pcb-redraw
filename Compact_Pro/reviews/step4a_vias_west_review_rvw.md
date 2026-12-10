# Board C step 4a: via review rvw, area W (x < 545, checked to 560) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Independent reviewer (photos + drawing only), the shared build
after the drafts (commit 0837f56). Opus.

**Verdict: no changes.** All 27 drawn vias (VW001-VW027) real and through all six layers, none missing, every position
within 0.17 mil of the F.Cu ring centre, every type right; nothing wrong or doubtful.

| sev | place | measured | drawn | suggestion |
|---|---|---|---|---|
| ok | VW014 (40.2, 261.3), thermal relief on both faces | plain circle unreliable (spokes; rms 2.93, 36/50 rays) -> `measure.py C edges F.Cu` along both diagonals through the gaps: 45 deg ring edges s 14.00 / 30.26 (d 16.26), 135 deg 13.88 / 30.24 (d 16.36) -> **F ring (40.25, 261.35), off (+0.05, +0.05)**; B.Cu the same way (40.55, 260.01): B - F (+0.30, -1.34) (VW019 (+0.42, -1.35)); hole F 6.99 / B 6.10 -> S | (40.2, 261.3) S | none |
| ok | VW019 (40.0, 301.1), type | F hole large: 7.39 (`circle`) / 7.36 (`holes`) (other S 5.99-6.99, L 8.47-8.56); a dark rim on F only; B hole 6.26 / 6.20 (S 5.22-6.31, L 7.72-7.85); barrels (`circle --rmax 7.5`) In1 9.71, In2 9.46, In3 8.07 vs S 9.0-9.4 / L 10.6-10.9 -> **S** | S | none |
| ok | VW027 (444.1, 431.9), large ring | F ring d 18.50 (rms 1.24); `cut F.Cu --angle 90/45/135` outer extents 18.1 / 18.3 / 18.5; B ring 18.59 (the other 26: F 15.80-16.46, B 16.11-16.90); hole F 8.47 / B 7.72; barrels In4 10.70-10.76, In2 10.86 (L drill) -> **R confirmed**; F centre (444.26, 431.93), off (+0.16, +0.03) | R | none (note 1) |
| ok | VW015 (408.1, 259.5), position | full fit (408.25, 259.79) rms 2.95 pulled by the SW trace; rays 170-440 deg: **(408.27, 259.50) d 16.14 rms 0.70, off (+0.17, 0.00)**; B ring (408.79, 257.89) - neighbours' B-F (~+0.35, -1.75) -> ~(408.44, 259.64) | (408.1, 259.5) | none (< 0.5) |
| ok | VW024 (404.1, 370.1), type | hole F 8.56 / 8.51, B 7.85 / 7.82; barrels In1 10.67-10.70, In4 10.59-10.70; ring F 15.91 / B 16.18 (not R) -> **L** | L | none |

Note 1: VW027 is a fourth large-ring via (r4v listed three, all x > 1000): include it when pooling the R size.

**Positions:** 27 / 27 by `circle F.Cu --rmax 14` (batched, `ctab.py`; VW014 by the diagonal edges, VW015 without the
SW direction): median |offset| 0.04, max 0.17 (VW015; VW027 0.16); the other 25 <= 0.07. B.Cu ring - drawn, all 27:
mean (+0.27, -1.63), x -0.28..+0.78, y -2.09..-1.20 (the B-F offset); the two at the left end (+0.30 / +0.42, -1.34 /
-1.35).

**Types:** 25 S (F hole 5.99-6.99 + VW019 7.39; B 5.22-6.31; In4 barrel 8.67-9.18), 1 L (VW024), 1 R (VW027) (both F
~8.5, B ~7.8, barrel ~10.6-10.9). VW020 (423.4, 351.2): B hole partly filled (fits 3.13 / 5.60), F 6.18 + In1 barrel
9.28 -> S (right). Only VW027 has a large ring.

**Completeness: complete.** `measure.py holes` on F.Cu and B.Cu over x 0-575: the 27 W holes + 4 at x 565-568 (CW's
VCW005 / 018 / 025 / 029, drawn once; no duplicate at the boundary). Not vias: the four relief gaps round VW014 on F
(31/50, 252/271); a blob (432.1, 53.7) d 12 on F only, inside the dark "7WP" text block, no hole on B; U3's corner
marks ~(95, 190) / (95, 410); a 3.5-mil speck on In1 at (233.1, 286.0) in solid plane copper (no anti-pad, no F
hole: a pit). Tile sweep: nine 192 x 162 tiles at zoom 4 on F.Cu and nine on B.Cu with the overlay: no undrawn via
(incl. near TH1, TH2, H1, H4, H5). Inner layers over the whole strip: every anti-pad / relief / pad has a drawn via;
no blind / buried via. Six-layer crops (no overlay): hole or barrel on every layer for all 27.

PNGs (`work\C\views\rvw\`): t_F.Cu_{95,280,465}_{80,236,392}.png and the same t_B.Cu_*; m_none_1..4.png (six-layer);
holes_zoom.png (VW019, VW014, VW026, VW024, VW027); whole_In1..In4.Cu.png; in1_233_286.png. Scripts ctab.py,
batch.sh, montage.py, holes_zoom.py, vias.txt.

Agent usage: ~200k tokens, 54 tool calls, ~9 min.
