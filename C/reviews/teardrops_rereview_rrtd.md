# Board C teardrops: re-review rrtd (2026-11-28)

Opus; ~187k tokens, 40 tool calls; build `rtx` (both fixers), `tdc` for before. The re-reviewer's final report
(saved by the orchestrator). Widths photo vs drawn at ~0.5 / 1 / 2 / 3 / 4 from the land edge.

No spot **wrong**; three **doubtful**, all small (TP7.1, the L3.8 end of VE011-L3.8, R19.2 / U5.1 slightly narrow);
the rest **ok**. trackcheck: no extra joins on any layer; DRC identical to `tdc`.

1. **0402 / U5 lands: ok, two slightly narrow.** C15.2, C2.1, C6.2, C25.1, U5.2 within ~0.6; C23.1 within 0.9; C7.1
   15.7 / 14.6 / 12.8 / 12.2 / 10.7 vs 15.1 / 13.8 / 12.1 / 11.1 / 10.4; R19.2 drawn 0.6-1.2 narrow (14.9 / 12.9 / 11.7
   / 10.9 vs 13.6 / 12.0 / 11.0 / 10.3); U5.1 0.6-1.4 narrow (15.0 / 13.9 / 13.0 / 11.8 vs 14.4 / 13.1 / 11.6 / 10.9;
   land - via gap only 5.5). Laminate: only a new 5 mil^2 sliver at C2.1's land corner (109.6, 253.6), 1.8 thick.
2. **Round pads: ok, TP7.1 doubtful.** J6, G8, E4 within ~0.8 (E4's trace inside the undrawn B.Cu pour); G8's thin
   escape within 0.75; J1.7 0.5-0.9 wide near the pad. TP7.1 widths fit (12.1 / 11.8 / 11.0 / 10.5 vs 11.6 / 11.1 /
   10.4 / 10.1), but the drawn lower flare lies ~1.5 over laminate along x 1174-1183 (EXTRA 10.4 mil^2 at (1178.5,
   306.8)); the photo's flare leans to the upper side (5 mil^2 missing there).
3. **U4: ok.** U4.4 / U4.5 an hourglass as on the photo (16.8 / 15.9 / 14.4 / 12.1 / 10.6 vs 17.0 / 15.3 / 13.2 / 11.8 /
   10.9 both ends; before 10.6 / 10.4 / 9.9); U4.2 6.1 / 5.3 / 4.0 / 3.3 vs 5.9 / 5.0 / 3.8 / 3.3 (was 9.0 / 8.2 / 6.5 /
   4.7); U4.3 unchanged (bounded by the land's height); U4.1 fine.
4. **TH2: ok.** B.Cu: the drawn fillet concave on the upper side, straight below, as on the photo; copper over laminate
   130 -> 11.5 mil^2 (an edge sliver, 2 thick, x 491-499, y ~389). In2 unchanged, zonecheck flags nothing. TH1
   unchanged.
5. **Short links: ok, the L3.8 end doubtful.** VCE023-R3.3, C19.1-VCE033, C22.2-VCW016 within ~0.6 from the via side;
   C19.1 / C22.2 read 1.3-2 short within ~1 of the land edge (the photo's land edge ~1 inside the drawn one; right at
   1x). VE011-L3.8: waist 5.2-5.9 photo vs 5.6 drawn, but no flare at the L3.8 end: copper missing in the corner
   between the track and the land's raised right part, 8.1 mil^2, 2.5 thick, at (1027.6, 188.4) (26.6 before).
6. **R3 chain: ok.** All six ends within ~0.5 (e.g. 8.2 / 6.4 / 4.2 / 3.3 vs 7.5 / 6.2 / 4.6 / 3.6; was 5.5 / 4.7 /
   3.8); R3.1 / R3.4 identical to before, R3.2 +0.2 at the land.
7. **VE028: ok.** In2 photo shows no flare (7.8 / 7.7 / 8.2 / 8.5 vs a 9.0 track); B.Cu only a slight rounding of the
   inner corner: both teardrops off is right.

Checks: trackcheck F.Cu 48, In2 13, In3 14 (2 loose = the no-net islands), B.Cu 112 joined (5 open / 2 not drawn: the
pours, as before); DRC as known (55 clearances, 1 edge, 2 annular, 2 via diameter, 2 isolated, 1 dangling, 4
unconnected). Crops `work\C\views\rrtd\` (`st1-4.png`, `th2_b_pair.png`, `th2_in2_pair.png`: photo / before / after).

## Orchestrator's routing (2026-11-28)

The three doubtful spots are zoom-level (~1 mil, 8-10 mil^2): **accepted** (no over-polishing), listed in C/README.md
"Teardrops". Teardrop work closed.
