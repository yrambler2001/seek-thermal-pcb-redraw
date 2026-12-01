# Board B step 5: In2.Cu fixer f2a (2026-12-01)

Opus; ~108k tokens, 28 tool calls. The fixer's final report, saved by the orchestrator. Review r2 W1.

**W1, T2009 (I2C0_SDA, VCW020 -> VE003): applied.** Path `VCW020 -> [747.75, 146.05] -> [783.55, 146.05] -> ...`
became `VCW020 -> [733.5, 163.3] -> [750.75, 146.05] -> [783.55, 146.05] -> ...` (rest and `w: 5` unchanged). The first
diagonal moved 2.1 mil (perpendicular) SE: axis x+y 896.8 (was 893.8 through VCW020's centre); [733.5, 163.3] is the
axis point nearest the via centre, the stub from VCW020 2.1 long at 45 deg inside the pad (join radius 6.05); the
diagonal after it exactly 45 deg (dx 17.25, dy -17.25).

Measured (In2.Cu): SE edge one straight line x 742-750.5 (`edgeline` -47.7 deg fit, rms 0.23), x+y 900.3-900.95 (median
900.65), no flare. NW edge flat at x+y ~893.0 over x 745-747.5, 893.4-893.5 at the bend; from x ~744.5 toward the pad it
widens (891.0 at x 741, 889.1 at x 737.4): a teardrop on the NW side only (the via centre sits NW of the trace axis);
the drafter's NW edge ~889.8-890 was read inside this flare. Cuts clear of the flare (7; one split by a streak joined):
centres x+y 896.5-896.98 (median 896.7), edges' midpoint 896.83 -> 896.8; widths 4.99-5.67 (thin). Horizontal after
the bend: y 145.82 / 145.84 / 145.92 / 146.21 (x 754-757): y 146.05 stays. Reviewer proposed 897.2 / bend 751.1: 0.3
perpendicular apart (noise). Only T2009 edited (Edit tool), note `FIXER f2a (2026-12-01, review r2 W1)`.

Checks (`--work f2a`): no PROBLEM line, readback 0, the one off-45 segment only coordinate rounding. DRC: no new
clearance error, short or dangling track involving T2009 (VCW020's pad - SPIFI_MOSI track at (717, 178), drawn 4.05, as
before). trackcheck In2: 83 segments, 11 joined, 0 open, 0 EXTRA JOIN, 0 loose. Overlay: the diagonal on the copper,
its SE edge on the photo edge, the bend on the photo's bend; only the NW teardrop flare at VCW020 outside the drawing.
Check pictures `work\B\views\f2a\W1_sda_corner.png`, `W1_sda_run.png`.
