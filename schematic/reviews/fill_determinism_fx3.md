# Fill determinism (agent fx3, 2026-12-11)

Task: zone fills must not depend on chance. KiCad gives the shared gap of two equal-priority zones to the zone with the
larger UUID (`ZONE::HigherPriority`), and `kicad_build.py` made zone UUIDs at random (review rv-rn, F1 in
`rename_check_review.md`). Fix: deterministic UUIDs + an explicit priority for every tie, keeping the current
published state (S304_full_27: the rn0 baseline, PZB_V009 wins).

## Summary

- **Tool:** `tools/kicad_build.py` gives every zone it makes a fixed UUID: uuid5 (own namespace `ZONE_NS`) of the
  board name and `zone/<id>` (relief keep-outs `relief/<join>/<layer>/<piece>`; a repeated key gets `#<n>`). A variant
  uses its main board's name, so faithful / jlcpcb / pcbway carry the same zone UUIDs. `tools/draw.py` passes
  `zone_uuid: {board, invert}` in the plan and has a test flag `--uuid-invert` (refused without `--work`): every zone
  UUID bit-inverted, i.e. every equal-priority tie decided the other way round.
- **Ties (all 27 configs = 9 boards x faithful / jlcpcb / pcbway):** only two, both on S304_full_27 faithful B.Cu:
  PZB_V005 / PZB_V009 (~1.0 mil) and PZB_V015 / PZB_V018 (~0.4 mil): the two pairs review rv-rn found. In the jlcpcb /
  pcbway variants these pairs do not interact (their fills do not change with the UUID order). Everything else:
  no fill depends on the order.
- **Decisions** (`S304_full_27/decisions/zones/rings_w.yaml`, notes + header line): PZB_V009 priority 3 -> 4 (V009
  wins = the rn0 baseline the user kept; the current shared build had flipped to V005), PZB_V015 3 -> 4 (V015 wins =
  the published state, rn0 and rn1 alike). No neighbour sits at priority 4 near either zone (none within 0.5 mm); the
  other priority-3 neighbours of V009 / V015 (V006, V011, V016, V012) do not interact with them (inversion test).
- **Proof (private builds only, `--work fx3`):** all 27 configs `--drc`: samecopper vs the shared build
  (`work/<B>`, `work/<B>/variants/<V>`) IDENTICAL in 26; S304_full_27 faithful differs from the shared build exactly at
  PZB_V005 / PZB_V009 (1.002 / 1.004 mil, the intended return) and is IDENTICAL to rn0's snapshot
  (`work/rename_before/boards/S304_full_27/pcb/shared`, land-type names mapped D -> Nano) in TWO builds (f1, f2; f1 vs
  f2 identical, same zone UUIDs); its variants are identical to rn0's and to the shared ones. DRC 0 violations /
  0 unconnected in all 27 (exclusions as decided). Inverted builds (all 27) vs normal: copper and fills identical
  everywhere (only the DRC exclusion flags differ: the inverted builds ran without `--drc`). selftest (`--work fx3
  --drc`): readback check 0, identical to `work/selftest`, DRC 50 as before (its own test findings).
- **Other UUIDs** (footprints, tracks, vias, graphics, kicad-cli's teardrops) stay random: KiCad's fill uses a UUID
  only in the zone tie-break; across 6 independent draws per config (shared, rn0, n1, i1, f1, fi1) the copper and
  fills never differed beyond the zone ties. They only order the saved file / the plot (rv-rn F3).
- **Orchestrator:** shared rebuild of S304_full_27 (faithful + jlcpcb + pcbway: its decision file changed, fab.py
  refuses older boards) and its fab sets (faithful B.Cu returns to rn0's; variants unchanged). The other eight boards:
  copper unchanged; rebuild only to get the fixed zone UUIDs into their saved files (optional).

## Where I am

Done. Code, decisions, docs written; no commits (orchestrator). Scratch evidence (not in the project): private build
copies `runs/{n1,i1,f1,fi1,f2}/<B>_<V>` and samecopper outputs `cmp/` in this agent's scratchpad.

## Progress

- [x] read the review F1, README Tools / decision fields, DRAFTING zones, kicad_build.py, draw.py
- [x] KiCad 10 Python: `BOARD_ITEM.SetUuid(KIID)` sets the id (saved as written); call it before `BOARD.Add`
- [x] kicad_build.py: deterministic zone UUIDs; draw.py `--uuid-invert` test aid (private builds only)
- [x] find every tie: geometry candidates (153 equal-priority pairs within 0.5 mm, most never meet) +
      normal-vs-inverted private builds of all 27 configs: S304_full_27 faithful V005 / V009 and V015 / V018 only
- [x] the current winner of each tie (fills of n1 / i1 vs the shared readback; S304_full_27 V005 / V009 = rn0)
- [x] priorities in the decisions (`S304_full_27/decisions/zones/rings_w.yaml`)
- [x] proof builds (`--work fx3 --drc`), samecopper vs the shared state, S304_full_27 twice vs rn0; selftest
- [x] README (zones.yaml `priority`, draw.py), DRAFTING ("KiCad quirks"), draw.py doc string

## Method and evidence

1. **Mechanism.** `ZONE::HigherPriority`: teardrop type, then `priority`, then `m_Uuid` (larger wins). A lower zone
   keeps its clearance from a higher zone of another net and gives up the overlap with a higher zone of its own net.
   Only pairs whose relation is decided by the UUID (equal priority) can flip.
2. **Candidates (geometry, scratch `ties.py`).** From each config's `plan.json`: copper zones with equal priority on a
   shared layer within 0.5 mm (other nets) or overlapping (same net): 153 pairs over the 27 configs (Mosaic In4
   ZP02-ZP04, Nano's no-net islands and pad zones, S304_full_27's pad zones, ...). Most are farther apart than the
   clearance or cut back by their own rules, so the exact list comes from step 3.
3. **Inversion test.** Each config built twice privately: `n1` (fixed UUIDs) and `i1` (`--uuid-invert`). Every
   equal-priority pair is reversed between the two, so any fill that differs (samecopper's fill compare, > 0.005 mm)
   depends on a tie. Result: S304_full_27 faithful PZB_V005 / V009 (1.002 / 1.004 mil) and PZB_V015 / V018 (0.417 /
   0.415 mil); 0 in the other 26 configs; and n1 = i1 = the shared build there (no other difference).
4. **Current winners.** S304_full_27 faithful: the shared build equals `i1` on all four zones, i.e. V005 and V015 won
   there; n1's UUID order (V009 `c161...` > V005 `990e...`, V018 `a8a4...` > V015 `9c87...`) gives V009 and V018.
   The kept state: V009 (rn0, the user's choice), V015 (rn0 and the shared build agree).
5. **Proof builds after the priorities** (`f1` `--drc`, `fi1` inverted, `f2` = second S304_full_27 build):

| config | shared vs f1 | f1 vs fi1 (copper) | DRC f1 |
|---|---|---|---|
| Mosaic / Compact / Compact_Pro / Nano x 3 | IDENTICAL x 12 | identical x 12 | 0 / 0 |
| S206_full / S206_half / S304_full / S304_half x 3 | IDENTICAL x 12 | identical x 12 | 0 / 0 |
| S304_full_27 jlcpcb / pcbway | IDENTICAL x 2 (= rn0 too) | identical | 0 / 0 |
| S304_full_27 faithful | PZB_V005 / V009 only (the flip back); f1, f2 vs rn0: IDENTICAL | identical | 0 / 0 |

   Zone UUIDs: per config the same in n1 and f1 (all build zones) and the same in the faithful and variant builds; no
   duplicate UUID in any saved board.
6. **Not tested here:** fab.py has no private mode, so the fab sets were not regenerated; they are plotted from the
   saved fills compared above (rv-rn F1: the 43 px Gerber difference sat exactly at V005 / V009). One run of
   `draw.py S304_full_27 --uuid-invert` without `--work` checked the guard: it stops before loading anything.
