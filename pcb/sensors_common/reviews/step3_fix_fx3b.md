# Step 3 fixes fx3b: the half boards, the shutter terminals' value (2026-12-02)

Brief: the orchestrator's `S_fx3_common.md` + `S_fx3b.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Builds `--work fx3b`.

Fixes 1-4 made; the four boards touched build clean (no PROBLEM lines, readback 0, DRC as before). Leftover:
`sensors_common\footprints\RARRAY4_0804_END_L21.1.yaml` not deleted (S206_full's R29 still used it when fx3b finished;
fx3a had not moved it yet).

1. **S304_half names: done** (`decisions\parts\bottom.yaml`, three lines; each note's old "name by role" sentence now
   "name: rule 2 (...), provisional until step 4", plus a "step 3 fix (fx3b)" line).
   - C16 -> **R1**, still dnp: S206_half prints R1 at ~(365, 272), just below the same land pair
     (`work\S206_half\views\fx3b\r1_label_s206h_m.png`).
   - C14 -> **C8**: the ink blob ~30 x 30 with a via at its left edge = S206_half's C8 beside its via
     (`c8_blob_s304h_m.png` / `c8_label_s206h_m.png`).
   - C15 -> **C11**, S206_half's name for the same fitted 0402 under the potting.
   - The whole B.Mask silk read, mirrored and turned (`work\S304_half\views\fx3b\silk_all_r.png`): C8, C11, R1 printed
     nowhere else on the board.
   - X1's note still says the "100n" label "names C15" (left byte for byte).
2. **The potting lands: done.** C11 / R1 back on `SMD0402_19x19_P1.0mm` at the same centres;
   `S304_half\decisions\footprints\SMD0402_19x19_P1.0mm_POT.yaml` deleted (no other user). `measure.py rect` on B.Cu:
   C11.1 17.57 x 17.48, R1 17.55 x 17.95 / 17.91 x 17.43; free 0402s outside the potting 18.9-19.4. On B.Mask like for
   like R1 17.5-17.9 vs 18.2-18.6 for R6 / R7 / C8 (~0.4 per side, as the reviewer). Centres within 0.1.
3. **S206_half R3: done, on a board-own variant** `S206_half\decisions\footprints\RARRAY4_0804_END_L18.3.yaml`.
   `measure.py edges` on B.Cu, 9-19 profile lines per land side (`work\S206_half\fx3b\r3ends.py`): inner ends -x column
   481.71-482.31 (mean 481.91), +x column 504.14-504.62 (504.34); outer ends: a trace joins every outer end; the free
   end lands beside their traces read 463.2, 522.7, 522.6 (the bottom-left ~462.4 on a trace taper, doubtful). Fit 18.45
   long at a 40.9 pitch; 18.3 kept (the reviewer's, within noise): clean ends within 0.3, inner ends within 0.5. The
   shared L17.9 would put the outer ends at 464.53 / 521.68 (1.0-1.9 off): no fit. Rows keep END_L21.1's values (R3's
   rows match within 0.3 per edge); centre unchanged.
4. **The shutter terminals' value: done.** TH1 / TH2 `value: TH` in `holes.yaml` (nothing else changed): S206_half (was
   "shutter coil lead"), S304_full ("Shutter coil terminal"), S304_half ("shutter coil terminal"), S304_full_27
   ("MountingHole"); S206_full already `TH`.
5. No change (as routed).

READMEs: fix lines at the end of the "Step 3" section of S304_half, S206_half, S304_full_27 (CRLF kept).

| Board | Footprints | DRC |
|---|---|---|
| S304_half | 28 | 1 / 0: H1 annular ring (known) |
| S206_half | 29 | 1 / 0: H1 annular ring (known) |
| S304_full | 40 | 0 / 0 (with whatever fx3a had written to its parts then) |
| S304_full_27 | 18 | 22 / 0: bond-land clearances (known) |

Check PNGs: `work\S304_half\views\fx3b\chk_C11_R1_BCu.png`, `chk_C8_BCu.png`, `work\S206_half\views\fx3b\chk_R3_BCu.png`
(every drawn land on its photo land). Process slip (the agent's): one command sat in an interactive Python prompt in the
background; stopped, the stray empty file it created deleted.
