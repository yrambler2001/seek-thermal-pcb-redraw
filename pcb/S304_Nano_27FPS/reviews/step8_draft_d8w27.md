# S304_full_27 step 8b, west half (x < 450): draft d8w27 (2026-12-03)

Start: build `o8a`. Private build `--work d8w27` (no PROBLEM line, readback 0 differences, 0 unconnected). Crops in
`work/S304_full_27/views/d8w27/`; helper scripts (batched measure.py-style rays / profiles at points I chose, and
arithmetic on my readings and the readbacks) in the session scratchpad `d8w27/` (`ringsum.py`, `rays.py`, `solve.py`,
`flatcheck.py`, `pairgap.py`, `corners.py`, `cudiff.py`).

## Files and entries changed

| File | Entries |
|---|---|
| `S304_full_27/decisions/vias.yaml` | 13 vias: `dia_layers` + a STEP 8 note (V005, V006, V009, V011, V012, V013, V015-V019, V054, V055) |
| `S304_full_27/decisions/zones/rings_w.yaml` (new) | 22 ring-flat pad zones: 12 B.Cu `PZB_*`, 10 F.Cu `PZF_*` |
| `S304_full_27/decisions/rules/rings_w.yaml` (new) | 47 rules: 4 shared (RWB01 / RWF01 pours vs pad zones, RWB02 / RWF02 pad zone vs pad zone), 24 B (RWB10-33), 19 F (RWF10-29) |
| `sensors_common/footprints/ARRAY0804_8P_D.yaml` (S304_full_27 only) | 8 lands: 10.45 x 21.8 -> 10.0 x 21.55, inner ends kept |
| `S304_full_27/decisions/footprints/SMD0402_P36_C4.yaml` (new) | C4's own land: 19.8 x 21.9 roundrect r 3.2 (+ m8s's C_0402 model copied) |
| `S304_full_27/decisions/parts/bottom.yaml` | C4: fp -> SMD0402_P36_C4 |
| `S304_full_27/decisions/footprints/MH_PTH_42_61.yaml` | the pad + In1.Cu (TH1 / TH2 inner pads) |

## 1. Ring flats (the user's 5b, exactly as D)

Method: rays from the drawn via centre every 2.5 deg; per neighbour the median of the rays within +-7.5 deg of the drawn
closest approach. B.Cu (sanded): gray, local Otsu; ring edge and photo gap. F.Cu (through the blue mask, +-0.7): the
survey's hue classes (copper H < 101.5 / laminate > 102.5, low-saturation rims take the nearest class), checked with
gray / hue profiles and high-zoom crops where doubtful. Ring `dia_layers` = 2 x the deepest photo flat (rounded down to
0.05); pad zone d 15.8, signal priority 3 (above every pour / island: ZB02-ZB08 are priority 2; at equal priority KiCad's
tie-break let ZB06 knock out PZB_V019 in a test build), GND priority 1. Per pad zone a catch-all rule (`B.Type != 'Zone'`)
and group rules (net, Via / not Via) where needed. **A rule value = the clearance that puts KiCad's cut at the photo's
flat**: to a track / land = its drawn distance - the photo flat (equals the photo gap where the track sits on its photo
edge, as measured); to a neighbouring via = centre distance - that via's (smaller) drawn ring - the photo flat, because
KiCad cuts against the via's own ring. Catch-alls stay below the value that would cut a neighbour with no photo flat.

| Via | B ring (photo flats, r / gap) | F ring (photo flats, hue r) |
|---|---|---|
| V005 | 14.3: V011 7.15 / 4.35 | 12.9: V011 6.47 |
| V006 | 13.6: V009 6.84 / 4.46 | 11.2: V009 5.60 |
| V009 | 12.3: V005 6.17 / 4.41, TB014 6.58 / 5.04, V016 7.46 / 4.75 | 10.5: V005 5.25, TF006 5.78 |
| V011 | 12.5: TB012 6.26 / 4.05, V005 6.53 / 4.55, V004 6.90 / 4.50, TB014 7.28-7.45 / 4.5 | 10.0: TF004 5.03 / 5.88 / 6.45, V004 6.67, V005 7.17 |
| V012 | 13.1: V018 6.56 / 4.27, TB012 7.01 / 4.22 | 12.1: V018 6.05 |
| V013 | - | 14.4: TF012/3 7.58 = 3.59 from the drawn track -> drawn at 3.94 (7.23) |
| V015 | 14.3: V018 7.17 / 4.57 | - (reads uncut toward V018) |
| V016 | 10.7: TB017 5.35 / 5.02, TB017/4 5.88 / 4.49, V009 6.95 / 4.69, TB015 7.55 / 4.14 | 12.2: TF009 6.12 / 6.72 / 7.50, TF007 6.97 (3.74 -> 3.94: 6.77), V009 7.08 |
| V017 | 14.1: TB006 7.04-7.17 (drawn at 3.94: 7.09) | 14.5: TF014/2 7.38 (3.84 -> 3.94: 7.27) |
| V018 | 14.8: V012 7.49 / 4.32, V015 7.40 / 4.62 (shallow; both rings of each pair) | 13.4: TF001 6.88, V015 6.70 |
| V019 | 12.6: TB021 6.31 / 4.77 | 13.0: TF014/3 6.78 (3.69 -> 3.94: 6.52) |
| V054 GND | 11.9: L3.2 6.23 / 6.38, L3.1 6.34 / 6.24, L3.7 7.29, L3.8 7.39 + straight top flat y 491.75 | - |
| V055 GND | 12.0: L3.5 6.02 / 6.77, L3.6 6.27 / 6.06, L3.4 7.41, L3.3 7.62 + straight bottom flat y 504.9 | - |

- **Result** (drawn copper edge along each closest-approach line vs the photo flat): within 0.05 at 39 of 53 spots; B
  V011 TB014/2 -0.11, V055 +0.10 / -0.15, V016 TB017/4 -0.42 (one rule for TB017, the deep flat's), V054 / V055 corners -0.25..+0.15; F V011
  TF004/4 -0.32, V016 TF009 +0.79 / -0.50 (the F readings of that one track scatter), V018 TF001 -0.18.
- **V054 / V055: one straight cut each** (D's VL028 rule, the photo shows one): between L3's lands (no copper there) the
  photo's GND bump is flat (V054 top y 491.65-491.94 over x 269-274; V055 bottom 504.38-504.93); corner rules alone left
  a cusp 1.9 above / below the photo (`o8a_B_L3_V054_V055.png` -> `d8w27_B_L3_V054_V055.png`).
- **F flats at 3.94** (V013, V016-TF007, V017, V019): the hue edge reads 3.6-3.85 from the drawn tracks, inside the mask's
  +-0.7; drawn at the board clearance. B V017 / V019 face the bends of TB006 / TB021, whose photo outer corners are
  sharper than KiCad's round joints (TB006's straight run on its axis: cut B.Cu 424.08-424.17, w 5.39-5.61): the photo
  gaps 4.7-4.9 to the bends, the drawn 3.94 / 4.35 to the round joints; the flats sit at the photo's place.
- **Doubtful**: F V006 toward V009 (342.6, 218.6 -> 151 deg): the profile shows laminate hue from r 5.25 and V009's rim
  9.0-11.0 from V006 (F gap ~5.6-6.0 against B's 4.46), so rule RWF13 is 8.25; F V009 toward V005 5.25 (by eye: no lit
  rim there). Crops `F_V009_V006_bare.png`, `F_V009_V005_bare.png`.
- **Not drawn** (no DRC; say if wanted): B V004 (V005 side 7.67), V007 (7.38-7.58), V008 (V010 side 7.55), V010 (7.74),
  V013 B (7.04-7.16 over 0-67 deg facing TB020, but TB020 is 12.0-13.9 away there: not explained by any rule); F V005
  toward V004 (7.15), V007 toward V006 (7.08), V008 toward V007 (7.42), V010 toward V008 (6.78, 1.1 deep: through the
  mask, V008's side reads uncut), V012 toward TF004 (7.47).
- **Teardrops**: the via teardrops anchor on the smaller rings (D's compromise); the union of all drawn copper changes
  only at the flats (B removed 566 mil^2 in 55 pieces, all at flats and the narrower lands; F removed 168 at flats, added
  1.4 at V015's teardrop). **The B teardrop at (320.6, 231.5)** (V009 -> TB015) is not placed again; zonecheck there
  (tol 0.5) finds no MISSING copper (the pad zone's flat side and the track cover the photo's junction), so nothing is
  lost at 1x (`after_B_V009_td.png` vs `g4_B_V009_td.png`).
- **Rules shared with the east half**: RWB01 / RWF01 (`A.Name == 'Z*' && B.Name == 'PZB_*'` 7.1 / `PZF_*` 6.8: only the
  pours / islands, not teardrops) and RWB02 / RWF02 (pad zone to pad zone 3.94) also match d8e27's pad zones (rings_e
  loads first: if it carries the same rules with other values, mine win).
- **Board rules for the orchestrator**: smallest `dia_layers` 10.0 (V011 F.Cu; B 10.7 V016), smallest annular 2.0
  (V011 F; B 2.35 V016): DRC now lists 22 via_diameter + 16 annular_width items in the west (min_via_dia 15.7, KiCad's
  default annular 4.0).

## 2. Track-to-land spots: lands first, no track moved

`pairgap.py` (edges along each drawn closest-approach line): every track sits on its photo edge (TB020 -0.03 / -0.07,
TB031 +0.08, TB033 +0.41 away, TB007 -0.01, TB005 +0.04); the lands do not (1.14-1.70 inside the drawn square corners).
- **Arrays (ARRAY0804_8P_D, used by R2 / U1 / U2 / L3 only)**: 10.0 x 21.55, inner ends kept (local y 21.82 -> 21.70).
  measure.py rect: U1 left column 21.54-21.66 long, outer ends 0.16-0.33 inside, inner ends on the drawn; U2 alike; L3
  inner ends on the drawn; widths 9.5-10.25 (fp3a's pooled 21.5 x 10.0). Corners r 1.3-4.3 (median 2.35, 16 free L3
  corners) = the etch baseline of square lands (D 2.7): kept square. Clears L3.7 / DATA7, L3.5 / DATA5, U1.8 / CAM_RW
  (both) to 4.05-4.16.
- **C4: its own land type** (shared SMD0402_P36 unchanged, as the brief): 21.9 across (C4's sides 10.76-11.14 from the
  centres), roundrect r 3.2 (this board's 0402 corners: 14 clean ones median ~3.2; C4.2's corner 1.70 inside the drawn,
  photo gap 4.86). Drawn gaps now 4.67 (C4.2 / TB007, photo 4.86) and 4.10 (C4.1 / TB005, photo ~4.1)
  (`o8a_B_C4.png` -> `d8w27_B_C4.png`). **For the orchestrator**: C1, C2, C5-C7 read the same (21.8 across, r ~3.2); a
  board-own copy of SMD0402_P36 would make them alike (C1 / C2 are in the east half).
- **Side effects of the land changes**: the pour edges along the narrower array lands move 0.1-0.25 toward them (ZB01 at
  R2 / L3 / U1 / U2, the islands ZB06 / ZB07 +11 mil^2 each: slivers 0.1-0.25 wide); the GND strip between L3's rows is
  unchanged (inner ends kept). The land openings (board mask_expansion 1.82, measured against the old 10.45 x 21.8 lands)
  now come out 0.225 per side / 0.25 at the outer ends smaller: **the orchestrator may want 2.05 for the arrays** (and C4's
  opening follows its roundrect). C4 kept m8s's C_0402 model (copied into its type).

## 3. U3's funnel teardrops: zoom-level, no rule

Funnel areas g4 31.3 -> 25.8 mil^2 at lands x 293 / 312 / 331 / 350 (-0.7 to -1.1 at 274 / 369 / 378 / 388), but the
union of all F copper there changes by only 0.5 mil^2 per funnel (a sliver ~0.17 wide on the left flank, region x 230-450,
y 255-268: 7.1 mil^2 in all, the rest my two via flats); the lost part lies inside the lands. Not visible at 1x
(`g4_F_funnels.png` vs `after_F_funnels.png`). No teardrop rule tried.

## 4. TH1 / TH2 inner pads

Both FLAG tracks leave on In1 (TJ001 FLAG- from TH1, TJ003 FLAG+ from TH2), so `MH_PTH_42_61` (TH1 / TH2 only) gets an
In1 pad, d 61.1 = the outer pad (the X-ray's In1 anti-pad reads dark to r 38.2-40.7: no smaller pad needed). The plane
keeps plane_TH_hole_In1's 16.5 from the hole (r 37.6, 7.05 beyond the pad). innercheck unchanged (11 joined, 0 open, 0
EXTRA, 25 same-net); DRC no new item.

## 5. Hole clearance, west (outer copper, drawing arithmetic)

Minimum **6.38: F.Cu CAM_DATA5 TF004/2 past V011's hole** (unchanged: no track moved; the track's F highlight shows only
on its lit side, inconclusive, so the reviewed step-5 position stands; the real drill sits (-0.32, -0.81) off the ring
centre, so the original's own copper-to-hole there is ~6.1-6.4). Then 7.11 (TF004/3 / V011), 7.18 / 7.19 / 7.33 (B
TB017 / V016; the photo puts TB017 ~0.2 farther), 7.37 (V009's hole / PZF_V005's round side), 7.42 (V012 / PZF_V018),
7.46 (F CAM_MCLK TF014/3 / V019). The fan's ring-to-hole pairs of o8a (7.28 V011 / V005, 7.32 V005 / V009, 7.41 V018 /
V012) are now >= 7.37 (the flatted rings). Inner copper in my half: none below 8.

## Self-check (whole board, build d8w27 vs o8a)

- DRC: o8a 97 (90 clearance, 2 hole_clearance, 5 mask bridge) -> **84**: clearance 39 (all east), hole_clearance 2
  (east, In1 FLAG+), solder_mask_bridge 5 (east, P3.9), **via_diameter 22 + annular_width 16 (west, the flatted rings:
  board rules above)**; 0 unconnected; EXF01-03 excluded as before. **West clearance 51 -> 0**: the 6 track-to-land items
  by the land changes, the 45 ring items by the flats.
- trackcheck F.Cu: 17 joined, the same EXTRA JOIN as o8a (U3.1 / 18 / 20 under the die, supposed), 0 loose; B.Cu: 42
  joined, 0 extra, 3 loose (the excluded islands) -- the same groups as o8a. innercheck identical.
- zonecheck B.Cu over the fan (230-450, 200-262): EXTRA 278 -> 123 mil^2 (the ring EXTRAs at V009 / V011 / V012 / V015 /
  V016 / V018 / V019 gone), MISSING unchanged 28. F.Cu zonecheck is not meaningful through the mask (EXTRA ~5000 both).
- Fill elsewhere: ZF01 +-0.13; ZB03 unchanged; ZB04's overlap with PZB_V017 (same net) moved into the pad zone, the union
  unchanged.
- Crops: overview `overview_B_fan_after.png` / `overview_F_fan_after.png`; before / after `o8a_B_fan.png` /
  `after_B_fanW.png`, `o8a_F_fan.png` / `after_F_fanW.png`, `{o8a,d8w27}_B_L3_V054_V055.png`, `{o8a,d8w27}_B_C4.png`,
  `{o8a,d8w27}_B_U1_8.png`, `{o8a,d8w27}_B_V017_V019.png`, `{o8a,d8w27}_F_V013_V019.png`; zonecheck `zc_B_fan_*.png`.
- Cosmetic: the 13 via notes join my STEP 8 text to the old note without a space (".type A").
