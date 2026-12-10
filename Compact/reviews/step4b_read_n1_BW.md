# Board B step 4b: reader n1_BW (team 1, B.Cu west, x < 740) (2026-12-01)

Opus; ~370k tokens, 467 tool calls. The reader's final report, saved by the orchestrator. File
`B/netlist/team1/B.Cu.west.yaml`: **44 groups, 42 isolated objects (5 isolated entries)**; `netcheck.py --layer B.Cu
--part west --x 0 740` 0 problems. Visual on `view.py` crops; close calls checked with `measure.py level` and `width
--dark`; no region-finding scripts.

**Main groups**
- g01, the big west pour: J3.1 + VW003, VW007, C28.1, VW014, Q1.1, Q1.3, VW021, C4.1, C3.1, VW028, VW029, VW030, VW031,
  C15.2, C16.1, VW009, C5.1, C17.1, VW011.
- g02, the pour at x 388-490: J4.1 + VW001, VW002, VW004, VW008, VW010, VW012, U1.2, U1.5, C27.1, R22.1, C14.2.
- g03, the pour round C7 / TH2: VW023, C7.2, VW033.
- g04, the lower pour east of FID5: VCW029, C26.1, VCW031, C24.1.
- The rest: ~20 trace groups and 20 U2 dogbones; one via feeds three balls: U2.H6, J6, K6 all join VCW026.

**Crossing x = 740 (`ext`)**: g04 continues along the bottom band to VCE032; VW026's thin trace at y ~369 to U2.K2;
R22.2's trace between U2 rows F and G to U2.F3; VCW023 joins U2.F5.

**Places to look at again**
1. VW009 to C16.1 (226-262, 235-277): the trace from VW009 has its own clearance channels but merges into C16.1's top
   thermal spoke; C16.1 also has spokes W, E, S into g01: both in g01.
2. VW029 joins g01 only through the trace from C3.1's bottom spoke (x 163-185, y 365-405); its ring otherwise in an
   anti-pad.
3. VCW002 / VCW027 each join only a pour fragment touching no other pad or via (VCW002 a block round U2.A8, VCW027 a
   scalloped band under the K row): isolated.
4. Two groupings clear on the photo: TP3.1, VW013, R2.3, C17.2, C5.2 one trace group; R2.5-R2.8 share one band, joined
   to U1.1, VW018, C7.1, TP9.1; the two separate (14.2 dark gap at (390, 221); first read joined, corrected after
   measuring).
5. Narrowest gaps between separate groups (clean, constant-width): R9.2 / C11.1 traces (514, 149) 5.5; U2.E6 / VCW023
   (724, 185.4) 5.6; C27.2 / VCW017 and the C11.1 trace (567, 168) 6.0; R8.1's trace / VCW027 (555, 343) 6.7; the R2
   band / U1.2 (407, 240) 7.3; R2.8 / g03's strip (395, 287) 8.7.

Nothing undecided.
