# Board C step 5 batch 3: B.Cu far east drafter bf -- report (2026-11-27)

Saved by the orchestrator (the agent returns text). Opus, wave 2. File `C/decisions/tracks/B.Cu/far_east.yaml`,
38 entries (TBF001-TBF038): 14 of 17 groups joined, 3 pours / areas left for the zones step. Private build readback 0,
no PROBLEM line, no off-45 note, no dangling track. Crops `work\C\views\bf\`.

**Two differences from the brief**
- eastg45 drawn as tracks, not left as a U4 area: every part measures as plain copper of constant width with 45 bends
  (8.4-9.9 raw). As a zone instead: delete TBF008-TBF011.
- VBUS (eastg40) `w 4.5`, not ~4.8: 16 readings along the run, raw 4.27-4.97, mean 4.59 -> 4.5 design (the survey's
  4.63-4.97 read a little wider).

**Drawn** (raw widths)
- eastg36 thin: the VE001-U6.6 link (5.8, all flare: thin by the rule), U6.6 -> R11.1 (2.5-3.2).
- eastg39 thin: R10.2-R11.2 (2.6-2.9), R11.2-VE004 (5.3).
- eastg40: VBUS at its own width 4.5; the wide VE008-L1.1 link (narrowest 8.6).
- eastg44: only the wide VE014-R24.1 link (10.2).
- eastg45 wide: L1.2-VE009 (9.9), VE009-C1.1 (11.4-12.6), C1.1 -> U4.4 (8.4-9.9), U4.4-U4.5 (9.8).
- eastg46 wide: C1.2-VE010 (10.2).
- eastg48 BUCK_SW wide: 8.5-9.4.
- eastg49 BUCK_FB wide: the band to U4.3 (8.5-8.8) and the column links R24.2-R19.2, R19.2-C23.2 (narrowest 9.6 / 9.5).
- eastg50 thin: VE016 -> U4.2 (2.5-2.6), a short 45 stub into VE016 (the trace runs near the ring's edge).
- eastg51 VIN wide: TP8.1 -> VE022, 8.6-9.0.
- eastg52: thin, the three R3.5-R3.8 links (2.7-3.1) and R3.5 -> C10.1 (2.9-3.3); wide, the row links C10.1 ...
  VE026 (joints 10.8-18.6); wide, VE026 -> TP7.1 -> L8.1 and the C23.1 strip with R19.1-C23.1 (8.5-9.5): the reading
  called this copper a spread / pour, but it measures as plain 9-mil runs.
- eastg53 wide: the row links C10.2 ... L4.1 (narrowest 9.6-9.8), L4.1-VE029 (13).
- eastg54 wide: L4.2 -> VE028 (8.6), a 45 stub into the via.
- eastg62 / eastg63 thin: VE034-J1.9 (3.1), VE038-J1.10 (2.9).

**Left for the zones step**
- eastg44: the region from VE014 down to VE018 (1106-1137, 200-245); the strip at x ~1163-1169 with its blob
  (1160-1179, 274-284), exactly at pour clearance between the R19 / C23 columns.
- eastg47, all: the VE012-VE013 bar (16.7 wide), VE013's broad join into U4.7, the area holding U4.6, VE019, VE020.
- eastg46: VE010's pour piece along the right edge.
- eastg53: the pour piece below C10.2 with its stem down between J1.1 and J1.3; L4.1's 7-mil neck to the strip at
  x ~1164-1178 and the band at y ~312-322 (both end blind).
- eastg55: the bottom-right pour holding VE036 and VE033.

**Unsure**
- (1280, 262): BUCK_SW 3.4 from U4.7's drawn pad; on the photo U4.7's corner is cut off and the real gap is 5.9 raw:
  the drawn rectangle's corner sits over bare board (a footprint question, not a track one).
- (1201, 275): the VIN diagonal moved 0.14 away from C23.2 to keep 5.0 (photo gap 5.3-6.2 raw).
- The g45 and g52 runs, against the reading's "area" / "spread" labels (above).
- Long ends inside big pads: the ends in L8.1, L8.2, U4.4 at the point on the trace's line nearest the pad centre
  (in L8.1 / L8.2 well inside the land).

**Checks**
- DRC: of the items involving this copper only BUCK_SW vs U4.7 (3.4) is new; via VE022 vs C23.2 (4.79) is the known
  one; the rest are other layers' / areas' known items.
- `trackcheck.py C B.Cu --groups` (17): 14 joined; eastg44 open (VE018 joins only through the zone), eastg47 open
  (area), eastg55 not drawn (pour); 0 EXTRA JOIN, 0 loose.

Agent usage: ~304k tokens, 143 tool calls, ~20 min.
