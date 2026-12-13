# Board C step 7c: top silk fixer f7ts (2026-11-29)

Opus; ~208k tokens, 69 tool calls. The fixer's final report (saved by the orchestrator). All five findings of r7ts
fixed (private build `f7ts`: no PROBLEM line, readback 0, DRC 406 = r7x's 405 + U1's new mark touching its label).
Edges on F.Mask at the drafter's level (gray 200); each drawn box = printed - 0.5, centred within 0.01.

- **W1 U1's designator**: the old left edge 1173.8 was a reflection on the pour strip. Printed x 1176.55-1197.3, y
  387.4-403.3 (15.9: the class) -> size [12.75, 11.133], thick 2.78, at (1186.673, 395.934); drawn x 1176.80-1197.05.
- **W2 U1's pin-1 mark** (`footprints/X2SON4_1x1_P0.65.yaml` graphics): an L of two w 4.4 lines: upright (1174.95,
  381.25)-(1174.95, 385.85) (blob x 1172.4-1177.4 at gray 190, top 378.8) and a lower leg to (1179.75, 385.85) where the
  printed mark runs into the U's stem (the fixer's call beyond the brief; delete it for one line only).
- **W3 U5's designator**: 626-632 was the pour-edge reflection; printed (clean lower half) x 603.6-625.5, bottom 457.6
  -> at (614.27, 450.228), size [12.6, 11.754], thick 2.93; drawn x 603.85-625.25 (before 606.53-628.98).
- **W4 J2's designator**: the J's hook reaches 870.6; printed x 870.6-889.9, y 168.7-184.4 -> the class: size [12.65,
  11.548], thick 2.88, at (880.511, 177.087) (before condensed [13.23, 9.22] / 2.3).
- **W5 C14 / L27**: the old bottom edges (243.4-243.6) were a copper-edge reflection. C14 printed x 1200.1-1232.9,
  centre y 233.95 -> size [12.67, 11.46], thick 2.86, at (1216.241, 234.559); L27 up 0.95 to y 234.721 (row level within
  0.15).

maskcheck WHITE / SILK+ before -> after: U1 110 / 93 -> 53 / 73; U5 124 / 56 -> 89 / 40; J2 125 / 0 -> 102 / 0; L27 /
C14 55 / 207 -> 59 / 190 (left: the mark on ink read as mask, KiCad's 1 serif, the C's width, the 2 / 7's bolder strokes,
J2's blob, KiCad's narrower U). Doubtful: U5's worn top, J2's blob; L27 0.7 short of printed - 0.5 (not in the brief).
Crops `work\C\views\f7ts\`.
