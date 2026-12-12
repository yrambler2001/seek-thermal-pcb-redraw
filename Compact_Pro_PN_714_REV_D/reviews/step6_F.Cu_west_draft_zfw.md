# Board C step 6c batch 2: F.Cu pours, west part -- drafter zfw (2026-11-27)

Opus; ~481k tokens, 149 tool calls. The drafter's final report (saved by the orchestrator):

West F.Cu pours and the N27WP copper text drafted; private build clean of own problems (readback 0, no "zone has no
fill", trackcheck F.Cu 48 groups joined / 0 open / 0 EXTRA JOIN / 0 loose). No local rule needed.

**Files** (scratch / crops / helper scripts in `work\C\views\zfw\`)
- `C\decisions\zones\fcu_west.yaml` 3 zones: ZFW01 g01 (priority 0, 10 holes), ZFW02 VCW028's piece (priority 2),
  ZFW03 the g24 strip (priority 4); all min_width 1.4, pad relief thermal 8.75 / 6.9.
- `C\decisions\joins\fcu_west.yaml` 16 entries JFW001-JFW016.
- `C\decisions\graphics\copper.yaml` GF01 (N27WP).
- No `rules\fcu_west.yaml`.

**Edge pull-back** (my raw vs survey)
- Top 25.71 (6 spots, 25.40-26.06; survey 25.65; 0.09 deg trend) -> drawn parallel y 25.61.
- Left 17.81 (3 spots; 17.77) -> x 17.71.
- Bottom: the bow confirmed: 7 spots x 137-510 on one line (pull-back 19.9 -> 18.9, residuals <= 0.04), then flat at
  18.84 to U5.1.
- Top-left: own arc R 137.28 about (155.33, 161.76), 18 points, rms 0.18 (survey R 143.7); meets the top line at
  x 137.75.
- Bottom-left: own arc R 98.5 about (115.47, 353.32), 13 points, rms 0.34 (survey R 94.5), ending on H5's 9.0 ring.

**Free edges / pockets traced**
- U3 column: straight edge x 298.68 (drawn vertical; the 0.19 deg trend is photo); notches at U3.17 / U3.21 (296.3),
  the bump between the bridges (300.1-301.0), the TR / BR marks. The notches are smooth bites centred on lands: read
  as design. The survey's "U3.2 notch" / "U3.23 notch" are the vertical arms of the TR / BR corner marks.
- Corner marks TL / BL as holes (measured outer edge x 91.7 / 91.1; survey 94.0).
- N27WP pocket x 318.86-449.05, y 39.52-77.58, corners r 3.3 (each measured 3.15-3.66).
- VW009's west pocket (extends ~5 beyond the relief): a hole for the extra lobe.
- The arrow tip beside C22.1; the VCW020 finger beside the +2V8 trace (rules on both sides; only its end at
  (647.8, 254.2) traced).
- C22.1 / C25.1 relief pockets: the build rounds the outer corners of pad-relief pockets with r 8.75, the photo ~r 3:
  five corners squared with small holes (17-25 mil^2 each before). g24's strip: its west edge traced (avoids the same
  rounding).
- Elsewhere the outline runs over other-net items and the rules make the edge (the whole U3 fan, the VDD-block U, the
  g01 / g02 channel, the south part, VCW028's piece); the fan area leaves only 1-2 mil strips between rule and photo.

**South part**: VCW033's N / W relief, BUCK_MODE's clearance and FID2's ring close the dark channel by themselves; the
part joins the west pour only along the bottom under FID2 (as the reading).

**Joins**
- Vias, standard 9.4 / 7.1: VW014 N / E / S / W; VW009 N (+ its track to U3.1); VW025 E; VCW001 S / W (+ the bar to
  C25.1); VCW006 N / W only (the whole east side is dark; S is just the 3-mil track); VCW020 N / W; VCW033 E / S (no N
  spoke on the photo, unlike the reading); VCW028 E / S.
- Lands, standard 6.9: C25.1 E / S; C22.1 W / S; R26.1, L7.1, C13.1 E only.
- Solid: U3.1 (broad N neck), U3.18 / U3.20 (joined by their bridges; the traced column keeps the fill off the lands).
- Every spoke 6.37-7.02 raw at its narrowest (the normal spread). No closed rings among the GND vias.

**Text**: height 20.2, width 24.26, stroke 2.4, at (383.1, 59.38); the drawn ink box within 0.05 of the photo on all
four sides; the 7 and W shapes differ (KiCad's font is not proportional); in the pocket box zonecheck MISSING 138 /
EXTRA 328 mil^2, all letter shape.

**Known differences left (rule stays)**: RW / BUCK_MODE clearances 1.15-1.3 wider on the photo (EXTRA 41 at (493, 334),
38 at (547, 368)); TH2 W gap (MISSING 25 at (438, 372)); R25.2 W (MISSING 25), C12.2 W (15); via / H1 rings 1.3-1.5
larger on the photo (slivers 10-17); VCW028's piece top 1.4 off the rule (EXTRA 9); g24's y 125.6 finger vanishes at
min_width 1.4 (accepted), the y 90.6 finger stays in part.

**Checks**: zonecheck box 0 0 725 472 MISSING 387 / EXTRA 937 mil^2 (incl. the text); g24 box 36 / 17. DRC 63
violations, all known (55 clearances, H5's edge, VE012 / VE013 2 annular + 2 diameter, In3's 2 isolated no-net zones,
VCW023 dangling) + 4 unconnected (B.Cu). The two U3 bridges no longer dangling.

**Shared with zfe**: ZFW01 and ZFE01 touch only at VCW034's centre; ZFW02 and ZFE01 both run along the BUCK_MODE trace
axis (both fills 8.5 from the trace): overlap area 0, no zones_intersect, no EXTRA JOIN.

**Reviewer, look first at**: (1) the U3 column notches / bump (treated as design); (2) VCW006 N / W only; (3) the
finger and its end at the g01 / g02 channel near VCW020 (640-648, 244-255); (4) the squared relief-pocket corners at
C22.1 / C25.1; (5) the south part's join under FID2.
