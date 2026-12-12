# out/ -> output/: generated files compared (tools/output_layout.py check)

Old out, new output; 3654 file pairs compared. Result: PASS

| Class | Files |
|---|---|
| E1 | 38 |
| E2 | 985 |
| E3 | 1674 |
| E4 | 411 |
| E6 | 27 |
| OK | 519 |
| old (not carried over) | 24 |

Classes: OK = bytes equal; E1 paths, E2 dates, E3 order, E4 fill noise, E5 KiCad-save keys, E6 STEP size, E7 .kicad_prl (see the tool's docstring).

## EXPECTED (3135)

- `Compact/boardview/Compact.d356 -> camera/Compact PN 297/Compact PN 297 REV 2/boardview/Compact.d356` E3 the same 472 lines in another order
- `Compact/boardview/Compact_boardview.html -> camera/Compact PN 297/Compact PN 297 REV 2/boardview/Compact_boardview.html` E3 the same characters in another order (parts / pins in the board file's order)
- `Compact/Compact.kicad_pcb -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.kicad_pcb` E4 9 zone fill(s) differ by fill noise (XOR thinner than 5 um); the other items equal as a multiset (UUIDs, teardrop priorities masked)
- `Compact/Compact.kicad_pro -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.kicad_pro` E3 the same JSON once list order, set order inside texts and UUIDs are set aside (a run's set order; DRC exclusion keys name items by their UUIDs, new on every build)
- `Compact/Compact.pretty/BGA100_P0.8_D15.45_BU.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/BGA100_P0.8_D15.45_BU.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/FID_D27.5.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/FID_D27.5.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/FPC_59453_5P_P0.5_te__J2.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/FPC_59453_5P_P0.5_te__J2.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/MH_PTH_40_53.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/MH_PTH_40_53.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/MH_PTH_63_96.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/MH_PTH_63_96.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/NPTH_0.75mm.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/NPTH_0.75mm.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/PAD_OVAL_49.55x17.35.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/PAD_OVAL_49.55x17.35.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/PAD_OVAL_49.55x17.35_PASTE.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/PAD_OVAL_49.55x17.35_PASTE.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/PAD_OVAL_57.5x17.7_bs2.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/PAD_OVAL_57.5x17.7_bs2.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/PAD_OVAL_76.2x17.2_BW.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/PAD_OVAL_76.2x17.2_BW.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/PADS2x5_P50_24.8x17.75_bs1__J1.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/PADS2x5_P50_24.8x17.75_bs1__J1.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/PADS5_P1.25_76.8x17.65_te.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/PADS5_P1.25_76.8x17.65_te.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/QFN8_2.5x1.2_P0.5_bs1.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/QFN8_2.5x1.2_P0.5_bs1.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/RARRAY4_P0.4.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/RARRAY4_P0.4.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/SENSOR_18P_P0.229_tw.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/SENSOR_18P_P0.229_tw.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/SMD0402_P1.0mm.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/SMD0402_P1.0mm.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/SMD0402_P1.0mm__L_0402_1005Metric.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/SMD0402_P1.0mm__L_0402_1005Metric.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/SMD0402_P1.0mm__R_0402_1005Metric.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/SMD0402_P1.0mm__R_0402_1005Metric.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/SMD0603_P63.4_bn.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/SMD0603_P63.4_bn.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/SMD0805_P1.6mm_bs2.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/SMD0805_P1.6mm_bs2.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/SON8_P1.27_31x15.5_te__U5.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/SON8_P1.27_31x15.5_te__U5.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/SOT523_3P_P1.0_BW.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/SOT523_3P_P1.0_BW.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/TH_PTH_41_60_IN3_tw.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/TH_PTH_41_60_IN3_tw.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/TH_PTH_41_OV62x54_tw__Shutter_PaddleCoil_10.0x4.9x5.5mm_P8.00mm.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/TH_PTH_41_OV62x54_tw__Shutter_PaddleCoil_10.0x4.9x5.5mm_P8.00mm.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/TP_D17.3.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/TP_D17.3.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/USON8_2.5x2.5_P0.5_bn.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/USON8_2.5x2.5_P0.5_bn.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/WSON6_2x2_EP_P0.65_bs2.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/WSON6_2x2_EP_P0.65_bs2.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/X2SON4_1x1_P0.65_bm.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/X2SON4_1x1_P0.65_bm.kicad_mod` E3 equal with UUIDs masked
- `Compact/Compact.pretty/XTAL_2016_4P_bn.kicad_mod -> camera/Compact PN 297/Compact PN 297 REV 2/Compact.pretty/XTAL_2016_4P_bn.kicad_mod` E3 equal with UUIDs masked
- `Compact/fab/faithful/Compact_faithful.step -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/Compact_faithful.step` E6 STEP sizes 5838643 / 5839287 (within 1 %)
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-B_Cu.gbl -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-B_Cu.gbl` E4 copper equal as 5 um rasters after one edge pixel (kicad-cli fill noise)
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-B_Mask.gbs -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-B_Mask.gbs` E3 the same 272 drawing objects in another order
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-B_Paste.gbp -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-B_Paste.gbp` E3 the same 222 drawing objects in another order
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-B_Silkscreen.gbo -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-B_Silkscreen.gbo` E3 the same 1863 drawing objects in another order
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-Edge_Cuts.gm1 -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-Edge_Cuts.gm1` E2 equal once generation dates / times are masked (and the old paths mapped)
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-F_Cu.gtl -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-F_Cu.gtl` E4 copper equal as 5 um rasters after one edge pixel (kicad-cli fill noise)
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-F_Mask.gts -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-F_Mask.gts` E3 the same 87 drawing objects in another order
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-F_Paste.gtp -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-F_Paste.gtp` E3 the same 38 drawing objects in another order
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-F_Silkscreen.gto -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-F_Silkscreen.gto` E3 the same 641 drawing objects in another order
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-In1_Cu.g1 -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-In1_Cu.g1` E3 the same 54 drawing objects in another order
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-In2_Cu.g2 -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-In2_Cu.g2` E3 the same 133 drawing objects in another order
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-In3_Cu.g3 -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-In3_Cu.g3` E4 copper equal as 5 um rasters after one edge pixel (kicad-cli fill noise)
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-In4_Cu.g4 -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-In4_Cu.g4` E3 the same 26 drawing objects in another order
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-job.gbrjob -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-job.gbrjob` E2 equal once generation dates / times are masked (and the old paths mapped)
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-NPTH-drl_map.pdf -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-NPTH-drl_map.pdf` E2 the same text (pdftotext -raw) once dates are masked
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-NPTH.drl -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-NPTH.drl` E2 equal once generation dates / times are masked (and the old paths mapped)
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-PTH-drl_map.pdf -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-PTH-drl_map.pdf` E2 the same text (pdftotext -raw) once dates are masked
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact-PTH.drl -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact-PTH.drl` E2 equal once generation dates / times are masked (and the old paths mapped)
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact.d356 -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact.d356` E3 the same 472 lines in another order
- `Compact/fab/faithful/Compact_faithful_ENIG/Compact_faithful_ENIG_drawing.pdf -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/Compact_faithful_ENIG_drawing.pdf` E2 the same text (pdftotext -raw) once dates are masked
- `Compact/fab/faithful/Compact_faithful_ENIG/fab_notes.txt -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful ENIG/fab_notes.txt` E2 equal once generation dates / times are masked (and the old paths mapped)
- `Compact/fab/faithful/Compact_faithful_ENIG.zip -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/Compact_faithful_ENIG.zip` E4 21 members: E2 8, E3 10, E4 3
- `Compact/fab/faithful/Compact_faithful_HASL_leadfree/Compact-B_Cu.gbl -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful HASL leadfree/Compact-B_Cu.gbl` E4 copper equal as 5 um rasters after one edge pixel (kicad-cli fill noise)
- `Compact/fab/faithful/Compact_faithful_HASL_leadfree/Compact-B_Mask.gbs -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful HASL leadfree/Compact-B_Mask.gbs` E3 the same 272 drawing objects in another order
- `Compact/fab/faithful/Compact_faithful_HASL_leadfree/Compact-B_Paste.gbp -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful HASL leadfree/Compact-B_Paste.gbp` E3 the same 222 drawing objects in another order
- `Compact/fab/faithful/Compact_faithful_HASL_leadfree/Compact-B_Silkscreen.gbo -> camera/Compact PN 297/Compact PN 297 REV 2/fab/faithful/faithful HASL leadfree/Compact-B_Silkscreen.gbo` E3 the same 1863 drawing objects in another order
- ... 3075 more

