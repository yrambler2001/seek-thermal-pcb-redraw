# Board B step 7b: silk of both sides + F.Fab, drafter d7sb (2026-12-01)

Opus; ~462k tokens, 140 tool calls. The drafter's final report, saved by the orchestrator. Build `--work d7sb`: readback 0, no
PROBLEM line; DRC: no silk item from its entries (silk over opening / overlap / edge 0). Files: `labels/top.yaml` (31: 13
printed, 18 hidden: FID1-3, TH1, TH2, H1-H13), `labels/bottom.yaml` (61: 58 printed, 3 hidden: FID4-6), `graphics/silk_top.yaml`
(GST01-03), `graphics/fab_top.yaml` (GFT01-24), the `graphics:` lists of 10 footprints (11 entries); no `silk_bottom.yaml`
(every bottom silk item belongs to a part). Helper scripts regenerating fab_top / bottom labels: the orchestrator's scratch
folder `d7sb\` (`mkfab.py`, `mklab.py`).

- **Designer's silk (top, design = photo)**: "PN 297, Rev 2" / "30 Sept 2014" left-aligned, printed caps 32.0 / stroke 5.4 ->
  h 26.6, thick 4.9, w 23.27 / 23.34 (each line's ends on the printed ends within 0.3; the letter spacing KiCad's); the ring
  centre (724.12, 104.10), r 29.05, w 2.9 (beaded ink, 3.4 at gray 190; not centred on VCW012).
- **Part marks** (within ~0.3 of the printed ink on overlay crops): U2's body outline a 9.0 mm square centred on U2, w 5.0
  (printed 355.4 x 353.2, ink 5.5); Q1's two corner brackets (filled as printed; the lower upright bolder 8.6 vs 6.8); U1's L
  (filled); U4's L (traced with its tapering upright); dots X1 d 5.97, L3 4.15, U6 6.1, J1 6.85, U5 9.35; J6's bar right of
  J6.1 (a filled rectangle).
- **Fab marks on F.Fab** (own measurements on the registered photo): the logo band a smooth curve through 16 re-measured
  centre points, one width 3.3; the UL mark with the R's hole one filled shape; "4", "E360046", "MRK 94V-0" KiCad text matching
  the printed boxes within 0.15; the date code "2915" as 18 filled bars.
- **Added designators (the user's 4b)**: top `size: [12.5, 12.0], thick: 3.0`, bottom `[13.0, 12.5], 3.1` (mirrored).
  Compromise places (no clean free side): C14 (463.7, 221.7) up-left between R22's label and U1's window; L27 (530, 294.6)
  below its right land; X1 (1005.9, 118.9) right of its window's lower half beside U6's dot; C20 (1003, 21) up-right above U6's
  left window; R10 (1117.3, 21.4) up-left above U6's right window; J7 (1276.4, 14.1) right of J7, 6.0 from the edge; U2 (732.4,
  30.7) inside its outline; TP8 / J8 rot 90; U1 below its window; the C10 / C9 / C8 / C6 labels above that row ~4-6 apart.
  Alternatives: smaller text or hidden.
- **Doubtful**: the "MyRsky" letters drawn in KiCad's upright font at the printed box (x 386-583, y 164-206; the italic shapes
  not traced: can be traced); the band one width (the printed right end x 576-585 is 7-10 wide, the lower-left end merges into
  the M); J6's bar (certainly printed; not marked in F.Notes: its being J6's pin-1 mark is a guess); U4's L: the notch where the
  print wraps round VE020 not drawn (the silk shift moves the mark against the copper anyway); L3's dot flattened against the
  window edge (drawn round, same area); U6's dot an irregular blob.

Maskcheck (whole side, first build -> final): top WHITE 99,200 -> 31,818, SILK+ 0 -> 3,336; bottom WHITE 37,342 -> 12,267, SILK+
0 -> 12,097 (the WHITE drop mostly the mask drafters' windows; per item without -> with silk: board text 7,731 -> 2,933, ring
555 -> 124, U2 outline box 9,227 -> 2,430, Q1 586 -> 62, U1 L 223 -> 27, U4 L 108 -> 23, U5 dot 92 -> 5, J6 bar 32 -> 4, dots
5-60 -> 0-29; what is left: letter shapes, thin slivers, copper-edge glints; SILK+ almost all = the added designators (the
original prints none); F.Fab is not compared).

DRC: 73 text_height + 71 text_thickness warnings (all 71 designators + both board-text lines on height): KiCad's default
minimums (0.8 mm / 0.08 mm) with no `min_text_height` / `min_text_thick` in B's `board.yaml` yet: a step-8 setting (C: 12.5 /
2.4). The 199 mask bridges are the mask windows'; copper 111 clearance, 2 isolated, 2 dangling tracks, 1 dangling via.

Crops `work\B\views\d7sb\`.
