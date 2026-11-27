# Board C step 4a: via drafter vcw, area CW (545 <= x < 740) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Brief: the common via drafter brief + area CW. Opus.

**37 vias** in `C/decisions/vias/centre_west.yaml` (VCW001-VCW037), all type L (`drill 8.1, dia 16.3`), all through;
no S or R in this strip. The survey's 37 CW candidates are all real; none added, none rejected (scan tiles on F.Cu /
B.Cu, zoom 5, no overlay: no other hole between x 539 and 751).

**Type statistics (L, this strip)**

| | median | IQR | range | n |
|---|---|---|---|---|
| hole F (circle, 1st edge x 2) | 8.50 | 8.27-8.61 | 8.08-8.89 | 27 |
| hole B | 7.81 | 7.59-8.04 | 7.16-8.32 | 30 |
| ring F, free rings | 15.94 | 15.88-16.11 | 15.57-16.37 | 26 |
| ring B | 16.31 | 16.18-16.41 | 16.03-16.52 | 31 |
| In4 barrel | 10.78 | 10.73-10.86 | 10.42-11.15 | 25 |

Finished hole (mean of the F / B medians) 8.16; In1 barrels where In4 was unclear 10.84-11.32 (n 9); no small-drill
barrel (~8.9) here. F rings here read ~0.25 below the survey's board median 16.20; rings beside relief gaps read
16.3-16.8 (narrow gaps blur), not used for sizes.

**Offsets:** F ring - F drill median (+0.90, +0.20) (27 free vias). B ring - F ring median (+0.11, -1.68) (24 vias free
on both), drifting across the strip: (-0.05, -1.72) above y 240, (+0.40, -1.64) below. Where B.Cu was used, the local
offset = the mean of the 4 nearest vias free on both faces (named in each note).

**Positions:** every via = the F.Cu ring centre (`measure.py circle F.Cu --rmax 10.5`), cross-checked by a second fit
(`edges` along 12 lines through the ring, circle fit to the ring-edge crossings): on free rings within 0.1 (median
0.02). 27 vias with a free or mostly free F ring. VCW025 / VCW029: a wide neck from the left -> rays limited to ±130 deg.
VCW010: hole filled with light material -> the second fit (24 / 24 lines).
- In pours / relief gaps or joined on one side: VCW001, 006, 016, 020, 022, 028, 033, 035: the F fit kept where it
  agrees with B ring + local offset within that estimate's noise (0.1-0.6 on free vias); each note gives the B-based
  value.
- From B.Cu: **VCW032 (724.6, 357.5)** (F fits disagree, ring d 16.6 / 17.3): B ring (724.90, 355.95), free 24/24, +
  local offset (-0.33, +1.51).
- Mixed: **VCW002 (687.8, 38.5)** (F ring merged with C25.2 and R25.1 on both sides): y from the F ring's free top /
  bottom arcs (38.53); x from the free B ring + (+0.16, +1.69) = 687.84 (= the F circle's x).
- No drill-plus-offset fallback needed.

**The survey's "?" vias (both L):** VCW019 (survey (722.8, 231.0); at (725.8, 232.0)): F hole partly filled with
light material on its left (the survey's d 4.77 blob = the dark remnant); the whole F hole fits at (725.07, 231.68) d
8.12 (edge cuts 8.2), agreeing with the B hole (724.98, 231.71): the 2.3 face offset was an artefact; In4 barrel
10.78; F ring free (23 / 24 lines). VCW028 (survey (693.0, 325.2)): the survey's B hole 6.28 = a light speck;
re-measured F 8.40 / B 7.70, In4 barrel ~10.5.

**Doubtful:** VCW001 (604.8, 38.8) y ±0.5 (F fit (604.76, 38.78), drill-based (604.87, 38.87), B-based (604.71, 38.28)
with the B ring merged into a strip); VCW006 (630.6, 106.2) y ±0.5 (relief on both faces; F 106.22, drill-based 105.80,
B-based 106.89); VCW029 (567.2, 357.2) x ±0.4 (neck pulls the full fit left; B-based x 567.64); VCW035 (698.7, 402.2)
y ±0.4 (B-based 402.57); VCW028 / VCW022: B rings merged on one side, only the F fit usable.

PNGs (`work\C\views\vcw\`): chk_F_595_60 / _175 / _290 / _405, chk_F_695_* and the same as chk_B_* (120 mil, zoom 6,
every via marked; B marks at `at` + (0.11, -1.68)); tile_F.Cu_* / tile_B.Cu_*; six_V19.png, six_V25.png,
mF_merged1.png, mF_merged2.png, mB_sel.png, mF_alt.png. Scripts circ.py, ringfit.py, local.py + rows.json, rfF.json,
rfB.json.

Agent usage: ~244k tokens, 96 tool calls, ~17 min.
