# Step 4b third reader n3b: spot checks on S304_half (2026-12-02)

Brief: the orchestrator's `S_n3_common.md` + `S_n3b.md` (scratchpad). Report as given by the agent (saved by the
orchestrator). Answers `S304_half\netlist\team3\spots_n3b.yaml`; crops `work\S304_half\views\n3b\`; small scripts (crops,
`measure.py level` batches, an RGB sampler at chosen points) in the agent's scratchpad.

**S1, F.Cu at the die (certainty low): no join visible; a pad under the die joining all five likely but not seen.**
U5.1, U5.18, U5.20 each have a 3.3-mil copper extension from the land end (x 278) to the die edge (x ~291), where their
bond wires land; none has a trace on its outer end; the neighbouring lands have no extension (their bond wires 1.5 mil).
V009's trace (9 mil) and V054's (10 mil) each end in a 4-5 mil exposed-gold stub at the die's top / bottom edge. The thin
curved bright line at x ~289 along the lands is the glue edge (a cut finds no copper). The X-ray (bright = more material)
shows a bright area the shape of the die outline, a brighter rim 5-10 inside the edges and a dark X / cross near (400,
312), following no board shape: the die plus dense glue with voids, B.Cu traces on top; whether an F.Cu pad lies under it
cannot be told. Why a pad is likely: three bonded lands with no other exit and two via traces ending under the die must
connect to something there; one die pad joining all five is the simplest reading. Crops `s1_3panel_die.png`,
`s1_2p_u18u20.png`, `s1_2p_u1.png`, `s1_F_v009end_none.png`, `s1_F_v054end_none.png`, `s1_2p_XB_die.png`,
`s1_3p_left.png`, `s1_3p_top.png`.

**S2, C11.1 on B.Cu (certainty high): no board copper joins it; only the hand-made wire leaves it.** The land (x
334.7-352.4, y 48.0-66.1) has a single clean edge all round except where the wire leaves; the wire runs from the land's
lower-left corner to X1.1, crosses X1.1's land diagonally and continues over X1.1's own trace (on the unsanded photo an
enamelled wire on the surface; on the sanded face 2.1-2.9 wide with near-breaks at y 75-79, non-45 bends); no trace under
it. V050 (251.4, 422.8) is nowhere near C11; nothing from C11.1 reaches any via. Crops `s2_3p_area.png`, `s2_4p_wire.png`,
`s2_4p_left.png`, `s2_ov_B.Mask.png`, `s2_ov_BCu_none.png`.

**S3, H1 on B.Cu (certainty high): joined.** On H1's +x side (rays 5-25 deg, ~(160-165, 85-92)) the sanded copper is free
of stain and runs unbroken from the hole edge into the pour (a 19-20 mil bridge at r 37-40); the X-ray shows no clearance
ring on that side (a darker ring at r ~35-45 on the stained sides: a relief or partial clearance, but joined); the stain has
the same colour everywhere, including far out where the X-ray proves copper (bare laminate reads blue here): not a
clearance. Crops `s3_final_3p.png`, `s3_BCu_right_color.png`, `s3_BMask_right_color.png`, `s3_3p_wide.png`,
`s3_200deg.png`, `s3_ref_TH1.png`.

The warped X-ray sits 2-3 mil off locally (under the die, at H1). S206_half's H1 photos looked at as a hint only.

## The orchestrator (2026-12-02): the settlements
- S1: team 1's F.Cu (one die pad joining U5.1, U5.18, U5.20, V009, V054), **inferred, low certainty** (as on C and
  S304_full, where these lands are GND); to the S2 page with the S304_full_27 lands 18 / 20 question.
- S2: team 1 (C11.1 isolated on the board; only the rework wire joins it to X1.1).
- S3: team 1 (H1 joined on B).
- The B pour pieces meeting only through P3.MP (one pad name for four tabs): both teams saw the same copper; team 1's file.
- The agreed reading = team 1.
