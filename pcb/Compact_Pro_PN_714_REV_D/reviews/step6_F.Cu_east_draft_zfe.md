# Board C step 6c batch 2: F.Cu pours, east part -- drafter zfe (2026-11-27)

Opus; ~552k tokens, 146 tool calls. The drafter's final report (saved by the orchestrator):

East F.Cu pours drafted: 5 zones, 24 joins; private build clean (every F.Cu group joined, no extra joins, nothing
loose, DRC count unchanged).

**Files**
- `C\decisions\zones\fcu_east.yaml` ZFE01-ZFE05 (header: method, tools, known differences).
- `C\decisions\joins\fcu_east.yaml` JFE001-JFE024 (every spoke with its measured widths).
- No local rules file (no rule cuts off copper that carries a join).
- Helpers / crops in `work\C\views\zfe\` (`ed.py`, `spk.py`, `sheet.py`, `zcc.py`, `fillat.py`: they only batch
  `measure.py` or show what is drawn; `zc_F.png`, `zcc1-3.png`).

**Zones**
- ZFE01 g02 (GND, priority 1, min_width 1.4): fills as one piece, N1 survives; holes = ZFE02's / ZFE03's outlines
  plus the closed dark pocket round VCE021 (GND but isolated on F.Cu).
- ZFE02 g44 (priority 5): P_J, the N2 arc, the band, VE027, the finger; N2 survives.
- ZFE03 VE029's piece (priority 6): one piece from the strip at (947, 227) down to VE029; N3 survives.
- ZFE04 VIN_LDO (priority 9, solid): traced to the photo; filled first, so the 7.2 floor applies wherever the GND
  outline comes closer.
- ZFE05 g47's U1.5-U1.2 neck (GND, solid): needed, track TFE011 never touches U1.5.
- zfw's outlines do not overlap; the only contact is a shared point at VCW034's centre.

**Outline / pull-back** (design; survey raw in brackets)
- Top y 25.59 (raw 25.52-25.90 at four spans) [25.65].
- Right x 1353.94 (pull-back 18.00 raw) [18.04].
- Bottom y 453.41 (raw 453.27-453.32 between x 818 and 1150) [18.66-18.71]; x 1160-1170 reads 0.2 higher at the
  strip's corner.
- Right corners: no own arcs, the edge cut through the clearances: H2 a 45-deg chord (1290, 25.59) -> (1353.94,
  89.53) (the photo's right tip starts at y 90); H3 the tip cut (1353.94, 389) -> (1349, 378) (the bare field on U1's
  east side stays out via VE028).

**Free edges traced**: the NE strip's rounded top (y ~26.4) and its west edge x 840.2; the centre piece's 45-deg
edge (x + y = 918.70) with its tip at x 638.64; an arc r 17.6 round VCW028 for the centre piece's lobe; the SE
pour's west edge facing VIN_LDO (12 points) and g02's east edge facing VIN_LDO / U1.4 / U1.5 / U1.1 (12 points, a
bump at y 349-352); the finger's tip x 1002.6 (ZFE01's hole there deliberately wider so neither GND zone fills the
dark east of it).

**Joins**
- Standard via spokes (gap 9.4 / spoke 7.1) except below; spokes read 6.4-7.4 raw at r 11.5 / 12.8 / 14.0.
- Three spokes: VCW035, VCE034, VE037, VE019 (W 9.3 wide), VE013, VE005, VCE001. Two: VCW022, VCE026, VCE031 (S side
  is track TFE013), VE020 (N / S only: the right strip is cut there), VE018, VE012, VE029. One: VCE016 (S), VE027
  (W). Four: VE006, VE010, VE011, VE014.
- Lands: R22.1, C27.1 E / S / W; C14.1 N / S + a 10.6-wide E link; U5.4 E only.
- Two non-standard gaps (measured): VE027 gap 10.9 (relief radius reads 18.8-19.1); U5.4 land gap 10.0 (reads
  10.0-10.5 raw, above the survey's 7.7-9.8).
- Draft corrections the photo forced: no N join at R22.1 (dark to the pull-back above the land); no E spoke at VE020.

**Checks**: build `--work zfe`: no PROBLEM, every zone filled, readback 0. DRC 63 violations + 4 unconnected, as
before (55 routed-copper clearances, H5's edge, 2 annular + 2 via_diameter at VE012 / VE013, 2 isolated copper (In3's
no-net zones), VCW023 dangling; the 4 unconnected all B.Cu). trackcheck F.Cu 48 joined, 0 open / extra / loose.
zonecheck box 635 0 1372 472 MISSING 437 / EXTRA 1287 mil^2 (own part ~295 / 1108).

**Known differences left (one rule per type)**
- Wider one-sided track gaps (the largest blobs, ~270 mil^2 EXTRA together, 1-1.5 thick): the photo's pour sits
  1.0-1.5 farther than the 7.0 rule on one side of several tracks, the other side as the rule: TDI W 8.4-8.5 raw;
  TFC002 E 8.2-8.3; TMS W 8.4-8.5; DM E 8.15 (at the strip); RESET_N S 8.0-8.2.
- Relief / land corners: R22.1, C27.1, C14.1 relief corners rounder than the photo, LCORN (each blob 10-27 mil^2, up
  to 3.2 thick).
- Larger clearances on the photo: VE023 W, VE031 top, H2 E / SE (~0.6-1.1), FID3 E / S (~1), VCE016's SE relief
  (19.0 vs 17.5; 13 mil^2 sliver).
- Closer land sides: R22.2 E, J2.MP's right tab top, L27.1 top 5.7 from the pour.
- H2's top tip ends ~3 short (min_width).
- The remaining MISSING blobs are trace flares (teardrops), not pour.

**For the reviewer first**: (1) the one-sided wider track gaps (kept as known differences, not traced: a decision);
(2) the non-standard gaps VE027 10.9 / U5.4 10.0; (3) the boundary spots with zfw (the centre piece's W 45-deg edge,
the VCW028 lobe arc); (4) the bay: GND / VIN_LDO priority, the g47 neck shape, the bump at y 349-352; (5) the VCE021
pocket hole and the finger / VE027 cut.
