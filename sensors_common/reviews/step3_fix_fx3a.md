# Step 3 fixes fx3a: the shared LDO land, S206_full (2026-12-02)

Brief: the orchestrator's `S_fx3_common.md` + `S_fx3a.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Builds `--work fx3a`; scripts `work\S206_full\fx3a\`.

All five fixes done. Both boards build with no PROBLEM lines, readback 0, DRC 0 / 0; the other three built too (the
shared types load on every board): only the known violations (S206_half / S304_half H1 annular ring, S304_full_27's 22
bond-land clearances).

1. **The LP5907 land type `X2SON4_DQN_W10.3` (S206_full U2, S304_full U2): done.** The four corner lands are custom
   polygons with a 5.4 mil chamfer (5.5 cannot be drawn on a 10.3 land: KiCad's limit 5.15). Measured on B.Cu (the
   chamfer line, the land's inner side and inner end): S206_full legs 5.81 / 5.92 / 5.89 / 6.05 from the measured
   corners, 5.55 / 5.58 / 5.50 / 5.63 against the drawn corners (mean 5.57); S304_full 5.48 / 6.38 / 5.48 from the
   measured corners, 5.14 / 4.50 / 5.05 against the drawn ones (the top-right land merges into the pour; the 6.38 /
   4.50 land is the drafter's irregular one, left out). Both boards' inner ends sit 0.2-0.5 nearer the centre than the
   type's +-10.5, so the chamfer was fitted against the drawn corners: 5.4 puts each board's drawn chamfer edge within
   0.07-0.25 of the photo's. Measured from each land's own corners the boards differ by 0.44 (5.92 vs 5.48), slightly
   over the ~0.3 threshold, though only 0.31 as an edge offset; the board-own copy used 5.41 = the new shared value: S304_full's U2 back on the shared type,
   `S304_full\decisions\footprints\X2SON4_DQN_W10.3_S304F.yaml` deleted.
2. **S206_full's cap column: done.** All six on `SMD0402_19x19_P1.0mm`; x re-measured from every free land side (pad 2's
   outer side is the pour's relief edge: not used), two methods: C1 135.65, C2 135.47, C5 135.88, C4 135.74, C7 135.85,
   C6 135.64 (were 133.02-133.65); y unchanged; land gaps 19.8-21.7 vs the type's 20.37. `SMD0402_P34.6` (no user)
   deleted.
3. **The 100r array (now R3): done.** On `RARRAY4_0804_END_L17.9` at (384.90, 280.0) (was 384.95). Ends: outer 356.08 /
   413.50, inner 374.29 / 395.73 (lands 18.2 / 17.8 vs 17.9). `END_L21.1` kept as the brief said; no board uses it now
   (S206_half's R3 moved to its own `END_L18.3`, fx3b).
4. **The unfitted FPC footprint (now J1): done.** Contacts 492.05 -> 530.45 (38.4 long, local x -31.0); tabs, outer ends
   and paste unchanged. The reviewer's ~530.7: the cuts on the 7 trace-ended contacts give a median 530.46 (529.65 on
   the rows nearer the edge, cut short by the corner rounding): 0.25 within noise. The type agent's 533.45 came from the
   via holes and trace tapers.
5. **S206_full's names: done** (all provisional until step 4; P3, R2, U3 keep theirs):

| Old | New | Source |
|---|---|---|
| C5, C17, C16, C4, C15, C3 | C1, C2, C5, C4, C7, C6 | S304_full's left column (same values 2u2 / 1n / 1n / 2u2 / 1n / 2u2, same pairs) |
| U1 | U2 | S304_full |
| C7 (output cap) | C9 | S304_full |
| C14 (input cap) | C3 | S304_full (same role; there ~36 mil further right) |
| R29 (100r array) | R3 | S206_half's printed name |
| R30 (22k) | R5 | S304_full, by role: its via carries the user's number 9, the LDO's EN via's number = the 22k on EN (it sits elsewhere, at (301, 381)) |
| J10 | J1 | the next free number (no J on this board) |

Files: `sensors_common\footprints\X2SON4_DQN_W10.3.yaml`, `FPC12_P0.5_TABS.yaml`, a note line each in
`SMD0402_19x19_P1.0mm.yaml` and `RARRAY4_0804_END_L17.9.yaml`; deleted `sensors_common\footprints\SMD0402_P34.6.yaml`,
`S304_full\decisions\footprints\X2SON4_DQN_W10.3_S304F.yaml`; `S206_full\decisions\parts\bottom.yaml`,
`S304_full\decisions\parts\bottom.yaml` (changed lines + one fx3a header comment each; each changed part's note a "step
3 fix (fx3a)" line); `S206_full\README.md`, `S304_full\README.md` (an fx3a block before "## Status", CRLF kept).

Check images (the drawn lands on the photo lands): `work\S206_full\views\fx3a\` chk_U2_B_Cu, chk_caps_top_B_Cu,
chk_caps_bot_B_Cu, chk_R3_B_Cu, chk_J1_B_Cu, chk_J1_inner_B_Cu, chk_names_C9_U2_C3_B_Cu, chk_names_R5_B_Cu, the number
crops r30_numbers, u1_numbers; `work\S304_full\views\fx3a\chk_U2_B_Cu.png`.

## The orchestrator (2026-12-02)
- The chamfer's 0.44 between the boards (0.31 as an edge offset): one shared value accepted (zoom-only).
- `RARRAY4_0804_END_L21.1.yaml` deleted by the orchestrator (no board uses it after fx3a / fx3b).
