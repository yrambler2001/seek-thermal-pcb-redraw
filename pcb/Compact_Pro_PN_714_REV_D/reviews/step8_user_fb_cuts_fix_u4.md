# Board C step 8, the user's review: fixer u4 (F.Cu / B.Cu interior hand cuts, 2026-11-30)

Opus; ~187k tokens, 64 tool calls. The fixer's final report (saved by the orchestrator). The user's answers from crops:
Q1 leave, Q6 remove (F.Cu a-c), Q7 a-c remove / d (ZBC04's "smile" slot) keep, Q8 keep, Q9 keep removed, Q10 keep, Q11
keep as is, Q12 leave (wider crop: symmetric, as the photo), Q13 keep. No reviewer (the user checks).

- **F.Cu a** (ZFW01, VW009's W pocket, the hole (316.9-328.2, 190-200.45)): removed; VW009's relief and the U3.1-VW009
  track's 7.0 clearance end the copper (+64 mil^2 where the photo is laminate).
- **F.Cu b** (ZFW01, C25.1's SW hole (608.4-618, 46-56.65)): removed; C25.1's standard square pocket and VCW001's relief
  meet by themselves (+10 mil^2, a small corner ~(610-616, 54.5-56.6)).
- **F.Cu c** (ZFE01, the pocket round VCE021 (967.5-1003, 240.6-278)): removed; alone the bay filled as a piece joined
  solid to VCE021, which the agreed reading keeps isolated on F.Cu, so one join entry **JFE025** (VCE021 `join: none,
  gap: 9.4`, the layer's standard via relief; as JBC010 / JBW010 on B.Cu) in `joins/fcu_east.yaml`: the bay connects
  to nothing and KiCad's island removal leaves it empty, as on the photo; a 173 mil^2 fill disc stays under VCE021's own
  ring (KiCad joins vias solid; inside the ring, invisible), so ZFE01 counts 2 fill pieces (the main one unchanged).
- **B.Cu a** (ZBW01, below C16.1 (197-209.55, 287.16-302)): removed; the W track's 7.1 clearance and C16.1 / C4.1's
  square pockets end it (+24 mil^2; C16.1's SW pocket corner now the standard one).
- **B.Cu b** (ZBW01, the C2.1 strip's end (127.85-138, 271.05-290)): removed; the strip runs to the land column's 7.3
  clearance, tip x 131.3 -> ~135.8 (+28 mil^2; C2.1's SE pocket corner standard).
- **B.Cu c** (ZBW01, between R5.1 / R5.2 (374-383, 344-356)): removed; the finger runs down between the lands'
  clearances to R5.1's track, tip y 346.8 -> ~351 (+19 mil^2, no new join).
- Kept: ZBC04's slot, C22.1's corner holes, the N27WP pocket, U3's marks / column, the other B.Cu holes; outer outlines,
  tracks, other layers untouched. Notes: ZFW01 / ZFE01 / ZBW01 rewritten with `FIXER u4`; the `joins/fcu_east.yaml`
  header line on VCE021 updated.

**Self-check** (`--work u4 --no-photos --drc`): no PROBLEM lines, readback 0; DRC 0 / 0 / 3 excluded; trackcheck F.Cu 48
/ B.Cu 119 joined, 0 open / extra / loose (as shared); ZFW01 one piece, ZBW01 the same three.

**Crops** `work/C/views/u4/`: `before_*` / `after_*` / `cmp_*` for Fa, Fb, Fc, Ba, Bb, Bc.

**Reverted (the user, 2026-11-30: "revert q6")**: the F.Cu part (a, b, c and JFE025) is undone; `zones/fcu_west.yaml`,
`zones/fcu_east.yaml`, `joins/fcu_east.yaml` are back to their state before this fix. The B.Cu part (a, b, c) stays.
