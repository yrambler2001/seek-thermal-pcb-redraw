# Board B step 5: In2.Cu drafter t2 (2026-12-01)

Opus; ~313k tokens, 122 tool calls. The drafter's final report, saved by the orchestrator. File
`B/decisions/tracks/In2.Cu/all.yaml`, 14 entries T2001-T2014; crops `work\B\views\t2\`.

All 11 groups (g01-g11) drawn; none is a pour, island or area. Private build: no PROBLEM line, no off-45 segment;
trackcheck In2 11 joined, 0 open, 0 extra joins, 0 loose. Raw widths = medians of 5 cuts, In2 offset 0.

| group | entries | class (raw) |
|---|---|---|
| g01 VW015 - VW025 | T2001 | thin w 5 (3.8-5.1; lower on the pale glass patch) |
| g02 VW027 - VCE029 | T2002 | thin (4.1-5.6) |
| g03 VW006 - VCE024 | T2003 | thin (4.3-5.5) |
| g04 | T2004 (VCW001 - VCW025), T2005 (VCW025 - VCE020); the trace runs through VCW025 | thin (3.2-5.6; low values on streaks) |
| g05 VCW005 - VCE022 | T2006 | thin (4.2-5.6) |
| g06 VCW019 - VCE017 | T2007 | thin (4.8-5.3) |
| g07 VCW016 - VE002 | T2008 | thin (4.1-5.5) |
| g08 VCW020 - VE003 | T2009 | thin (4.8-5.3) |
| g09 VCE012 - VE006 | T2010 | thin (4.5-5.6) |
| g10 | T2011 (VE032 - VE008), T2012 (VE008 - the junction to VCE013): wide w 10.83 (9.95-12.2); T2013 (W branch to VCE010, ends on T2012's centreline): thin (4.6-5.5) | as stated |
| g11 VCW028 - VE016 | T2014 | thin (4.0-5.5; a 6.0 reading at a bend) |

Via ends: runs whose axis passes within ~0.5 of a via centre aim at it; farther off, the run stays on its measured axis
and a short stub inside the pad joins the centre: VW027 (0.9 at 45 deg), VE008 (0.7 at 45 deg, both sides of the wide
trunk), VCW025 (g04 bends inside the pad; the axis passes 7 from the centre), VE002 (axis 5.4 off; the diagonal runs on
into the pad, a 7.2 horizontal stub to the centre), VE032 (a short vertical; the pad sits below the end of the
diagonal).

Unsure:
- g09's long run y ~118: 117.9 at x 900-970, 118.9 at x 1000-1055 (a ~1-mil step, no visible jog): drawn straight at
  the mean 118.4 (the ends ~0.5 off).
- g01's diagonal: x-y drifts -87.5 -> -86.7 over 130 mil; drawn at the mean -87.15.
- VCW001's exit reads x-y ~539.6; drawn through the via centre (538.9): a 0.5 shift, at the limit.
- g11's bend (1176-1194, 208-226): a dark streak along one edge (copper reads 3.1-3.7): drawn on the visible copper's
  centre.
- g11 below VE032 measures y ~405.9 (the reading said ~402).

DRC: six clearance errors involve the tracks, all close passes the photo shows (kept on the measured axes):

| where | photo gap | drawn gap |
|---|---|---|
| g04 - VCW005's pad (595, 69) | ~3.1 | 3.55 |
| g06 - VCW020's pad (732, 173) | 3.54 | 4.05 |
| g05 - VCE017's pad (795.5, 266.5) | 4.32 | 3.75 |
| g05 - VCE020's pad (795.3, 276.6) | 4.35 | 3.85 |
| g05 - VCW019's pad (688.7, 161.7) | 4.54 | 4.6 |
| g11 - VCE024's pad (763, 331) | ~4.4 | 4.45 |

The first and last were not in the survey's list. The two g05 gaps (between VCE017 and VCE020) draw smaller than the
photo: the trace sits centred between the two pads, so no shift within 0.2 widens both. Other DRC errors: U3's lands,
the In3 drafter's tracks; the In2 unconnected items are these tracks against F / B pads (no tracks there yet).
Helper: the drafter's scratch `t2/cuts.py` (batches `measure.py cut`).
