# Board C step 9: drafter v9t (variants: tracks and vias, 2026-11-30)

Opus; ~224k tokens, 60 tool calls. The drafter's final report (saved by the orchestrator). The user's choices 1a, 10a
and the settled VIN-track fix. Part files `C/decisions/variants/jlcpcb.tracks.yaml` / `pcbway.tracks.yaml`: 10
`track_paths`, 2 `vias`, 2 `drop_rules` (same track geometry on both fabs; only the via pad sizes differ).

**1a, gaps after widening to 4** (target 4.03 per gap, as D; each nudged run moves straight sideways, its corners slide
along the unchanged neighbouring legs):
- USB0_DM / DP B.Cu (TBE005 / TBE006): three parallel runs apart by 0.125 / 0.356 / 0.255 per side (symmetric): gaps
  3.78 / 3.32 / 3.52 -> 4.03.
- USB_DM / DP_CONN F.Cu (TFE005 / TFE006): eleven runs 0.038-0.215 per side, symmetric: 3.60-3.96 -> 4.03; the three
  diagonals at 4.13-4.75 unchanged; the points over VE034 / VE038 stay inside their rings. Side effect: the F.Cu
  teardrops at VE015 / VE017 / VE034 / VE038 (lost in the probe's 4-mil build) are back as faithful.
- XTAL1 (TBE001): the y 54.14 run 0.29 down, away from C20.1: 3.74 -> 4.03; C20.2's stub TBE002 follows the junction.
- CAM_DATA (first diagonals only): CAM_DATA4 (TFW006) 0.236 W, CAM_DATA3 (TFW007) 0.263 E, CAM_DATA2 (TFW008) 0.274 E:
  CAM_DATA4 / 3 3.53 -> 4.03; CAM_DATA2-3 4.03; CAM_DATA5-4 4.27 -> 4.03; CAM_DATA2-VW015 4.53 -> 4.25; CAM_DATA5 not
  moved. Every gap on the edited tracks >= 4.02 (the untouched CAM_DATA4 / 5 vertical pair).

**VIN track T2012 at VE016's hole (In2):** the vertical 0.375 W: 7.67 -> 8.05 (both fabs, as D's VU038; JLCPCB alone
would need ~0.2); the diagonal from VE009 keeps its line; a 0.375 stub hidden inside VE022's In2 pad.

**10a, VE012 / VE013's In1 pads:** JLCPCB d 12.0 (ring 1.975), PCBWay d 16.25 (ring 4.1); the step-8 exceptions
`via_VE012_VE013_dia` / `_ring` dropped in both variants. The pads sit in the In1 plane's own GND disc: no other net
touched, no via findings, In1 fill unchanged. PCBWay: the pads reach 2.3 into the bare bar between the two vias (the
bar stays open, 7.15 wide; visibly different from the photo).

**DRC before -> after:** JLCPCB 78 -> 25, PCBWay 79 -> 26: clearance 52 -> 0, hole clearance 1 -> 0; connection width
24 / 25 and T3017's dangling remain (the pours' work).

**Doubtful:** the In4 VDD / +2V8 split fills differently between builds (two JLCPCB builds with the same copper: 25 / 24
connection-width warnings): the In4 neck at (663, 342) (2.66 / 3.05) comes and goes; it is not caused by PCBWay's 0.2 mm
holes alone (it also shows with 0.157 mm). T2012 one size for both fabs (8.05). The mask drafter's part files appeared
in the builds (no conflict).

**Crops** `work/C/views/v9t/` (photo | faithful | variant, cross on the spot): `v01_usb0_BCu.png`, `v02_xtal1_C20.png`,
`v03_usb_conn_west.png`, `v04_usb_conn_south.png`, `v05_usb_conn_east.png`, `v06_cam_data.png`, `v07_T2012_In2.png`,
`v08_VE012_VE013_In1.png` (both fabs). Private builds `--work v9t_j` / `v9t_p`.
