# Board B step 6c: B.Cu centre / east-centre fixer fbe1 (after reviews rbe1, rbc) (2026-12-01)

Opus; ~265k tokens, 71 tool calls. The fixer's final report, saved by the orchestrator. Final build `--work fbe1` (build 4):
no PROBLEM line, readback 0; DRC 117 as the shared state (nothing new on B.Cu); trackcheck B.Cu 106 joined, 0 open / extra /
loose. Files: `joins/bcu_centre.yaml`, `tracks/B.Cu/mid_east.yaml`, notes only in `zones/bcu_centre.yaml` (no outline changed);
notes `FIXER fbe1 (step 6c)` on every change. Whole box x 470-1080: EXTRA 3349 -> 1253, MISSING 382 -> 472 mil^2.

- **W1 L3.5: new JBC021, a pocket with one S spoke (5.91), gap 7.87: a local exception to the 9.84 standard.** 9.84 tried
  first: it cut the band under the tab to 1.8 (< min_width) and the band's E tail (x ~1033-1088) dropped (MISSING 153 at
  (1048.2, 262.8)). With 7.87 (one gap value: the pocket follows the bar + tab outline, not the bounding box) the band stays;
  spoke filled x 1027.0-1032.9. Left: EXTRA 21.8 under the bar (pocket edge 257.3 vs photo 258.4), an 8.1 spike between the
  pocket and L3.4's clearance, MISSING 12.4 at the tab's SE corner (square pocket corner vs the photo's round).
- **W2 L3.8: new JBC022, one W spoke, standard 9.84 / 5.91;** N edge meets TBE019's channel, E edge L3.1's clearance, no
  sliver. Left (MISSING): 11.4 (W edge 1.3 out, the rule), 13.1 at (1049.9, 171.2) (the pocket corner cuts the SW corner of
  the blob over L3.1; the photo blob only 6.3 from the tab), 16.3 at (1034.6, 180) (the photo neck flares into the tab between
  TBE020 and the tab; 8.9 in rbx).
- **TBE017** (rbe1's version): path `[VCE016, [967.8, 245.598], [978.0, 245.598], [1010.3, 245.598], L3.5]`, `pour_gap [null,
  null, 7.0, null]`; VCE016's N / W spokes, L3.5's S spoke and the via teardrop intact; rbe1's D4 bit (1000-1014, 233-236)
  dropped as an island. Box x 975-1062, y 226-268 (W1 + TBE017): EXTRA 1011 -> 36, MISSING 5 -> 24.
- **TBE019** (changed from rbe1's): path `[VE011, [1014.0, 163.4], [984.0, 163.4], [971.795, 163.4]]`, `pour_gap [null, 7.0,
  null]` (a gap from VE011's centre cut the root of VE011's S spoke; a split at x 1021 lost TBE019's teardrop at VE011, at
  x 1014 it is back). Box x 978-1062, y 148-206 (W2 + TBE019): EXTRA 846 -> 24, MISSING 9 -> 41 (15.6 EXTRA left = TBE021's
  channel tip, noted by rbe1).
- **K_VCW029: new GND track TBP011** `[VCW029, [590.8, 394.3], [598.0, 394.3], [613.185, 394.3]]`, w 11.4 (its own width: six
  cuts x 598-602 10.87-11.80 raw, mean 11.47 design, outside the three classes), axis y 394.3 (the straight bottom edge
  399.65-399.93 raw at x 590-602), ends inside C26.1 on the axis (C26.1's centre 1.23 off it), `pour_gap [7.87, 7.87, null]`
  (channel cuts 7.6-7.8 design, rbc 7.6-8.6: clearly not 7.0). JBC001 C26.1 S / E only (W dropped); new JBC020 VCW029 a closed
  ring gap 7.2 (the board's closed-ring value; no pour round VCW029 to read it). The FID5 triangle and the strip N of the lobe
  dropped; C26.1 joined. Box x 558-616, y 374-414: EXTRA 312 -> 10, MISSING 11 -> 50 (the lobe's flare round VCW029: 30.6 SW
  of the 45-deg stub, 19.8 above the run at x 590-598; the via teardrop is capped at 12 wide; a vertical stub would only turn
  the SW part into ~15 EXTRA: rbc's points kept).

Not done: the 13.1 MISSING at the blob over L3.1, L3.5's square pocket corners (8.1 spike, 12.4): standard pocket-corner
effects, faint at 1x; the brief's "not to do" (pour D's top edge, J1.1's NE corner, the top side, the via relief gap).
Crops `work\B\views\fbe1\`: `l35_*`, `l38_*`, `tbe019_*`, `k29_*` (`_photo` / `_rbx` / `_fbe1`), `l35s_fbe1`, `ve011w_*`,
`vce016e_*`, `zc_{d,u,k}_{rbx,fbe1}.png`; logs `build1-4.txt`.

## Follow-up (after re-review rr4bb W1: the slot at L3.8's tab)

Not TBE020's width (a wider TBE020 on x 1030 would still leave the slot): the photo's neck flares into the tab (horizontal
cuts copper 1027.85-1039.77 at y 179, 1027.5-1041.6 at y 180.5; top edge 176.99 at x 1034.5, 178.28-178.7 from x 1036 = the
tab's top). New GND track TBP012 (`tracks/B.Cu/mid_east.yaml`) `[[1030.0, 181.24], [1037.0, 181.24]]`, w 7.48 (mid class; thin
4.33 left a 0.9 bare strip above the bar's top 182.72; 6.0 is no class); axis y 181.24 puts its top edge at 177.5 (photo
177.0-178.3), its bottom runs into the bar; W end on TBE020's centreline (a branch), E end inside the tab; clear of L3.8's W
spoke and TBE019's channel; no teardrop. Build `fbe1`: no PROBLEM, readback 0, DRC 117; trackcheck B.Cu 106 joined, 0 extra /
loose. zonecheck box x 1015-1060, y 165-200 rg10 -> fbe1: MISSING 30 -> 13 (the 13.2 = the square pocket's bite at (1049.9,
171.2), accepted), EXTRA 9 -> 15 (one new 5.9, 1.4 thick, at (1027.6, 178.2): the track's W round end past the neck's W edge).
Crops `w1_photo.png`, `w1_rg10.png`, `w1_fbe1.png`, `zc_w1_rg10.png`, `zc_w1_fbe1.png`.
