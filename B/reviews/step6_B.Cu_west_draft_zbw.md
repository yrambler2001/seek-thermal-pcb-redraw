# Board B step 6c: B.Cu west pours, drafter zbw (2026-12-01)

Opus; ~454k tokens, 123 tool calls. The drafter's final report (and a rebuild with `relief_spokes_cross`: nothing changed
in its area), saved by the orchestrator. Private build: no PROBLEM lines, readback 0, 0 unconnected; DRC the 111 known
clearance items + 5 on other layers / zones; trackcheck B.Cu 106 joined, 0 open / extra / loose. Crops / logs
`work\B\views\zbw\` (`zc_B.Cu.png`, `zc3.txt`, `build.txt`, `b_*` / `f_*`, `pk_<name>_photo / _build.png`).

**Files:** `B/decisions/zones/bcu_west.yaml` ZBW01-ZBW05, `B/decisions/joins/bcu_west.yaml` JBW001-JBW027; no local rule.

**Sides / corners** (decided vs raw): top y 23.1 vs 22.8-23.3; left x 30.7 vs 30.3-30.6 (fit 30.74); bottom y 440.49 vs
439.8-440.5; TL arc R 131.0 about (161.7, 154.1): radial edges 130.6-131.4; **BL arc R 97.4 about (128.1, 343.09)**
(orchestrator, from the F.Cu review), tangent to both sides: between H9 / H10 the photo's edge flat at y ~435.6 for x
94-101, a tangent arc through it R 97.25 (97.4 within 0.04 there, +-0.9 at the ends); elsewhere inside the H5 / H9 / H10
clearances.

**Zones** (`min_width` 3.0, connect solid, pads by join entries): ZBW01 westg01 (priority 0: main body + N1 + P2 in one
zone; **N1 3.96 by the rules**, carrying C15.2 / VW030 / VW031's join); ZBW02 westg12 (J5's piece, 1: TP1's clearance, J5's
pocket and H12 keep it apart from P2 by the rules); ZBW03 westg03 (2); ZBW04 westg02 (3); ZBW05 westg08 (+2V8, 9: above
the GND zones so the zone-to-zone 7.87 makes g03's finger top at 291.2, photo 291-292; its W edge 1 mil inside R2's E
lands). **Free edges only where two GND pours the photo keeps apart would merge**: the channel x 355.4 / 387.4 (one
straight line each, between g01 / g12 and g02 / g03; measured 355.2-355.6 / 387.25-387.55); one notch beside TBA027 so P2
joins the main body only through N1 (the user's step-5a choice; offset 11.92 from TBA027's axis = the photo's channel).

**Joins** (standards unless listed): closed rings **7.2** (not 11.0): VW009 (6.9 design), VW029 (~7.5), VW017 (11.0 left
240 + 190 mil^2 of photo copper undrawn); VW011 the same 7.2 ring + one N neck 9.84 wide (cut 10.0-10.2 raw); VW007 /
VW012 relief pieces on one half only: standard spokes + one 37.5 spoke covering the solid half (E / W); VW033 a relief
with N / E / W spokes (the survey right, the brief's "solid" not); C28.1 N + S, C5.1 N + W; J3 one SE spoke (5.54 design,
standard); U1.2 / C27.1 / R22.1 pockets without spokes (joined by their step-5 tracks); solid (no entry): VW001 / VW003 /
VW032 (inside their lands), VW021, VW023, VW028, VW030, VW031, Q1.1.

**Pockets without a cause** (filled; crops `pk_<name>_photo / _build.png`)

| name | where | mil^2 | crop |
|---|---|---|---|
| TBA024 channels | both sides of TBA024, VW009 to C16.1, x 227-283, y 190-265 | 1233 | tba024 |
| K3 | the left band round VW017 / H7 / H8, x 47-104, y 258-337 | 842 | k3 |
| TBA025 channel | round TBA025, x 79-104, y 294-310 | 238 | k3 |
| Q1W | the dark band E of the Q1.1-VW021 copper, x 63-91, y 315-343 | 369 | k3 |
| TBA027W | the W channel beside TBA027, x 152-178, y 374-406 | 246 | tba027w |
| P2ARC | the curved band W of C15.2's pocket, x 208-227, y 385-414 | 207 | p2arc |
| VW011NW | NW of VW011's neck, x 308-334, y 176-197 | 198 | vw011nw |
| VW012W | W of VW012, x 396-415, y 200-228 | 275 | vw012w |
| G08 | +2V8 lobe S of the stub (116), the notch above it (66), R2 land gaps (3 x ~35) | ~285 | g08 |
| K1NW | K1's NW lobe, x 305-320, y 265-278 | 60 | k1nw |

None joins pieces the reading keeps apart. The survey's K1 and "strip W of R2" are not pockets: other-net clearances enclose
them, KiCad drops the islands, they come out bare as on the photo.

**Known places (rule kept):** H4's ring 7.0 (105 mil^2 undrawn), U1.2 to the band 7.34 (85), J4's top 21.5, TH2's N / W arc,
g03's finger W edge (TBA019's 7.0 rule vs the photo +1.7: 114), C7.2's W pocket ~2.4 wider on the photo (2 x 22), land-corner
slivers at R28 / C28 / U1.3 (20-52 each). zonecheck box 25-570 x 18-445: MISSING 396 mil^2 (mostly H4 / U1.2 and other
drafters' track widths), EXTRA 5285 (the pockets and places above + slivers).

**Look first:** (1) **the original seems to keep its pours ~7 mil from its own GND tracks and some GND vias**: this explains
the VW009 / VW029 / VW011 rings and most channel pockets (TBA024, TBA025, TBA027, Q1W, VW011NW); the tools cannot express a
same-net clearance, so the channels are filled and listed; a zone-to-track `physical_clearance` rule might reproduce them
(untested; a layer-wide decision; zbe's VE031 ring is the same kind); (2) the TBA027 notch (the one free edge beyond the
channel, kept so N1 stays the only join); (3) VW007 / VW012's 37.5 spoke for the solid half; (4) ZBW03's line from TBB013's
bend to FID5's centre and zbc's ZBC01 line to (545.6, 399) form a small triangle by FID5 (no fill, no extra join in its
build: check on the combined build).
