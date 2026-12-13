# Board D step 4b: the readings compared, the difference and the doubtful spots (2026-11-24)

Orchestrator's record. Readings: `D/netlist/team1/`, `team2/` (5 visual readers each: F.Cu, In2, In3, B.Cu, planes
In1 + In4), `team3/spots.yaml` (a third visual reader on the difference and on every spot a reader marked as
doubtful; it saw neither team's files).

## Comparison (`netcheck.py D D/netlist/team1 D/netlist/team2`)

- F.Cu, In1, In2, In3, In4: **identical** (every group the same).
- B.Cu: **one difference**, at J3's pins 6 / 8 (B1 below): team 1 J3.8-VL033 and J3.6-VL034, VL036 with J3.15 only;
  team 2 J3.8-VL034 and J3.6-VL036-J3.15, VL033 isolated.
- Bookkeeping 0 problems in every file; merged (team 1): 109 connected sets, 70 nets of 2+ pads, 39 pads alone, no
  via-only set.

## B1: the difference

On B.Cu (zoom 11, overlay on and off; orchestrator) three bands leave the row of vias above J3: VL033's ring
(bottom-right) -> SE -> down x ~355-358 -> J3.8; VL034's ring (bottom-right) -> SE -> down x ~362-369 -> J3.6;
VL036's ring is cut off from VL034's band by a clean dark gap on its lower-left (third reader: 5.3 mil) and leaves
east (y ~534) on the long route to J3.15. Team 3 (independent): the same, high certainty. **Team 1 adopted**; team 2
had shifted the three vias by one.

## The doubtful spots (team 3's answers; every one agrees with both teams' readings)

| Spot | Layer | Question | Team 3 (measured) |
|---|---|---|---|
| B2 | B.Cu | band (100-134, 507) | continuous, narrowest 3.2 |
| B3 | B.Cu | U1.2-U1.5 (548.5, 683.5) | joined by a ~3.8 neck; U1.1 / U1.3 / U1.4 cut off from U1.5 by 4.1-6.1 |
| B4 | B.Cu | U1.3-U1.4 under U1.5 | joined (~7.5 bridge, y 718-726) |
| B5 | B.Cu | U4.4-U4.5 (92, 719) | joined (~7) |
| B6 | B.Cu | R26.1-C12.2 (104, 258) | joined (~7) |
| B7 | B.Cu | C2.2-VL063 (497, 673) | joined (~10 neck) |
| B8 | B.Cu | VL022 vs the edge trace (623, 448) | gap 3.8 |
| B9 | B.Cu | VU025 / U5.3; U5.7 / VU038 | gaps 4.5 / 4.8 |
| B10 | B.Cu | neck (370.8, 258-271) | continuous, 2.6 |
| B11 | B.Cu | thin trace (214.8, 378-400) | joined, 2.5 |
| B12 | B.Cu | VL006-R4.2 | joined (~3 trace) |
| B13 | B.Cu | streak in VU043's anti-pad | scratch (0.5-1.3 wide, laminate brightness): VU043 not joined |
| B14 | B.Cu | pours above P1.A10 / A11 and round VL074 | continuous (2.6-3.4 neck at (415, 740)) |
| F1 | F.Cu | J1.1-VL021 (528, 440) | joined |
| F2 | F.Cu | the pour's narrow links (right edge strip; necks at (570-575, 120-135), x ~570 y 372-394; band y ~243) | all continuous (4.05 / 2.27 / 2.36 / 2.85) |
| F3 | F.Cu | VL012's stub | reaches nothing (>= 7.3) |
| F4 | F.Cu | VU018 vs U2.J9 (424.5, 150) | gap ~4 with a bluish smear (not copper brightness); medium |
| F5 | F.Cu | U2.G9-L5.8 trace vs U2.K10 | gap 3.0 |
| F6 | F.Cu | U7.9 / U7.10 to the x ~229 trace; U7.1-VL077 | joined |
| I1-I4 | In2 | VU038's island, VU059, VU049, VU035, VU060 | all gaps (3.9-6.7) |
| I5 | In2 | VL052's strip vs the pour on its right (beside VL040) | not continuous there, but continuous to the SW: VL052 in the main pour either way (medium) |
| J1 | In3 | the island with VL012 / VL041 | closed at all five candidate spots (8.3 / 3.5 / 2.7 / 6.4 / 3.2) |
| J2-J3 | In3 | VU018 / VU036; VL049-VL016 / VL023; VL058; three small gaps | all gaps (2.66-3.7) |
| P1 | In1 | VU024, VU038 | both joined (4 / 3 spokes) |
| P2 | In4 | VU052; VU064; VL063; VL069 / VL070 | joined; VU064 with VL063's region (medium, long-range); VL063 north of the bottom split (with VL046); VL069 / VL070 south of it |

- The user's fact at In2 (290.5, 468.2) (D7-c023 must not join GND): every In2 reader read a clean 6-7 mil gap there
  between the VL024-VL032 trace and the pour: as the user says.
- Team 3 also noted the inner layers' drill holes ~2.5-3.8 mil to the right of the drawn vias: the fab's inner-layer
  registration found in step 4a (the drawing follows the artwork).

**Final reading = team 1** (all six layers).
