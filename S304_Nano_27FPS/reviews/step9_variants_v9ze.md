# S304_full_27 step 9: east-half tracks / vias / ring flats, variant drafter v9ze (2026-12-03)

Opus. The east half (x > 450, the P3 field) of the JLCPCB and PCBWay sets at 4 / 4 mil. Files (new):
`S304_full_27/decisions/variants/jlcpcb.tracks_e.yaml`, `pcbway.tracks_e.yaml`. The faithful set and the global files
`jlcpcb.yaml` / `pcbway.yaml` are untouched. Private builds `v9zej` (JLCPCB), `v9zep` (PCBWay), `v9zef` (faithful
reference). Helpers in `work/sensors/g5v/v9ze/` (`design.py` the geometry as 0 / 45 / 90-degree line constants,
`model.py` a gap / hole / ring check on the readback, `writeparts.py` writes the part files, `segs.py` / `drceast.py` /
`fill2.py` the checks, `crop4.py` the crops). Units mil, board frame (x right, y down).

## Tool limit found (for the orchestrator)

`variants.py` `pads` changes the **first** pad with the given number. P3's four corner tabs all have the number `MP`,
and the first in the land type `DF40C_24DP_P0.4_S27` is the **top-right** tab: local (-2.6 mm, +47.48) = board
(592.65, 300.45). The readback lists the pads in reverse order, so the first readback MP (bottom left) is misleading.
P3 is on B.Cu at 270 degrees, so board = P3 centre + (local y, local x).

So the bottom-left, top-left and bottom-right tabs cannot be trimmed with this tool. I fixed their three spots without a
trim:

- **Bottom-left tab / ARESET_N** (the brief's trim, B's q1a): the chain has room. TB025's y-515 run moves down 0.44,
  TB030's y-run below it 0.94, and TB031's 0.68. TB032 keeps 4.02. All three gaps are 4.01-4.02.
- **Top-left tab / V023**: V023 is moved instead (see below).
- **Bottom-right tab / TB033**: the bundle TB025-TB033 is re-spaced.

If the tool gets a way to pick one of several same-number pads, the bottom-left trim (~0.45) is the alternative to the
first chain.

A second tool note: `draw.py`'s readback check takes the pad positions before the variant's `pads` entries are applied.
A `pads` entry that changes `at` therefore reports a false difference. P3.12's cut is drawn as a polygon round its
unchanged centre instead, and the readback shows 0 differences.

## What changed, both fabs

**The P3-field bundle** (TB025 ARESET_N, TB030-TB033 DATA4-7; C's 1a / D's nudge all). Five 4-mil tracks run vertically
between TB025's riser and P3.MP (bottom right)'s left end (x 572.85). With TB025's riser at x 534.98 the room was 0.13
short, so:

- The riser moves 0.19 west, to x 534.794. JLCPCB: V058's B ring is 13.9 -> 13.7, and its flat on the ring. PCBWay: V058
  moves 0.12 west, with its 4-mil ring.
- All five verticals are respaced at 8.01: x 534.794 / 542.804 / 550.814 / 558.824 / 566.834. TB033 ends 4.02 from the
  tab.
- The jogs follow, shifted 0.05-0.73 along their verticals. They are set by TB033's last diagonal, which sits 4.02 from
  the tab's corner.
- The last diagonals into P3.17 / 19 / 21 / 23 move 0.23-0.41 off the next land's corner.

Gaps before -> after:

| Pair | Before | After |
|---|---|---|
| TB025 / TB030 | 3.52 / 3.91 | 4.01 |
| TB031 / TB032 | 3.57-3.97 | 4.01 |
| TB032 / TB033 | 3.73 | 4.01 |
| TB030 / TB031 | 3.85 | 4.01 |
| P3.19 / P3.21 / P3.23 vs the diagonals | 3.78 / 3.80 / 3.74 | 4.02-4.03 |
| P3.MP (bottom right) / TB033 | 3.71 / 3.80 | 4.02 |
| P3.MP (bottom left) / TB025 | 3.58 | 4.02 |

**TB025's wrap round V042 and its run into P3.16.** The y-407 run, the two diagonals and the x-523.8 jog move
0.05-0.73 outward. P3.14 / TB025: 3.85 -> 4.02. V042 is reported per fab below.

**Ring-flat rules below 4 (D's answer).** These are raised per rule, re-added as `add_rules` whose conditions skip
anything a later rule decides. KiCad uses the last matching rule.

| Rule | Was | Now |
|---|---|---|
| RE07 (PZB_V031) | 3.95 | 4.0, non-zone items only, so RE25 / RWB01 (pours 7.1) keep their value. V031's B ring 15.5 -> 15.45. P3.8 / V031 3.99 -> 4.02 |
| RE34 (PZF_V037) | 3.9 | 4.0, without DATA0 (RE35) and zones. V041 / PZF_V037 3.95 -> 4.0 |
| RE26 / RE40 (pad zone to pad zone) | 3.94 | 4.0, east pad zones only |

RE26 and RE40 are dead in the faithful set, because `rings_w.yaml`'s RWB02 / RWF02 (3.94, the west drafter's) load
after them. The east-only versions leave RWB16 / RWB30 alone.

**`drop_rules: clear_P3MP_ARESET_N`** (B's q1a). The global `*_clearance` rule already overrode it; dropping it makes the
set say so.

## JLCPCB only: via hole to copper 0.2 mm = 7.874 (D's nudge all, smallest fix)

| Item | Before | After | How |
|---|---|---|---|
| V023 / P3.MP (top left) | 7.05 | 7.90 | V023 moved 0.85 (the tab cannot be trimmed); PZB_V023 moves with it (`zones`); TB022 ends on it with a 45-degree stub |
| V036 / P3.12 | 7.21 | 7.90 | P3.12's left end cut back 0.69 (custom polygon round its centre) |
| V042 / TB025 (3 segments) | 7.30 / 7.77 / 7.87 | >= 7.90 | the wrap nudged 0.05-0.60 |
| V047 / TB039 | 7.48 | 7.90 | TB039 nudged 0.42; P3.16's BR corner chamfered 0.63 (TB039 / P3.16 3.995 -> 4.02) |
| V048 / TB030 | 7.49 | 7.90 | TB030's last diagonal nudged 0.41; P3.19's TL corner chamfered 0.93 |
| V037 / P3.9 | 7.56 | 7.90 | P3.9's BL corner chamfered 0.61 |
| V035 / P3.7 | 7.73 | 7.90 | P3.7's BL corner chamfered 0.30 |
| V049 / TB040 | 7.73 | 7.90 | TB040 nudged 0.17 |
| V059 / TB025 | 7.75 | 7.92 | the west y-run nudged 0.17 |
| In1 TJ003 (supposed) / V030, V024 | 7.60 / 7.70 | 7.90 / 8.00 | the x-549.5 run 0.3 west |

The smallest east hole to copper is now 7.894.

The file holds 3 via, 9 track, 5 pad, 1 zone, 1 drop and 5 rule entries. The fifth rule is `jlc_e_RE23`: PZB_V058's
flat on its 13.7 ring (4.04).

## PCBWay only: every east ring flat grown to a 4-mil ring (the user's 4a)

**The rings.** Fourteen via layers below 4 are set to `dia_layers` 14.0 (ring 4.0):

| Via | B ring before | F ring before |
|---|---|---|
| V023 | 2.9 | |
| V024 | 3.3 | |
| V035 | 3.5 | |
| V036 | 3.0 | |
| V037 | 3.35 | 3.4 |
| V041 | 3.55 | |
| V042 | 2.9 | |
| V043 | 3.9 | |
| V047 | 2.95 | |
| V048 | 3.0 | |
| V049 | 3.4 | |
| V058 | 3.95 | |
| V059 | 3.6 | |

Each via's other layers are copied unchanged.

**The neighbours, nudged to 4.02 from the r-7.0 rings:**

- TB025's wrap round V042: 0.16-0.73.
- TB025's x-546.9 run, beside V047: 0.12 east.
- TB025's west y-run, beside V059: 0.29.
- TB039: 0.54.
- TB040: 0.29.
- TB030's last diagonal: 0.54.
- TB025's riser: 0.19 (with V058 moved 0.12).
- V023 moved 0.99 off P3.MP (top left).

**P3's lands trimmed:**

| Land | Trim | Facing |
|---|---|---|
| P3.12 | left end 0.85 | V036 |
| P3.9 | BL chamfer 0.82 | V037 |
| P3.7 | BL chamfer 0.51 | V035 |
| P3.16 | BR chamfer 0.81 | TB039 |
| P3.19 | TL chamfer 1.11 | TB030 |

The survey's fourth land, P3.MP (top left), is the tab the tool cannot reach, so V023 moves instead. P3.16 and P3.19 are
new: TB039 and TB030 each sit between a 4-mil ring and a land corner with too little room.

**The pad zones and rules (19 `pw_e_` rules).** Each flat sits on the 4-mil ring, or where the photo has it when that is
outside the ring:

- **On the ring at r 7.0:** RE01 / 03 / 08 / 10 / 12 / 13 / 15 / 16 / 17 / 19 / 21 / 23 / 24, with values 4.01-4.64.
- **Kept at the photo's flat** because the facing via's ring grew:
  - RE09 V035 7.4 (4.24);
  - RE14 V041 7.15 (5.57);
  - RE22 V049 7.19 (5.35);
  - RE33 PZF_V035 7.4 (4.24).
- **RE35:** PZF_V037 on its F ring (4.24).
- **PZB_V036:** its straight flat moved with the ring from x 473.7 to x 474.72 (arc 27.29-332.71), so it stays straight.
- **PZB_V023 / PZB_V058:** move with their vias.

Measured on `v9zep`'s fills, every east pad zone's flat is at 6.95-7.0 against a ring of 7.0. The 0.05 at V023 / V024 is
polygon resolution.

The smallest east ring is 4.0. The smallest east gap is 4.01, and the smallest hole to copper is above 7.

The file holds 14 via, 8 track, 5 pad, 3 zone, 1 drop and 22 rule entries.

## Checks (builds with all part files present at the time: mine, v9zz's zones / mask)

| Check | JLCPCB `v9zej` | PCBWay `v9zep` |
|---|---|---|
| Readback | 0 differences, no PROBLEM | 0 differences, no PROBLEM |
| DRC: probe-equivalent baseline -> now | 175 -> 127 | 180 -> 134 |
| Removed by my entries | 30 clearance + 16 hole clearance | 30 clearance + 14 annular |
| Removed by v9zz | 2 connection width | 2 connection width |
| Unconnected | 0 | 0 |
| DRC items left in the east | none of my kinds | none of my kinds |
| trackcheck, all layers | 42 + 17 groups joined, 0 open | 42 + 17 groups joined, 0 open |
| Extra join | the faithful set's own F.Cu U3.18 / U3.20 GND join | the faithful set's own F.Cu U3.18 / U3.20 GND join |

The only DRC item with an object in the east is TF014 (CAM_MCLK) / V017 3.73. That spot is at x 437.8, so it is the
west drafter's.

**Fill against the probe-equivalent baseline** (`fill2.py`; mine plus v9zz's):

| Layer | JLCPCB | PCBWay | Whose |
|---|---|---|---|
| B.Cu | +140 | +204 | mostly mine, see below |
| F.Cu | +166 | +168 | v9zz's ZF01 / ZF02 necks; V023's anti-pad moved |
| In1 | +6,891 | +6,899 | v9zz's band web; V023 moved |

The B.Cu change is mostly mine:

- +91 along TB030's y-run (ZB01 gains a strip where the run moved down 0.94; this is in the west, x 333-427);
- the pad zones growing with the rings in PCBWay;
- +34 is v9zz's ZB05;
- V023's anti-pad shifted, 12 mil^2 lost and gained.

PCBWay's B.Cu via teardrops grow +33 mil^2 with the rings (KiCad sizes them by the pad).

## Left, and for the others

**Overlaps with v9zw (west).** Watch these:

- **Long tracks.** TB030 / TB031 / TB032 / TB033 run from L3 (x 260-340) to P3, and TB025 from U1. The L3-bus gaps
  TB032 / TB033 3.61, L3.7 / TB033 3.89 and L3.5 / TB031 3.93 are on the same tracks, in the west. A `track_paths`
  entry replaces the whole path, and `tracks_w` loads after `tracks_e`. So a west entry for any of these tracks must
  carry my east points, or merge with mine, or the east fixes are lost.
- **Already shifted west of x 450 by my entries:**
  - TB030's y-run down 0.94, from its start in L3.5 (320.75, 523.46);
  - TB031's y-run down 0.68, its corner now at (333.4, 531.48);
  - TB025's west y-run from x 442.57.
- **TB022** (U1.1 -> V023) crosses x 450. I replaced it because of V023's move.
- **RWB02 / RWF02** (3.94, `rings_w.yaml`) are the effective pad-zone-pair rules for the whole board. Raising them is
  v9zw's; my east-only RE26 / RE40 rules agree with a raise to 4.

**v9zz.** Their `jlc_neck_ZF_V023` / `pw_` window by position still holds V023 at its moved positions
(113.53 / 108.94 mm). Their 13a mask values were measured with the old track positions: my nudges only widen those
openings' distances, and P3.16's chamfer shrinks its opening with the land. JLCPCB's P3.9 mask trim round V037 is gone,
because their 0.47 opening no longer reaches V037's tent.

**For the global files, not edited.** The probe `via_drill` 0.15 mm entry changes nothing at 1.0 mm. The 0.152 mm holes
are at or above the minimum, and every via is in PCBWay's normal class (6.6 : 1). Its note still speaks of 1.6 mm; it
can go.

**Observed, west.** The fill of PZB_V005 / PZB_V009 alternates between two results (189.6 / 171.9 or 186.5 / 175.3 mil^2)
from build to build, with identical files: g5zj, v9zwj and v9zej give one, v9zzj and my baseline the other. KiCad
probably orders those two pad zones' fill differently from run to run. This is for v9zw / the orchestrator.

**Not chased (zoom level).**

- JLCPCB's via pads stick out 0.03-0.07 past some flats where widened tracks made the flats deeper (V049, V059, V030,
  V031).
- PCBWay's flats are 0.05 inside the ring at V023 / V024.

## Crops (`work/S304_full_27/views/v9ze/`: photo | faithful | JLCPCB | PCBWay)

| Crop | Shows |
|---|---|
| `c1_bundle_mpbr_B.png` | the five-track bundle beside P3.MP (bottom right) |
| `c2_mpbl_tb025_B.png` | P3.MP (bottom left), TB025 / TB030 / TB031 moved down |
| `c3_v042_wrap_B.png` | ARESET_N's wrap round V042 (PCBWay ring 14.0) |
| `c4_v048_p319_B.png` | TB030's last diagonal between V048 and P3.19's chamfer |
| `c5_v036_p312_B.png` | V036's straight flat and P3.12's cut-back end |
| `c6_v023_mptl_B.png` | V023 moved off P3.MP (top left) |
| `c7_v035_v037_p39_p37_B.png` | V035 / V037 rings, P3.9 / P3.7 chamfers |
| `c8_v047_tb039_p316_B.png` | V047, TB039, P3.16's chamfer, TB040 |
| `c9_v058_riser_B.png` | V058 and TB025's riser |
| `c10_v037_v041_F.png` | F.Cu V037 / V041 (RE34 at 4) |
