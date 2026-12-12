# Board B step 5: In3.Cu drafter t3 (2026-12-01)

Opus; ~277k tokens, 103 tool calls. The drafter's final report, saved by the orchestrator. File
`B/decisions/tracks/In3.Cu/all.yaml`, 14 entries T3001-T3014; crops `work\B\views\t3\`.

All 13 groups drawn as plain tracks (In3 has no pours / islands / areas). trackcheck (the 13 groups): 13 joined, 0 extra
joins, 0 loose; build: no PROBLEM line, no off-45 segment; six DRC clearance errors involve the traces, each a gap the
photo shows below 5 mil. Raw widths, offset 0, each spot the median of 5 cuts 1 mil apart.

- g01 VW020 -> VCW005, T3001, thin w 5: 17 spots 3.7-5.06 (mean 4.49); the streaked / glass west part (x < 490) 3.7-4.7,
  the clean east part 4.5-5.1: no constant width below ~4.4 along the whole run -> thin, not an own width.
- g02 VCW013 -> TH2.1, T3002, thin (3.8-5.65; low spots on glass). The vertical at x 512.7 passes ~37 mil east of TH2's
  centre: ended where the photo's flare starts (y ~325), then a 45-deg SW stub to TH2's centre (a first version ended
  on TH2's pad ring at r 25: KiCad then removed TH2's In3 pad and g02 showed open; the stub has to reach the hole).
- g03 VCW004 -> VCE019, T3003, thin (4.56-5.54); the neck out of VCW004 runs 5.7 off the via centre: a short east stub
  inside the pad joins the centre.
- g04 VCW007 -> VCE026, T3004, thin (4.23-5.55).
- g05 VCW011 -> VCE033, T3005, thin (4.63-5.64); the last diagonal passes 7.5 off VCE033's centre: a short east stub
  inside the pad.
- g06 RESET_N, thin: T3006 trunk VCW012 -> VCE034 (3.96-5.72), T3007 branch from the T at (840.7, 321.1) to VCE023
  (4.26-5.50).
- g07 VCW014 -> VCW033, T3008, thin (4.63-5.65).
- g08 VCW018 -> VCW032, T3009, thin (the SE diagonal 2.9-4.4 under streaks running along it; the verticals 4.3-5.6).
- g09 VCW023 -> VCE024, T3010, thin (4.53-5.60).
- g10 VCE008 -> VCE036, T3011, thin (4.40-5.38).
- g11 VCE006 -> VCE011, T3012, thin (5.15-5.81, heavily streaked).
- g12 VCE014 -> VE028, T3013, wide w 10.83 (9.42-11.18, mean 10.40).
- g13 VE020 -> VE021, T3014, thin (3.61-5.12, low on glass at the east end).

Unsure:
- Ends kept on the measured axis instead of the via centre: VCW013 (0.9 off), VCE019 (0.92), VCE014 (0.5), VE028
  (0.57), VE020 (1.8), VE021 (0.4), VCE011 (0.2): all inside the 6.05 / 9.0 join radius.
- g03's long horizontal (x 650-780): 81.2-81.9 at x 690-715, 82.1-82.5 elsewhere: drawn straight at 82.2 (median of 27).
- Noisy diagonals: g04's (single cuts 794-799, drawn x-y 797.2), g08's (drifts 315.0 -> 313.7, drawn 314.5); g10's jog
  at (823, 366) rests on one spot.
- Rounded bends drawn as 45-deg chamfers: g04 into VCE026 at (943, 336), g10 at (770, 297).

DRC tight spots (photo gap / drawn):

| spot | photo | drawn |
|---|---|---|
| g03 - VCW011's pad (700.2, 86) | 3.86 | 4.0 |
| g03 - VCW012's pad (732.3, 87.4) | 4.20 | 4.5 |
| g03 - VCW007's pad (731.8, 78) | 3.9-4.1 | 3.2 |
| g01 - VCW004's pad (574.8, 79) | 3.65-4.48 | 4.0 |
| g07 - VCW018's pad (681, 161.6) | 4.1-4.5 | 4.6 |
| VCE023 pad - VCE026 pad (928, 326.5) | 3.44-3.53 | 4.6 |

g03 - VCW007 draws smaller than the photo: VCW007's photo pad reads small (17.7 under streaks) against the drawn 19.2.
VCE023 - VCE026: both vias joined here, so both get In3 pads; the gap comes from the pad size, not a trace. Other DRC
clearance errors: U3's finger gaps (17) and the In2 tracks; 136 via_dangling warnings. Helper: the drafter's scratch
`t3/cuts.py` (batches `measure.py cut`).
