# Board B step 6c: B.Cu centre pours, drafter zbc (2026-12-01)

Opus; ~478k tokens, 146 tool calls. The drafter's final report (after the orchestrator's tool fix `relief_spokes_cross`),
saved by the orchestrator. Build `--work zbc`: no PROBLEM line, no empty zone, readback 0; DRC unchanged, none of it its
zones (111 known clearances, F.Cu / In4 warnings, 0 unconnected); trackcheck B.Cu 106 joined, 0 open / extra / loose.
Crops `work\B\views\zbc\` (`K_*_photo.png` / `K_*_build.png`).

**Files:** `B/decisions/zones/bcu_centre.yaml` ZBC01-ZBC06 (all GND, priorities 10-15, connect solid, `min_width` 2.0),
`B/decisions/joins/bcu_centre.yaml` JBC001-JBC019; no local rule.

**Zones** (outlines through other-net centres / centrelines and the decided sides): ZBC01 the bottom pour (FID5 along
CAM_DATA0, K2 / VCE029 / K1, TDO_SWO, VCE036, TMS, the bottom line); ZBC02 the K-row strip (VCW027 through K10-K7 and
VCW028, back along CAM_DATA0); ZBC03 / ZBC04 the W (VCW002) and E (A5-A2) top pieces (touch only inside VCW003's keep-out);
ZBC05 pour D; ZBC06 U6's pieces, band A, the wedge with the X1 stub, the strip x 950.8. The only traced edge: ZBC04's
slanted E end (the brief's free edge; photo ~49 deg, drawn 45 at x+y 899.5, ending at A2's pocket where the photo's edge
ends). Sides: decided top 23.1 / bottom 440.49 (readings 23.57-23.86 / 440.81-440.90); no arcs. **`min_width` 2.0** (at 3.0
KiCad dropped a 3.5-5.5 wide finger the photo shows by VCW031, (686-690, 401-410)); the 3.88-3.95 strips (x 744.5, x 950.8)
hold.

**Joins:** **not solid, contrary to the survey**: VCE032 (E / S), VCE035 (W / S), VCE016 (W / N), VCW031 (S only):
standard reliefs (spokes 5.5-6.5 raw). **C24.1 not a closed pocket**: an E spoke (6.1 raw) into the sliver x 744.5 down to
the bottom band; its pocket back to the standard 9.84 W gap (a first-pass 6.7 workaround for VCW031's S spoke is gone:
with the tool fix the spoke stays whole, x 702.7-708.6, nothing missing). One exception: **C26.1's W join a spoke 11.4 wide**
(10.9-11.6 raw). Solid (no entry): VCW029 (broad E / SE join), L3.5, L3.8. Standard: A5-A2 one N spoke each, VCW027,
VCW002, VCE015, U6.1, VE005, C18.1, VE011, C21.2. The relief rings read ~10.1-10.5 gap on its vias vs the decided 11.0
(kept; thin MISSING rings, e.g. 17 + 7 mil^2 at VCE035).

**Pockets without a cause** (filled; none joins anything new):

| crop | where | mil^2 |
|---|---|---|
| K_VCW029 | W / SW of VCW029, the crescent + the dark finger down to FID5, (580.7, 398.5), x 562-604, y 383.5-412 | 282 |
| K_VCW029 | the W end of the strip above CAM_DATA0, (592.1, 381.4) | 31 |
| **K_TBE017** | round the GND track TBE017 and L3.5 in pour D, incl. between L3.5 / L3.4, x 979-1054, y 229-261 | **644 + 360** |
| **K_VE011** | round VE011, TBE019 / TBE020 and E of L3.8, x 990-1054, y 153-201 | **158 + 264 + 398** |
| K_XTAL | the top of the strip x 950.8, (953.6, 145) | 96 |
| K_XTAL | E of X1.2 / W of U6.1, (995, 111-141) | 61 + 48 |

The survey's strip above CAM_DATA0 at x 603-623 is already closed by C26.1's pocket (only its W end above remains).

**Known places (rule stays):** the X1 stub (99 mil^2 EXTRA), P_KROW (~16 MISSING under each of K10 / K9 / K8), P_A9TOP,
land and pocket corners (4-14 each), pour D's block top along DP (45 over ~1.8), the blob over L3.1 (32; photo gap ~11 vs
7.87). zonecheck: bottom box MISSING 7 blobs 86 / EXTRA 21 blobs 501 mil^2; top box 0 / 11 blobs 99; NE box 8 / 97 and 24 /
2318 (mostly the pockets above).

**Look first:** the two large pockets round GND tracks (K_TBE017, K_VE011, ~1800 mil^2); the four reliefs where the survey
said solid, C24.1's E spoke; C26.1's 11.4 W spoke; ZBC04's slanted free edge; VCE016's E flare (15 mil^2 MISSING at (974.5,
250)).
