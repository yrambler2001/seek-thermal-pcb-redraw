# Board C step 5 batch 2: F.Cu west drafter fw -- report (2026-11-27)

Saved by the orchestrator (the agent returns text). Opus. File `C/decisions/tracks/F.Cu/west.yaml`, 23 entries
(TFW001-TFW023): the 17 plain-trace groups (g03-g19) and the plain-trace parts of the west pour g01. All thin `w 3`
except one wide link `w 9`. Crops `work\C\views\fw\`.

**Drawn** (raw widths; F.Cu design = raw + 0.2; flares at lands and rings read 3.4-4.4)
- g03 U3.2 - VW010: short straight run, 2.95-3.14, thin.
- g04-g08 (U3.4-U3.8 to VW005, VW002, VW003, VW006, VW008): E from the land, NE diagonal, N, then NE or E into the via;
  2.2-3.2, thin.
- g09-g12 (U3.9-U3.12 to VW011, VW012, VW015, VW017): E, then a NE diagonal into the via; g09 has a short vertical at
  x 398.5 meeting VW011's ring through a flare, a 45-degree stub to the centre; 2.1-3.3, thin.
- g13-g15: the long runs to VCW025, VCW027, VCW029; g14 passes S of VCW025, climbs to y 311.6, then SE into VCW027;
  2.2-3.1, thin.
- g16, g17: E, then a SE diagonal into VW023 / VW022; 2.2-3.0, thin.
- g18 U3.19 - VW021: straight, ending inside the ring 2.2 below its centre; 3.8-4.0 (the whole link flaring), thin by the
  link rule.
- g19 U3.21 - VW026: an S-curve drawn as 45-degree steps; 2.6-3.4, thin.
- g01 (GND), plain traces only: U3.1 - VW009 and U3.20 - VW025 (thin); the thin bridges from U3.18 and U3.20 W into the
  pour (2.8 raw), drawn to x 297.7 (~3 inside the pour's edge); C22.1 - VCW006 (thin solid link, 2.4-3.0); C25.1 -
  VCW001 (wide solid bar, 9.6-10.3 raw, `w 9`).

**Not drawn (zones step, g01 the west pour)**
- The pour (x below ~650, its S part at x 565-660 along the bottom edge); U3.1's broad neck N into the pour (x 308-318,
  y 185-200); VW009's ring top into the pour (~12 wide); VW025's E neck (~7 wide); the spokes of VW014 (4), VCW001 (W,
  S), VCW006 (N, W), VCW020 (W, N), VCW033 (N, E, S), C25.1 (S), C22.1 (W, S).

**Places to look at**
- C25.1 - VCW001 bar (x 613-622, y 33-43): its top edge lines up with the pour's top edge; could be pour between two
  reliefs; drawn as a track by the very-short-link rule.
- g08 / g09 diagonals around (376, 254): photo gap 4.3-4.8 raw (4.1-4.6 design); kept on their measured lines; drawn gap
  4.53.
- g10 by VW015 around (401, 252): on its measured line the track sits 4.87 from the drawn ring; the photo shows 5.70 raw
  (the ring's NW edge reads ~1 inside the drawn circle).
- Shifts for the 5-mil clearance (within the 0.2 allowance, each in its note): g06 diagonal 0.06, g07 vertical 0.08, g09
  diagonal 0.14, g10 diagonal 0.16.
- U3's lands sit up to +-0.5 off their drawn positions on the photo, every run centred on its photo land: each run's
  horizontal drawn on the drawn land's centre (a shift of 0.45 at most, g04).
- Ends just off a via centre: g14 (0.58 from VCW027), g17 (0.55 from VW022), g19 (0.62 from VW026) stay on their measured
  lines with a short 45-degree or straight stub to the centre.

**Checks**
- `draw.py C --work fw --drc`: no PROBLEM line, no off-45 segment. DRC items of its own: the g08 / g09 clearance (3
  segment pairs, 4.53, as on the photo); the two dangling warnings are the U3.18 / U3.20 bridges (they end in the pour,
  waiting for the zones). The rest are other drafters' or known items (the USB pair, via P2_2 vs U5.6, via VIN vs C23.2,
  H5's edge).
- `trackcheck` (its 18 groups): 17 joined; g01 open in 8 pieces (a pour, as expected); no EXTRA JOIN; the one `loose`
  (TFE012) not its own.
- Every trace looked at over the photo with the overlay.

Agent usage: ~322k tokens, 131 tool calls, ~24 min.
