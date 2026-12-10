# Board C step 7b: top silkscreen + F.Fab, drafter d7ts (2026-11-29)

Opus; ~330k tokens, 94 tool calls. The drafter's final report (saved by the orchestrator):

**Files**: `labels/top.yaml` 27 entries (17 printed; TH1 / TH2 / FID1-3 / H1-H5 hidden); `graphics/silk_top.yaml` 4
(GST01-03 the board text lines, left-aligned; GST04 the circle round VCW009); `graphics/fab_top.yaml` 5 on F.Fab (UL
logo traced, "JK1", the triangle, "94V-0", "3321"); a pin-1 dot each in `footprints/WSON8_6x5_P1.27.yaml` (U5) and
`FPC_59453_5P_P0.5.yaml` (J2). No PROBLEM line, readback 0; every drawn text box within 0.01 of its printed box.

**Text class**: all edges at gray 200 on F.Mask (text on mask over laminate); first five: C25 16.12 / 33.61, R25 16.03 /
33.37, C12 15.98 / 33.54, C27 16.15 / 33.54, R22 15.87 / 33.04 (height / length) -> mean 16.03 -> h + thick 15.53: h
12.53-12.61, thick 2.92-3.0 (KiCad's 25 % cap of w 11.7-12.1); at gray 160 (50 %) the same read 16.5-16.9. Narrower
texts get thinner strokes from the cap (L27 2.78, C14 2.64, C22 2.83, J2 2.3). L27, C14, C7, U1 (on mask over copper):
class height, centred on their boxes. KiCad's "4" rises ~0.047 h above the other capitals: C14, "PN 714", "94V-0"
matched on the baseline.

**Board text**: one h + thick 17.87 for the three lines (from line 1, printed 18.37); "PN 714" h 14.74 / w 12.52 / t
3.13, "Rev D" 14.63 / 12.97 / 3.24, "17 Apr 2017" 14.36 / 14.07 / 3.51. **Circle** centre (724.56, 104.29), r 19.675, w
3.95 (ink 4.44, not the README's 4.57).

**Fab marks (F.Fab)**: UL logo 59 points (slit, V notch); "JK1" 21.0 / 21.86 / 5.25 (printed stem 7.6, KiCad's cap);
triangle fitted sides, tip cut flat at y 94.8; "94V-0" 17.1 / 17.81 / 4.1; "3321" 24.65 / 22.88 / 4.1.

**Pin-1 dots**: U5 (622.985, 432.781) printed 11.54 -> r 5.52; J2 (880.112, 192.653) printed 12.13 -> r 5.815 (53 of
72 rays: it runs into J2's label); U1 not drawn (the blob at (1177.5, 384) merges into the U's stem: no clean circle,
fit error 1.35).

**Doubtful** (each says so in its note): ink blobs read with F.Notes R26 (751.0, 70.4), L7 (852.4, 106.3), C13 (857.9,
141.4), L6 (852.2, 176.8), C22 (628.9, 113.0); J2 (881.8, 176.0) only 15.5 long visible -> narrow (w 9.2, thick 2.3); U5
(617.8, 449.7) worn (visible 28.5 long; drawn at U3's length); U3 drawn whole, top 426.0 (printed clipped at 427.3); the
UL logo's right edge (948, 110-122) +-1 (trace reflection); "94V-0"'s left edge (892.8) beside a trace band; "Rev D"
tops unreadable (pour-edge reflection at y 26.4-27: centred on the R / D stems); C14's right edge 1231.5 checked (the
survey's 1238.9 was background).

**Maskcheck F** (whole side): before WHITE 808 / 37,702 mil^2 (incl. U3's / U1's windows; a clean designator 200-420
each); after 731 / 16,804 (incl. d7tm's windows). Left in this drafter's areas: per text 4-8 blobs 60-130 mil^2 (2-4
thick: the original's bolder strokes / letter shapes vs KiCad's capped stroke); fab marks (F.Fab not compared); the
undrawn U1 blob (66), U5's smear (54), inside the ring (94, copper reflection). SILK+ 46 / 832 (L27 79, C7 51, C14 42,
U1 ~33 x 3: ink over copper reads above the tool's S limit, crops show the ink; "Apr"'s p 40, "Rev"'s R top 30).

**DRC**: the known 63 unchanged; + 20 text-height and 18 text-thickness (KiCad's default minimums: step 8's rules), 1
silk over copper (U3's label vs U3's window: printed into it and clipped by the fab; step 9's mask clipping).

Helpers `scratchpad\d7ts\` (inkbox.py, data.py, gen.py, params.json); crops `work\C\views\d7ts\` (mc_all_before,
mc_all, ov_bt, ov_toprow, ov_cols, ov_right, ov_l27c14, ov_u3u5, ov_fab).
