# Site review, checkpoint 1 (commit f564ab5) - independent reviewer

**Verdict: OK after fixes** (2 must-fix, 6 should-fix). The checkpoint does what the owner asked in most places:
lights + environment (black parts show their form), a measured skin, a photo skin that lines up on both faces, X-ray 1-4
and a Photos group, rotate / flip in Layers and Boardview with the URL round trip and correct hit tests. Two things
miss the owner's own words: the flip buttons mirror the wrong screen axis once the view is rotated by 90 degrees, and
on the blue boards (Nano, the S304 bottoms) the measured skin still paints the traces at the bare mask's brightness.
Checks: tsc 0 errors, smoke 20/20, ci_checks OK, boardview.py --check 2/2 boards 0 errors, no console errors (only
headless SwiftShader ReadPixels warnings).

## Plan
1. Read docs/SITE.md 21-22, progress.md, the diff fb1a1c2..f564ab5 (site, site_data.py, boardview page).
2. 3D: Nano, Mosaic, S304_Nano_27FPS + one more vs photos; traces at normal + grazing; black parts; photo skin alignment
   (corner + connector, top + bottom); skin switch + URL; sizes (GLB + skin) vs SITE.md section 10.
3. Layers: X-ray 1-4 on the sensor boards; Photos group; one photo-only layer aligned.
4. Orientation in Layers + Boardview: rot / flip / reset, + side, URL round trip, hit test after rotate + flip, swipe
   line under rotation, 390 px.
5. Regressions: pages, console, smoke tests, ci_checks.py, boardview.py --check x2.
6. Code: bugs, dead code, attribution, leaks.

## Progress
- Diff read (viewxf.ts, LayerView.tsx, Model3D.tsx, Board.tsx, boardview_page.html, site_data.py step skin).
- The builder's working tree already holds phase-B work (Board.tsx, Layers.tsx, geom.ts, site_data.py modified) and the
  dev server on 5178 serves it; work/site/data is being regenerated (tiles). So the checkpoint is reviewed from
  `git archive f564ab5 site` built into the scratchpad (same chunk hashes as site/dist: Board-C0g_ls70.js,
  Model3D-DAMTvrMC.js) with the checkpoint's own data (site/dist/data, frozen copy), served by vite preview on 5188.
- tsc --noEmit on the checkpoint: 0 errors. Smoke tests (site/dist = the checkpoint): 20/20 pass
  (work/site/review_cp1/smoke.log). ci_checks.py: OK (ci_checks.log). boardview.py --check Mosaic_PCB604_REV_B 269/269,
  S304_Nano_27FPS 105/105, 0 errors (bv_check.log).
- Sizes per board (GLB / skin AVIFs all / the 2048 set): Nano 1.45 / 0.67 / 0.47 MB; Mosaic 1.40 / 0.81 / 0.56;
  Compact 1.61 / 0.60 / 0.42; Compact_Pro 1.66 / 0.56 / 0.40; sensors 0.62-0.77 / 0.37-0.45 / 0.24-0.31. The 3D tab
  with the measured skin at 1440 px: GLB + 4096 colour x2 + orm/height x2 ~ 2.1-2.3 MB (camera boards), within
  section 10's "3D tab ~1-3 MB"; the photo skin adds the 4096 F/B mask previews (~1-1.2 MB each).

- 3D screenshots (headless Edge, SwiftShader, 1440 x 900, checkpoint build): work/site/review_cp1/3d_<board>_{measured,photo}_{close,grazing}.png,
  3d_<board>_photo_bottom.png, 3dtop_<board>_{measured,photo,kicad}.png (parts off). Real GPU (Browser pane, RTX 3080):
  photo skin loads in < 0.1 s locally, 32 fps = the pane's own rAF cap (32 fps on a page with no WebGL too).
- Photo-vs-drawing per class (scratchpad trace_contrast.py on the 2048 previews; luminance L): Nano F: bare L73,
  traces L111, pours L84; skin colours mask #2F5B84 (L85) / over copper #1D606B (L83). Mosaic: 104 / 162 / 148, skin
  #1E7D68 (L103) / #60A265 (L144). Compact_Pro: 106 / 163 / 141, skin L112 / L140. S304_Nano_27FPS: 94 / 102 / 97.
- Photo skin alignment (3d_*_photo_close / _bottom, align_3d_photo_vs_measured_crops.png): Nano USB fingers, Mosaic
  L8 / C1 / R24 corner, Mosaic bottom (connector, R22 / C19, silk reads correctly from below): aligned at 1x.
- Layers photo-only vs drawing (align_Nano*.png, align_S304*.png: magenta = the KiCad layer's edges over the photo-only
  entry, same URL camera): aligned at top, rot 90 + fh, bottom + rot 30 + fv.
- Boardview hit test: Nano, rot 90 + fh, zoomed to U7, click on the drawn pad 1 -> USB_DM_CONN (U7.1, J1.10, P1.A7),
  as geometry: BV_Nano_rot90_fh_U7pin1_hit.jpg. Site URL <-> iframe: rotate in the frame -> site URL rot=120; reload
  -> the frame restores side B / 120 / fv.
- Flip axes under rotation: BVflip_compare.png, Lflip_compare.png (finding M2).

## Findings

### Must-fix

**M1. Traces on the blue boards: no brightness contrast in the measured skin (the owner's point 1).**
The photos show the traces under the mask clearly brighter than both the bare mask and the copper pours; the skin
paints all copper under the mask with ONE colour, the median over all copper, which the pours dominate. On the green
boards this still gives contrast; on the blue ones it gives none (luminance L, 2048 previews, scratchpad
trace_contrast.py; thin = copper that an 8-mil erosion removes, i.e. traces):

| face | photo: bare / traces / pours | skin: mask / over copper |
|---|---|---|
| Nano_PCB5070_REV_8 F | 73 / **111** / 84 | #2F5B84 L85 / #1D606B L83 |
| Nano_PCB5070_REV_8 B | 78 / **98** / 89 | #2B5A82 L83 / #1B667D L88 |
| S304_Nano_27FPS B | 78 / **97** / 84 | #255583 L78 / #225F6F L83 |
| Mosaic_PCB604_REV_B F (ok) | 104 / 162 / 148 | L103 / L144 |
| S206_32FPS F (ok) | 123 / 186 / 162 | L122 / L161 |

Seen at 1x: 3dtop_Nano_PCB5070_REV_8_measured.png vs 3dtop_Nano_PCB5070_REV_8_photo.png (the traces on the photo are
light lines, on the skin they only show by their blue clearance outlines), work/site/screens/3d_S304_Nano_27FPS_bottom.png
(measured bottom: traces nearly invisible; photo: clear), crop_nano_grazing_measured.png (grazing: traces not
distinguishable). Fix (tools/site_data.py step_skin): split class `mask_cu` into `mask_trace` (copper under the mask that
an ~8-mil erosion removes) and `mask_pour` (the rest), each with its own median from the mask photo (the same
`over_copper_colour` with the two masks); give `mask_trace` the higher height too. Keep the bare `mask` as is. Recheck
3dtop_* and the bottom views of Nano and S304_Nano_27FPS.

**M2. Flip left-right / up-down act on the board's axes, not the screen's: after a 90-degree rotation the buttons
swap.** viewxf.ts `linear()` and boardview_page.html `lin()` build L = R(rot) * diag(fx, fy), so the flips happen
before the rotation. At rot=90 "flip left-right (h)" mirrors the picture up-down and "flip up-down (v)" mirrors it
left-right (at free angles: a mirror about a tilted axis). Evidence: BVflip_compare.png (Boardview: rot=90 + fh moves
J1 from the bottom to the top, P1 stays left; rot=90 + fv moves P1 to the right), Lflip_compare.png (Layers, same).
Fix (both files): L = diag(fh ? -1 : 1, fv ? -1 : 1) * R(rot) * diag(side == bottom ? -1 : 1, 1), i.e. the side mirror
in board space (seen from below), the user's flips in screen space after the rotation; toBoard / toWorld / fitZoom /
cssMatrix / fitBox use the same matrix, so they follow. Add a smoke test: at rot=90 a pad's screen x mirrors about the
view centre after `h` (and y after `v`).

### Should-fix

**S1. The glossy mask's highlight washes out the board in the default views.** Top / angled views show a large pale
blob where the key light mirrors in the mask (roughness 0.28): 3dtop_S304_Nano_27FPS_measured.png (centre pale cyan,
the photo is uniform dark teal), 3d_Compact_Pro_PN_714_REV_D_measured_close.png (lower half pastel mint vs the photo
skin's green), 3dtop_Nano_PCB5070_REV_8_measured.png (pale patch around U3 / U7). Fix: mask roughness ~0.45-0.5 in
MAT (or a lower `envMapIntensity` / `key` intensity for the skin), and/or move the key light so its mirror point is
off the board in the top and angled views; recheck that the traces' bump highlights at grazing remain.

**S2. The photo skin has no credit line.** docs/SITE.md section 13: "the viewer shows a credit line over every photo"
(Layers does: "Photo: yrambler2001, CC BY-SA 4.0, aligned to the board"); the 3D tab with `skin=photo` shows the
photos with no credit (3d_Mosaic_PCB604_REV_B_photo_bottom.png). Fix: show `photo.credit` of the F / B photo in an
overlay line of `.m3d-view` while the photo skin is on.

**S3. The board turns black while the skin textures load.** `makeSkin` swaps the material at once; three.js draws a
not-yet-loaded map as black, so switching to "photos" (0.8-1.2 MB per face at 4096) shows a black board with parts
until both images arrive (seen in the headless run: the first 3d_Mosaic_PCB604_REV_B_photo_close.png was black; on
GitHub Pages this lasts 1-3 s). Fix: load the textures first (TextureLoader.loadAsync / Promise.all), keep the
current material until they are in, and show "Loading the photos (x MB)..." in `.m3d-status`.

**S4. Boardview at 390 px: the rotate / flip / reset / Fit / search controls are off-screen.** The page's toolbar is
1244 px wide in a 368 px frame (`#top{overflow-x:auto}`), the rotate button starts at x = 780; nothing shows that the
bar scrolls, and touch users have no r / h / v keys (M_boardview_bottom_rot90.png, M_boardview_toolbar.png). Fix:
`#top{flex-wrap:wrap}` (or the orientation group on its own row) under 700 px, and move `#cv`'s top below the taller
bar.

**S5. A shared top / bottom 3D view opens rotated.** The buttons set `camera.up = (0, 0, -1)` and z = 0.0001; the URL
keeps z as "0.0" and the restore sets up = (0, 1, 0), so a reloaded bottom view is turned 180 degrees
(3d_Mosaic_bottom_clicked_vs_url.png: left clicked, right the same URL reloaded). Pre-existing since phase A, but the
3D URL state is part of this checkpoint. Fix: keep the view's up in the URL (e.g. `view=top|bottom` beside `cam`) or
restore up = (0, 0, -1) when |x|, |z| of position - target are ~0.

**S6. The X-ray help text says "copper bright"; on X-ray 1 raw and X-ray 2 the copper is dark** (the vias' rings and
traces are the dark lines; ref_S304_Nano_27FPS_In1.Cu_source.png). Fix the sentence in LayerView `help` ("copper
dark").

### Nice

- N1. `[` / `]` walk `entries` in build order (copper, mask, silk, drawing-only, X-ray, photos) while the panel shows
  X-ray and Photos before "Drawing only": after B.SilkS `]` jumps to F.Paste. Build `entries` in GROUP_ORDER.
- N2. Dead code: `void toScreen;` + its import (LayerView.tsx); `over_copper_colour(..., laminate)` never uses
  `laminate` (site_data.py).
- N3. The "measured colours" button wraps onto two lines at 1440 px (3d_Mosaic_kicad_partU2.png): `white-space:nowrap`.
- N4. Switching layers keeps the previous photo on screen under the new label until the new preview decodes (~1 s
  locally, longer on Pages): key the `<img>` by its src (or fade it in on load).
- N5. docs/SITE.md: section 9's URL table lacks `skin`, `part`, `rot`, `fh`, `fv`, `l=photo:<slug>`; section 21 still
  says "the parts' models stay as exported" while Model3D now converts every material from sRGB and gives the parts
  plastic / metal values.
- N6. Phones: "Load the 3D model (1.4 MB)" leaves out the skin textures (~0.5 MB at 2048); the switch caches both skin
  sets, ~300 MB of GPU textures at 4096 on a hi-dpi desktop: dispose the unused set on switching.
- N7. The site's tabs drop `side` / `rot` / `fh` / `fv` between Layers and Boardview, and "Open on its own" opens the
  boardview page without the current orientation hash.

### Checked and fine
- 3D: black packages show their faces and edges (BGA sides graded, inductors / ICs with highlights:
  3d_Mosaic_PCB604_REV_B_measured_close.png); Mosaic / Compact_Pro / S206 measured skins give clear trace contrast;
  photo skin aligned on top (Nano USB fingers, Mosaic L8 / C1 / R24 corner, align_3d_photo_vs_measured_crops.png) and
  bottom (Mosaic, S304: silk reads correctly from below); skin switch + URL `skin` (measured = no param, photos,
  KiCad) and `part=U2` restore (3d_Mosaic_kicad_partU2.png); sizes within section 10 (3D tab ~2.1-2.3 MB on camera
  boards, the 4.8 MB of skins as stated); frame rate at the pane's cap (32 fps, same as a page with no WebGL).
- Layers: X-ray group (X-ray 1 raw + 2-4) on the five sensor boards, absent on the camera boards
  (R_camera_layers_list: Copper, Solder mask, Silkscreen, Photos, Drawing only); the old link `l=X-ray+2+global`
  still opens X-ray 2; the photo-only entries line up with the KiCad layer at top, rot 90 + fh, bottom + rot 30 + fv
  (align_Nano*.png, align_S304*.png); the swipe line stays a vertical screen line with KiCad on the right under
  rotation (L_swipe_rot30.png, L_swipe_rot90_bottom.png); pan under rot 90 + fh moves the content with the pointer
  (drag +180 px -> cy +4.5 mm at z 40); URL rot / fh / fv / z / cx / cy round trip.
- Boardview: rot 90 + fh, click on the drawn U7 pad 1 -> USB_DM_CONN (BV_Nano_rot90_fh_U7pin1_hit.jpg), labels stay
  upright; site <-> frame sync (frame rotate -> site URL rot=120; reload -> side B, 120, fv restored).
- Regressions: home, overview, schematic, downloads, pair, About render (R_*.png), no console errors; licences:
  About keeps CERN-OHL-S-2.0 / CC-BY-SA-4.0 / MIT and the KiCad library credit; the diff adds no absolute paths,
  usernames or e-mails (only the plain owner name in the photo credit).

## Notes for the coordinator
- The dev server on 5178 serves the builder's uncommitted phase-B work (Board.tsx, Layers.tsx, geom.ts, site_data.py);
  everything above was checked on the checkpoint itself (git archive f564ab5 built in the scratchpad, its own data).
- A first attempt to run a second Vite dev server from that copy (node_modules through a junction) made Vite drop
  `site/node_modules/.vite/deps`; the builder's server on 5178 kept serving (checked: pages load, no errors). Its next
  restart re-optimises the deps (normal, a second or two). Nothing else in site/ or tools/ was touched; the junction is
  removed, port 5188 is free.
