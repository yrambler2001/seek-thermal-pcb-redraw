# Step 8 review: via thermal reliefs (reviewer r8r, board C, build r8x)

Independent review of the redrawn via reliefs (smooth, symmetrical gap pieces; `relief_round` per layer). Judged
from the photos and the drawing only (`view.py --work r8x`, `items.py --kind zone,via`, `measure.py`,
`trackcheck.py`, the r8x DRC report).

**Method.** Drawn shape: the relief keep-outs (`relief <join>` zones of `items.py --kind zone`); the drawn spoke width
at a radius is the copper run between two keep-out pieces along a line across the spoke. Photo: `measure.py C cut
LAYER X Y --angle <spoke+90> --len 7` across every spoke at 9-16 radii (L / S planes 10.4-17.4 / 9.5-16.5, pours
8.6-17.4), the plateau on the spoke axis, design = raw + the layer offset (F +0.2, B -0.1, In2 -0.5, In3 -0.7, planes
0); and `cut ... --dark` through the via centre along the gap bisectors (planes 0 / 90, pours 45 / 135) for the
start and end radius of every gap piece (gaps corrected the other way). Every via with a relief was also looked at
on a 40 x 40 mil crop at 1x (photo + outlines, all six layers, 150 crops). In all: In1 33 vias / 132 spokes, In4
20 / 80, F.Cu 28, B.Cu 13, In2 28, In3 26 vias (every drawn spoke and every gap bisector).

## Findings

### W1 -- In3 VW014 (40.2, 261.3), S spoke: drawn narrow (3.2), the photo's spoke is standard

- **Photo** (`measure.py C cut In3.Cu 40.2 Y --angle 0 --len 7`, design = raw - 0.7): y 270.5 (r 9.2) 6.83 raw ->
  **6.1**, y 272 (r 10.7) 7.66 -> **7.0**; further out the copper is cut by a dark diagonal mark: y 273.5 two
  plateaus 4.24 + 1.93 (split), y 275 (r 13.7) 4.66 -> 4.0, y 276.5 3.37 -> 2.7. The spoke profile along its axis
  (cuts at r 8.6-15): 5.5 7.4 5.9 5.4 7.0 6.7 5.8 | 2.0 4.3 3.0. Both leaves stand where the standard puts them
  over the inner half: SW leaf's right edge ~37.0 raw (standard 36.9 design), SE leaf's left edge ~43.5 raw
  (standard 43.5) at y 266-272; the narrowing is only the dark wedge at (35-40, 272-277) on the outer half.
  The same via's S spoke on In2 is standard (photo ~5.8-6.3).
- **Drawing:** a centred 3.2 spoke over its whole length (keep-out pieces x 38.62 / 41.82 at y 269-275): the drawn
  SE leaf overhangs the photo's copper by ~1.7 along its whole left side, the SW leaf by ~1.6 over the inner half;
  this shows at 1x on the whole-via crop (`work/C/views/r8r/in3_x1.png`, `in3_vw014s.png`).
- Not a design exception by the brief's test: narrow only on the outer half, no neighbouring item there, both leaves
  at their standard positions inboard.
- **Fix:** the standard In3 spoke (6.7) for VW014's S spoke (drop the narrow width).

### W2 -- In3 VE036 (1216.6, 411.4), S spoke: drawn narrower (5.3), the photo's spoke is standard with scratches across it

- **Photo** (`cut In3.Cu 1216.6 Y --angle 0 --len 8`): clean reading at y 425.5 (r 14.1): 7.32 raw -> **6.6**; at
  y 421 / 422.5 / 424 the spoke is split by dark diagonal scratch lines (5.57 + 0.96, 4.99 + 0.83, 2.21 + 4.73 raw);
  the copper's outer edges there are 1212.7-1220.1, 1213.3-1219.8, 1211.8-1219.7, i.e. 7.4 / 6.5 / 7.95 raw ->
  **6.7 / 5.8 / 7.25** design, centred on the axis (1216.3-1216.5). The axis profile (r 8.6-17) reads 3.4-6.6 only
  where the cut runs along a scratch.
- **Drawing:** 5.32 (keep-out edges x 1213.9 / 1219.3), ~0.7 per side inside the photo's spoke edges.
- **Fix:** the standard In3 spoke (6.7). (Smaller than W1: ~0.7 per side, just visible at 1x on
  `in3_x2.png`.)

No other drawing errors found. Doubtful places: none that need a change (the small items are listed under "checked").

## Checked and found right

| Check | Result |
|---|---|
| **Planes In1 / In4, L standard** (disc 20.25, gap 7.45, spokes 5.4 diagonal, ends round 3.6) | spoke width drawn / photo median (In1, 17 clean vias, 68 spokes): r 10.4 6.36 / 6.68, r 11.2 5.68 / 5.88, r 12 5.40 / 5.41, r 13 5.46 / 5.45, r 14 6.06 / 6.08, r 15 7.44 / 7.42, r 15.5 8.66 / 8.95; In4 (15 vias, 55 spokes): r 10.4 6.36 / 6.72, r 12 5.40 / 5.36, r 13 5.46 / 5.35, r 14 6.06 / 5.88, r 15 7.44 / 7.34. Gap pieces (bisectors): In1 drawn 10.10-17.56, photo median 10.20-17.53 (n 59); In4 10.14-17.58 / 10.10-17.60 (n 43). The round bar ends lie on the photo's (within 0.3 from r 10.4 to 15.5; at r 16, the last mil before the outer edge, the photo is bimodal: 10.0 or > 14 vs drawn 11.1: corner noise). At 1x every bar lies on the photo's bar. |
| **Planes, S standard** (disc 18.4) | In1 (5 vias): r 9.5 6.18 / 6.79, r 10.3 5.58 / 5.90, r 11.1 5.40 / 5.53, r 12.1 5.52 / 5.69, r 13.1 6.20 / 6.35, r 14.1 7.73 / 7.67; gap 9.20-16.66 / 9.28-16.68. In4 (5 vias): r 9.5 6.18 / 6.33, r 11.1 5.40 / 5.30, r 12.1 5.50 / 5.27, r 14.1 7.74 / 7.83; gap 9.18-16.62 / 9.08-16.45. The photo's inner corner (at the disc) is ~0.3 per side rounder on In1 S only: zoom level. |
| **Pours, standard leaf** (spoke F 7.1 / B 6.9 / In2 6.8 / In3 6.7, gap to r 17.5 / 17.7 / 17.6 / 17.5, round 2.5) | spoke drawn / photo median: F.Cu (64 spokes) r 9.5 7.08 / 7.03, r 11 7.08 / 6.88, r 13 7.08 / 7.16, r 15 7.78 / 8.13; B.Cu (23) r 10 6.88 / 6.86, r 12 6.88 / 6.80, r 15 7.32 / 7.78; In2 (61) r 10 6.78 / 6.81, r 12 6.78 / 6.73, r 15 7.30 / 7.42; In3 (69, scratched layer) r 10 6.68 / 6.69, r 12 6.68 / 6.55, r 15 7.34 / 7.43. Leaf middle on the ring (photo inner edge 8.23 / 8.15 / 8.29 / 8.21 for ring 8.125); outer edge drawn / photo 17.52 / 17.60, 17.72 / 17.92, 17.60 / 17.68, 17.48 / 17.65. The same leaf on L and S vias (same ring). At 1x all leaves lie on the photo's. |
| **Plane exceptions** (drawn vs photo, spoke core median) | In1 VCE001 NW 4.48 / 4.98, NE 4.36 / 4.55; VCE021 NW 4.48 / 4.66; VE018 SW 4.28 / 4.43; VE029 SE 7.28 / 7.39; VE005 NE missing (photo: no copper across); In4 VCW002 NE 4.36 / 4.59; VE007 SE missing (photo 0.2); VE023 SE 7.24 / 7.38; VW020 SW 4.32 / 4.04: all as the photo. |
| **Plane spokes now standard** (were exceptions in 6b) | In1 VE010 NE: photo 7.0-7.5 at r 11-14, but the extra width lies all on the E bar's side (spoke centre 0.9 off the axis toward the E bar; the E bar's inner edge is ragged along its whole length, light spots inside): etch, standard right. In4 VCE030 SW photo 5.0 (4.7-5.7), VE032 NW 5.1: standard right. |
| **Plane spokes drawn standard that read off** | In4 VE004 NW (3.2-3.4 inner radii) and In1 VE020 SE (3.3): dark grinding specks on the spoke (crops `pair_ve004_ve020.png`); wider ones In1 VCE002 NW 6.3, VCE031 NW 6.2, VCW006 (three spokes 6.2-6.7, whole via), VW025 (three 6.2, whole via), VE033 SE 6.45, In4 VCE005 SE 6.5, VCW011 NW 6.1, VCW017 SE 6.1, VE023 SW 6.5 / NW 6.0, VW019 NW 6.15: within the photo's own spread of standard spokes (n 195: p10 5.08, median 5.49, p90 6.00, + whole-via etch); no missing / extra spoke. |
| **Pour exceptions** | F.Cu VE019 W 9.28 / photo 9.02; F.Cu VE027 gap to r 19.0 with one W spoke (the via in a laminate pocket, the lower-left copper's arc on the drawn r 19 arc); B.Cu VE005 W 9.40 / 9.64; B.Cu VE011, VCW035 closed gaps, joined by tracks (photo the same); In2 VW009 E 8.58 / 8.52; In2 VE020 small leaves (r 14.3; N 4.88 / 4.68, S 4.20 / 3.70, E 8.68 / ~7.8): all as the photo. |
| **Pour spokes drawn standard that read off** | In3: VE029 W 7.8, VE020 N 7.5, VE010 E 7.5, VCE016 E 7.45 (In3 standard spokes: median 6.68, p90 7.28; no clear design difference); VE011 W 8.7 only at r < 12 (standard further out); VCW001 W / E, VE012 W, VE013 N, VE037 N, VE033 N, VCW006 S, VCW020 W, VCW033 E: low readings where the cut runs along the layer's diagonal scratches; on the crops the spokes are standard. In2 VCW001 S 7.6 (noisy). |
| **Spoke sets** (missing / extra spokes) | Every pour direction (0 / 90 / 180 / 270) and plane diagonal without a drawn spoke was cut on the photo (145 places): copper across the gap only where a drawn track or neck zone crosses it (B.Cu VCE021 E, VW014 E, VCE034 N; F.Cu VCE031 S, VCW001 E, VCW006 S). No drawn spoke where the photo has a gap. |
| **VE012 / VE013, In1** | Two standard reliefs overlapping: shared bar drawn x 1250.04-1261.78 at y 177.5, photo 1250.16-1262.58; y 173: 1250.60-1261.16 / 1251.05-1261.96; y 182: 1250.66-1261.22 / 1250.66-1261.35; y 171 / 184: 1251.38-1260.30 / 1251.72-1261.32, 1251.52-1260.44 / 1251.37-1260.53; height at x 1253 / 1259: 169.70-185.12 / 169.98-185.20, 169.98-185.24 / 169.97-185.40. Left edge and both ends right; the photo's right edge runs 0.8-1.0 further out above the via line (r 18.4 from VE012, i.e. VE012's E bar reaches 5.0 from VE013's centre, where the kept small pad 10.95 ends at 5.48) and ~0.6 at the top / bottom middle (the drawn union's shallow notches): zoom level, a consequence of the kept pads. The other six bars standard and on the photo. |
| **VE012 / VE013, F.Cu / In2 / In3** | F.Cu: VE012 S + W spokes, VE013 N / E / S, the shared middle gap between the two rings (photo waist 1252.33-1259.22 = the rings' edges); In2: VE012 C-band (S spoke) outer r 15.92 drawn, photo 15.4 / 16.7 / 16.15 (NE / NW / SW, mean ~16.1); VE013 band 16.52, photo 15.8 / 15.8 / 17.5 (N / NW / NE, mean ~16.4), spokes S 6.76 / ~6.7, E 6.78 / ~7.1; In3: VE012 S + W, VE013 N / E / S, waist centred (photo centre 1255.7-1256.1, drawn 1255.9), the copper on the photo ~0.4 per side larger than the pads (In3 reads copper wide). All match at 1x. |
| **Joins** (`trackcheck.py C LAYER --work r8x`) | F.Cu 48, In1 1, In2 13, In3 14, In4 2, B.Cu 119 groups joined; 0 open, 0 not drawn, 0 extra joins; loose only Z304 / Z305 (the no-net In3 copper, decided). |
| **DRC** (`work/C/drafts/r8x/drc.json`, KiCad 10.0.8) | 0 violations, 0 unconnected, 3 excluded (VCW023 via_dangling, Z304 / Z305 isolated copper): as decided; no relief brings one net's copper onto another's. |

## Notes (not findings)

- **Pour leaves' inner ends** (spoke into the ring): the photo's spoke widens more where it meets the ring: at r 8.6
  (0.5 from the ring) photo - drawn = F.Cu +0.37, B.Cu +0.56, In2 +0.67, In3 +0.57; at r 9.0 +0.1-0.4; equal from
  r 9.5. So the original's inner-end round is larger (~0.2-0.35 per side at the ring); near the outer end the
  photo's spoke flares a little earlier (r 14-15: F.Cu / B.Cu +0.3-0.46). Neither shows at 1x on the whole-via
  crops.
- **Pads' own thermal reliefs** (e.g. F.Cu L7.1, B.Cu C17.1): KiCad's pad reliefs meet the spokes with sharp gap
  corners, the photo's gap pieces end round (r ~2-3); the outer corners are round on both. ~1 mil at each corner,
  seen only at high zoom (`x5.png`).

## Orchestrator's routing (2026-11-29)

W1 (In3 VW014 S spoke 3.2 -> standard 6.7) and W2 (In3 VE036 S spoke 5.32 -> 6.7) -> fixer f8a (with r8m W1). Notes: the pour leaves' inner ends (0.2-0.35 per side) left as they are (the user, 2026-11-29); the pads' own reliefs are being redrawn like the original (the user's choice: drafter pr8c).
