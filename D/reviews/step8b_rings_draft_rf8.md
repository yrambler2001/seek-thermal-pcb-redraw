# Board D step 8b: outer via ring flats, drafter rf8's report (2026-11-25; saved by the orchestrator)

Done. Ring flats drawn on 59 via layers (23 F.Cu, 36 B.Cu). Eight further real flats not drawn: the joins' fill
keep-outs would wipe their pad zones (orchestrator change needed). My build's DRC: 30 violations, 0 unconnected; 11
clearance findings gone, 21 new board-minimum findings (via diameter, annular ring) need a `board.yaml` change.

## Files written (only my entries)

- `D/decisions/vias/upper.yaml`, `lower.yaml`: `dia_layers` + a "STEP 8b (rf8)" sentence appended to the note, on 48 vias
  (59 via layers).
- `D/decisions/zones/fcu.yaml`: 23 `PZF_<via>`; `zones/bcu.yaml`: 36 `PZB_<via>` (round d 15.82 on the drawn via centre,
  min_width 1, priority 2 signal / 1 GND, merging with the pour).
- `D/decisions/rules/fcu.yaml`: RF02-RF31; `rules/bcu.yaml`: RB03-RB41. Per pad zone one catch-all rule (`A.Name ==
  'PZ?_X' && B.Type != 'Zone'`) at the photo gap of its main flat, plus a per-net rule (`... && B.NetName == 'N'`) where
  a second flat faces another net (6 zones).
- Every number is in the notes; raw = design on F.Cu / B.Cu (offset 0). Helpers in `scratchpad\rf8\` (my decisions are in
  `table.py`, `gen.py` only formats them; the others only batch `measure.py`'s own `edges` at rays I chose: `rm.py`,
  `meas.py`, `flat.py`, `fbatch.py`, or do arithmetic: `cmp.py`, `cmpc.py`, `cands*.py`).

## Candidates and measurement

- Candidates from my build's item list (readback polygons): every via layer whose round ring (r 7.91) has other-net
  copper within 7 mil: 188 via layers, 316 sides (lands, balls, tracks, zone fills, other rings).
- Pass 1: 72 radial `edges` rays per via layer (every 5 deg, r 4-18): ring edge and gap to the next copper per ray; a
  circle fit separates a real flat from a ring merely offset or reading small.
- Pass 2: the 121 sides with a possible flat: 41 radial rays (every 2 deg, +-40) + 17 parallel rays (offsets -4..+4);
  f = the flat's distance from the drawn centre (line fit / median of the parallel rays), the gap at the flat's middle.
- Drawn where 7.91 - f >= 0.4 and the edge is also >= ~0.35 below the via's own photo ring on that side: `dia_layers` =
  2f, rule = the photo gap (VU008 F / TFN003: 5.5, the flank value within the photo's 5.17-6.2, the drawn trace being
  rotated against the photo's; VL022 B: 3.94, the photo's 3.87 within noise of the board's 0.1 mm).

## Drawn (photo edge f, photo gap -> rule; drawn - photo at the flat after the build)

| via | L | flat toward | f | dia_layers | rule(s) | round gap before -> photo gap | drawn - photo (mean, range) |
|---|---|---|---|---|---|---|---|
| VU071 | F | U2.F3 | 7.30 | 14.6 | RF04 4.7 | 4.68 -> 4.70 | +0.48 (+0.30..+0.61) |
| VU070 | F | U2.K3 | 7.35 | 14.7 | RF05 5.65 | 4.84 -> 5.65 | -0.08 |
| VU069 | F | U2.F3 | 7.45 | 14.9 | RF06 4.4 | 4.17 -> 4.40 | +0.25 |
| VU068 | F | U2.E3 (DRC) | 7.20 | 14.4 | RF07 4.7 | 3.89 -> 4.70 | -0.06 |
| VU063 | F | U2.J5 (DRC) | 7.40 | 14.8 | RF08 4.1 | 3.78 -> 4.10 | +0.20 |
| VU062 | F | U2.H4 | 7.15 | 14.3 | RF09 4.45 | 4.06 -> 4.45 | +0.40 |
| VU060 | F | U2.E5 (DRC) | 7.10 | 14.2 | RF10 4.2 | 3.71 -> 4.20 | +0.31 |
| VU059 | F | U2.C5; U2.C4 (DRC) | 7.10 | 14.2 | RF11 4.65; RF12 4.05 (TMS_SWDIO) | 3.47 -> 4.65; 3.35 -> 4.05 | -0.06 |
| VU036 | F | TFN003 | 7.40 | 14.8 | RF13 4.85 | 4.30 -> 4.85 | -0.02 |
| VU025 | F | U2.C8 | 7.20 | 14.4 | RF14 4.3 | 4.06 -> 4.30 | +0.37 |
| VU018 | F | U2.J9 (DRC); TFN003 | 6.75 | 13.5 | RF15 4.05; RF16 5.6 (P2_6) | 3.73 -> 4.05; 4.41 -> 5.60 | +0.24 (-0.63..+1.11) |
| VU016 | F | TFN002; TFN003 | 7.15 | 14.3 | RF17 5.05; RF18 4.6 (P2_6) | 4.21 -> 5.05; 4.14 -> 4.60 | +0.09 |
| VU014 | F | U2.C10 | 7.30 | 14.6 | RF19 4.95 | 4.30 -> 4.95 | +0.02 |
| VU008 | F | TFN003; TFN002 | 6.95 | 13.9 | RF20 5.5; RF21 5.1 (U0_TXD) | 4.46 -> 5.5; 4.31 -> 5.10 | 0.00 |
| VU007 | F | TFN001 | 7.35 | 14.7 | RF22 5.6 | 4.76 -> 5.60 | -0.09 |
| VL068 | F | TFS006 | 7.20 | 14.4 | RF23 5.6 | 4.79 -> 5.60 | -0.07 |
| VL067 (GND) | F | L8.1 | 7.05 | 14.1 | RF24 5.2 | 4.51 -> 5.20 | +0.15 |
| VL058 | F | VL062 ring | 7.45 | 14.9 | RF25 5.05 | 4.27 -> 5.05 | +0.02 |
| VL048 | F | U3.4 (DRC) | 7.45 | 14.9 | RF26 4.05 | 3.88 -> 4.05 | +0.22 |
| VL043 (GND) | F | TFM012 | 7.30 | 14.6 | RF27 5.05 | 4.81 -> 5.05 | +0.45 at 165-175 deg |
| VL033 | F | TFM007 | 7.45 | 14.9 | RF28 4.95 | 4.62 -> 4.95 | +0.10 |
| VL024 | F | TFM007 | 7.40 | 14.8 | RF29 5.05 | 4.62 -> 5.05 | +0.05 |
| VL019 | F | TFW001; TFW003 | 7.20 | 14.4 | RF30 5.2; RF31 5.25 (XTAL1) | 4.27 -> 5.2; 4.41 -> 5.25 | -0.11 |
| VU074 (GND) | B | TBW010 | 7.25 | 14.5 | RB05 4.95 | 4.80 -> 4.95 | +0.45 |
| VU068 | B | TBM001 | 6.75 | 13.5 | RB06 4.85 | 4.09 -> 4.85 | +0.40 |
| VU064 | B | TBM001 | 7.15 | 14.3 | RB07 4.9 | 4.26 -> 4.90 | +0.12 |
| VU063 | B | TBM001 | 7.15 | 14.3 | RB08 5.05 | 4.27 -> 5.05 | +0.03 |
| VU062 | B | TBM001 (two flats: diagonal 6.62, top 6.89) | 6.60 | 13.2 | RB09 5.3 (gaps 5.46 / 5.14) | 4.01 -> 5.30 | -0.09 |
| VU061 (GND) | B | VU052 ring | 7.35 | 14.7 | RB10 5.05 | 4.34 -> 5.05 | +0.10 |
| VU059 | B | TBM001 wrap (DRC) | 6.95 | 13.9 | RB11 5.2 | 3.89 -> 5.20 | -0.02 |
| VU038 (GND) | B | U5.7 (DRC) | 6.75 | 13.5 | RB12 5.0 | 2.13 -> 5.00 | +0.31 |
| VU036 | B | U5.6 | 7.30 | 14.6 | RB13 4.35 | 3.92 -> 4.35 | +0.17 |
| VU035 | B | U5.6 (DRC) | 6.90 | 13.8 | RB14 5.05 | 2.22 -> 5.05 | +0.16 |
| VU028 | B | TBN011 | 7.35 | 14.7 | RB15 5.15 | 4.20 -> 5.15 | +0.11 |
| VU025 | B | U5.3 (DRC) | 6.90 | 13.8 | RB16 4.75 | 2.08 -> 4.75 | +0.19 |
| VU013 | B | TBN010 | 7.40 | 14.8 | RB17 5.25 | 4.55 -> 5.25 | -0.02 |
| VU008 | B | TBN009 | 7.20 | 14.4 | RB18 5.3 | 4.67 -> 5.30 | +0.06 |
| VU007 | B | TBN009 | 6.55 | 13.1 | RB19 5.3 | 3.97 -> 5.30 | +0.21 |
| VU006 | B | TBN009 | 6.90 | 13.8 | RB20 5.2 | 4.37 -> 5.20 | +0.20 |
| VU005 | B | TBN009 | 7.15 | 14.3 | RB21 4.95 | 4.47 -> 4.95 | +0.25 |
| VL077 | B | TBS014 | 7.10 | 14.2 | RB22 4.75 | 4.24 -> 4.75 | +0.30 |
| VL068 | B | TBW033 | 7.25 | 14.5 | RB23 5.3 | 4.64 -> 5.30 | -0.02 |
| VL064 | B | TBM019 bend | 7.10 | 14.2 | RB24 5.3 | 4.44 -> 5.30 | -0.07 |
| VL060 | B | TBM020 | 6.90 | 13.8 | RB25 5.2 | 4.28 -> 5.20 | 0.00 |
| VL058 | B | VL062 ring | 7.30 | 14.6 | RB26 5.25 | 4.27 -> 5.25 | +0.15 |
| VL057 (GND) | B | TBM014 | 7.30 | 14.6 | RB27 4.8 | 4.46 -> 4.80 | +0.29 |
| VL056 | B | TBM020 | 7.20 | 14.4 | RB28 4.95 | 4.45 -> 4.95 | +0.29 |
| VL054 | B | TBS001 wrap | 7.00 | 14.0 | RB29 5.1 | 4.21 -> 5.10 | -0.01 |
| VL050 | B | TBS003 | 7.00 | 14.0 | RB30 5.1 | 4.17 -> 5.10 | -0.06 |
| VL049 | B | TBS001 bend | 7.20 | 14.4 | RB31 5.0 | 4.32 -> 5.00 | +0.02 |
| VL048 | B | TBS001 | 7.25 | 14.5 | RB32 5.35 | 4.43 -> 5.35 | -0.01 |
| VL046 | B | TBM019 | 7.05 | 14.1 | RB33 5.15 | 4.32 -> 5.15 | -0.02 |
| VL036 | B | TBM018 | 6.75 | 13.5 | RB34 5.45 | 4.18 -> 5.45 | -0.03 |
| VL035 | B | TBM014 | 7.25 | 14.5 | RB35 5.05 | 4.18 -> 5.05 | -0.08 |
| VL029 | B | TBM008 | 7.05 | 14.1 | RB36 5.15 | 4.32 -> 5.15 | +0.17 |
| VL025 | B | TBM011; TBM015 | 6.90 | 13.8 | RB37 5.2; RB38 5.6 (J3_22) | 4.28 -> 5.2; 4.41 -> 5.6 | -0.01 |
| VL022 | B | TBM003 | 7.40 | 14.8 | RB39 3.94 | 3.93 -> 3.94 (photo 3.87) | +0.39 |
| VL007 (GND) | B | R3.5 + TBM005 (DRC) | 6.80 | 13.6 | RB40 4.95 | 3.12 / 3.83 -> 4.95 | +0.05 |
| VL003 (GND) | B | TBW002 | 7.10 | 14.2 | RB41 5.1 | 4.36 -> 5.10 | +0.18 |

## Real flats not drawn: blocked by the joins (values ready; orchestrator's files)

- **Closed-ring joins (`join: none`):** the keep-out ring is built from the via's `dia_layers`; with a smaller ring it
  would wipe the pad zone (the pour would come closer by the flat's depth). Proposed: the join gets `disc: 16.82`
  (keep-out from r 7.91) and its gap 0.5 smaller (outer edge unchanged); or the tool uses `dia` for outer keep-outs.

  | via | join | flat toward | f | dia | rule | new join gap |
  |---|---|---|---|---|---|---|
  | VU061 F | JF029 | U2.F5 (gap 4.62-5.41) | 7.05 | 14.1 | 4.95 | 8.3 |
  | VU038 F | JF031 | TFN003 (gap 5.20-5.45) | 7.10 | 14.2 | 5.3 | 4.5 |
  | VU003 F | JF027 | TFN002 (gap 5.02-5.36) | 7.25 | 14.5 | 5.2 | 8.3 |
  | VL043 B | JB010 | TBM019 (gap 4.64-5.05) | 7.0 | 14.0 | 4.9 | 8.3 |

- **Pad-relief keep-outs:** they remove every zone's fill, so in a test build they cut these pad zones (the ring then
  0.6-1.2 below the photo on the G5 / A5 / K6 / J6 / FB5 sides). Proposed tool fix: `relief()` subtracts other-net d
  15.82 via discs from its keep-outs (the pour keeps 8.8 from those vias anyway).

  | via | keep-out | flat toward | f | dia | rule |
  |---|---|---|---|---|---|
  | VU053 F | JF023 (U2.G5) | U2.G6 | 7.10 | 14.2 | 4.7 (would fix the 3.56 finding) |
  | VU054 F | JF021 / JF022 (U2.K6 / J6) | U2.K5 | 7.50 | 15.0 | 5.55 |
  | VU048 F | JF015 (U2.A5) | U2.B5 | 7.15 | 14.3 | 5.1 |
  | VL028 F | JF006 (FB5.1) | top flat 484.75 between FB5's lands | 7.25 | 14.5 | FB5.1 5.35 / FB5.2 5.4 |

## Not drawn: round on the photo, or below the 0.4 noise

- F.Cu: VL001 (X1.4) edge 7.51, only 0.29 below its own ring; VL002 (X1.4) 7.55-7.57; VL036 (L2.2) 7.59, photo gap 4.19;
  VU029 (TGF002) 7.68, photo gap 4.03; VU035 toward VU038 7.51; VU023 7.56; VL060 TFM011 side 7.44 but its own ring 7.73;
  VU013 two shallow cuts 7.39-7.49 toward the unconnected balls A9 / B9 (whole ring small, d 15.43; two no-net
  neighbours cannot get separate rules); VU045, VU044, VL056, VL058 TFM012 side, VL065, VL012, VU034 round.
- B.Cu: VU016 (TGB015) rays 7.55, borderline; VL041 7.50, only 0.18 below its own ring; VL028 7.50; VL062 7.56; VL058 VL065
  side, VL003 TBW004 side, VU067, VU004, VU026 round; the remaining sides have photo gaps above 7.
- The other ~120 candidate sides read within 0.35 of round.

## Zone-to-zone rules and their test

- **RF02 / RB03** (8.8): `A.Type == 'Zone' && B.Name == 'PZF_*'` (or `'PZB_*'`): the pours keep their 8.8 anti-pad from a
  signal pad zone. Wildcard test (private build): with a non-matching pattern ZB01 came 7.67 from PZB_VU068, with the rule
  8.85; final build: the pours 8.83-8.86 from every nearby signal pad zone on both layers.
- **RF03 / RB04** (3.94): pad zone to pad zone (each flat comes from its own rule against the other via's ring): VU035 -
  VU038 4.03, VL060 - VL064 6.39.
- Other zone pairs unchanged (my build vs the same files minus mine): ZF02, ZF03, ZB03-ZB06 fills identical, ZB02 0.36
  mil^2 (refill noise); ZF01 / ZB01 change only within 16.9 of a pad-zone via (GND pad zones take over the pour's fill
  there). Union of all copper per layer: only removals, all within 9.5 of a changed via (F.Cu 97 mil^2, B.Cu 257);
  nothing added above 0.3 mil^2.
- Tent-back vias: none got an F.Cu change (VL007, VL036 changed on B.Cu only): their top openings are unchanged.

## Checks (`draw.py D --work rf8 --drc`, with la8 / sg8's current files)

- No PROBLEM line; readback check 0 differences.
- DRC 30 violations, 0 unconnected (the same files without mine: 20).
- Clearance 18 -> 7. Gone: VU018 / J9, VL048 / U3.4, VU060 / E5, VU059 / C5, VU059 / C4, VU059 / RESET_N, VU025 / U5.3,
  VU068 / E3, VU063 / J5, VL007 / TBM005, VL007 / R3.5. Left:

  | spot | gap | what it is |
  |---|---|---|
  | U2.G6 / VU053 | 3.56 | real flat, blocked by keep-out JF023 |
  | L2.2 / VL036 F | 3.61 | ring round on the photo; L2.2's corner (la8) |
  | VU029 / TGF002 | 3.89 | no flat; the drawn track sits 0.14 nearer than the photo's (step 8c) |
  | R6.2 / +2V8 trace | 3.64 | land (la8) |
  | J3.22 / J3_20 trace | 3.61 | land (la8) |
  | C19.1 / J3_19 trace | 3.77 | land (la8) |
  | C23.1 / BUCK_MODE trace | 3.91 | land (la8) |

- copper_edge 2 (P1.S1 2.81, S4 3.33: unchanged).
- New board-minimum findings (`board.yaml`): 14 via_diameter (rings below `min_via_dia` 14.0, smallest 13.1 VU007 B.Cu),
  7 annular_width below 4.0 (smallest (13.1 - 5.77) / 2 = 3.67): the minimums need lowering to 13.1 / 3.6, as 14.0 was set
  for the inner pads.
- trackcheck F.Cu 108 / B.Cu 72 joined, 0 open, 0 extra joins, loose only the islands ZF02, ZB02, ZB03.
- zonecheck (22-mil box round each changed via): no EXTRA anywhere; MISSING blobs 1-2.3 mil^2 (edge noise), except VL036 B
  (374.9, 533.4) 8.8 mil^2 and VL046 B (391.7, 595.8) 4.1 mil^2, at r ~9.5 where the traces leave the ring (teardrop
  flares), not on anything I changed.

## VU026

Its ring sits on the drawn centre on both faces (F.Cu circle (325.21, 168.26) d 15.72; B.Cu (324.95, 168.25) d 15.69); the
visible hole is off the ring (F.Cu (325.85, 169.41) = +0.65 / +1.21; B.Cu (324.52, 168.60)), the same drill-to-ring offset
most vias show on the F.Cu photo (+0.5..0.9, +1.0..1.5 in their notes); the inner layers show the barrel at (328.6, 167.7)
(the known ~3-mil +x inner offset). Nothing to change, no flat.

## Doubtful places

- Neighbour drawn farther than on the photo, so the fill (photo gap from the drawn neighbour) leaves the flat 0.3-0.6
  shallower: U2.F3 at VU071 F, U2.H4 at VU062 F, U2.C8 at VU025 F, TFM012 at VL043 F; TBW010 at VU074 B, TBM001 at VU068 B
  (275-295 deg); TBM003 at VL022 B is 0.57 farther (no visible flat until the trace is redrawn).
- Neighbour drawn nearer, so the zone cuts deeper and the small ring makes the edge (-0.4..-0.7): TFN003 at VU018 F
  (230-250 deg), TBM015 at VL025 B (200-245 deg).
- VU018 F: J9's photo edge ~0.8 nearer the via than the drawn ball (photo r 8.74): until J9 is corrected the copper bulges
  ~0.9 beyond the photo flat at 0-10 deg; a dark stain on the ring at (422, 150-153) spoils the central gap rays.
- VL007 B: the drawn R3.5 land ~1.4-1.9 nearer the via than the photo's (la8).
- One rule value covering two different gaps: VU062 B 5.14 / 5.46; VL049 B 4.9-5.6 / 4.5-4.8 (about +-0.3 each way);
  VU016 F TFN003 side two shallow dips.
- VL067 F: dark specks round the hole make several rays noisy.

Crops: `work\D\views\rf8\` (before / photo-only `c_*.png`; after `final_*.png`, `_fill` versions with the drawn fill;
`v1_vu035_vu038_b.png`, `v1_vu059_f.png`, `v1_vu007_f.png`, `vu026_f.png`, `vu026_b.png`, `vu025_b.png`, `vl001_002_f.png`).

## Addendum (rf8): the 8 blocked flats, drawn with the orchestrator's tool change

Added in my files only: `dia_layers` + note in `vias/*.yaml`, 7 `PZF_` and 1 `PZB_` pad zones, rules RF32-RF41, RB42 (my
earlier rules' ids unchanged).

| via | layer | flat toward | f | dia_layers | rule(s) | gap: round before -> photo | drawn - photo at the flat (mean, range) |
|---|---|---|---|---|---|---|---|
| VU061 (GND, JF029) | F | U2.F5 | 7.05 | 14.1 | RF32 4.95; RF33 4.6 (VDD) | 3.99 -> 4.95 | -0.01 (-0.18..+0.05), 185-200 deg |
| VU038 (GND, JF031) | F | TFN003 loop | 7.10 | 14.2 | RF34 4.95; RF35 4.65 (P2_2) | 4.40 -> 4.94 | +0.32 (+0.23..+0.35), 135-150 deg |
| VU003 (GND, JF027) | F | TFN002 | 7.25 | 14.5 | RF36 5.2 | 4.64 -> 5.18 | +0.10 (+0.07..+0.14) |
| VL043 (GND, JB010) | B | TBM019 runs at 0 / 45 deg | 7.00 | 14.0 | RB42 4.95 | 4.35 -> 4.92-4.95 | +0.25 (-0.05..+0.54) |
| VU053 | F | U2.G6 | 7.10 | 14.2 | RF37 4.7 | 3.59 -> 4.68 | -0.10 (-0.31..+0.18) |
| VU054 | F | U2.K5 | 7.50 | 15.0 | RF38 5.55 | 4.94 -> 5.55 | -0.07 (-0.15..+0.02) |
| VU048 | F | U2.B5 | 7.15 | 14.3 | RF39 5.1 | 4.40 -> 5.09 | -0.01 (-0.09..+0.10) |
| VL028 | F | gap between FB5's lands (top flat) | 7.25 | 14.5 | RF40 5.35 (FB5.1); RF41 5.4 (USB0_VSSA) | 3.98 / 4.07 -> 5.33 / 5.38 | -0.01 (-0.07..+0.05), 250-260 deg |

- Per-net rules: VU061 F RF33 (VDD): VU052's side is not a flat (photo edge 7.65-7.85, gap 4.45-4.89; the catch-all alone
  would cut it to 7.3; now -0.18..+0.15). VU038 F RF35 (P2_2): toward VU035's ring at its photo gap 4.65.
- Compromises: VU038 F: the same P2_6 trace loops round the whole via (the flat needs 5.3, the round sides ~4.75, one net
  one value): the mean photo gap 4.95 all round (the flat 0.3 shallower, the round sides 0.2-0.4 smaller than the photo);
  toward VU035 -0.32..-0.39 (VU035's F.Cu ring drawn round, 0.4 bigger than the photo's; its own 0.40 / 0.32 cut was
  borderline, not drawn). VL043 B: at 15-30 deg, where the drawn TBM019 bend sits ~0.35 farther than the photo's, the
  zone stops 0.3-0.5 short of the flat. VL028 F: corner sides -0.24..-0.45; at 305-310 deg -1.2 (the photo ring there is
  8.45, bigger than round, and the drawn FB5.2 corner is square, ~1.1 nearer than the photo's); other clearance pairs only
  trade this against the top flat: 5.35 / 5.4 gives the lowest overall error (rms 0.22, next best 0.37).
- Checks (two private builds back to back with the new tool, without / with the 8): no PROBLEM line, readback 0, DRC 29,
  0 unconnected; clearance 7 -> 6 (U2.G6 / VU053 cleared; left VU029 / TGF002 3.89 (8c), VL036 / L2.2 3.61, R6.2 / +2V8
  3.64, C19.1 / J3_19 3.77, C23.1 / BUCK_MODE 3.91, J3.22 / J3_20 3.61); copper_edge 2 unchanged; via_diameter 14 /
  annular_width 7 unchanged (the 8 new rings are >= 14.0). Closed-ring joins JF029 / JF027 / JB010 keep their outer edge
  r 16.70, JF031 r 12.91, with and without. Relief keep-outs JF006 / JF015 / JF021 / JF022 / JB011 change only inside the
  8 vias' r 7.91 rings (JF023's outline comparison also shows U2.G5's ball area: an artifact of the readback outline
  without a hole). Pour fill within 9.6 of each pad (without / with): G5 14.51 / 14.82, K6 80.1 / 80.1, J6 5.75 / 5.75, A5
  180.47 / 180.47, FB5.1 154.79 / 154.84 (relief gaps unchanged elsewhere). ZF01 / ZB01 change <= 0.37 mil^2 farther than
  16.9 from the 8, ZF02 / ZB02 0.3 (refill noise); no copper added anywhere, removed only inside the 8 rings (F.Cu 40.5
  mil^2, B.Cu 5.4). zonecheck (22-mil boxes): no EXTRA; MISSING 1.1 mil^2 at VU061 / VL028, VL043 B 5.0 at (410.4, 595.9)
  r 9.3 (the neck toward J3.2, outside the ring). trackcheck F.Cu 108 / B.Cu 72 joined, 0 open, 0 extra joins, loose only
  the islands. Crop `add_VL028_F_fill.png`.

## Addendum 2 (rf8): review r8r W3 / W4 / W5 and step 8c's VL036 / L2.2

| item | via / layer | re-measured on the photo | drawn now | drawn - photo |
|---|---|---|---|---|
| W3 | VL028 F | top edge (vertical edges every 0.5): one straight flat y 484.70-484.94 for x 115.5-119.5 (mean 484.81); flanks 485.08-485.11 (x 114-115), 485.40 / 485.75 (x 113.5 / 113), 485.02 / 485.20 / 485.54 (x 120 / 120.5 / 121) | `PZF_VL028` = the d 15.82 circle cut straight at y 484.80 (chord x 113.92-120.48); ring 14.4 (2 x 7.20); one rule RF40 = 4.5 replaces 5.35 / 5.4 | flat (250-260 deg) +0.05..+0.11; corners (235-300) -0.25..+0.27; 305-315 -0.44..-0.59 where the photo ring reads 8.3-8.46 (wider than round; was -1.2) |
| W4 | VU059 B | rays every 3 deg: edge x + y = 538.28-538.84 at 15-60 deg (mean 538.55: a straight 45-degree line 6.82 from the centre); 63-90 deg inside that line (the trace's own clearance) | `PZB_VU059` cut along x + y = 538.55 (chord 14.6-75.4 deg); ring 13.6 (2 x 6.80); RB11 5.2 -> 5.1 (gap at 90 deg 5.07-5.17; with the smaller ring 5.2 left the fill 0.15-0.36 inside the photo at 80-135) | 40-75 deg -0.10..+0.20 (was +0.6..+0.9); whole wrap -0.27..+0.24; one photo bump -0.44 at 170; +0.41..+0.63 at 225-230 where the wrap ends |
| W5 | VL060 F | toward TFM011: flat at -90 deg, line fit 7.43 (rms 0.05, 13 rays), parallel 7.41; gap 4.74-5.23, 4.95 at the middle (drawn 4.44): both hold | `dia_layers` 14.9, `PZF_VL060`, RF41 = 4.95 | flat (260-280) -0.08..+0.04; the wrap (165-250) -0.35..+0.23 |
| W5 | VU016 B | toward TGB015: radial edges 7.39-7.68, parallel 7.51 (the ring elsewhere 8.0-8.2); gap 4.40-4.75 (median 4.54) vs drawn 4.19-4.24: both hold | `dia_layers` 14.9, `PZB_VU016`, RB43 = 4.5 | flat (255-285) 0.00..+0.28; 290-295 +0.5 (photo edge 7.39 against a drawn gap 0.36-0.54 wider than the photo's); before, the side read +0.3..+0.5 |
| 8c | VL036 F | toward L2.2: radial edges 7.53-7.64 (345-360 deg), parallel along 0 deg 7.59; gap 3.66-3.85 (reviewers 3.69-3.70), below the board's 0.1 mm | `dia_layers` 15.1 (2 x 7.55; keeps the ring 3.97 from the drawn L2.2, whose edge is 11.52 from the centre); `PZF_VL036`, RF42 = 3.94 (the board minimum): drawn gap 3.94 to the fill, 3.97 to the ring | 0 deg -0.03; 345-355 +0.07..+0.19; the finding cleared |

VL036's top opening follows its F.Cu ring: d 11.22 -> 10.5 (r 5.61 -> 5.25). On F.Mask (blue channel, threshold 190, rays
every 10 deg) VL036's silver edge is at r 4.4-7.6 (median 6.5), below the via away from the land 5.3-5.7: the drawn opening
was already inside the photo's, the extra 0.36 is within the photo's scatter, hard to see at 1x (crop
`r8r_VL036_FMask.png`); if the 7c size is wanted back: a filled F.Mask circle d 11.22 on VL036's centre in
graphics/mask_top.yaml. Checks: no PROBLEM line, readback 0, DRC 2 (copper_edge P1.S1 / S4), 0 unconnected, no clearance
finding left (the same files without these changes: 3); trackcheck F.Cu 108 / B.Cu 72, 0 open / extra; zonecheck (22-mil
boxes round the 5 vias): no EXTRA, one 1.1 mil^2 MISSING at VU059 B (edge noise); copper changes only inside the 5 vias'
rings, pour fills differ <= 0.4 mil^2 away from them. Totals: 70 ring-flat pad zones (F.Cu 32, B.Cu 38); rules RF02-RF42,
RB03-RB43. Crops `r8r_VL028_F.png`, `r8r_VU059_B.png`, `r8r_VL036_F.png`, `r8r_VL036_FMask.png`.

Orchestrator: VL036's top opening shrink (0.36 in radius, inside the photo's scatter and below 1x): accepted, no mask
graphic.
