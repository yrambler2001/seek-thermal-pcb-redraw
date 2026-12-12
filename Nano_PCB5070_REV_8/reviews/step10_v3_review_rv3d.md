# Board D on the v3 photos: independent alignment review (rv3d, 2026-11-26)

Reviewer rv3d (photos + drawing only: view.py / measure.py / items.py on the plain build after the reshape). Saved by
the orchestrator; the orchestrator's decisions are at the end. Measured minus drawn, mil; crops in `work/D/views/rv3d/`.

## Summary (reviewer)

The drawing sits on the photos on all six copper layers and both mask photos, to within about 0.3 mil in general. No area
is offset by more than 0.7 mil as a whole; a handful of single features differ by 0.7-0.9 mil, and two small areas share
a consistent offset of about 0.5 mil. Only clean fits counted (circle rms <= 1.6 px, rect spread <= 3 mil, track cuts with
measured width <= 1.3 x drawn).

| Layer | Measured (n) | dx mean +- sd | dy mean +- sd | Largest single | Verdict |
|---|---|---|---|---|---|
| F.Cu | via rings 65 | +0.01 +- 0.15 | -0.01 +- 0.12 | VL006 (482.3, 358.1) +0.45, -0.31 | sits |
| | U2 lands 14, other lands 20, J1 7, P1 8 | +0.03 +- 0.16 | +0.01 +- 0.21 | C21.1 +0.56, +0.14 | |
| | track cuts 294 (207 segments) | perp. -0.03 +- 0.22; fit +0.03, -0.06 | | TFE037/1 (474.5, 381.8) -0.78 | |
| In1.Cu | clearance rings 43 | +0.00 +- 0.30 | -0.00 +- 0.23 | VL006 +0.80, -0.41 | sits |
| In2.Cu | vias 29 | +0.01 +- 0.19 | +0.04 +- 0.21 | VU007 +0.16, -0.55 | sits |
| | track cuts 243 | perp. -0.02 +- 0.27; fit +0.03, -0.05 | | T2007/3 (557.6, 345.5) +0.79 | |
| In3.Cu | clearance rings 38 | +0.04 +- 0.23 | +0.05 +- 0.22 | VL031 (611.3, 496.2) +0.61, +0.53 | sits |
| | track cuts 121 | perp. +0.04 +- 0.24; fit +0.09, -0.04 | | 0.66 | |
| In4.Cu | clearance rings 83 | -0.00 +- 0.25 | -0.03 +- 0.19 | VU048 (200.7, 264.3) -0.21, +0.54 | sits |
| B.Cu | via rings 74 | -0.02 +- 0.29 | +0.02 +- 0.24 | VU009 (167.8, 109.6) -0.53, +0.72 | sits |
| | lands 23, P1 6 | -0.05 +- 0.22 | +0.07 +- 0.32 | J3.20 -0.38, +0.85 | |
| | track cuts 455 | perp. -0.02 +- 0.20; fit -0.02, +0.01 | | TBW017/2 (75.6, 582.7) -0.98 (at a land edge) | |
| F.Mask | U2 lands 27, other lands 41 | -0.00 +- 0.28 | +0.01 +- 0.37 | U7.5 (314.1, 702.4) -0.11, +1.29 | sits |
| B.Mask | exposed lands 67 | -0.03 +- 0.32 | -0.07 +- 0.45 | P1.A1 +0.98, -0.72 | sits |

Silk on F.Mask / B.Mask (U3, R2, U6 box, logo, letters) sits on the printed silk at 8x. Sampling: 3 x 4 grid + corners,
U2, U5, J3, J1, P1 on every layer at 8x, close-ups at 12-16x.

Consistent area offsets (all < 0.7):
- Right of / below U2 (x 440-495, y 330-440): vias VL005, VL006, VL013, VL014, VL016, VL017 about +0.45, -0.28 on four
  layers (F.Cu +0.37, -0.29; In4 +0.40, -0.27; B.Cu +0.58, -0.27; In1 +0.80, -0.41); the F.Cu necks between U2 lands and
  vias at x ~474 agree (-0.7 to -0.8 at 135 deg).
- Top-left (x 140-245, y 80-215): vias about -0.3, +0.2 on every layer (B.Cu VU009 0.89, VU022 0.75).
- P1 finger row: the photo row 0.3-0.5 % wider than drawn: outer fingers up to -0.64 (A2, B.Cu) / +0.72 (A11, B.Mask),
  middle within 0.1, on F.Cu, B.Cu, F.Mask and B.Mask.
- J3 rows: on B.Mask about 1.2 closer together than drawn (top +0.5, bottom -0.7); on B.Cu +0.25 / -0.2, x within 0.5.

Elements > 0.7: In1 VL006 clearance +0.80, -0.41; In3 VL031 +0.61, +0.53; B.Cu rings VU009 -0.53, +0.72, VU070 +0.69,
-0.47 (irregular at its track), VL013 +0.74, -0.07, VU022 -0.43, +0.61, VU024 -0.65, +0.28; F.Cu TFE037/1 -0.78 perp.,
TGF008/1 +0.76 perp.; In2 T2007/3 +0.79 (about +0.5 by eye); B.Mask J3 pads dy +-0.72..0.77, R3.4 +0.88, R5.2 +0.76,
R19.2 -0.76, P1.A1 +0.98, -0.72; F.Mask U7.5 dy +1.29 (F.Cu photo +0.32). Larger raw readings rejected as artefacts
(cuts across necks / lands / pours; rect fits running into joining traces), each checked on crops.

Outline (positive = the photo's edge outside the drawn line; read where the black background starts, which differs
between photos by up to ~8 mil; on F.Mask the bottom corners are a straight crop line):

| Photo | Top | Left | Right | Chamfer | Tip | Notches L / R |
|---|---|---|---|---|---|---|
| F.Cu | +0.6 | +4.2 | +0.8 | +0.3 | -1.0 | +0.4 / +0.4 |
| B.Cu | +2.2 | +2.4 | +0.1 | +0.3 | +0.2 | +0.6 / -0.5 |
| F.Mask | -1.2 | -0.6 | +1.4 | -1.9 | -1.2 | ~+-0.3 |
| B.Mask | +3.2 | +4.1 | +1.5 | +0.4 | -0.2 | +0.9 / -0.1 |
| In1 | +1.7 | -2.5 | +1.5 | - | -1.6 | - / +3.1 |
| In2 | +0.2 | -2.7 | +3.5 | -4.2 | -3.8 | - / +3.2 |
| In3 | +3.9 | +0.2 | - | - | -3.5 | - / +3.7 |
| In4 | +2.7 | +0.6 | - | -2.7 | -3.5 | - / +0.2 |

Edge-following pour / plane edges (positive = photo copper further out than drawn):

| Layer | Pour | Top | Left | Right | Bottom | Tongue L / R | Notches L / R |
|---|---|---|---|---|---|---|---|
| F.Cu | ZF01 | -1.6 | +0.8 | +0.3 / +0.7 | - | -0.1 / +0.5 | +0.3 / +0.5 |
| B.Cu | ZB01 | -2.0 | +0.4 | +1.6 | - | +0.4 / 0.0 | +0.3 / +0.4 |
| In1 | ZP01 | -0.8 | -0.1 | +0.4 | -0.2 | -0.2 / +1.2 | -0.6 / +1.3 |
| In2 | ZI201 | -1.0 | -0.3 | +0.8 | -0.3 | 0.0 / +0.7 | +0.6 / +0.6 |
| In3 | ZI301 | -1.0 | +0.2 | +0.1 / +1.0 (y > 470) | -0.1 | +0.8 / -0.4 | +1.2 / +0.7 |
| In4 | ZP02-04 | 0.0 | -0.4 | ZP02 +0.6, ZP03 +1.6 / +1.2 | -0.1 | +0.3 / +1.0 | -0.6 / +0.9 |

The top pour edge is drawn 1-2 mil too far toward the board edge (F.Cu, B.Cu, In2, In3); right-side pour edges 0.5-1.6
short on most layers.

Other observations: drill holes off-centre in their rings consistently per layer (F.Cu +0.60, +1.01; B.Cu -0.69, +0.29;
inner +2.5..+3.5 x, -0.5..-1.4 y: drill registration, the drawn vias sit on ring / clearance centres); P1.S4 on F.Cu: the
photo's copper starts at x ~167 along the whole pad, the drawing has a step out to x ~163 below y ~910 (S1 on B.Cu shows
the step): a shape question; U1 on B.Mask: exposed lands 0.5-1.0 left of and ~2 smaller than the drawn openings (B.Cu
lands within 0.4): mask openings only.

## Orchestrator's decisions (2026-11-26)
- Adopted as the check of the reshape: copper sits on v3 within ~0.3 mil rms on every layer, no area beyond 0.7.
- The +0.45 / -0.28 group right of U2 and the P1 row 0.3-0.5 % wider: the expected price of rigid parts with exact
  land patterns on v3 (its BGA grid is 0.22 % wider than tall; P1's exact 0.5 mm pitch kept; vias inside U2's land
  area move with U2). Kept.
- Outline and edge-following pour edges: kept with the designed outline (the user's choice); the 1-2 mil pour-edge
  differences at the top / right are that choice's consequence: reported to the user.
- P1.S4's step on F.Cu and U1's B.Mask openings: older shape / mask readings, not the alignment: reported to the user as
  observations, not changed here.
