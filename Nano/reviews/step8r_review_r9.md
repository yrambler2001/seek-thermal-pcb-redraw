# Review r9 (step 8, the user's review): board D outline and outer pour edges (2026-11-25)

Independent review of drafts o9 (outline) and p9 (pour edges, one shape for all layers): photos and the built
drawing only. Saved by the orchestrator from the reviewer's final report; the orchestrator's decisions are at the end.

The outline now sits at the board's routed end around the notches, steps, shoulders and tongue sides. It is
mirror-symmetric where the photos are symmetric. The one clear outline error is the pair of small dents in the
tongue sides: both are drawn too shallow and too short.

The six outer pour edges are one clean shape, symmetric and parallel across layers, with no traced wobble. Against
the photos, they are more than 1.5 mil off in a few places, mostly on the tongue and at corners. The chamfer, tip
corners and body corners cannot be fixed more tightly than +-1.5-5 mil from these photos.

Sign conventions:
- **Outline:** + means the photo's board end lies outside the drawn edge (the drawing is too small there).
- **Pours:** + means the photo's copper reaches beyond the drawn edge. "Net" means after taking off half the layer's
  widening (In1 / In4 0.25, In2 0.2, In3 0.35, F.Cu / B.Cu 0).

All crops are in `work\D\views\r9\`; the zonecheck pictures for all six layers (tol 1.5) are `zc_<layer>.png` there.

## Findings, ranked

**W1. Outline: the tongue dents are too shallow and too short (both sides).**
- Photo (where the smooth laminate ends and the dark edge band begins, gray rows on F.Mask and B.Mask): left bottom
  at x 159.0-159.4 (y 891-900), the tongue side next to it 156.0-156.2; right bottom at x 480.8-481.9, the side
  484.55-484.9. So each dent is about 3.1-3.3 deep over about y 886-908 (~22 mil).
- Drawn: r 12.8 arcs, 1.94 deep (to 157.71 / 482.83), over y 889.8-903.4 (13.5 mil).
- Supporting: the drawn inner-layer pour dents are 3.78 deep, the photo pour dents 3.1-3.7 deep: both agree with
  the deeper board dent.
- Suggestion: about 3.2 deep over a 22 mil chord (r ~20.5, centres ~(138.6, 897) and (502.0, 897)), symmetric.
- Crops: `zz_dentL_F.png`, `zz_dentR_B.png`.

**W2. In1 and In4: tongue sides drawn 1.5-3.4 mil outside the photo copper; In4's right side has no dent on the photo.**
- In1 (net): left side (drawn x 172.6, photo 174.9-175.8; at the dent drawn 176.3 vs photo 178.3-178.5) -2.1 to
  -3.2; left shoulder -1.5 to -2.0, -3.6 where it meets the tongue side; right side (drawn 466.1, photo 464.7-464.9;
  dent drawn 462.3 vs photo 460.9) -1.2 to -1.9.
- In4: left side (drawn 172.4, photo 173.9-174.1) -1.5 to -1.7; right side (drawn 466.3) photo 465.3-465.5 above
  the dent (-0.8 to -1.0) and 464.5-464.7 below it (-1.6 to -1.8). In y 884-908 the In4 photo copper on the right
  runs straight at 465.1-465.2: the drawn dent cuts in to 462.5, leaving 2.3-2.6 of photo copper undrawn (zonecheck
  MISSING (464.1, 895.3), 65 mil^2). In4's left side does have a dent on the photo.
- zonecheck EXTRA: In1 (175.3, 885.9) 338 mil^2 and (464.3, 888.7) 197; In4 (175.0, 895.8) 305.
- The other layers go the opposite way on the tongue: F.Cu +0.5 to +0.7 (left) / +1.4 to +1.5 (right), B.Cu +0.5
  to +0.9, In3 net +1.1 to +1.4 (left) / 0 to +1.2 (right). So the photos' set-in on the tongue differs from the
  body set-in, by layer: give In1 / In4 their own tongue set-in, or accept the difference.
- Crops: `tL_In1.Cu.png`, `tR_In1.Cu.png`, `tongue_In1.Cu.png`, `tL_In4.Cu.png`, `tR_In4.Cu.png`,
  `tongue_In4.Cu.png`.

**W3. In2: left shoulder and upper tongue side drawn 4-5 mil outside the photo copper.**
- The photo copper edge sits at x ~169.5-171 from the shoulder down to about y 912, then at 164.5-165 below y 915;
  drawn 165.49. Shoulder probes -1.5 / -2.6 / -3.5 (at -60 / -40 / -20 deg on the shoulder arc). zonecheck EXTRA
  (167.2, 851.9) 318 mil^2, 6.1 thick: shows at 1x.
- The right side reads normally (net +1.1 to +1.8): the photo is asymmetric here, the drawing symmetric.
- Crops: `tL2_In2.png`, `tL2_In2_bare.png`.

**W4. In4: the left notch / step corner at (115, 814) is cut off diagonally on the photo.**
- The copper ends at (122.0, 807.0) on the 45-deg diagonal, 9.7 inside the drawn sharp corner; zonecheck EXTRA
  (121.3, 809.8) 126 mil^2, 8.5 thick. The right corner (523.7, 814) is sharp on the photo (-1.2), and In1 and the
  other layers are sharp at both corners; no item nearby. Shows at 1x.
- Crop: `In4_step.png`.

**W5. In3: the bottom body corners are offset in opposite directions on the photo.**
- Left corner arc (x 10-27, y 690-730): median -2.4 (net -2.8, -1.4 to -3.6); zonecheck EXTRA (14.0, 697.4) 154.
- Right corner arc (x 615-629, y 685-726): median +1.9 (net +1.5, up to +3.3); MISSING (625.0, 711.4) 65, EXTRA
  (595.9, 742) 36.
- Every other layer reads within +-0.9 at these corners: the original In3 design or a registration error.
- Crops: `In3_bl.png`, `In3_br.png`.

**W6. Lower chamfer blend of the common pour shape (r ~42.6 on the pour layers).**
- Photo copper beyond the drawn arc at 195 / 202.5 / 210 deg: F.Cu +1.4 / +3.2 / +1.4; In3 +2.0 / +3.3 / +2.4 (net
  ~+3.0 at the bisector). The other way: B.Cu -1.0 (rounder), In4 1.5-4 inside (very round), In2 rough (-2.3 to
  +1.7). zonecheck MISSING F.Cu (12.9, 114.0) 30, In3 (12.5, 113.1) 38.
- The layers disagree; the drawn radius sits close to B.Cu. A radius of ~30 would cut the worst deviation from 3.2 to
  ~2.2.
- Crops: `tlb_F.Cu.png`, `tlb_In3.Cu.png`, `tlb_B.Cu.png`, `tlb_In2.Cu.png`, `In4_tlb.png`.

**W7. In1 and In4: tongue-tip pour corners drawn square, rounded on the photo.**
- On the 45-deg diagonals the photo copper ends inside the drawn corner by: In1 3.0 at both corners (r ~7); In4 6.5
  at the left (r ~16), 2.5 at the right. In2 and In3 are square on the photo (left -0.3 / +1.3, right -1.0 / -0.5),
  so the drawing follows them; In1 / In4 would need their own corner radius.

**W8. Outline: the tongue tip is about 1.2-1.6 mil short.**
- The photo's tip end lies below the drawn line (y 957.9) by: F.Mask +0.77 on average (20 spots; the edge of the
  photo's black border, so it can only read short); B.Mask +1.6 on average (17 spots, x 222-412), background visible
  beyond: the better estimate.
- Crops: `z_tipM_B.Mask.png`, `z_tipM_F.Mask.png`.

## Minor

- **Body edges (convex):** the photos' black border sits in a different place on each photo (left side, y 300: from
  4.5 beyond to 6.7 inside the drawn edge), so these edges cannot be fixed better than ~+-1.5; the drawing lies within
  that spread. Top F.Mask -1.0, B.Mask -0.5. Upper right side (y 60-130) -1.4 to -2.3 on both masks (F.Mask ~0 by y
  400; B.Mask's mask ends 1.5-2 inside down to y 440, a smooth band beyond). Left side F.Mask -0.7 to -1.6, B.Mask 0
  to +0.75.
- **Chamfer:** on its lower half F.Cu and B.Mask show laminate 1.5-4.3 beyond the drawn line, F.Mask's border edge
  0.9-3 inside: doubtful; the drawing sits between them (`zz_chL_B.png`, `zz_chL_FCu.png`).
- **Hidden by the black border:** the tip corners (In4's border edge at y 954-956; `zz_tipL_In4.png`,
  `zz_tipR_In4.png`) and the middle of the body bottom corners.
- **Outline corners:** notch outer corners (r 9.23) F.Mask right +1.5, left 0; B.Mask +0.3 to +0.8. B.Mask's right
  shoulder -0.7 to -1.6 against -0.4 to +1.1 on the left (low contrast; possibly a 1-mil asymmetry, not decidable).
- **Pours, other layers:** B.Cu upper chamfer blend 1.8-2.3 inside (top edge nearby -1.0); In2 left side y 115-255
  rough, 1.3-2 inside (5 at y 175); In2 bottom-left (x 73-107) net -1.55 (to -3.3), the right side +0.6; In2 right
  tongue-tip corner: a dark diagonal smudge ~7 across (46 mil^2); In3 left side (the user's example) wobbles -1.7 to
  +0.9 about the drawn line (mean ~0.4 inside, net): straight in a sensible place; In4 left side y 120-400 rough, 1-4
  inside, lower half +0.9 to +1.1; In1 upper left side and chamfer net -1.1 to -1.4; In3 / In4 tip lines tilt on the
  photo (~+0.8 left end to ~-1.0 right end: likely the registration, no vias in the tongue); F.Cu right tongue side
  +1.4 to +1.5; lower ends of the pour shoulders F.Cu / B.Cu / In3 +1.0 to +1.7.
- **Cosmetic:** duplicate zone vertices < 0.01 apart (e.g. a 0.001 zig-zag at (75.169, 744.6) in ZP01). Harmless.

## Checked and found right

- **Outline in the notch region:** concave notch corners, shoulders and tongue sides: the laminate-to-dark transition
  on F.Mask lies -0.6 to +1.1 from the drawn edge (mean +0.2 left, +0.3 right). Tongue 328.7 wide, centred 320.35
  (drawn 329.0 / 320.27). The blue mask now ends 3-6 inside the outline at the concave corners: the bare-laminate
  band the user pointed out is inside the board. Notch sides within -0.6 to +1.1; steps -0.9 to +0.6; flats: the
  drawn line at the end of the laminate band (`zz_flatL_F.png`, `zz_flatR_B.png`).
- **Outline symmetry:** body symmetric about 319.25, notches and tongue about 320.27; the photos support both axes
  (notch sides centre ~320.4, body ends 319.0-319.6).
- **Pour shape:** one shape on all six layers, straight lines and evenly stepped arcs, no traced wobble; offsets from
  F.Cu constant along every outer edge within +-0.03 (B.Cu -0.27, In2 -0.42, In3 -0.54, In1 +6.68, In4 +6.48);
  mirror-symmetric about x 319.34 (P1's fingers 319.6, photo copper on the tongue 319.0-320.05).
- **Pour long runs:** within +-1 (net) on all layers: the top edges, right sides, F.Cu / B.Cu / In2 (lower) / In1
  (middle) left sides, the top-right arcs, the chamfers on F.Cu / B.Cu / In2 / In3, the notch sides, steps, bottom
  corners (except In3), the In4 split ends at the board edge. No pour reaches copper it should not; no notch or pocket
  near the edges is missing; F.Cu's right-edge notch at y 429-467 is kept and matches the photo.

## Orchestrator's decisions (2026-11-25)

- **W1 adopted:** the tongue dents r 20.5 about (138.47 / 502.07, 897.0), 3.20 deep, chord y 886-908, mirrored about
  320.27 (o9 had r 12.8, 1.94 deep, y 889.8-903.4). The orchestrator's crop (F.Mask, left dent) shows the new arc on
  the board's end (work/D/views/u9/dentL_new.png).
- **W8 adopted:** the tip at y 959.1 (+1.2: B.Mask +1.6 with background beyond, F.Mask +0.77 as a lower bound); the
  tip corners' centres to y 937.1 (r 22 kept).
- **W2, W3, W4, W7:** layer-specific departures from the common shape that show at 1x (the planes' tongue set-in and
  tip corners, In2's left shoulder, In4's left step corner, In4's right side without a dent): the user's call (asked
  with crops, work/D/views/u9/r9_layer_diffs.png).
- **W5 not adopted:** In3 alone reads -2.4 / +1.9 at the two bottom body corners (every other layer within +-0.9):
  opposite signs on one layer, at the board's lower corners where the registration has no vias beyond; the common
  shape stays.
- **W6 not adopted:** the layers disagree at the lower chamfer blend (F.Cu / In3 sharper, B.Cu / In4 rounder): the
  fitted radius is the robust compromise of all six; a radius ~30 would shift the worst deviation to In4 / B.Cu.
- **Minor list:** no action (within the photos' reading spread or not visible at 1x).

Rebuilt after W1 / W8 (out/D): readback 0 differences, DRC 0 / 0 unconnected (12 excluded), every layer's groups
joined as before; P1's end pads from the edge: S1 3.85, S2 4.94, S3 5.46, S4 4.34 (the edge_P1_S1_S4 exception, 2.75,
now has room).
