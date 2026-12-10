# Board C step 5 batch 2: F.Cu east drafter fe -- report (2026-11-27)

Saved by the orchestrator (the agent returns text). Opus. File `C/decisions/tracks/F.Cu/east.yaml`, 12 entries
(TFE001-TFE012) for 11 of its 14 groups (g02, g36-g48). Crops `work\C\views\fe\`.

**Drawn** (raw widths; F.Cu design = raw + 0.2)

| group | entry | path | raw width | class |
|---|---|---|---|---|
| g38 | TFE001 | VCE019 -> x 836 -> y 391.5 -> VCE029 | 2.15-2.83 | thin `w 3` |
| g37 | TFE002 | VCE022 -> x 904.95 -> y 369.4 -> x 940.1 -> VCE035 | 1.97-3.12 | thin |
| g36 | TFE003 | VCE023 -> diagonal x-y 618.6 -> y 373.6 -> VE030 | 2.40-2.77 | thin |
| g40 | TFE005 | J2.2 -> over VE038's ring -> x 1163.35 / 1148.35 -> VE015 | 2.24-3.08 | thin |
| g41 | TFE006 | J2.3 -> over VE034's ring -> x 1155.55 / 1140.5 -> VE017 | 2.30-3.14 | thin |
| g42 | TFE007 | J2.4 -> y 281.5 -> VE021 | 2.46-3.05 | thin |
| g39 | TFE004 | J2.1 - VCE014 link | narrowest 9.57 | wide `w 9` |
| g43 | TFE008 | J2.5 - VCE015 link | narrowest 8.49 | wide |
| g45 | TFE009 | L27.1 - VE022 link, rounded bend | narrowest 8.55 | wide |
| g48 | TFE010 | U1.1 - VE032 - VE035 - C7.1, vertical at x 1191.3 | narrowest 8.66 | wide |
| g47 | TFE011 | U1.2 - VE033 - VE036 - C7.2 | narrowest 8.48 | wide |
| g02 | TFE012 | dead-end finger E from the thin GND strip at x ~1157.7 (the N1 neck), (1160.2-1177, 279.45) | 6.48-6.84 | own width 6.8 |

**Not drawn (zones step)**
- g02: the large pour except the finger, incl. the N1 sliver (x 1157.7, y 245-313, 1.4-1.8), the region (1158-1178,
  312-345), the irregular strip at x ~1175, y 345-420 (3.3-6.0); every member joins by solid copper or spokes.
- g44: pour piece P_J with VCE016's neck at (902-912, 264-270), the arc neck round VCE022, the band along x-y 638
  (10.7-11.1), the arm into VE027, the tapered finger to (1003, 364).
- g46: the VIN_LDO area (1183-1222, 310-340) joining L27.2, C14.2, U1.4, U1.3.
- g47: U1.5's broad neck into U1.2 at (1208-1214, 356-364).

**Places to look at**
- TFE012: drawn as a constant-width dead-end track at its own width (the brief's stub rule); could be pour instead;
  loose until the zones step.
- TFE009 L27.1 - VE022: not in the survey's list of wide links; drawn as a link (a land-to-via band of constant width);
  a small VIN zone is the alternative.
- U1 bands TFE010 / TFE011: ~9 wide between the vias: drawn as wide links, not area.
- USB traces at the vias: they touch VE038 / VE034 only at the ring edge (a point on each trace at the via's x, inside
  the ring, so KiCad joins them); at VE015 the trace runs at the ring's rim, at VE017 7.2 off centre: both end where they
  meet the ring with a 45-degree stub to the centre.
- J2.2 / J2.3 exits: each vertical runs just outside its land's edge, 6 off the land centre; the diagonal from the land's
  bottom ends 1.8 inside the land.
- g38 at VCE019 (820.4, 263.4): the trace's line passes 0.71 off the via centre (more than the 0.5 shift allowed): the
  measured line kept.
- USB diagonals near (940-990, 280-325): drift +-0.3 across along their length; drawn exactly 45 degrees on the mean.

**Checks**
- `draw.py C --work fe --drc`: no PROBLEM line, no off-45 segment. DRC: 39 clearance errors: 37 between USB_DM_CONN and
  USB_DP_CONN (drawn gap 4.60-4.96 vs the 5.0 rule; the photo reads raw 4.73-5.28 at 7 spots, design 4.53-5.08: a 0.2
  shift cannot clear 4.6, both kept on their measured lines); the 2 known ones (via VCW003 vs U5.6, via VE022 VIN vs
  C23.2 on B.Cu); H5's edge; dangling TFE012 and T3017 (In3).
- `trackcheck` (its 14 groups): 10 joined (g36-g43, g45, g48); g47 open (U1.5 alone until its neck zone); g02, g44, g46
  not drawn (zones); 0 extra joins; 1 loose (TFE012).
- Every trace looked at over the photo with the overlay.

Agent usage: ~300k tokens, 120 tool calls, ~19 min.
