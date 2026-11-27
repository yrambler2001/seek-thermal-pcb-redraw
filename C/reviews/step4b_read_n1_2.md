# Board C step 4b: reader n1_2 (team 1, In2.Cu) -- 2026-11-27

Saved by the orchestrator (the agent returns text). Opus, strictly visual. File `C/netlist/team1/In2.Cu.yaml`;
`netcheck.py --layer In2.Cu` 0 problems. 13 groups (50 objects), 88 isolated.

Method: by eye on `view.py` crops (overviews, 120-mil tiles, 40-90 mil crops at zoom 8-16 for U2's via field and every
close pair / narrow neck); `measure.py cut` along traces and across necks; brightness sampled at 8 directions, 7.2 and
11.5 mil from every via to sort pads from bare barrels (each checked on the crops); no thresholding / region-finding
script. Views `work\C\views\n1_2\`.

**Groups:**
- i2g01, the main pour: the whole board except the laminate field under U2; joins 25 vias (spokes or direct).
- i2g02: TH2.1 + VW001. TH2's big pad sends copper out in one place only, at its south-west (brightness samples all
  round the clearance: no other exit); the trace runs to (400, 437), west, north along x ~320, north-east into VW001.
- Two-member traces: VW024-VCW026, VCW010-VCW037, VCW013-VCW036, VCW008-VCE032, VCE009-VCE035, VCW004-VCE027 (a loop
  trace round the top and east of the via field), VCE007-VCE011, VCE015-VE028 and VE009-VE022 (wide, raw 9-9.7).
- i2g07: VCW009, VCE023, VCE033 (a trace from VCE023 meets the VCW009-VCE033 trace in a T at (838, 325)).
- i2g10, a closed pour island inside the loop trace: VCE002 + VCE016.

**Isolated:** 87 vias with a bare barrel (d 9.3-11.7) in a dark clearance; VW025 has a pad but sits on a small closed
pour island with nothing else on it.

**Doubtful (decided; worth a second look):**
- The main pour joined only through narrow necks: under VCW002 at (688, 56), 6.3-6.5 wide; through VCE001's pad and
  spokes at (891, 39); along the bottom strip y ~446-454, only ~5 wide at x 825-915 and ~7 at x 428-452 (scratched; cut
  every 20 mil); a 7.4 neck at (425, 297.7); a 6.8 gap at (401-404, 140).
- A scratch over the TH2-VW001 trace at (320, 420-422): the trace reads 0.7-1.3 there and 3.2-4.1 on both sides on
  the same line -> a scratch, the trace continuous.
- VW025's island (x ~345-432, y ~365-427): closed by eye; if it leaks to the main pour, VW025 joins i2g01.
- i2g10 (VCE002 + VCE016): closure checked by eye; VCE002's pad only 4.4 from the loop trace at (756.5, 63.5).
- VE016 (1212.6, 214.4): its barrel 5.0 from the edge of the VE009-VE022 trace -> not joined.
- A pale patch in U2's laminate field (x 765-800, y 330-390): brightness ~166 (copper ~228, laminate ~125-140) -> a
  lower layer showing through, not In2 copper; no via depends on it.

Agent usage: ~283k tokens, 275 tool calls, ~51 min.
