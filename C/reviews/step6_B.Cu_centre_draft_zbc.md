# Board C step 6c batch 3: B.Cu pours, centre part -- drafter zbc (2026-11-28)

Opus; ~522k tokens, 152 tool calls. The drafter's final report (saved by the orchestrator):

All five centre B.Cu GND pieces drafted; the private build `--work zbc` is clean: B.Cu trackcheck 119 groups joined,
0 open, 0 extra joins, 0 loose; DRC 63, all known items, 0 unconnected (the B.Cu pour unconnecteds gone); no PROBLEM
line, no zone without fill.

**Files**
- `C/decisions/zones/bcu_centre.yaml`: 5 zones, ZBC01-ZBC05, priorities 5-9, GND, min_width 2.5, thermal 8.95 / 6.8.
- `C/decisions/joins/bcu_centre.yaml`: 13 joins, JBC001-JBC013.
- No rules file: every join survives the general rules.
- Helpers `ed.py` and `rays.py` (they only batch `measure.py`), crops and edge grids in `work\C\views\zbc\`.

**Pull-back.** Only ZBC01 touches the board edge: top 26.21 / 26.09 / 26.05 / 26.07 raw (x 708-866), drawn at y 26.15
(survey 26.07). Both corners are the copper's own and traced: the west one against VCW002's clearance (which makes the
west edge), the east one into the free 45-degree chamfer (x + y ~899.5, bending to 901.7). No other piece reaches the
outline: under J1.6 / J1.8 the copper stops at the lands' own bottoms.

**The pieces**
- **ZBC01 (eastg01, top strip)**: U2.A5-A2 one N spoke each; the cusps between the balls cut at the photo's tip
  depths (49.25-51.15), with a dip under each spoke so it reaches its ball; the fillet between VCW002 and A6 traced. A1
  not joined (the A1 -> VCE001 GND trace 7.2 from the chamfer).
- **ZBC02 (eastg43)**: VCE016 E spoke, VCE021 W spoke, the pour wraps VCE014's bay; free edges traced: the lobe tip
  and its bottom, the bottom-left corner, the rounded NE and SE corners.
- **ZBC03 (eastg34, under U6)**, one piece: U6.1 S spoke plus a 9.4 link into VE005; VE005 S / E / W spokes; C18.1 N /
  E spokes (no S spoke on the photo: the survey's "S" is the TBE014 link track); VE011 a closed ring (gap 9.6), joined
  by tracks only; free edges: the body's top and bottom, the foot (C21.2 stays unjoined), the tip of the region right of
  VE005, the blob's left end; three rectangle holes square off C18.1's relief corners (KiCad rounds them: 14-20 mil^2
  extra copper each).
- **ZBC04 (eastg61)**: J1.6 and J1.8 solid; VE037 joins through one broad 9.1-wide SE link: the link traced and the
  via left solid (a centred KiCad spoke sits 0.9 off the photo's link); traced also the finger, the dark arc between
  J1.6 and J1.8, the notch above J1.8; the closed slot a hole. It ends at x <= 1128, clear of the east drafter's ZBE07.
- **ZBC05 (eastg53's piece below C10.2)**: C10.2 S spoke; the cross-bar's top a free edge at y 365.1 (it also keeps
  VE027 unjoined); the rest rule-made (J1.1, J1.3, TDI, VE030).

**Known differences seen in the build**
- The USB0 pair -> eastg43 gap: the rule leaves 0.3-0.4 less copper.
- At J1.1's and J1.3's top corners the photo's gap is 1.0-1.6 wider than the rule (extra copper 9.9 + 9.3 mil^2): the
  rule stays.
- The L3.1 rule cuts the blob's bottom by ~0.6.
- KiCad's sharp corners where two clearances meet: J1.7 / VE034 (7.1 mil^2), VE030 / J1.3 (6.8), the blob's bottom
  right (8.4).
- Several spokes read 0.25-0.4 off the standard width (VCE021 W 7.25, VE005 E 7.2): the standard kept (noise).
- C10.2's spoke 0.8 off-centre (KiCad centres spokes).

**zonecheck** (box 690 20 1125 445): MISSING 110 mil^2 (14 blobs), EXTRA 294 (42 blobs), most of it the west drafter's
bottom pour and U2-area tracks inside the box. Per piece MISSING / EXTRA: ZBC01 0 / 5, ZBC02 4 / 8, ZBC03 37 / 27 (the
missing on the C18.1-VE011 link and other track flares, not the pour), ZBC04 0 / 7, ZBC05 0 / 40.

**What a reviewer should look at first**: (1) ZBC04: VE037 left solid with its link traced, rather than a spoke; (2)
ZBC01: the cusp cuts and spoke dips, and the spoke widths (kept 6.8; they read 6.42-6.75); (3) ZBC03: no S spoke on
C18.1, the three corner holes; (4) JBC013: C10.2's relief keep-out applies to every B.Cu zone in x 974.5-1011.3, y
328-365 (nothing else there now, but it would cut any later fill along that row); (5) free edges that copy the
original's 7-8.6 gaps to GND tracks: ZBC03's body bottom above TBE012, its blob edge along TBE014, ZBC01's chamfer
beside TBD007.

Aside: the combined build has one teardrop piece fewer than the shared build: the ~500 mil^2 B.Cu teardrop at (1304,
288.5) in the U4 area (orchestrator: L8.2's, turned off by the east drafter, TDB01).
