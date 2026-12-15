# The project site on GitHub Pages -- plan

> Status 2026-12-14: **plan approved, the owner's answers in section 17; phase A started.** The numbers below come
> from a prototype of the data side on two boards (`Nano_PCB5070_REV_8`, `S304_Nano_27FPS`), made from their built
> outputs in a git-ignored scratch folder (`work/site/proto/`: the exports, the draft geometry JSON, the alignment
> checks and their scripts). Phases B and C start after the owner's review of phase A.

## 1. Goals

- One public site for the nine boards and the five pairs: look at every board as KiCad draws it and as it was
  photographed, layer by layer, in 2D and 3D; find a part or a net and follow it through every layer, the schematic
  and the mating board; get the files.
- Everything static (GitHub Pages: no server, no rewrites), built only by CI from a release tag; built files are never
  committed. The site shows exactly the released design.
- Shareable views: the URL holds the view state (board, tab, layer, mode, net / part, camera).
- Not goals: editing, comments, accounts, analytics, a backend, hosting the datasheets.

## 2. Headline decisions

| Topic | Decision | Why |
|---|---|---|
| App | One React + TypeScript app (Vite), hash routing, the view state in the hash's query | Pages has no rewrites; links stay shareable |
| Data | Baked in at build time from the release zip + the repo at the tag (`tools/site_data.py`, new) | browsers cannot fetch release assets (no CORS, redirects) |
| Coordinates | One board frame for everything: mm (geometry: integer um), x right, y down, origin = the outline's bounding-box top-left (= KiCad (101.6, 101.6) mm on every board, `board.yaml kicad_origin`) | the photos' frame, the SVGs, the JSON and the 3D model then share one transform |
| Photos | **Rectified** at build time onto the pure board grid (8 px per mil, 40 mil margin) with each layer's registration field, then cut into a 512 px AVIF tile pyramid | after that one plain affine aligns every photo with every drawing; the fields are up to ~3 mil and must be applied (measured, section 7) |
| KiCad layer drawing | Phase A: KiCad's own SVG per layer (normalised viewBox); phase B: KiCad's own merged layer polygons (pcbnew) drawn in WebGL | faithful to KiCad's plotting; crisp at any zoom |
| Interaction data | `geometry.json` per board from KiCad's Python (pads, tracks, vias, zone fills with net ids, footprints) | hover / highlight / search need net ids; the zone fills come out exactly as stored |
| 2D viewer | deck.gl (WebGL2, orthographic view): tile layers for photos, polygon / path layers for KiCad geometry, GPU picking, clip extension for the swipe | thousands of items + 50 Mpx photos per layer at 60 fps, picking and highlight built in |
| 3D | three.js via react-three-fiber; GLB from `kicad-cli pcb export glb`, joined / quantised / meshopt-compressed at build time | phase C's exploded stack and part picking need a scene graph, not a black-box viewer |
| Hosting | GitHub Pages, source "GitHub Actions"; one site = the latest release, no versioned copies | a full site is ~300-350 MB of the 1 GB limit |
| CI | new `.github/workflows/pages.yml` after the release workflow; does not change the CI agent's workflows | an addition, as asked |

## 3. Information architecture

Routes (hash; the query after `?` is the view state, section 9):

| Route | Page | Phase |
|---|---|---|
| `#/` | Home: nine board tiles (camera / sensor), the five pairs | A |
| `#/b/<board>` | Board overview: renders, photos strip, facts, parts table | A |
| `#/b/<board>/3d` | 3D model (GLB) | A (C: exploded stack) |
| `#/b/<board>/layers` | Layers: A = photo / render swipe per layer; B = the full viewer | A, B |
| `#/b/<board>/boardview` | the boardview, a React view of the site (section 38) | A; React since section 38 |
| `#/b/<board>/schematic` | A = the schematic PDF; C = the SVG sheets with cross-probing | A, C |
| `#/b/<board>/downloads` | links to the release assets | A |
| `#/pair/<sensor>+<main>` | Pair: both boards, the connector join map, the pair schematic | A (links + PDF), C (full) |
| `#/about` | method in short, licences, attribution, the not-affiliated notice, how to cite | A |

Board ids in URLs are the board names (`Nano_PCB5070_REV_8`); pair ids as in `schematic_common/pairs/` (`S304_Nano_27FPS+Nano_PCB5070_REV_8`).

```
Home                                              Board page (tabs)
+--------------------------------------------+    +---------------------------------------------------+
| seek-thermal-pcb-redraw   v0.3.0  [About]  |    | < Boards  Nano_PCB5070_REV_8  PCB5070 REV8        |
| Camera boards                              |    | [Overview][3D][Layers][Boardview][Schematic][Dl]  |
| +--------+ +--------+ +--------+ +--------+|    +---------------------------------------------------+
| | render | | render | | render | | render ||    | render top | render bottom | iso   | facts table |
| |(photo  | |        | |        | |        ||    |---------------------------------------| 6 Cu, 0.8mm |
| | on     | |        | |        | |        ||    | F.Cu  In1  In2 ... B.Mask  (photo thumbs)| ENIG, ...  |
| | hover) | |        | |        | |        ||    |---------------------------------------------------|
| +--------+ +--------+ +--------+ +--------+|    | parts: ref value MPN maker replacement datasheet  |
| Mosaic.. Compact.. Compact_Pro.. Nano..    |    +---------------------------------------------------+
| Sensor boards  (5 tiles, "used with ...")  |
| Pairs: S206_32FPS + Mosaic_PCB604_REV_B ...|    Layers (phase B)
| footer: not affiliated with Seek Thermal;  |    +-------+-----------------------------------+--------+
| licences                                   |    |layers |                                   | part / |
+--------------------------------------------+    | F.Cu  |     photo tiles + KiCad layer     | net    |
                                                  |  P R B|     (swipe line | ), hover tip    | panel  |
3D (phase A)              Schematic (phase C)     | In1.Cu|                                   | pins,  |
+---------------------+   +--------------------+  |  ...  |                                   | MPN,   |
| [top][bot][iso]     |   | sheets: Root MCU.. |  | B.Cu  |                                   | links  |
| [parts on] [copper] |   | +----------------+ |  |opacity|                                   |        |
|     GLB canvas      |   | | sheet SVG      | |  |[flip] |  search [U2 / GND ]  [swipe] [1:1]|        |
| click part -> info  |   | | click symbol ->| |  +-------+-----------------------------------+--------+
+---------------------+   | | Layers / 3D    | |
                          +--------------------+  Pair (phase C): board S | join map P3<->J3 | board M
```

## 4. Phases

### Phase A: shell, home, 3D, simple layers, boardview, schematic PDF, downloads

Features:
- App shell: header (title, release tag, links), footer on every page (the not-affiliated notice, licences);
  About page.
- Home: nine tiles (KiCad render with the board's stackup colours -- since section 35 the site's own 3D render in the
  board's default look; the F.Mask photo on hover / toggle), name,
  marking, copper layers, size, "used with"; the five pairs with links to both boards and the pair schematic PDF.
- Board overview: renders (top, bottom, iso; since section 35 the site's own 3D render by default, KiCad's on a
  toggle), a strip of layer photo thumbnails, a facts table (size, copper layers,
  thickness, finish, mask / silk colour, parts, nets, vias), the parts table (ref, value, MPN, manufacturer,
  replacement part, description, datasheet link, DNP), the "not fabricated or tested" note.
- 3D: the GLB (copper, mask, silk, parts); orbit / pan / zoom, top / bottom / iso presets, parts on / off (the GLB's
  nodes are named by reference: U7, C26, ...), click a part -> its row of the parts table.
- Layers (simple): per layer the photo (preview, 2048 px long side; 4096 px when zoomed in) and the KiCad SVG in one
  pan / zoom box; photo / render / both, render opacity, a swipe line, top / bottom flip.
- Boardview: the existing `<board>_boardview.html` in an iframe (+ "open on its own") (replaced by a React view:
  section 38).
- Schematic: the PDF (browser viewer; on phones a link).
- Downloads: links to the release assets (open question 9).

Data: `index.json`, `board.json`, `parts.json`, `layers/<L>.svg`, photo previews, `model.glb`, renders, the
schematic PDF, the boardview data (section 5).

Acceptance:
- Built and deployed by CI from a release tag only; the data step's checks pass (section 6); total size reported.
- Every board: all six tabs work in current Chrome, Firefox, Safari (desktop), iOS Safari and Android Chrome; no
  console errors (Playwright smoke in CI on Chromium).
- A copied URL reopens the same board, tab, layer, mode, flip and swipe position.
- Photo and SVG coincide: the data step's alignment check (artwork vs rectified photo) stays within 1 mil per checked
  layer; the owner looks at two boards.
- Lighthouse (mobile) on the home page: performance >= 80, accessibility >= 90.

### Phase B: the full Layers viewer

Features:
- Every layer as KiCad drawing and as aligned photo: F.Cu, In1-In4 (camera boards) / In1-In2 (sensor boards), B.Cu,
  F/B.Mask, F/B.SilkS (photo = the mask photo, as `inputs.yaml kicad_layer_photo`), Edge.Cuts, F/B.Fab and F/B.Paste
  (drawing only); the sensor boards' raw X-ray as the In1 / In2 photo and the three X-ray renders as photo-only layers.
- Per layer: photo / render / both, opacity, visibility; an active layer; a layer order; top / bottom flip (mirror
  about the board centre: all photos are stored in top view).
- Compare: swipe photo | render, or layer A | layer B; a 1:1 button (one photo pixel per screen pixel).
- Hover -> tooltip: pad (ref.pin, pin name, net), track / via / zone (net, layer, width), part (ref, value).
- Click a net -> highlighted on every layer at once (others dimmed), the net panel (pads, vias, layers it uses,
  schematic name); click a part -> part panel (value, MPN, manufacturer, replacement part, description, datasheet,
  pins with names and nets, side); Esc clears.
- Search parts (ref, value, MPN) and nets (PCB and schematic names), keyboard first; the result centres the view.
- Boardview: a React view of its own (section 38) replaced the embedded page; the `.brd` and `.d356` stay downloads.

Data: the photo tile pyramids, `art.json` (KiCad's merged layer polygons), `geometry.json` (with per-layer via sizes,
drills, arcs), `parts.json` with pin names, `nets.json` (PCB name <-> schematic name).

Acceptance:
- Pan / zoom at 60 fps on a mid-range laptop with three layers visible; the board fitted on screen in < 2 s on a
  cable connection (Nano_PCB5070_REV_8); a net highlight on all layers in < 100 ms.
- Every pad's net in the viewer equals KiCad's IPC-D-356 export of the board (checked at build time on the data).
- Bottom view reads correctly (B.SilkS text reads as on the real board seen from below).
- Works on a 2020-or-later phone (pinch zoom, pan, tap = hover); tile memory bounded (~150 tiles cached).
- Every view state round-trips through the URL.

### Phase C: schematic SVG, exploded 3D stack, pair pages

Features:
- Schematic sheets as SVG: pan / zoom, sheet tabs / hierarchy, text search (KiCad writes every text also as an
  invisible `<text>` at its sheet position: 323 on Nano_PCB5070_REV_8's MCU sheet).
- Cross-probing: click a symbol -> the part in Layers / 3D; click a wire / label -> the net; from Layers / 3D "show in
  schematic".
- Exploded 3D stack: each layer a plane with its photo preview or render texture, an explode slider, per-layer
  photo / render, vias as columns through the stack, click -> net highlight.
- Pair pages: the sensor and the main board side by side (2D or 3D), the connector join map (`mate:` of
  `schematic_common/pairs/<pair>.yaml`, e.g. P3 pin n <-> J3 pin 26 - n / 24 - n) with the nets on both sides; click a
  pin -> both boards and the pair schematic.

Data: `schematic.json` (sheets, texts, symbols with sheet bbox and pin positions, wires with nets), the sheet SVGs,
`pair.json`.

Acceptance:
- Every symbol maps to its PCB part and back; every wire's net equals `kicad-cli sch export netlist` (checked at
  build time); every named net cross-probes both ways.
- Each pair page lists all mated pins with nets equal to the pair project's netlist.
- The exploded stack runs at >= 30 fps on a mid-range laptop.

## 5. Site-data contract

Folder `data/` inside the built site (`site/public/data/` during the build; never committed):

```
data/
  index.json                         the site: release, boards, pairs, licences
  search.json                        (B) parts + nets of all boards, for the global search
  boards/<board>/
    board.json                       facts, frame, layers, photos, files of this board
    parts.json                       parts with fields and pins (A: fields; B: + pin names / schematic nets)
    geometry.json                    (B) pads, tracks, arcs, vias, zone fills, outline, footprints
    art.json                         (B) KiCad's merged polygons per layer (the "render")
    nets.json                        (B) PCB net <-> schematic net (by shared pads)
    layers/<layer>.svg               (A) KiCad SVG per layer, normalised (below)
    photos/<photo id>/preview_1024.avif, preview_2048.avif   (thumbnails, phase A's swipe, phase C's textures)
    photos/<photo id>/preview_4096.avif          (A only: phase A's zoomed swipe; B serves it from the tiles)
    photos/<photo id>/tiles/<z>/<x>_<y>.avif     (B) 512 px tiles, z = 0 the smallest level
    model.glb                        3D model (optimised)
    render/top.avif, bottom.avif, iso.avif, thumb.avif, thumb_photo.avif (the photo in thumb's pixel box, section 7)
    render3d/top.avif, bottom.avif, iso.avif, thumb.avif, thumb_photo.avif   the same from the site's own 3D view in
                                     the default look (section 35: npm run shots, after this tool; the Overview's
                                     default and the home tile); render3d/_shots.json, _bare_thumb.png (not published)
    render3d/thumb_bottom.avif, thumb_photo_bottom.avif   the home tile's back, in thumb's frame (section 40);
                                     _bare_thumb_bottom.png (not published)
    schematic/<board>_schematic.pdf  (A)  schematic/sheet_<n>.svg, schematic.json (C)
    boardview/boardview.json, <board>.brd, <board>.d356   (section 38)
  pairs/<sensor>+<main>/
    pair.json                        (A: names, links; C: the join map)
    schematic/...                    (A: PDF; C: SVG sheets + schematic.json)
```

Conventions: lengths in the geometry files are integer micrometres in the board frame (section 7); a polygon is
`[outer, hole, ...]`, a ring a flat `[x0, y0, x1, y1, ...]`; net ids index `nets` (0 = no net); layer names are
KiCad's (`F.Cu`, `In1.Cu`, ...); photo ids are the KiCad layer names of the photo joined by `+` (`F.Cu+F.Mask` on the
sensor boards, where one photo serves two layers). The app's `src/data/types.ts` is the contract's code form:

```ts
interface SiteIndex {
  release: { tag: string; commit: string; built: string; kicad: "10.0.8"; url: string;
             assets: { name: string; url: string; bytes: number }[] };
  boards: { id: string; group: "camera" | "sensor"; model: string; rev: string; marking: string;
            copper: number; size_mm: [number, number]; used_with: string[]; thumb: string; photo_thumb: string;
            thumb_kind: "3d" | "kicad";                                       // section 35
            thumb_size: [number, number]; thumb_board_px: [number, number, number, number];
            thumb_bottom?: string; photo_thumb_bottom?: string;              // section 40: the tile's back
            turn: number }[];                                                // section 39
  pairs: { id: string; sensor: string; main: string; complete: string }[];
  licences: { hardware: "CERN-OHL-S-2.0"; docs_photos: "CC-BY-SA-4.0"; tools_site: "MIT" };
}
interface BoardMeta {
  id: string; title: string; facts: Record<string, string | number>;   // thickness, finish, mask / silk colour ...
  turn: number;          // degrees counter-clockwise (seen from the top) the site's views turn the board (section 39)
  frame: { origin_kicad_mm: [number, number]; size_um: [number, number];
           px_per_mil: 8; margin_mil: 40; grid_px: [number, number] };   // the rectified photo grid
  layers: { id: string; kind: "copper" | "mask" | "silk" | "paste" | "fab" | "edge" | "xray";
            side: "F" | "B" | "inner"; svg?: string; art?: boolean; photo?: string; color: string }[];
  photos: { id: string; layers: string[]; photo_layer: string; source_sha256: string; caption: string;
            levels: number; tile: 512; previews: Record<string, string>; credit: string }[];
  model: { glb: string; bytes: number; parts: string[] };
  renders: Record<"top" | "bottom" | "iso" | "thumb", string>;
  shots?: Record<"top" | "bottom" | "iso" | "thumb" | "thumb_photo" | "thumb_bottom" | "thumb_photo_bottom", string>;
                                                                    // section 35: the site's 3D render (40: the back)
  shot_frames?: Record<"top" | "thumb", { size: [number, number]; board_px: [number, number, number, number] }>;
  shot_look?: string;
  files: { schematic_pdf, schematic_json, boardview_json, boardview_brd, boardview_d356: { src: string; bytes: number } };
  downloads: { label: string; url: string; bytes?: number }[];
}
interface Part { ref: string; value: string; side: "F" | "B"; fp: string; dnp: boolean;
  mpn?: string; manufacturer?: string; replacement_mpn?: string; replacement_manufacturer?: string;
  description?: string; datasheet?: string; at_um: [number, number]; rot: number; bbox_um: [number, number, number, number];
  pins: { num: string; name?: string; type?: string; net: number }[] }
type Ring = number[]; type Poly = Ring[];
interface Geometry {
  units: "um"; origin_kicad_mm: [number, number]; size: [number, number]; thickness: number;
  copper: string[];                      // stack order: F.Cu, In1.Cu, ..., B.Cu
  nets: string[]; outline: Poly[];
  footprints: { ref: string; side: "F" | "B"; courtyard?: Poly[]; pads: number[];
                body?: Ring[]; body_kind?: "body" | "box" }[];   // section 41: the Boardview's part body (polylines)
  pads: { fp: number; num: string; net: number; layers: string[]; at: [number, number];
          poly?: Poly[]; poly_by_layer?: Record<string, Poly[]>; drill?: [number, number] }[];
  tracks: Record<string, [number, number, number, number, number, number][]>;            // x1 y1 x2 y2 width net
  arcs: Record<string, [number, number, number, number, number, number, number, number][]>; // start mid end width net
  vias: { at: [number, number]; drill: number; net: number; span: [string, string];
          d: Record<string, number> }[];  // pad diameter per layer, 0 = not flashed (KiCad 10 padstacks)
  zones: { layer: string; net: number; name: string; prio: number; polys: Poly[] }[];   // KiCad's filled polygons as stored
}
interface PairData { id: string; sensor: string; main: string; complete: string; split: string; notes: string[];
  mate: { a: { board: string; ref: string }; b: { board: string; ref: string }; pins: [string, string][] }[];
  contacts: { pins: [string, string]; join: boolean; note: string }[];
  joins: { a_pin: string; b_pin: string; a_net: string; b_net: string; pair_net: string }[] }
interface SchematicData { sheets: { n: number; path: string; name: string; svg: string; w_mm: number; h_mm: number;
                                   parent: number | null }[];
  texts: { s: number; t: string; x: number; y: number; w: number; h: number }[];
  symbols: { ref: string; s: number; bbox: [number, number, number, number];
             pins: { num: string; x: number; y: number; net: string }[] }[];
  wires: { s: number; net: string; pts: number[] }[]; pcb_nets: Record<string, number>;
  blocks: { s: number; n: number; name: string; file: string; x: number; y: number; w: number; h: number;   // section 31
            pins: { name: string; x: number; y: number; net: string }[] }[] }
```

Normalised layer SVG: KiCad exports in page mode (`--page-size-mode 0`: user units = KiCad mm), then `site_data.py`
sets `viewBox` to the rectified photo's box (section 7), wraps the content in a mask that cuts the drill holes (KiCad
draws them as white filled circles), keeps one colour (the app colours the layer through CSS `mask-image`), and strips
the export date (reproducible files). Do NOT use `--page-size-mode 2`: its viewBox is not the outline's box
(Nano_PCB5070_REV_8: 16.2052 x 24.3586 mm against the outline's 16.2179 x 24.3611 mm, i.e. 0.5 mil cut off at the
right; the content offset is exactly the (101.6, 101.6) mm origin).

## 6. tools/site_data.py (new; read-only on its inputs)

```
python tools/site_data.py [--boards LIST] [--pairs] --out DIR [--tag TAG] [--assets FILE] [--jobs N] [--check]
                          [--no-tiles] [--quick]
```

Inputs:
- the built boards and pairs, found with `tools/paths.py` (`board_out`, `pair_out`, `boardview_out`,
  `review_sch_out`, `fab_out`): in CI the extracted release zip (`PCB_OUTPUT_ROOT`), whose layout is the output tree;
  locally `output/`. Used: `<B>.kicad_pcb`, the `.kicad_sch` sheets, `.kicad_pro`, `<B>.pretty/`, `3dmodels/` (the
  owner's models), `boardview/`, the schematic PDF, `fab/<set>/assembly/*.csv`;
- the repo at the tag: `pcb/<B>/decisions/frame.yaml` + `board.yaml`, `pcb/<B>/inputs.yaml`, `photo/<B>/*.avif` +
  `photos.yaml` (the q85 copies: the best source for the tiles), `schematic_common/pairs/*.yaml`,
  `schematic/output_layout.yaml`, a small hand-written `site/content/boards.yaml` (marking, one-line description;
  open question 10);
- the container: `kicad-cli`, KiCad's Python with `pcbnew` (`paths.KICAD_PY`), KiCad's 3D library
  (`kicad/kicad:10.0.8-full`, as the CI agent's `build.yml` already uses).

Steps per board (measured on the prototype; one board ~3 min with tiles, mostly AVIF encoding; 4 workers: the nine
boards in ~10 min):

| Step | How | Output |
|---|---|---|
| geometry | `KICAD_PY tools/site_geometry.py` (new, pcbnew; the prototype's `geometry.py`): pads (shapes per copper layer via `TransformShapeToPolygon`), tracks, arcs, vias (`GetWidth(layer)`, `FlashLayer`), `GetFilledPolysList` per zone and layer, footprints with fields and courtyards (since section 41 + each part's body by the Boardview's rule, from `tools/boardview.py`'s reading); origin = `GetBoardPolygonOutlines().BBox()` (not `GetBoardEdgesBoundingBox()`: that adds half the Edge.Cuts line width, 101.5746 instead of 101.6); merged layers via `ConvertBrdLayerToPolygonalContours` | `geometry.json`, `art.json` (1-2 s) |
| parts / nets | footprint fields + `kicad-cli sch export netlist` (pin names, types, schematic nets); PCB <-> schematic net names by shared pads (the parity check guarantees equal pad sets) | `parts.json`, `nets.json` |
| layer SVGs | `kicad-cli pcb export svg --mode-single --page-size-mode 0 --exclude-drawing-sheet --drill-shape-opt 2 -l <L>`, then normalised (section 5) | `layers/*.svg` |
| 3D | `kicad-cli pcb export glb --include-tracks --include-pads --include-zones --include-silkscreen --include-soldermask` (parts included); `asset.copyright` set; export date stripped; joined / quantised / meshopt in the web job | `model.glb` (4-7 s) |
| renders | `kicad-cli pcb render --quality high --use-board-stackup-colors --background transparent` top / bottom / iso -> AVIF; for the home thumb also the bare board (every 3D model hidden, `--quality basic`: the same camera) -> its box in `thumb.avif`; step `thumb` (after `photos`): the F.Mask photo in that pixel box (section 7). Since section 35 these are the Overview's "KiCad render" toggle and the fallback for data without the 3D-render shots (`render3d/`, made later by `npm run shots`); since section 39 turned by the board's site `turn` (`--rotate`) | `render/*`, `render/_render.json` (5-10 s each, bare 4.5 s) |
| photos | per `photos.yaml` entry: rectify (section 7; `fa.Board`'s frame and fields), previews 1024 / 2048 / 4096, tile pyramid AVIF q50 (512 px) | `photos/<id>/...` (~20 s per photo) |
| schematic | copy the PDF (A); `kicad-cli sch export svg` per sheet + `schematic.json` from the `.kicad_sch` files (tools/schcheck.py's parser: `load_hierarchy`, `place_symbol`) and the netlist (C) | `schematic/` |
| boardview | `tools/site_boardview.py`: boardview.json from tools/boardview.py's reading of the board + copies of `<B>.brd`, `<B>.d356` (section 38) | `boardview/` |
| pairs | `pair.json` from the pair map + both boards' pads / nets + the pair netlist; the pair PDF (A), sheets (C) | `pairs/<pair>/` |
| index | `index.json`, `search.json`, the release assets list (`--assets`: the `gh release view --json assets` output) | |

`--check` (fails the build):
- every layer SVG has the board's frame viewBox; every board's origin equals `board.yaml kicad_origin`;
- zone fills: the same polygon and point count per layer as the `.kicad_pcb` (prototype: 687 polygons / 127,590 points
  on Nano_PCB5070_REV_8, 172 / 21,326 on S304_Nano_27FPS: equal);
- every pad position and net equals the board's IPC-D-356 (`boardview/<B>.d356`) within 1 um / by name;
- alignment: the copper artwork against the rectified F.Cu / B.Cu previews (edge phase correlation, the prototype's
  `art_check.py`): |median shift| < 1 mil;
- the same identity / path / embedded-image scan as `tools/publish_export.py` over the whole data folder (the site
  is public), reusing its check functions;
- sizes: per board and total against the budget (section 10);
- no viewer photo shows the published photos' caption strip: where the strip would map into the frame, the top tile
  level and `preview_2048` are black, and `_photos.json` holds the strip-free source box (section 33);
- a board with the 3D-render shots (`render3d/`, made later by `npm run shots`): their files, sizes, transparent
  background, the board and the parts over it in frame (section 37), the default look and the home photo's alignment
  (section 35; the same check as `tools/site_shots.py --check`, which also checks the angled image against KiCad's);
  since section 40 the tile's back pair too, since section 39 the shots' turn = board.json's;
- KiCad's renders made with the board's site turn (`render/_render.json` `turn` = boards.yaml's; section 39);
- the part outlines: every part the Boardview draws has its outline in geometry.json, equal to the Boardview's rule
  run again on the built board within 1 um (section 41).

## 7. Alignment: photo <-> board <-> SVG <-> JSON <-> 3D

Board frame: `b_mm = k_mm - (ox, oy)`, `k_mm` = KiCad page coordinates, `(ox, oy)` = the outline's bounding-box top-left
(= (101.6, 101.6) mm, `board.yaml kicad_origin: [4000, 4000]` mil). `b_mil = b_mm / 0.0254`.

Source photo (the photo pipeline's set, `frame.yaml` + `inputs.yaml`, as `tools/fa.py`): for photo layer P,

    px_src = A0 (b_mil + d_P(b_mil)) + t0,   A0 = s R(theta),  s = px_per_mm * 0.0254,  theta = rotation_deg,  t0 = origin_px

with `d_P` the registration field of P (polynomial, 6 or 10 coefficients on `u = (x - centre_x) / scale_x`,
`v = (y - centre_y) / scale_y`; a photo layer may borrow another's field: `inputs.yaml registration:`, e.g. the
sensor boards' `canvas` / `canvas_B`). Repo AVIF: `px_avif = px_src - crop_px[0:2]` (OpenCV convention, integer =
pixel centre; the caption strip lies below the photo).

Rectified site photo (`S` = 8 px per mil, `M` = 40 mil): pixel (i, j) covers board mil `[i/S - M, (i+1)/S - M)`;
built by inverse mapping, every output pixel centre `((i + 0.5)/S - M, (j + 0.5)/S - M)` sampled (bicubic) at
`px_avif` of that board point, inside the photo area only (the AVIF's top `crop_px` height rows: never the caption
strip, section 33; outside it black). Grid `W = ceil((w_mil + 2M) S)`, `H = ceil((h_mil + 2M) S)` (Nano_PCB5070_REV_8: 5748 x
8313 px). After this, for every layer of every board:

    screen-independent photo px = (b_mil + M) * S          (edge convention; JSON: b_mil = um / 25.4)
    SVG viewBox (KiCad mm)      = (ox - M*0.0254, oy - M*0.0254, W/S*0.0254, H/S*0.0254)
    GLB (KiCad, metres, Y up)   : X = k_x / 1000, Z = +k_y / 1000  ->  board frame x = 1000 X - ox, y = 1000 Z - oy
    bottom view                 : x' = W_mm - x for everything (all photos are stored in top view)

Why rectify instead of shipping the fields: the fields are not small (Nano_PCB5070_REV_8's In2.Cu has a constant
-3.0 mil in x; S304_Nano_27FPS's canvas field scales x by 0.39 %, 2.5 mil across the board) and a polynomial warp
cannot be done by a canvas / CSS transform; with rectified photos every renderer, the hit test and the 3D textures
use one affine. Cost: one bicubic resampling before the AVIF encode the site needs anyway.

Measured on the prototype (`work/site/proto/`):

| Check | Result |
|---|---|
| Nano F.Cu (reference photo, no field): via centres from `geometry.json` vs via rings found in `F.Cu.avif` (ring template, NCC) | 142 / 153 vias; \|offset\| median 0.40 mil (3.3 px at 8.14 px/mil), mean (+0.22, +0.33) mil |
| Nano B.Cu, with / without its field | median 0.41 / 1.17 mil: the field must be applied |
| Nano F.Cu, B.Cu rectified (4 px/mil test grid), plain affine | median 0.38 / 0.38 mil |
| Copper artwork drawn from `geometry.json` vs the rectified photo, edge phase correlation in 128 x 128 mil tiles | Nano F.Cu (+0.02, -0.00) mil, In2.Cu (-0.03, +0.01), B.Cu (-0.07, +0.02); \|shift\| median 0.17-0.25 mil |
| S304_Nano_27FPS B.Cu, field / no field / rectified | 0.87 / 2.41 / 0.76 mil; artwork shift (+0.03, +0.19) mil |
| S304_Nano_27FPS raw X-ray (the In1 / In2 photo), rectified, disc template | 62 / 62 vias, median 0.79 mil, mean (-0.04, -0.74) mil |

Two things the site must explain (a short help note on the Layers tab): on the camera boards' inner layers the
drilled holes sit ~2-3 mil off the drawn vias while the artwork matches (the fab's inner-layer artwork offset,
recorded in `frame.yaml`; the field maps the artwork); and the sensor boards' "inner photos" are X-rays of all layers
at once. S304_Nano_27FPS's F.Cu is seen through the mask and too faint for the automatic via check.

**The home tiles' hover photo** (the owner, 2026-12-14: the photo showed smaller than the render; now the board stays
put and only its look changes). Since section 35 the tile is the site's own 3D render and its photo is mapped by the
shot camera's analytic box (`render3d/`); what follows is KiCad's thumb, kept for data without the shots.
`kicad-cli pcb render` is orthographic and centres the board's box; the render step
also renders the bare board (every 3D model `(hide yes)`, `--quality basic`: the same camera, 4.5 s) and measures its
box (sub-pixel edges); the crop and the two resizes carry it into `thumb.avif` (`render/_render.json`, board.json
`render_frames`, index.json `thumb_board_px` / `thumb_size`). Step `thumb` resamples the rectified F.Mask photo
(`preview_2048`) into exactly that pixel box (Lanczos over a sub-pixel source box) and cuts it to the outline:
`render/thumb_photo.avif` = index.json `photo_thumb`, the same size as the render, so one CSS box shows both. The
tile crossfades in 200 ms (the arriving image ease-out, the leaving one ease-in: hardly a dip; none with
`prefers-reduced-motion`); phones as before. `--check`: the bare board, cropped and resized as the thumb, against the
outline drawn at the recorded box, IoU >= 0.97 (0.998-0.9999 on the nine boards). Overlay check (a separate bare render,
`work/site/home_align/`): the site photo's board vs KiCad's IoU 0.998-0.9999, box edges within 0.12 px (0.03 % of the
tile); the photo's OWN board (the uncut photo, segmented from its black background) vs KiCad's IoU 0.969-0.996, side
medians within 5 px (1.04 %): the photographed edge lies up to 13 mil outside the drawn outline on some sides
(Compact_Pro_PN_714_REV_D top), which the cut hides. Smoke test: both images the same screen box, the photo's alpha
box = `thumb_board_px`, its board on the render's solid pixels.

## 8. Rendering and app choices

| Need | Choice | Reasons / rejected |
|---|---|---|
| Framework | React 19 + TypeScript + Vite; TanStack Router with hash history (typed search params = the view state); Zustand for transient UI state | owner's decision; typed URL state |
| Photos up to ~6 x 8.3 kpx per layer | 512 px AVIF tile pyramid, only visible tiles decoded | one image = ~190 MB decoded per layer and above the 8192 px WebGL texture limit of many GPUs; tiles: AVIF q50 3.63 MB vs WebP q70 4.86 vs JPEG q80 9.27 MB (Nano F.Cu, 282 tiles); AVIF decodes in all current browsers |
| 2D layers + nets | deck.gl 9 (WebGL2), `OrthographicView` (world = board mm, y down): `TileLayer` + `BitmapLayer` (photos), `SolidPolygonLayer` (art, zones, pads), `PathLayer` (tracks, width in mm), `ScatterplotLayer` (vias, holes), GPU picking, `ClipExtension` (swipe), `modelMatrix` (flip) | canvas2D re-draws ~130k zone vertices per layer per frame and needs a hand-made hit test; OpenSeadragon + overlay: two coordinate systems to keep in sync; SVG DOM: too slow with photos at depth |
| "Render" of a layer | A: the normalised KiCad SVG via CSS `mask-image` (app-chosen colour); B: `art.json` (KiCad's own merged polygons) in WebGL | `art.json` vs the items drawn one by one: IoU 0.996-0.9998 on the outer layers (prototype); crisp at any zoom; no SVG rasterising per tile |
| 3D | three.js + react-three-fiber + drei (`useGLTF` with the meshopt decoder, `OrbitControls`, `Bounds`) | `<model-viewer>` is simpler for A but cannot do C's exploded stack, node picking or per-part visibility well; one 3D stack for A and C |
| GLB size | glTF-Transform in the web job: `join`, `weld`, `quantize`, `meshopt` | KiCad / OCCT writes one primitive per face group: Nano full 42,684 accessors (6.5 MB of the 12.85 MB is JSON); joining alone: 615 accessors, 8.05 MB; Pages may not gzip `.glb`, so compress in the file |
| Schematic (C) | the KiCad SVG per sheet inline, pan / zoom by transform; hit boxes from `schematic.json` | KiCad's SVG has no element ids; positions come from the `.kicad_sch` |
| PDF (A) | the browser's own viewer (iframe / link) | pdf.js is ~1 MB for little gain |
| Search | a small fuzzy matcher over `search.json` / `parts.json` / `nets.json` | |

Chunks are lazy-loaded per tab (3D ~250 kB gz, deck.gl ~300 kB gz, schematic small); the shell + home stay under
~150 kB gz of JS. No web fonts, no CDNs, no third-party requests.

## 9. URL and state

`#/b/<board>/<tab>?<params>`; params (all optional, URL-encoded; net names hold `/ ( ) +`):

| Param | Meaning | Example |
|---|---|---|
| `l` | active layer | `l=In2.Cu` |
| `show` | visible layers with mode p / r / b (photo, render, both) | `show=F.Cu:b,In1.Cu:r` |
| `o` | render opacity over the photo, % | `o=60` |
| `cmp`, `x` | compare mode (`swipe`, `layers`), split (0..1) | `cmp=swipe&x=0.42` |
| `side` | `top` / `bottom` (the bottom view: mirrored in board space) | `side=bottom` |
| `rot`, `fh`, `fv` | rotation (degrees, clockwise) and the user's flips (screen space, after the rotation); Layers, Boardview; ABSOLUTE (relative to the board as drawn); a link with none of the three: the board's default orientation (section 39: S304_Nano_27FPS turned) | `rot=90&fh=1` |
| `vias`, `other`, `labels` | Boardview: `0` hides the vias / the other side / the labels | `labels=0` |
| `l=photo:<slug>` | a photo on its own (the Photos / X-ray groups) | `l=photo:F.Mask` |
| `show`, `outl` | more drawn layers (comma list); `outl=1` shows the part outlines (off by default since section 41; an old `outl=0` stays off) | `show=In1.Cu,B.Cu`, `outl=1` |
| `skin` | the 3D board surface: (the 3D render), `photo` (old `measured` / `kicad` links: the 3D render) | `skin=photo` |
| `look` | the 3D render's look (section 30); without it the board's default | `look=L1-P1-E1` |
| `render` | Overview: `kicad` shows KiCad's renders; without it the site's 3D render (section 35) | `render=kicad` |
| `shot` | 3D: `1` = the shot mode of `npm run shots` (the default look, no controls; section 35) | `shot=1` |
| `net`, `part`, `pin` | the selection (`net` = the PCB net name, also in the schematic) (Layers, Boardview; the tab links keep them) | `net=GND`, `part=U2`, `pin=A1` |
| `cx`, `cy`, `z` | view centre (board mm) and zoom (screen px per mm) (Layers, Boardview; the tab links keep them) | `cx=8.1&cy=12.2&z=60` |
| `cam` | 3D camera: position + target (mm) + up (section 30; old 6-number links still load) | `cam=10,-40,30,8,0,12,0,1,0` |
| `sheet` | schematic sheet | `sheet=MCU` |
| `v` | the release tag the link was made with | `v=v0.3.0` |

Selections (board, tab, layer, net, part) push history entries; camera moves replace the current entry (debounced).
A link whose `v` differs from the site's release opens normally and says so if its net / part no longer exists.
The language is not in the hash: `?lang=<code>` goes in the URL's own query, before the `#`
(`…/seek-thermal-pcb-redraw/?lang=uk#/b/Mosaic_PCB604_REV_B`), for that visit only (section 45).

## 10. Size and performance budget

Measured on the prototype (raw / gzip):

| Item | Nano_PCB5070_REV_8 (6 Cu) | S304_Nano_27FPS (4 Cu) |
|---|---|---|
| GLB, copper + mask + silk + parts | 12.85 MB / 1.61 (joined 8.05 / 1.57) | 4.71 / 0.60 (joined 3.14 / 0.64) |
| GLB, board body + parts only (KiCad default) | 2.74 / 0.33 | 1.18 / 0.16 |
| GLB, inner copper too | 19.51 / 2.52 | 3.63 / 0.45 |
| layer SVGs (14 / 12 layers) | 2.52 / 0.66 MB (F.Cu 542 kB, inner 238-421 kB) | 0.51 / 0.13 |
| render PNG 1000-1200 px (high) | 290-450 kB each, 3-10 s | 240-420 kB |
| schematic SVG | 5 sheets 5.93 / 0.83 MB | 3 sheets 2.07 / 0.29 |
| `geometry.json` (70 / 38 nets, 312 / 105 pads, 153 / 62 vias, 687 / 172 fill polygons) | 1.55 / 0.45 MB | 0.28 / 0.085 |
| `art.json` (12 / 10 layers) | 1.90 / 0.60 | 0.35 / 0.115 |
| photo tiles, one layer (AVIF q50, 512 px, 8 px/mil) | F.Cu 3.63 MB, 282 tiles (whole image q50: 2.34) | B.Cu 2.98 MB; X-ray 0.62 MB |
| photo preview 1024 / 2048 / 4096 px (AVIF q55) | F.Cu 73 / 268 / 985 kB | B.Cu 82 / 332 / 1218 kB; X-ray 22 kB (1024) |

Whole site (estimate from the above): photo tiles ~170 MB (67 distinct photos; 23-32 MB per camera board, 11-12 MB per
sensor board), previews 1024 + 2048 ~25 MB, GLBs ~15 MB after meshopt (~47 MB joined only), schematic SVGs ~80 MB raw
(boards + pairs; ~12 MB gzip), layer SVGs + JSON ~30 MB, renders / PDFs / boardview ~8 MB, app ~2 MB:
**~300-350 MB**, a third of the 1 GB limit. Phase A alone (no tiles, + the 4096 previews ~75 MB): ~230 MB.
`site_data.py --check` fails above 600 MB.

Per view: home < 1 MB (index, nine AVIF thumbnails ~50 kB each, shell JS); 3D tab ~1-3 MB; Layers first paint ~1 MB
(board.json, geometry gzip 85-450 kB, ~10-20 tiles of ~13 kB); a long look at one board rarely loads more than 10 MB.

## 11. CI and deployment

The CI agent's workflows stay as they are: `release.yml` (tag `v*` -> `build.yml` in `kicad/kicad:10.0.8-full` ->
`tools/publish_export.py` -> `<repo>-<tag>.zip` on the GitHub Release). The site is a new workflow:

```yaml
# .github/workflows/pages.yml (sketch)
on:
  workflow_run: { workflows: [release], types: [completed] }   # a release made with GITHUB_TOKEN fires no `release` event
  workflow_dispatch: { inputs: { tag: { required: true, type: string } } }
permissions: { contents: read }
concurrency: { group: pages, cancel-in-progress: false }
jobs:
  fetch:     # ubuntu runner (gh preinstalled): TAG = inputs.tag or workflow_run.head_branch (only if conclusion == success)
    steps: gh release download "$TAG" -p "*.zip"; gh release view "$TAG" --json assets > assets.json -> artifact "release-in"
  data:      # container kicad/kicad:10.0.8-full; checkout the TAG; sh tools/ci_setup.sh; unzip;
    steps: PCB_OUTPUT_ROOT=<unzipped> python tools/site_data.py --out work/site/data --tag "$TAG" --assets assets.json --jobs 4 --check
           -> artifact "site-data"
  web:       # ubuntu; checkout the TAG; setup-node 22; npm ci in site/; site-data -> site/public/data;
    steps: npm run glb (glTF-Transform); setup-python + requirements.txt; npx playwright install --with-deps chromium;
           npm run shots (section 35); npm run build (base /seek-thermal-pcb-redraw/);
           npm run test:smoke (against vite preview); actions/upload-pages-artifact (site/dist); -> artifact "site-data-final"
  attach:    # needs web (section 35); site-data-final -> site-data-<tag>.zip on the release
  deploy:    # needs web, attach; permissions { pages: write, id-token: write }; environment github-pages; actions/deploy-pages
```

- Runs from the default branch (workflow_run / dispatch), checks out the tag itself: the `github-pages` environment's
  default branch rule needs no change. The tag of a `workflow_run` is its `head_branch`: verify on the first release
  (fallback: dispatch by hand, or one line `gh workflow run pages.yml -f tag=$TAG` at the end of `release.yml`, which
  the CI agent / the owner would add).
- Enabling Pages is an owner setting: Settings -> Pages -> Build and deployment -> Source: **GitHub Actions**. The
  repository is public (since 2026-12-14), so Pages works on the free plan.
- The data folder is attached to every release as `site-data-<tag>.zip` (the owner, 2026-12-14), for local
  development and as a record: `pages.yml`'s attach job uploads it (`gh release upload`, `contents: write` for that job
  only); since section 35 it is the data after the web job (the 3D-render shots, the compressed GLBs: as served).
- Local: `python tools/site_data.py --boards Nano_PCB5070_REV_8 --out work/site/data` from `output/`, then in `site/`
  `npm run dev` (reads `work/site/data`) or `npm run build && npm run preview`.
- Repo additions (with the owner's OK): `site/` (the app), `tools/site_data.py`, `tools/site_geometry.py`,
  `.github/workflows/pages.yml`; `.gitignore`: `site/node_modules/`, `site/dist/`, `site/public/data/`
  (`work/` is already ignored).

## 12. Versioning

One site = the latest release, at the root. A versioned copy per release (`/vX.Y/`) would cost ~300-350 MB each: two
would fit, three would not; Pages deploys one artifact per run, so old versions would be rebuilt every time. Every
release's files stay downloadable from its GitHub Release, and the header names the release the site shows; links
carry `v=` (section 9). Revisit only if a version comparison is wanted: then keep older versions' data without photos
(~30-80 MB each) and share the photo tiles by content hash (the photos rarely change).

## 13. Licences, attribution, notices

Shown in the footer of every page (short) and on the About page (full):
- "Not affiliated with Seek Thermal" and the trademark sentence, as in the README.
- Hardware (the KiCad projects and everything derived from them on the site: drawings, renders, GLBs, geometry,
  schematics): CERN-OHL-S-2.0, copyright 2026 the owner. The GLB's `asset.copyright` field carries the same line.
- Photos and documentation: CC-BY-SA-4.0, copyright 2026 the owner. The rectified tiles are an adaptation: the
  viewer shows a credit line over every photo ("Photo: <owner>, CC BY-SA 4.0, aligned to the board"), because the
  tiles no longer carry the photos' caption strip (the owner agreed, 2026-12-14).
- 3D models in the GLBs: the owner's own models (in the repository: CERN-OHL-S-2.0) and 19 stock models of KiCad's 3D
  library (R / C / L 0402-0805, TFBGA-100, WSON, QFN / DFN, SOT, crystal / oscillator; 1.8 MB of STEP). The KiCad
  libraries are CC-BY-SA-4.0 with an exception that waives article 3 (attribution, share-alike) for designs and
  "any generated files which use data provided as part of the Licensed Material"; it does not cover redistributing
  the library as a collection, which the site does not do (kicad.org/libraries/license). No attribution is required;
  the About page credits "standard part models from the KiCad library" anyway. No manufacturer models are referenced
  by any of the nine boards (checked: every model path is `${KICAD10_3DMODEL_DIR}` or the owner's `3dmodels/`).
- Site code (`site/`) and `tools/site_*.py`: MIT (as `tools/`; the owner, 2026-12-14). Third-party libraries' licences
  are collected at build time into `licenses.txt` (a Vite licence plugin), linked from About.
- Datasheets are linked, not hosted.

## 14. Accessibility and mobile

- Semantic landmarks, real buttons / links, visible focus, WCAG AA contrast; every tab and control usable by
  keyboard; viewer keys: arrows pan, `+` / `-` zoom, `0` fit, `Space` side (was `F`; section 29), `F` full screen, `[` / `]` previous / next layer, `/` search,
  `Esc` clear.
- The canvases are not screen-reader content: the same information is in text (facts, parts table, nets list,
  layer list with captions, downloads); thumbnails have alt texts ("3D render of Nano_PCB5070_REV_8, top side";
  KiCad's: "KiCad render of ...", section 35).
- Net highlight does not rely on hue alone (others dimmed, the net brightened and outlined); a colour-blind-safe
  layer palette.
- `prefers-reduced-motion`: no auto-rotate or animated transitions; `prefers-color-scheme`: dark default with a
  light theme.
- Layouts: >= 1024 px three panes; 600-1024 px collapsible side panels; < 600 px a bottom sheet. Touch: pinch zoom,
  one-finger pan (2D), two-finger pan (3D), tap = hover. The 3D tab on a phone loads the GLB on a tap ("Load 3D,
  2.1 MB").
- WebGL2 is required for Layers (B) and 3D; without it the page says so and the static views (renders, previews,
  SVG, PDF) still work.

## 15. Testing

- Data: `site_data.py --check` (section 6) on every build; a unit test of the transform (round trip board -> photo ->
  board, the rectified grid convention) with the selftest board.
- App: Vitest for the URL codec (round trip of every param), the coordinate transforms, the search index; Playwright
  smoke in CI on Chromium (WebGL via SwiftShader): home shows nine boards and five pairs; each board's tabs load with
  no console errors; a deep link with `net=` selects that net (the app exposes its state to the test); the 3D tab
  loads its GLB; screenshots kept as an artifact.
- Local: `npm run dev`, `npm run preview` (the real base path); the owner reviews from the `site/dist` artifact or a
  local preview before the first deployment.

## 16. Risks

| Risk | Mitigation |
|---|---|
| `kicad-cli pcb render` in the headless container is untested (the Docker engine was not reachable during the prototype) | try in phase A first; `xvfb-run` if it needs a display; fallback thumbnails from the GLB (Playwright screenshot of the 3D view) |
| KiCad's named stackup colours: "Blue" renders violet-blue, "Green" KiCad green; the photos' masks are teal / blue-green | the owner: the measured colours as hex in each `board.yaml` (KiCad accepts `#RRGGBBAA` in the stackup); measured for all nine boards in section 19, applied later by the orchestrator (rebuild + check) |
| Rectified photos are resampled once (bicubic) | the originals stay linked (`photo/<board>/` in the repo); the credit line says "aligned to the board" |
| Inner-layer holes ~3 mil off the drawn vias on the photos | the help note (section 7); it is a property of the original board |
| GLB size / draw calls | glTF-Transform in the web job; sizes checked against the budget |
| The CI workflows are being written right now | the site depends only on: the release zip `<repo>-<tag>.zip` with the output tree's layout (KiCad projects, own models, boardview, schematic PDFs, BOM CSVs) and the `kicad/kicad:10.0.8-full` image; confirm against the final `release.yml` |
| KiCad's SWIG Python (`pcbnew`) is being replaced by the IPC API in later KiCad versions | pinned to 10.0.8; the extractor is one ~200-line file |
| The site makes everything public at once | the repository is public since 2026-12-14; the site shows only what the releases hold |

## 17. The owner's answers (2026-12-14)

| # | Question | Answer |
|---|---|---|
| 1 | Mask colours | **Yes**: each board's measured mask colour as hex in its `board.yaml` (renders, GLB and KiCad's 3D view match the photos; Gerbers unchanged). Not applied yet (a CI comparison against `output/` was running): the proposed values per board and face are in section 19; the orchestrator applies them with a rebuild + check |
| 2 | Caption strip on the tiles | none on the tiles; the credit line in the viewer |
| 3 | Tile quality | AVIF q50 |
| 4 | Trigger | `workflow_run` after `release` (no change to the CI agent's files) |
| 5 | `site-data-<tag>.zip` on the release | **yes**, on every release |
| 6 | Versioned sites | only the latest version online |
| 7 | When to deploy | the repository is public since 2026-12-14: Pages on the free plan |
| 8 | Licence of `site/` | MIT |
| 9 | Downloads | **per-board zips in the release too** (needs a change in `release.yml`, the CI agent's file: written down in section 20 for later, not edited) |
| 10 | Texts | `site/content/boards.yaml` |
| 11 | Address | the default `<owner>.github.io/seek-thermal-pcb-redraw/` |
| 12 | Analytics | none |

## 18. Effort (agent working days, plus the owner's review rounds)

| Phase | Work | Estimate |
|---|---|---|
| A | `site_data.py` core (geometry, parts, SVGs, GLB, renders, previews, PDFs, boardview, index, checks) ~1.5 d; app shell, router / URL state, home, overview, 3D, simple layers, boardview, schematic PDF, downloads, About ~2 d; `pages.yml`, Playwright smoke, docs ~0.5-1 d | 4-5 d, 1-2 review rounds |
| B | tiles + `art.json` + geometry v2 (per-layer vias, drills, arcs), `nets.json`, `search.json` ~1 d; the deck.gl viewer (tiles, art, items, picking, highlight, swipe, flip, opacity, search, panels, URL sync, mobile) ~4-5 d; tests ~1 d | 6-7 d, 2 review rounds |
| C | `schematic.json` (symbols, wires -> nets, checked against the netlist) ~1.5 d; schematic viewer + cross-probing ~2 d; exploded stack ~1.5 d; pair pages ~1.5-2 d | 6-7 d, 2 review rounds |

## 19. Proposed solder-mask colours (the owner's answer 1)

Measured 2026-12-14 (`work/site/mask_colours.py`, its table and YAML beside it) on the site's rectified mask photo of
each face (`preview_4096.avif`, ~4 px per mil): pixels inside the outline eroded by 20 mil, minus (dilated 4 mil, all
from the board's own geometry) the mask openings, the silkscreen, every hole and via and every footprint with pads;
the rest split by that face's copper into mask **over laminate** (no copper within 3 mil) and mask **over copper**
(copper eroded 3 mil); medians per class. **Proposed** = the over-laminate median (the mask's own colour over the bare
board; KiCad's renderer lightens it over copper by itself), as `#RRGGBB` (KiCad's stackup takes `#RRGGBBAA`; its
default mask opacity 0.83 = `D4`). **Applied 2026-12-14** (the owner: yes; S206_8FPS its F value on both faces): each
`board.yaml` stack-up holds the hex value, `tools/draw.py` writes it as `#RRGGBBD4`; full rebuild and check in
`schematic/reviews/mask_colours_check.md` (copper, Gerbers, schematics unchanged; the colour shows in the `.kicad_pcb`
stack-up, the Gerber job files, the STEP exports, the renders and GLBs).

| Board | Face | Now (board.yaml) | **Proposed** (over laminate) | over laminate p25-p75 | over copper | all mask | pixels lam / cu | photo |
|---|---|---|---|---|---|---|---|---|
| Mosaic_PCB604_REV_B | F | Green | **#1E7D68** | (26, 120, 99)-(34, 131, 108) | #5EA364 | #569C6B | 693647 / 939108 | F.Mask |
| Mosaic_PCB604_REV_B | B | Green | **#1C7D66** | (23, 120, 96)-(34, 132, 108) | #57AB67 | #529E6E | 784995 / 1031044 | B.Mask |
| Compact_PN_297_REV_2 | F | Green | **#11775B** | (11, 114, 86)-(26, 127, 101) | #21AF64 | #20A763 | 212466 / 325711 | F.Mask |
| Compact_PN_297_REV_2 | B | Green | **#10725B** | (11, 109, 86)-(21, 120, 96) | #18A661 | #169E5F | 296570 / 424312 | B.Mask |
| Compact_Pro_PN_714_REV_D | F | Green | **#378171** | (47, 122, 101)-(62, 136, 120) | #689774 | #639375 | 136157 / 490964 | F.Mask |
| Compact_Pro_PN_714_REV_D | B | Green | **#246B56** | (30, 101, 81)-(45, 116, 94) | #5D8A56 | #5C895C | 182666 / 615467 | B.Mask |
| Nano_PCB5070_REV_8 | F | Blue | **#2F5B84** | (40, 84, 125)-(56, 102, 140) | #1B5E6A | #216272 | 85839 / 1236663 | F.Mask |
| Nano_PCB5070_REV_8 | B | Blue | **#2B5A82** | (37, 84, 124)-(51, 98, 137) | #1B667D | #246981 | 165004 / 1233955 | B.Mask |
| S206_32FPS | F | Green | **#27946C** | (36, 144, 104)-(43, 153, 111) | #78B265 | #77B268 | 273218 / 2933009 | F.Cu+F.Mask |
| S206_32FPS | B | Green | **#218866** | (26, 131, 95)-(41, 143, 111) | #75AB5A | #74AB5D | 402019 / 4235706 | B.Mask |
| S206_8FPS | F | Green | **#2F936E** | (41, 141, 105)-(53, 153, 116) | #99DC87 | #67AB7D | 895552 / 816655 | F.Cu+F.Mask |
| S206_8FPS | B | Green | **#467757** | (33, 103, 77)-(87, 126, 103) | #9ED36F | #9ACF6E | 1034540 / 2942449 | B.Mask |
| S304_18FPS | F | Blue | **#224F79** | (30, 75, 117)-(38, 84, 126) | #1A6068 | #1E606D | 387962 / 2839714 | F.Cu+F.Mask |
| S304_18FPS | B | Blue | **#1D4972** | (25, 69, 110)-(34, 79, 119) | #165962 | #1B596B | 765844 / 3362582 | B.Mask |
| S304_9FPS | F | Blue | **#1D4476** | (27, 65, 112)-(32, 72, 122) | #1D5063 | #204F6E | 502189 / 1111288 | F.Cu+F.Mask |
| S304_9FPS | B | Blue | **#234B78** | (30, 68, 115)-(45, 87, 130) | #235765 | #2D5D78 | 617144 / 2256856 | B.Mask |
| S304_Nano_27FPS | F | Blue | **#316494** | (44, 94, 141)-(55, 105, 153) | #2C6E80 | #2D6E81 | 23505 / 6985000 | F.Cu+F.Mask |
| S304_Nano_27FPS | B | Blue | **#255583** | (34, 81, 127)-(40, 88, 135) | #215F6F | #236071 | 215737 / 5013019 | B.Mask |

Notes: the photos were taken under a microscope light: absolute colours are approximate, the faces of one board agree
(except S206_8FPS B, whose over-laminate spread is wide: its photo has residue; its F value #2F936E is the safer
choice). On the blue boards the mask over copper reads teal (#1B5E6A ...) and over laminate blue, on the green boards
over copper light green. A preview of the proposal (`site_data.py --mask-colours work/site/mask_colours.yaml`, the
scratch copy only): KiCad's renders with the proposed colours are much closer to the photos than the named "Blue" /
"Green" (`work/site/mask_colours_preview.jpg`: current | proposed | photo for Nano_PCB5070_REV_8, Mosaic_PCB604_REV_B,
S304_Nano_27FPS); KiCad's lighting makes them look lighter than the photos.

Since 2026-12-14 the boards' stack-ups carry KiCad render colours beside the measured ones (board.yaml `render_color`
per mask, `render_colors` {dielectric, silk}; docs/METHOD.md step 9, 'Render colours'): the owner chose 'B1 step 7'
for the green boards (bare mask rendered at the palette's #11775B, traces +7 L*) and 'A step 5' for the blue boards
(bare mask rendered at each face's measured colour, traces +5 L*). KiCad's renders and GLBs now show these colours;
the measured `color` (this section's table) stays the real colour that board.json's `mask`, the family and the 3D
look's measured palette read, and the fab outputs keep printing it (schematic/reviews/kicad_render_colours_check.md).

## 20. The per-board and per-pair zips in `release.yml` (done 2026-12-14, commit f4c4b11)

Applied as written below, with one change: every zip keeps the full zip's top folder `<repo>-<tag>/` (unzipping a
board zip and the full zip into one place merges them). Validated by `work/ci/validate_workflows.py` (0 problems).
The text as planned:

The owner wants per-board zips on every release (answer 9). In the `export` job, after `tools/publish_export.py`
and before "Zip and notes", one step (the export folder has the output tree's layout, so `tools/paths.py` finds
every board and pair in it through `PCB_OUTPUT_ROOT`; `paths.py get` prints paths relative to the project root):

```yaml
      - name: Per-board and per-pair zips (the site's downloads)
        run: |
          set -eu
          export PCB_OUTPUT_ROOT="$PWD/work/release/$NAME"
          strip() { p="$(python tools/paths.py get "$@")"; printf '%s' "${p#work/release/$NAME/}"; }
          for B in Mosaic_PCB604_REV_B Compact_PN_297_REV_2 Compact_Pro_PN_714_REV_D Nano_PCB5070_REV_8 \
                   S206_32FPS S206_8FPS S304_18FPS S304_9FPS S304_Nano_27FPS; do
            d="$(strip board_out "$B")"
            (cd "work/release/$NAME" && zip -q -r -X "../$NAME-$B.zip" "$d" "photo/$B")
          done
          for f in schematic_common/pairs/*.yaml; do
            p="$(basename "$f" .yaml)"; s="${p%%+*}"; m="${p##*+}"
            dp="$(strip pair_out "$p")"; ds="$(strip board_out "$s")"; dm="$(strip board_out "$m")"
            # a pair project's library tables point into both boards' folders: the zip holds all three
            (cd "work/release/$NAME" && zip -q -r -X "../$NAME-pair-$s-$m.zip" "$dp" "$ds" "$dm")
          done
          ls -l work/release/*.zip
```

and two path changes so they reach the release: the `export` job's "Upload the release zip" step uploads
`work/release/*.zip` (instead of `work/release/${{ env.NAME }}.zip`), and the `release` job creates the release with
`release/*.zip` (instead of `"release/$NAME.zip"`). Asset names: `<repo>-<tag>.zip` (everything, as now),
`<repo>-<tag>-<board>.zip`, `<repo>-<tag>-pair-<sensor>-<main>.zip` (no `+`: GitHub rewrites some characters in asset
names). Nothing else changes; `site-data-<tag>.zip` is uploaded by `pages.yml` itself.

## 21. Phase A as built (2026-12-14)

What exists (all generated files git-ignored; the data built from the Windows `output/` tree, read-only):
- `tools/site_geometry.py` (KiCad's Python) and `tools/site_data.py` (section 6; `--check` runs every listed check).
  All nine boards and five pairs: 791 s with 4 jobs on 12 CPUs (each board ~5 min, mostly the AVIF encodes); 0 failed
  boards, 0 problems. Per board: origin = `board.yaml kicad_origin`; zone fills equal the file (e.g. Compact_Pro_PN_714_REV_D 594
  polygons / 187,063 points); every pad within 1.9-2.6 um of KiCad's IPC-D-356 (its resolution: 2.54 um); copper
  artwork vs the rectified photo, |median shift|: camera boards <= 0.26 mil (F.Cu and B.Cu), sensor boards <= 0.33
  mil (S304_Nano_27FPS F.Cu 0.50 mil at a weak correlation: its copper is seen through the mask); the
  leak scan (tools/publish_export.py's rules) over 454 files clean. The data holds no URL with the owner's name (that
  rule allows the name only as a plain word): the app composes the github.com links.
- `site/`: Vite 8 + React 19 + TypeScript 5.9 + three.js 0.187, every dependency pinned, `package-lock.json`;
  `site/LICENSE` (MIT), `site/content/boards.yaml` (the board texts), `site/.gitignore` (node_modules, dist,
  public/data, test output). Two simplifications of section 8, same behaviour: a ~100-line hash router
  (`src/router.ts`) instead of TanStack Router, and three.js directly instead of react-three-fiber (phase C may add
  it for the exploded stack).
- Pages: home (nine tiles: KiCad render -- since section 35 the site's 3D render --, the photo on hover; the five
  pairs), board overview (renders, facts, photo
  strip, parts table with pins, nets and the schematic's pin names), 3D (GLB, top / bottom / angled, parts on / off,
  click a part), Layers (photo / KiCad / both, opacity, swipe, top / bottom, pan / zoom / pinch / keys; the X-ray
  renders as photo-only layers; help notes for inner layers and X-rays), Boardview (the release's page in an
  iframe; a React view since section 38), Schematic (the PDF), Downloads (release assets by name, files served by the
  site, the repository folders), pair pages (both boards, the connector join map with both boards' nets: 24 rows on each pair, the pair
  PDF, its zip), About (method, notice, licences, credits, how to cite). The view state is in the URL.
- 3D colours: KiCad's GLB export writes its colours as sRGB values into glTF's linear `baseColorFactor`, which three.js
  shows washed out; the viewer reads every material back as sRGB; neutral tone mapping (section 22: the parts' PBR
  values, the board skins).
- `site/scripts/glb.mjs`: the GLBs 81.6 -> 9.6 MB (Nano_PCB5070_REV_8 12.84 -> 1.45 MB; 192 nodes kept, part
  picking works). `site/tests/smoke.spec.ts`: 12 tests (desktop + mobile) pass against `vite preview` with the
  installed Edge (`PW_CHANNEL=msedge`); CI uses Playwright's Chromium.
- `.github/workflows/pages.yml` (fetch, data, attach, web, deploy); `.claude/launch.json` entries `site` (dev,
  port 5178) and `site-preview` (5179, under `/seek-thermal-pcb-redraw/`).
- Screenshots (desktop 1440 x 900, mobile 390 x 844): `work/site/screens/` (`npm run screens`), no console errors.

Sizes of the built site (`site/dist`, 120 MB): photo previews 70 MB (4096: 49, 2048: 16, 1024: 4.6), layer SVGs
17 MB, `art.json` 10 MB, `geometry.json` 9.6 MB, GLBs 9.6 MB, PDFs 4.8 MB, renders 1.4 MB, JS 0.94 MB (gzip: shell
73 kB, 3D chunk 169 kB). Phase B adds the tiles (~170 MB) and drops the 4096 previews.

Pending for the CI integration (not testable here):
1. Tested locally 2026-12-14 in `kicad/kicad:10.0.8-full` (Docker, `--memory 8g --cpus 4`, a clone of the commit,
   `tools/ci_setup.sh`, the release-style export as `PCB_OUTPUT_ROOT`): Pillow's Linux wheel has AVIF, OpenCV 5.1;
   `site_data.py --boards Nano_PCB5070_REV_8,S304_Nano_27FPS --jobs 2 --check` exit 0 in 438 s, memory peak 4.5 GB,
   0 problems; `kicad-cli pcb render` runs headless with no display (no `xvfb-run` needed); the alignment numbers
   equal the Windows run's. release.yml's per-board / per-pair zip step, taken from the committed file, makes the 14
   zips with the right folders. Expected on a 4-CPU / 16 GB runner with `--jobs 4`: ~25-30 min for the nine boards.
2. `site_data.py` on the extracted release zip (`PCB_OUTPUT_ROOT`): the zip has the layout of `output/`, the
   boardview `.d356`, the schematic PDFs and the KiCad projects; it lacks the layer photos inside the `.kicad_pcb`
   (stripped), which the site does not use. Checked on Windows with the last local export (`work/github/export`,
   S304_Nano_27FPS, `--check`): 0 problems, the same alignment numbers; to repeat in the container.
3. `release.yml`: the per-board / per-pair zips of section 20 (done, f4c4b11; first real run pending).
4. The `workflow_run` tag (`head_branch`) on the first release; Settings -> Pages -> Source: GitHub Actions (owner).
5. The measured mask colours (section 19): applied and rebuilt 2026-12-14; the site data regenerated from that build
   (renders and GLBs in the measured colours).

## 22. The owner's review of phase A (2026-12-14) and what changed

- **3D look** ("no light", "black models very black", "traces almost the PCB colour at an angle"): an environment map
  (RoomEnvironment) + key / fill / rim lights, neutral tone mapping; parts' materials that came without metalness /
  roughness (glTF's default: rough metal) become semi-glossy plastic (dark / coloured) or metal (light grey). The board's
  faces get a **skin** (`tools/site_data.py` step `skin`, `boards/<B>/skin/`): KiCad's artwork (copper, mask openings,
  silk, holes) painted in the board's colours: the mask over bare laminate = the measured `board.yaml` colour, the mask
  over copper = its median on the board's own mask photo (e.g. Nano_PCB5070_REV_8 #2F5B84 / #1D606B, Mosaic_PCB604_REV_B
  #1E7D68 / #60A265), the exposed copper = the finish (ENIG gold), the silk = `silk_color`; with a roughness / metalness
  map (glossy mask 0.28, metallic finish) and a height map (copper and silk above the mask: the traces catch the light
  at grazing angles). A **photo skin** puts the board's aligned F.Mask / B.Mask photos on the faces. Choice in the 3D
  tab: measured colours (default) / photos / KiCad (KiCad's own mask and silk meshes); URL `skin`. Textures: colour
  2048 / 4096 px, roughness-metalness and height 2048 px, AVIF: 4.8 MB for the nine boards. Comparisons (photo | before
  | measured colours | photo skin; top, bottom, angled, grazing; three boards): `work/site/screens/3d_*.png`.
- **Layers**: the X-ray group lists X-ray 1 (the raw X-ray, the inner layers' photo) and X-rays 2-4; a Photos group
  lists every photo on its own (no KiCad drawing). Entry ids `photo:<slug>` in `l`.
- **Orientation** (Layers and Boardview): rotate by 90 degrees or freely (slider), flip left-right / up-down,
  independent of the top / bottom side, reset; URL `rot`, `fh`, `fv` (`src/viewxf.ts`: one transform for drawing,
  photo, swipe line and every hit test). The Boardview page (`tools/boardview_page.html`) has the same controls (keys
  r / R / h / v), keeps them in its own hash and reports them to the site (postMessage), which keeps them in its URL;
  narrow screens: the page's side panel goes below the board. `boardview.py --check`: nine boards, 0 errors. (Since
  section 38 the Boardview tab is a React view with the same controls and URL.)

## 23. Phase B as built (2026-12-15)

- **Data**: every photo's tile pyramid (`photos/<slug>/tiles/<z>/<x>_<y>.avif`, 512 px, AVIF q50; z = 0 the
  smallest; `tiles.json` the level sizes): 67 photos, 169 MB (the plan's estimate: ~170). The 4096 px previews are
  gone (the tiles serve them; the 3D photo skin uses the 2048 px preview). `--check` also compares every pad's NET with
  KiCad's IPC-D-356 (0 mismatches on the nine boards).
- **Viewer** (`site/src/components/Layers.tsx`, `src/geom.ts`): deck.gl 9.4 (WebGL2), two canvases: the active
  layer's photo from its tiles (the level that has at least the screen's pixels, a coarse full level under it), and
  KiCad's layers drawn from `geometry.json` (copper: every zone fill, track, arc, pad and via with its net; pickable)
  and `art.json` (mask / silk / paste: KiCad's merged polygons); the drill holes on top; board and part outlines.
  Rotation, flips and the side go into one model matrix (the camera looks at the turned centre), so photo, drawing
  and GPU picking stay together at any orientation (tested at 0, 90 + flip, bottom + 37 degrees). The swipe line clips
  the drawing canvas; pan / zoom / pinch are the page's own (src/viewxf.ts).
- **Interaction**: hover = what is under the pointer (pad with its pin name and net, track width, via, zone); click a
  pad / track / via / zone = its net, highlighted on every copper layer (the not-drawn layers show the net's own copper
  in their colours), the panel lists its pads (with pin names), vias, the layers it uses and its schematic name;
  click a part = its panel (value, MPN, replacement, description, side, footprint, pins with names and nets; links: in
  3D, in the schematic, datasheet). Search by reference, MPN / value or net name (zooms to it). More layers can be
  drawn at once (the eye buttons: URL `show`). Without WebGL2 the phase-A viewer (CSS + KiCad's SVG) is the fallback.
- **URL**: as phase A + `show`, `net`, `part`, `pin`, `outl`.
- **Sizes**: the built site 359 MB (data 335 MB: tiles 169, schematic SVGs 85 (phase C), JSON 22, previews 21, layer
  SVGs 17, GLBs 10, PDFs 5, skins 5); JS gzip: shell 74 kB, Layers 243 kB, 3D 178 kB.
- **Tests**: 30 smoke tests (desktop + mobile) pass, among them the pick test (click a pad's computed screen position
  -> its part and net) at three orientations; screenshots `work/site/screens/18-21_*` (net on all layers, part panel,
  deep zoom on the tiles, several layers with a net).
- Not done then: the Boardview tab stayed the embedded page (done since: section 38);
  a site-wide search over all boards.

- **Review of checkpoint 1** (`schematic/reviews/site_review_cp1.md`), applied (checkpoint 1b): the skin splits the
  copper under the mask into TRACES (what a ~8 mil opening removes) and POURS, each with its own median on the board's
  mask photo (Nano_PCB5070_REV_8 F: bare #2F5B84, pours #1D606B, traces #659B9B: the traces read light, as on the
  photos); mask roughness 0.46 and the key light moved off the views' mirror direction (no pale patch); the flips act
  in screen space after the rotation (Layers, Boardview; a smoke test checks it at 90 degrees); the photo skin shows
  the credit line; skin textures load before they are used (status line; KiCad's mask meanwhile), unused skin sets are
  freed; a straight top / bottom camera from the URL keeps its "up"; the Boardview toolbar wraps on narrow screens; the
  X-ray texts (copper dark on X-ray 1 and 2); `[` / `]` follow the panel's order; Layers and Boardview share side /
  rotation / flips between the tabs.

## 24. The v1.0.0 Pages run: the pair pages' data not found (fixed)

- **Cause**: the pairs' data folders (and the X-ray photos') had a '+' in their names (`pairs/S304_Nano_27FPS+...`).
  The app encodes it as `%2B`; in CI the data is a `public/` folder served by Vite's preview server (sirv), which
  decodes paths with `decodeURI` and leaves `%2B` alone: no file, no join map (0 rows). Locally the site's own data
  middleware decoded with `decodeURIComponent`, so the same test passed.
- **Fix**: `slug()` makes plain path segments ('+' -> '-': `pairs/S304_Nano_27FPS-Nano_PCB5070_REV_8/`,
  `photos/In1.Cu-In2.Cu/`); the pair ids in the URLs keep their '+' (the hash is never sent to a server). The local
  middleware decodes as sirv does. `--check` now fails on a data path with characters other than letters, digits,
  `. _ - /`, and on a pair whose join map is empty or has nets on fewer than half its rows.
- **pages.yml**: `workflow_dispatch` takes `site_ref` (default: the tag): the site's code (`site/`, `tools/site_data.py`,
  `site_geometry.py`, `boardview_page.html`; since section 38: `site_boardview.py` and `boardview.py` instead of
  `boardview_page.html`) from that commit, the board data from the tag's release; the attach step replaces
  `site-data-<tag>.zip` (`--clobber`). (Until section 38) `site_data.py` put the release's boardview data into this
  checkout's `boardview_page.html` (the site's Boardview tab needs the page of its own version); since then step
  `boardview` builds the tab's JSON from the release's board with this checkout's tools.

## 25. Phase C as built (2026-12-15)

- **Data** (`tools/site_data.py`, step `schematic`): every board's and pair's schematic sheets as SVG (kicad-cli on a
  scratch copy, the export's `<title>` dropped) and `schematic.json`: per sheet its symbols (reference, unit, value,
  body box, pins with their connection points and nets from kicad-cli's netlist; schcheck.py's reader places them),
  wires and labels with their nets (connectivity on the sheet: wire ends, junctions, pins, labels; ~97 % of the wires
  get a net, the rest are unconnected stubs), and the sheets' texts (search). 85 MB of SVG on disk (text, gzipped by
  Pages); pair.json carries the pair schematic's reference prefixes.
- **Schematic tab** (`src/components/Schematic.tsx`): KiCad's sheets with pan / zoom / pinch (src/viewxf.ts), sheet
  list (a dot marks the sheets the selected net is on), search by reference or any text; click a symbol -> the part
  (MPN, replacement, pins with nets; links: in Layers, in 3D), a pin / wire / label -> its net, highlighted on the sheet
  (wires, pins, labels). Cross-probing: the URL's `net` is the PCB net name (as in Layers; parts.json maps it to the
  schematic's names), `part` opens the sheet holding it and zooms to it; Layers' part panel links here. The PDF stays
  (a link; `?pdf=1` shows the old embedded PDF).
- **3D tab, "its layers, pulled apart"** (`src/components/Stack3D.tsx`, URL `stack=1`): one plane per layer (F.SilkS,
  F.Mask, the copper layers, B.Mask, B.SilkS) drawn from geometry.json / art.json in the layer colours, or the layer's
  aligned photo, per layer (`sp=1` all, or a list: `sp=F.Mask,In1.Cu`); a slider pulls them apart (`ex`); the vias as columns through their span; click a via or
  copper -> its net (`net`), white on every plane, only its vias standing.
- **Pair pages**: both boards side by side at their connectors (`src/components/BoardMini.tsx`: the copper layer on
  the connector's side, seen from that side), the join map clickable (a row or a connector pad -> the pin on both
  boards with its net on each, URL `j`, `jp`), and the pair schematic interactive below (the row also selects the
  connector symbol and the pin's net there; a part links to its own board's Layers and schematic).
- **Cross-probing from 3D**: the picked part's panel links to it in Layers and in the schematic.
- **Acceptance checks** (`--check`, section 4): every schematic symbol is a part of the board and back, every PCB net
  reaches a schematic pin (Nano: 54 / 54 symbols, 70 / 70 nets), the sheet wiring agrees with kicad-cli's netlist (no
  wire group joins two nets), every pair join row lands on one net of the pair schematic (the pair map's open
  contacts, e.g. P3.12 / J3.14, exempt): 0 problems on 9 boards and 5 pairs.
- **Tests**: 48 smoke tests at the end of phase C (desktop + mobile), the phase-C ones: schematic part deep link + search, net highlight + a
  pin click at its computed screen position, Layers -> schematic link, the layer stack (slider, photos in the URL),
  the pair join row (both boards' pins + the schematic's selection), 3D -> schematic. Screenshots
  `work/site/screens/22-26_*`.
- JS (gzip): Schematic 4 kB, Stack3D 3 kB, BoardMini 2 kB on top of phase B.

## 26. The review of checkpoint 2 applied (checkpoint 2b)

`schematic/reviews/site_review_cp2.md`:
- M1: WebGL2 is probed once per page load and the probe's context released (Board.tsx; Model3D.tsx the same): a probe
  per render had made a context per URL change, and after a slider drag the browser dropped the viewers' own. A smoke
  test drags the rotation slider 150 steps, then picks a pad and checks no canvas lost its context (it fails on the
  old code).
- M2: the reviews' reports are committed (ci_checks.py OK).
- S1 / S2 / S7: the Layers drawing is three canvases: the photo tiles; KiCad's layers with every item OPAQUE and the
  KiCad opacity once on the canvas (one even colour per layer, as in KiCad; the extra `show` layers a little darker);
  and on top, at full strength, the selected net on every copper layer (white with a dark edge, tracks at least 2 px)
  with the board / part outlines and the selected part; the photo is dimmed while a net is selected. The layer lists
  depend on the data and the selection only (the net's items per layer memoised): a camera move changes only the
  decks' view state.
- S3: pin names without kicadxml's `_<pin number>` suffix ("D+", not "D+_1"); KiCad's `~{OE}` overbar shown as an
  overline (combining U+0305) in every table and tooltip.
- S4: on phones the selection panel follows the viewer (the layer list after it). S5: F.Fab / B.Fab in art.json (they
  draw what KiCad has: little on these boards). S6: the selected rows in a translucent yellow (both themes).
- S8: About credits deck.gl (luma.gl, loaders.gl, math.gl, earcut), and the build writes the bundled libraries'
  licence notices to `third-party-licences.md` (Vite's `build.license`), linked from About.
- S9: the 3D key and fill lights mirrored below the board: the bottom views as bright as the top.
- N2: search reports no match, also finds part of an MPN / value, and suggests MPNs / values; N3: a click on a pour
  inside a part's box on the view's side selects the part. Not done: N1 (art.json loaded only for mask / silk /
  paste layers: a larger change for ~0.6 MB gzip on the first Layers load), N4, N5.

## 27. The review of checkpoint 3 applied (checkpoint 3b)

`schematic/reviews/site_review_cp3.md`:
- M1: the layer stack's slider only moves the planes and via columns; the plane textures are drawn again only when the
  net or the photo selection changes (1024 px textures on phones). A smoke test drags the slider 30 steps and counts no
  new drawing.
- M2: every click in the schematic keeps the sheet it was made on (`sheet` in the URL); a part drawn as several units
  opens the unit holding the selected `pin` (Layers, 3D and the pair rows pass it). Smoke test: a click on another
  unit's pin stays on its sheet.
- S1: the viewers release their WebGL contexts on leaving (Layers: each deck's context lost explicitly, the elements
  captured at mount; 3D / stack: `forceContextLoss()`); a smoke test visits Layers and the stack 10 times each with no
  "too many contexts" warning (it failed before).
- S2: the Layers net panel links to the net in the schematic and in the 3D layer stack, the schematic's net panel to
  the stack; the Layers part link carries the selected pin and net. S3: the stack's camera fits the whole stack (its
  bounding sphere, the narrower field of view). S4: the per-layer photo buttons wrap. S5: each board preview on the
  pair page links to its board's Layers and schematic at the joined pin and net. S6: third-party-licences.md gets the
  vis.gl MIT text for the @loaders.gl / @math.gl packages (they ship no licence file) and meshoptimizer's licence (its
  decoder is bundled with three's GLTF loader), appended by the build (`vite.config.ts`).
- Cheap nice-to-haves: "part outlines" only where the board has courtyards (Mosaic), the open contact's row tagged
  "open" (its note as the title), schematic search says when nothing matches, singular / plural counts, KiCad's
  `_{}` / `^{}` markup in pin names, the stack's help line lists the board's own layers, the pair page's previews skip
  art.json. 56 smoke tests.

## 28. Small leftovers of the reviews applied

- cp4 N1: the schematic pin table's name and net columns wrap (`overflow-wrap: anywhere`, the net links left-aligned),
  so long nets (`unconnected-(U2D-USB0_ID-PadF1)`, `/USB/USB0_DM`) stay inside the panel, desktop and 390 px.
- cp4 N2: the layer stack's camera distance scales with the fit of the current spread (and on a viewer resize), so
  the whole stack stays in view at every slider position; the user's own zoom / turn is kept and the planes are not
  drawn again (cp3 M1 still holds).
- cp2 N1: Layers loads geometry.json and parts.json; art.json only once a mask / silk / paste / fab layer is drawn (the
  active layer, not as a photo only, or a `show` layer). The default F.Cu view no longer fetches it (Compact_Pro:
  ~0.67 MB gzip less on the first load).
- cp2 N2 (search with no match) was already done (section 26); its smoke test passes.
- Smoke tests: the pin table fits (desktop and 390 px), the stack's corners stay on screen from `ex=0` to 100 with no
  new drawing, no art.json request on the default view and one when F.Mask is picked. 64 smoke tests.

## 29. Layout: full width, collapsible panels, full screen, dark / light (the owner, 2026-12-14)

- **Full width**: the board pages span the whole window (`Layout width="full"`), so Layers, Schematic, Boardview and
  3D use all of it (at 1920 x 1080 the schematic drawing 1030 -> 1350 px; 1602 with the right panel collapsed, 1804
  with both). The board head (title, tab row) is unchanged and spans the width on every tab, so the tab row does not
  jump between tabs; Overview and Downloads keep their 1564 px readable column (`.readable`, left-aligned under the
  title); home, pairs and About keep 1180 px. No compact header (the owner's no).
- **Collapsible side panels** (`site/src/components/Panels.tsx`): a small « / » button on each panel's inner edge
  (Layers 270 / 290 px, Schematic 250 / 280 px since review 8, were 250 and 230; also on the pair page's schematic); collapsed, the panel is a 28 px
  strip with its name ("Layers", "Selection", "Sheets"), one click opens it. The grid's column widths are CSS
  variables, so the viewer resizes and its ResizeObserver fits it again (deck.gl canvases, picking and the schematic
  checked by a smoke test). The state per panel kind on this device: localStorage
  `seek-thermal-pcb-redraw:panel:<kind>` (`layers-left`, `layers-right`, `schematic-left`, `schematic-right`,
  `boardview-left`, `boardview-right`), not the URL. Phones (<= 900 px): the panels stack below the viewer as before,
  whatever the state.
- **Full screen** (`site/src/components/Fullscreen.tsx`): a button on each viewer (Layers, Schematic, Boardview) and the `F` key (not while typing in a field, not
  with Ctrl / Alt / Cmd); Esc leaves. The Fullscreen API on the viewer's box (panels + view); where it is missing or
  refused (iPhone Safari) a fixed full-window mode whose button is the close button. Inside, the view fills the
  screen and the panels float over it as drawers (strips at the edges; their own state, closed at first, key
  `<kind>:fs`). `F` was the Layers side key and the boardview page's fit key: the side is now `Space` (as the
  boardview page had it), fit `0` (as in Layers). For the 3D tab later, one line inside its viewer box (position:
  relative): `<Fullscreen target={hostRef} />` (`className="fs-bottom"` puts the button bottom right, clear of the
  part panel); the box gets `data-fs`, and the generic CSS makes the fallback a fixed full window.
- **Dark / light theme**: a toggle in the site header; `data-theme` on `<html>`, set before the first paint by
  `site/public/theme.js` (a file, not an inline script: the page's CSP allows scripts from 'self' only;
  `vite-ignore` keeps Vite from bundling it), then `site/src/theme.ts`. Default: the system's
  (`prefers-color-scheme`, followed live); a choice is kept in localStorage (`seek-thermal-pcb-redraw:theme`);
  choosing the system's own theme stores nothing, so the site follows the system again. The Boardview tab's panels
  follow the theme; its stage keeps the board colours (section 38). The viewers' stages (Layers, 3D, the pair's boards) stay dark in both themes, like KiCad's
  canvas; the schematic sheet keeps KiCad's paper look in both (its colours are KiCad's own, and a dark sheet would
  need a re-coloured SVG); the render backdrops on home / Overview follow the theme.
- **Boardview tab scrolled the page** (a bug): the boardview page's `saveState()` ran while the iframe was still
  loading and set its URL to `...html#` (an empty fragment) for the default view. At the end of loading the browser
  scrolls to the fragment; an empty one means "the top of the document", and bringing the iframe's top into view
  scrolled the site's page to its end (68 px at 1440 x 900, 288 px on a phone). Found by logging every scroll, focus,
  scrollIntoView and replaceState in both frames; removing only that replaceState removed the scroll. Now the page
  writes its hash only on a change and never an empty `#`. `site_data.py --only files` puts the new page into the
  data (it also goes into the release zips through `boardview.py`). (The iframe is gone since section 38;
  boardview.spec.ts keeps the no-scroll test.)
- **Tests**: smoke tests for the full width at 1920 px, the panel collapse (viewer width, deck canvases, the fit,
  picking after the resize, kept on reload; the schematic), phones keeping the stacked panels, full screen through the
  API (F, drawers, F typed in the search does nothing) and the fallback (API removed: fixed full window, Esc, the
  close button), full screen asked from inside the boardview page, the boardview panel collapse, no page scroll on
  opening the Boardview tab or clicking the board (fails on the old page), the theme (system default, toggle, kept on
  reload, set before React's first render, the boardview page follows). Screenshots before / after (1920 x 1080,
  1440 x 900, 390 x 844; dark and light): `work/site/layout/`.

## 30. The 3D looks, the Customise drawer, free rotation (the owner, 2026-12-14)

Chosen by the owner from the variants in `work/site/looks/` (LOOKS.md: the contact sheets, the measurements).
- **One copper colour.** The old skin split the copper under the mask into traces and pours (a morphological opening)
  and painted them in two colours: wide traces and big arcs came out half and half. The 3D render now draws the faces
  from a CLASS MAP (`tools/site_data.py` step `skin`, `boards/<B>/skin/<S>_cls_{2048,4096}.webp`, lossless): R = the
  copper's signed distance field (128 = the edge, 16 units per mil, +-8 mil), G = mask opening, B = silk, A = 255 -
  drill hole. All copper of the layer is one class; the shader (`site/src/components/looks.ts`) colours it, so a
  palette, contrast or outline change is a uniform change (instant), and the outline comes from the distance field.
  `board.json skin` gains `cls` per face, `palettes` (P1 the board's own: board.yaml's mask + the copper's hue measured
  on its mask photo; P2 the owner's references: blue #005AB0 / #112F56 or green #648C30 / #435C24; P3 KiCad-like) and
  `family` (the mask's Lab hue: blue 200-320 degrees, else green). `--check`: both faces, both sizes, palettes, family.
- **Defaults** (no `look` in the URL): FIXED palettes, the same on every board of a family and on both faces (the
  owner's correction: not each board's measured colours): blue boards (Nano_PCB5070_REV_8, S304_*)
  `L2-PB-E0-s1.00-c0.00-g0.30-w4.0-pl1.60` = "Blue" (copper #005AB0, bare #112F56, outline #0A1E38, pads #E9C577,
  silk #F3F6F8), green boards (Compact*, Mosaic, S206_*) `L2-PG-E0-...` = "Green" (copper #24B96B, bare #11775B,
  outline #024B37, pads #E9C577, silk #F0F0EC); both soft matte, no outline, gloss 0.30, parts lightness 1.60, coil
  #BE7A5B, board side #6D744B and the view's own background (all "auto" in the drawer). "This board's measured
  colours" (P1) stays a choice. The old look (two copper colours, glossy, bump) only on the dev site (`look=current`).
- **The look code** (`look=`): `<rig>-<palette (PB, PG, P1-P3)>-E<edge>-s<light>-c<contrast>-g<gloss>-w<outline mil>-pl<parts>`, then
  manual colours `-<key><RRGGBB>`: `cu` copper under mask, `ba` bare mask, `ed` outline, `pa` pads / finish (also the
  gold pins, contacts and the sensor die's bond wires), `si` silk, `sd` board side, `bg` background, `cm` coil. Rigs:
  L2 soft matte (an ambient + one soft key, calibrated so a flat face shows its colour exactly at every angle; no
  environment on the mask, no bump), L1 unlit (the faces' exact colours; the parts lit), L3 satin (+ a broad
  highlight), L0 studio (the old lights). A manual colour wins over the palette; a manual copper switches the contrast
  off. Parts lightness = the parts' exposure (the faces are not tone mapped); their blacks are lifted (no pure black).
- **Lighting the same from every side** (the owner: the parts darker seen from below): in the looks (L1-L3) the parts
  are lit by an ambient and a key + fill that are children of the camera (from the viewer's upper left / right), and
  the environment map is turned with the camera; no world-fixed light favours the top. The board faces take their
  palette colour directly (their diffuse does not depend on the lights; the gloss and the satin highlight still do:
  satin from a fixed light behind the board, mirrored for the bottom face). Compact_Pro, the parts' mean brightness
  (own colours) top / bottom: before 111.9 / 73.2, after 108.9 / 105.8 (the faces carry different parts); all parts
  in one grey: the old look top 146.9, bottom 103.8, left 104.5, right 134.5; now top 205.9, bottom 208.0, front
  204.6, back 204.4, left 205.7, right 204.9 (smoke test: within 5 %). The parts' lightness keeps its meaning: the
  environment's bright side faces the viewer and the rig is calibrated so the top view stays within 3 % of before.
- **Mask openings without copper** show the bare laminate as on the photos (#5D5E36 in the Blue set, #697744 in the
  Green set and the reference palettes); it was the bare mask's colour, so the big round opening under the
  S304_9FPS sensor looked like mask. The openings themselves were right: `--check` now compares each class map's
  openings with KiCad's mask layer (soft IoU of the coverages >= 0.99; all nine boards, both faces: >= 0.9999 after
  the 2048 maps became an exact half of the 4096 ones, before 0.988-1.000 from a half-pixel rounding shift).
- **Parts**: KiCad's GLB has no material, and the old fix-up made every saturated colour a glossy plastic: the coil's
  winding (#7A260A) showed as orange plastic, the gold pins / contacts (#B58136) and the die's bond wires (#B56B0D) as
  orange plastic too. In the looks the coil is a copper metal (`cm`, default #BE7A5B) and the gold parts a gold metal in
  the pads' colour (they follow the `pa` picker).
- **Photos**: the aligned photos on the faces, unlit, not tone mapped, no reflections (MeshBasicMaterial, sRGB in and
  out): the screen shows the photo's pixels. Smoke test: a top-down render of S304_Nano_27FPS vs the photo file inside
  the outline: mean |difference| 1.02 / 1.14 / 0.36 levels (R / G / B).
- **Toolbar**: top / bottom / angled, "3D render" | "photos" (old `skin=measured` / `kicad` links: the 3D render;
  KiCad's own meshes only as the fallback for a board without skin data, no button), parts, full screen (F; the
  layer stack too), **Customise** (a dot when the look differs from the board's default).
- **The Customise drawer** (`site/src/looks.css`): over the right side of the 3D view (the view keeps its size; the
  part panel moves left of it); under 600 px a bottom sheet over the view's lower 45 %, the board framed above it
  (section 32). Closes with its button, x, Esc; works in full screen
  (a Customise button inside the view there); closed on every visit; opening it does not touch the URL. Contents in
  plain names: Start from (this board's default, then unlit, satin, reference colours, this board's measured colours,
  KiCad colours, with a thin outline), Lighting, Colours, Outline, sliders (light, contrast, gloss, parts lightness;
  outline width when on), a folding Colours section (the eight pickers: the native picker + a hex field, "auto" /
  "default" / reset), then copy link, reset to default (removes `look`), apply to every board (localStorage
  `seek-thermal-pcb-redraw:look-all-boards`: the whole look, used where the URL has none, until switched off or
  reset; a link's own `look` applies to its view only, the kept look changes only through the drawer), the look code
  in small print.
- **Free rotation** (`site/src/components/turn.ts` TurnControls, also in the layer stack): OrbitControls clamped the
  polar angle (the "wall" after one flip) and kept the up axis it was made with while our top / bottom views set
  "up" to -Z. Our own controls turn the camera about its own axes: drag right = about the screen's vertical axis, drag
  up = about the horizontal one, at any orientation, no clamp, no damping; right-drag / middle / shift / two fingers
  pan, wheel / pinch zoom. `cam` carries the up vector (9 numbers); 6-number links load as before.
- **The pivot** is the board's centre (its body: outline x mid-thickness), on opening, top / bottom / angled and the
  axis clicks; the framing fits the whole model around it. The drift the owner saw (a straight horizontal drag moving
  the board along a loop): the old pivot was the whole model's box centre, far off the board on Nano (the USB plug),
  so the board circled it (a straight 600 px drag: the board's centre moved 95 px up and down, an ellipse; now < 3 px),
  plus OrbitControls' stale up axis after the top / bottom views.
- **The axis legend** (`AxisGizmo`, bottom left, the layer stack too): KiCad's colours (X red, Y green, Z blue; labelled
  balls at the positive ends), turning with the camera; a click on a ball looks along it (top, bottom, front, back,
  left, right), animated. Clear of the drawer (under 600 px: top left while the sheet is open).
- **Tests** (smoke, 88 passed / 12 skipped): the default follows the mask colour and `look` overrides it; every
  board of a family shows the same colours on both faces (all nine boards); the bond
  wires / gold contacts equal the pads' colour and follow its picker; the photo pixel check; the drawer (same view
  box, URL unchanged, x, Esc, a change shows the dot, reset removes `look`, plain names, a colour into the URL, fits a
  phone); old `skin=kicad` / `measured` links; free rotation past the pole without a jump; a straight horizontal drag
  keeps the board's centre on a line (also from an old top-view link restored by back); the pivot on Nano; the axis
  legend (Z = straight down, X = from the right, with the drawer open). Screenshots (drawer closed / open, dark /
  light, 1920 / 1440 / 390): `work/site/looks/ui/`.

## 31. Sheet blocks open their sheets (the owner, 2026-12-14)

The owner: the sheet blocks drawn on the root (Power, MCU, USB, Camera ...) were not clickable in the Schematic tab.
- **Data** (`tools/site_data.py` step `schematic`): schematic.json gains `blocks`, one per sheet block: `s` the sheet it
  is drawn on, `n` the sheet it opens (by its path; a file used by two blocks: by its file), `name`, `file`, the box
  `x y w h` in sheet mm (kicad-cli draws it as that `<rect>` in the SVG's viewBox), and its sheet pins (`name`, `x`,
  `y`, `net`); each sheet gets `parent` (the sheet whose block opens it; null on the root). kicad-cli's netlist lists
  symbol pins only, so a sheet pin's net is its wire group's on the sheet drawing it, else the net of the
  hierarchical label of its name inside (up the hierarchy, deepest sheet first; then down again to the child's
  labels): wires joining two blocks only get a net that way. None of the nine boards and five pairs has sheet pins
  (their sheets join by global labels and power symbols): 4 blocks on each camera board, 2-4 on the sensor boards, 8-10
  per pair (root -> the two boards -> their sheets), 0 sheet pins. A synthetic copy of S304_Nano_27FPS with three
  sheet pins (two joined by a root wire, through hierarchical labels beside the PCLK global labels) checked the nets:
  PCLK on both pins and the root wire, none on the lone pin, no conflicts. Everything else in schematic.json is
  unchanged (compared file by file).
- **`--check`**: every block opens a sheet of the data, lies inside the sheet it is drawn on, its pins on its edge;
  every sheet but the root is opened by a block and its `parent` is one of them; one root (boards and pairs).
- **Schematic tab** (`site/src/components/Schematic.tsx`, the same component on the pair pages): a block under the
  mouse (its box, its name above, its file name below) shows the pointer and a blue outline (#1f6fff: on KiCad's
  paper in both themes, apart from the net's magenta and the part's yellow) and the info line "Power: click to open
  the sheet"; a click opens its sheet (`sheet` in the URL, a history entry: back / forward); Tab reaches the blocks
  (outlined; brought into view if off screen), Enter / Space opens. A sheet pin is hit before its block: a click
  selects its net (as a label does), the selected net's sheet pins are marked, and the blocks leading to the selected
  net (it is on their sheet or below) are dashed in the net's colour. A breadcrumb at the drawing's top left
  ("root > Nano_PCB5070_REV_8 > Power"; hidden on the root), each level a button. The sheet list is the hierarchy as
  an indented tree of sheet names (the full path as its title): the pairs' long paths had pushed the net dots out of
  the panel. Search, the part / pin / net cross-probing and the unit-sheet choice are unchanged.
- **Tests** (smoke): Mosaic's root: hover (outline, pointer, info line), click -> /Power/ in the URL, back / forward,
  the breadcrumb's root, Tab + Enter opens MCU; the pair S304_Nano_27FPS + Nano_PCB5070_REV_8: root -> the board's
  block -> its Power block, the breadcrumb's middle level, back; a sheet pin put into Mosaic's data (page.route):
  its click selects GND and stays on the root. Screenshots: `work/site/sheets/`.
- Redo the data: `python tools/site_data.py --only schematic --check` (all boards and pairs, ~70 s).

## 32. Review 5 applied (2026-12-14)

The review of the layout / 3D looks checkpoint (`schematic/reviews/site_review_cp5.md`): one must-fix (in the tests)
and four should-fixes.
- **M1, the 3D tests under software WebGL.** GitHub's runner draws WebGL with SwiftShader (frames of 0.3-0.65 s); the
  axis-legend test read `cam` a fixed 600 ms after the turn, before the camera's 400 ms save, and failed there. It now
  polls for `cam` and for the camera's direction after each click. The other new 3D tests waited fixed times before
  reading the canvas (photo pixels, the parts' lighting, the S304_9FPS mask opening): they wait for frames drawn
  (`__m3d.frames()`). Under SwiftShader the lighting test's first reading had come from a stale frame (top 143.2, on
  the GPU 108.9; now 109.1). `open3d` waits for the URL's board (`data-board` on the view). `PW_SWIFTSHADER=1` (in
  `playwright.config.ts`) runs the tests with SwiftShader here: run the 3D tests that way before a Pages run.
- **S1, the first load.** At mount the surface was asked for while the look was still unparsed, so desktop fetched
  the old look's six AVIFs too (dev-only look; 0.3-0.6 MB a board) and their arrival set `data-ready` before the class
  maps. Now nothing is fetched before the model is in; `data-ready` is cleared at each surface request and set by the
  one applied; "Loading the board surface..." stays until the maps are in. First load (1440 x 900, gzip as Pages
  sends): Compact_Pro 3.58 -> 3.15 MB, Nano 3.75 -> 3.23 MB; phones unchanged (2.44 / 2.38 MB).
- **S2, no stray `cam`.** The camera-save timer (400 ms) and the wheel's "end" timer (150 ms) outlived the view: a tab
  opened right after a drag or a wheel turn got `cam` in its URL. The cleanup clears them and removes the listeners,
  and the save checks that this board's 3D view is still the route.
- **S3, phones.** The bottom sheet covered 72 % of the view with the board under it. It now covers the lower 45 %
  (its contents scroll), the board is framed in the free part above it (a view offset on the projection: the camera
  does not move, no `cam`; Nano at 390 x 844 at 0.82 of its size), and opening it scrolls the page so the whole view
  is on screen (at 360 x 740 the sheet's top was below the fold). Closing gives the whole view back. Screenshots:
  `work/site/fix_cp5/shots/`.
- **S4, "apply to every board".** A link with its own `look` replaced the kept look; now it applies to its view only
  and the kept look changes only through the drawer.
- **Not done here** (the review's nice-to-haves): the 4096 class maps on every desktop (N1), the old look's AVIFs still
  in the Pages data (N2), `window.__m3d` kept after leaving (N3), `role="img"` around the controls (N4), Customise
  before the phone gate (N5), the axis legend's keyboard access (N6), F on the standalone boardview page (N8), the
  Layers heap (N9). N7 (the loading message) went in with S1.
- **Tests**: a smoke test per finding, each failing on the old build (S1: the class maps held back by `page.route`).

## 33. The photos' caption strip and the Layers canvases (2026-12-14)

- **The caption strip** (the owner: "bottom text cut in layers tab b cu s304 nano"). The published photos carry a
  caption strip below the photo (`tools/publish_photos.py`: background (24, 24, 24), white text "<owner> <year> ·
  <board> · <layers>", `caption_strip_px` rows). The rectification sampled the whole AVIF, and the frame (outline +
  40 mil) reaches past the photo's bottom edge where the photo was clamped to its source image: Mosaic (136-156 grid
  rows: the whole strip), S304_9FPS (116-124), S304_Nano_27FPS (84-88), Nano (36-56), S206_32FPS (48-52),
  Compact_Pro (4-16, the background only); none on Compact, S206_8FPS, S304_18FPS. The Layers tiles and the Overview
  photo strip (the whole previews) showed it; the home thumb, the 3D photo skin and the layer stack's planes are cut to
  the outline and never did (the strip starts 0.5-1 mm below the board). Now `rectify` samples the photo area only
  (`photo_area`: `crop_px`'s size, checked against `size_px` minus the strip); beyond it the grid is black, as beyond
  the photo's other edges. The downloadable photo files keep their strip; the Layers info line credits the photo.
- **`--check`** (`check_photo_strip`): every grid pixel whose sample lies 3 px or more inside the strip is black in the
  top tile level and in `preview_2048` (mean of the brightest channel <= 4, <= 0.1 % above 40), and the photos step
  recorded the strip-free box (`_photos.json`). The old data fails it (S304_Nano_27FPS: mean 34-36, 5-8 % bright);
  the new: worst mean 0.49. Redo the data: `python tools/site_data.py --only photos --check` (~9 min).
- **The white block in Layers** (dev server). `.lv-view` held six canvases: per deck parent a never-sized 300 x 150
  canvas with a lost context, then the live one. React's StrictMode (dev) mounts, unmounts and mounts the viewer;
  deck.gl 9 creates its device asynchronously and `finalize()` removes its own canvas only once the device exists, so
  the first mount's canvases stayed, and the cleanup's `loseContext` made them lost contexts, which Chrome paints white
  with a broken-image icon (the `hl` one over everything). The cleanup now also removes every canvas it captured; the
  late device gets the lost context of a detached canvas (no live context left). Production builds do not run effects
  twice; a leave within the device's creation could leave the same canvases, inside a parent being removed.
- **Tests** (`site/tests/layers_photos.spec.ts`): no row of the strip's grey below any board in the 67 photos'
  previews (before 0.92-0.99 of a row on every affected photo, now <= 0.66: the X-rays' own grey backgrounds); the
  Layers photo canvas black where the strip was (S304_Nano_27FPS B.Cu, Mosaic F.Cu, zoomed in); three sized deck
  canvases, none lost, on all nine boards; and on a Vite dev server the test starts itself (a free port, its own cache
  folder, so a running dev server's dependency cache is not touched): all nine boards, the theme, the panels and full
  screen. Each fails on the old data / old code. Crops before / after: `work/site/fix_photos/`.

## 34. Review 6 applied (2026-12-14)

Review 6 (`schematic/reviews/site_review_cp6.md`, 7a5553f .. df6d396) found no must-fix. Applied:

- **S1, the sheet camera timer.** `moveTo` writes the camera into the URL 350 ms after the last zoom or pan; a sheet
  opened before then (a block, the breadcrumb, the sheet list) got the old sheet's `z / cx / cy`, seen after a reload,
  a shared link or back / forward. `openSheet` now cancels the pending write.
- **S2, the pair previews on phones (old, in v1.1.0).** `BoardMini` started from a guessed 400 x 300 px; drawn before
  the first measure, the 400 px canvas held the grid column at 400 px in a 370 px space (a 20 px sideways scroll on
  some loads). The size now starts at 0 and nothing is drawn until measured; the columns are `minmax(0, 1fr)` and the
  canvas has `max-width: 100%`.
- **N1.** `site_data.py --check` says in its help that it is not check-only: without `--only` every step runs first.
- **Tests:** a zoom then a block click (and the breadcrumb) leaves no camera in the URL; six fresh phone loads of a
  pair page never scroll sideways. Both failed on the build before the fix.

## 35. The Overview and home images from the site's own 3D view (the owner, 2026-12-14)

The owner: "4, our 3d render by default". The Overview's three images and the home tiles were KiCad's ray-traced
renders (`kicad-cli pcb render --use-board-stackup-colors`: the measured mask colours, e.g. #2F5B84 on Nano), so they
did not look like the 3D tab, whose default looks are the owner's fixed Blue / Green palettes (section 30).

- **What**: per board `boards/<B>/render3d/{top,bottom,iso,thumb,thumb_photo}.avif`, drawn by the 3D tab's own viewer
  (`site/src/components/Model3D.tsx`) in the board's DEFAULT look (exactly what the 3D tab shows with no `look` in the
  URL and nothing kept on the device: the family palette, L2 soft matte, parts lightness 1.60, ...): top, bottom (seen
  from below, mirrored as the 3D tab's bottom view and KiCad's), angled. Transparent background (both themes' backdrops
  show through), cropped to the image's alpha + 1 % of the frame, Lanczos down to at most 1200 px (thumb 480 px), AVIF
  q60 (as KiCad's). Each frame is drawn at 2400 px on its long side (~2x) with MSAA and downscaled.
- **Cameras**: top / bottom ORTHOGRAPHIC (as KiCad's renders and a straight photo: the parts do not lean, the hover
  photo matches); the angled view is KiCad's angled render's camera, measured (section 37): `--rotate -40,0,30` = 50
  degrees above the board, from its lower left, the board's normal up, ORTHOGRAPHIC (until section 37 it was the 3D
  tab's 35 degree perspective at its fit distance: the "wide angle from lower down" the owner saw). Every frame is
  fitted to the exact extents of every visible vertex of the BOARD and the parts over it (+ 2 %; section 37): a part
  reaching past the outline runs off the frame's edge.
- **Nano's USB-C plug** reaches 9.4 mm past the 24.4 mm board. First the frames held the whole model (the board ~71 %
  of the image's height, ~62 % of the home tile's); the owner (2026-12-14, "crop nano to the board only"): framed by
  the board like the other eight, the plug cut at the image's bottom edge (the angled image: its bottom right). The
  rule is general (section 37) and changes nothing visible on the other eight boards (no part of theirs reaches past
  the outline). Nano's board now fills 97.9 % of the tile's height (the others 94-98 %: the 1 % margin).
- **Overview**: the 3D render by default; a small toggle "3D render" / "KiCad render" above the images switches all
  three; URL `render=kicad` (default omitted, like `skin=photo` and `pdf=1`; a history entry, so back returns), e.g.
  `#/b/Nano_PCB5070_REV_8?render=kicad`. Captions "3D render, top" / "KiCad render, top" ...; alt texts "3D render of
  <B> (the site's 3D view, default look), top view" / "KiCad 3D render of <B>, top view"; a line beside the toggle says
  which is shown (with a link to the 3D tab). Data without the shots (older data, a local run before `npm run shots`):
  KiCad's, no toggle. KiCad's files (`render/`) are unchanged.
- **Home**: index.json's tile = `render3d/thumb.avif` (`thumb_kind: "3d"`; alt "3D render of <B>, top side") and
  `render3d/thumb_photo.avif`, the F.Mask photo resampled into the new thumb's board box (site_data.py `thumb_photo`,
  the KiCad thumb's resampler) and cut to the outline: the same crossfade as before (section 7).
- **The mapping is analytic**: the top camera is orthographic, so the board's outline box in the frame is its corners
  projected (`__m3d.shot()` returns it); the crop and the resizes carry it into `top.avif` and `thumb.avif`
  (board.json `shot_frames`, index.json `thumb_board_px`). No second render for the mapping.
- **The check** (`tools/site_shots.py --check`, and `site_data.py --check` on any board that has `render3d/`): one
  more frame with the parts hidden (`top_bare`, the same camera; its alpha in the thumb's pixels =
  `render3d/_bare_thumb.png`, not published) is the reference: the outline drawn at the analytic box vs the bare
  board (IoU, each side of the box sub-pixel), and the photo thumb's own outline vs the bare board; fails below IoU
  0.995 or beyond 0.25 px; also: every file, sizes (<= 1200 / 480; thumb_photo = thumb = shot_frames), a transparent
  background, nothing at the frame's edge (the board and the parts over it in frame; the sides where a part runs off
  on purpose, `_shots.json` / board.json `shot_frames.cut`, are left out: Nano's plug), the board's default look (blue
  boards `L2-PB-`, green `L2-PG-`), and (`site_shots.py --check`) the angled image against KiCad's (section 37). All nine boards (GPU frames): IoU camera 0.99978-0.99999, IoU photo 0.99980-1.00000, box edges
  camera <= 0.046 px, photo <= 0.114 px (thumb px); at the 2400 px frame the analytic box vs the drawn silhouette
  <= 0.123 px. (KiCad's thumb: IoU 0.998-0.9999, edges <= 0.12 px.)
- **Where they are made**: in pages.yml's **web** job, between `npm run glb` and `npm run build`: it already has Node,
  the app, the compressed GLBs the site serves and Playwright's Chromium (WebGL: SwiftShader on the runner); KiCad's
  container (the data job) has no Node or browser, and adding them there would lengthen the longest job. The web job
  also sets up Python 3.13 + requirements.txt (Pillow's AVIF encoder: Chromium cannot encode AVIF). `attach` now needs
  `web` and zips its `site-data-final` artifact (the data as served: the shots, the index / board.json using them, the
  compressed GLBs); `deploy` needs `[web, attach]` as before. `tools/site_shots.py` reads and writes the data folder
  only (no KiCad, no output tree, no repository board files), so a manual run with `site_ref` works: the web job checks
  out `site_ref` whole; the data job needs no new file (site_data.py does not import site_shots.py).
- **One command, locally and in CI**: `npm run shots` in `site/` (`site/scripts/shots.mjs`): its own Vite dev server
  (a free port, its own cache folder `node_modules/.vite-shots`, no file watching: the owner's dev server is not
  touched) over the data folder (`public/data` in CI, else `work/site/data`; `--data DIR`), every board's
  `#/b/<B>/3d?shot=1` in a fresh browser context, waits for the viewer's ready hooks (never a fixed wait), five frames
  per board via `__m3d.shot()` (top, bottom, iso, top_bare, iso_bare; PNG; `--long N`, default 2400) into
  `work/site/shots/frames/<B>/` (git-ignored), then
  `python tools/site_shots.py --data DIR --frames FRAMES --check` (PYTHON, else the project's .venv, else python3).
  Browser: PW_CHANNEL (Windows default: the installed Edge), else Playwright's Chromium; `PW_SWIFTSHADER=1` draws in
  software as the runner does. `--frames-only` skips the Python half; `--boards A,B` some boards.
- **Shot mode** (`#/b/<B>/3d?shot=1`): the default look whatever the URL or the device keeps, the 3D render surface,
  parts on, the 4096 class maps, no phone gate, no `cam` written, the toolbar / notes / axis legend hidden.
  `__m3d.shot({view, long, bare})` draws ONE frame with its own camera into the canvas's drawing buffer (pixel ratio
  1), the looks' camera-following lights and environment on that camera, reads it (`toDataURL`), and gives the view
  back as it was (size, lights, animation loop). No animation or timer is involved: SwiftShader gives the same frame on
  every run (bit-identical twice); GPU vs SwiftShader on all nine boards: the same frame sizes and board boxes, alpha
  IoU >= 0.998, mean |colour difference| <= 0.35 levels where both are opaque, <= 0.9 % of pixels over 16 levels
  (anti-aliased edges).
- **Time**: GPU (RTX 3080): nine boards 52 s (frames 37 s, Python 15 s). SwiftShader here (i5-12400F, 12 threads):
  ~9-13 s a board (load 4-5 s; a 2400 px frame 1-2.5 s; one draw per frame: two cost double and gave the same
  pixels). Linux in `mcr.microsoft.com/playwright:v1.66.0-noble` with `--cpus 4` (Playwright's Chromium, SwiftShader,
  as the runner): nine boards 345 s (frames 327 s incl. ~25 s start-up, 28-40 s a board; Python 18 s), memory peak
  3.9 GB, the same images (IoU camera 0.99978-0.99999, photo 0.99980-1.00000, edges <= 0.088 / 0.114 px).
  GitHub's runner (4 vCPU, slower cores): ~6-9 min for `npm run shots`; with Python's setup (~1 min), the final data's
  upload (~1-2 min) and `attach` now after `web` (~2-3 min) a pages run takes ~10-15 min longer.
- **Sizes**: the home page's first load about -40 kB: its images (nine thumbs + nine photos) 353 -> 313 kB (-11 %),
  index.json +39 B gzip, the shell's JS + CSS +0.08 kB gzip (73.28 -> 73.31, 4.29 -> 4.35 kB); the 3D chunk +1.3 kB
  gzip (the shot mode); the Overview's three images per board 101-173 kB (KiCad's 119-192 kB); render3d/ in all
  1.43 MB (render/ 1.64 MB).
- **Redo locally** (after `site_data.py` and `npm run glb`): `cd site && npm run shots` (PW_CHANNEL=msedge on Windows by
  default; ~1 min on a GPU); then `npm run build` for the preview. The dev server shows them at once (index.json /
  board.json are patched). A later `site_data.py` run keeps them (board_json reads `render3d/`); after a GLB or skin
  change run `npm run shots` again. Contact sheets for review: `work/site/shots/contact_{dark,light}.png` (top / bottom
  / angled / home tile / tile + photo at 50 %), `compare_{dark,light}.png` (KiCad vs 3D render).
- **Tests** (`site/tests/shots.spec.ts`, desktop + phone): the Overview's default (3D render: sources, captions, alt
  texts, transparent corners, nothing on the border but where Nano's plug runs off: section 37), the toggle (`render=kicad`, aria-pressed, reload, back, the link,
  back to the 3D render), both themes (the backdrop under the transparent corner, dark / light), all nine boards'
  three images, data without shots (KiCad's, no toggle), the home tiles (3D kind, alt text, size = `thumb_size`, the
  board in frame and filling it: section 37), the shot mode (the default look despite a kept and a linked look; a frame of the asked size with
  transparent corners and the board box inside; the view restored, no `cam`). smoke.spec.ts's hover test checks the
  photo on the new render's board on all nine boards (same screen box, alpha box = `thumb_board_px` within 1 px, the
  photo's board on the render's solid pixels > 0.97). Results (desktop + phone projects; each skips the other's
  tests): Windows (Edge, GPU) 124 passed / 28 skipped; `CI=1` 124 / 28, nothing flaky; `PW_SWIFTSHADER=1 --grep 3D`
  37 / 19 (software WebGL runs take CI's time limits since this work: the nine-board looks test needs ~90 s there);
  Linux (section 36's container) 122 passed, 2 timed out (section 36).
- **CI container** (pages.yml's data job in `kicad/kicad:10.0.8-full`, `--memory 8g --memory-swap 8g --cpus 4`, a
  clone of the commit, `tools/ci_setup.sh`, `PCB_OUTPUT_ROOT` = the output tree): Nano_PCB5070_REV_8,
  S304_Nano_27FPS, Compact_Pro_PN_714_REV_D with `--jobs 3 --check`: exit 0, 0 problems, 1479 s, cgroup
  memory.peak at the 8 GiB limit (page cache included; no OOM); the tiles stay KiCad's there (no shots in the data
  job, as designed). The web job's commands on that data (Windows, SwiftShader): `npm run glb` 46 s, `npm run shots`
  47 s, 0 problems, the same alignment.

## 36. The v1.2.0 Pages run's two CI-only failures (fixed)

The v1.2.0 pages run failed in `web` (110 passed, 2 failed twice, only on GitHub's Linux Chromium; deploy skipped, the
live site stayed v1.1.0's). Reproduced in `mcr.microsoft.com/playwright:v1.66.0-noble` (Ubuntu 24.04, Playwright
1.66.0; the owner allowed this one image): both pass with the image's own fonts and both fail once `fonts-dejavu-core`
is there, as on GitHub's runner, where DejaVu Sans is fontconfig's sans-serif and so the site's `system-ui`. DejaVu
Sans is much wider than Windows' Segoe UI; Verdana on Windows gives the same numbers.
- **"3D: the axis legend ... clicking Z looks straight down"** (desktop): the failing click was the third one (Z- with
  the Customise drawer open). Mosaic's board line wraps with the wider font, so the view (`100vh - 260px`, a guess at
  the head above it) began at 294 px instead of 241 and ended at 934 px in the 900 px window; the legend's Z- ball lay
  at y 912, outside the window, so the click hit nothing and the camera stayed level (-0). A real layout fault (the
  legend and the full-screen button partly below the fold; the layer stack's view ended at 911 px even with Segoe UI).
  Fix (`site/src/components/fitView.ts`, Model3D and Stack3D): on desktop the view's height is `100vh -
  var(--m3d-top)`, `--m3d-top` = max(260 px, the view's own top + 19 px), followed on every layout change; where the
  head fits nothing changes (19 px = today's gap at 1440 x 900); phones keep `100vh - 260px` (the page scrolls there).
- **"3D on phones: the board stays in view above the Customise sheet"** (390 x 844): the 3D tab's two mode buttons
  ("the board with its parts" | "its layers, pulled apart", `white-space: nowrap`) ended at 397.7 px, so the page was
  398 px wide and Chrome's mobile emulation zoomed out (innerHeight 862 = the run's 861.84). A real sideways overflow
  on a phone with a wide font. Fix: `.tab-mode button { white-space: normal; min-width: 0 }` (the labels wrap). With
  DejaVu at 390 and 360 px every other page fits already (home, Overview, Layers, Boardview, Schematic, Downloads,
  pair, About).
- **Tests**: "3D on desktop: the view ends inside the window, also when a wide font wraps the head" and "3D on phones:
  the mode buttons fit a wide font" (a style with Verdana / DejaVu Sans): both fail on the old build on Windows and
  pass now; the two original tests pass in the Linux container with DejaVu.
- **pages.yml**: the web job uploads `site/test-results/` as `smoke-test-results` when the smoke tests fail; in CI
  `site/playwright.config.ts` takes a screenshot at a failure and a trace of the retry (`on-first-retry`: nothing is
  recorded on a passing first try), next to Playwright's own `error-context.md`.
- **Proof on Linux** (the container: `--cpuset-cpus 0-3`, i.e. 4 CPUs as the runner, DejaVu Sans, `CI=1`): both
  failing tests pass, the two new tests and `shots.spec.ts` pass, `npm run shots` makes the nine boards' images in
  345 s with 0 problems. The full suite: 122 passed, 28 skipped, 2 failed in 34 min: "3D looks: every board of a
  family has the SAME default colours" (nine 3D loads) and "3D lighting: the parts are lit the same from every side"
  (eight views, each with and without the parts) took over 180 s twice (v1.2.0's GitHub run passed them, although
  that runner is ~1.1x slower than this container: site review 7 measured it, section 44); both are `test.slow()` now (540 s in CI). Not a slowdown of this work: in the same
  container the 3D tab's load + the Customise drawer per board took the same on the site before it (0cc68d1) and
  after (4.1-5.7 s + 7-12 s a board, nine boards, alternating runs); the container's timings swing up to 5x with the
  host's load (one "old" pass took 19-24 s a load). A container started with
  `--cpus 4` but 12 visible CPUs is no proxy: SwiftShader then runs 12 threads on 4 CPUs of quota, ~3x slower (the
  drag tests timed out there); pin the CPUs instead.

## 37. KiCad's camera for the angled image, the "Field of view" and "Parts gloss" sliders (the owner, 2026-12-14)

The owner compared the Overview's angled image with KiCad's (Nano_PCB5070_REV_8, S304_Nano_27FPS): KiCad's has the
better proportions, ours looked from lower down with a strong wide angle. Then: "i would like a fov slider in settings
of 3d tab", "default fov ... on 3d tab should be 45", "also i would like a parts gloss slider on the 3d render",
"parts gloss should be 0.6 by default", and "crop nano to the board only".

- **KiCad's camera, measured** (`work/site/angled/measure/`: `kicad_bare.py`, `measure.py`, results): kicad-cli 10.0.8
  renders of the BARE boards (every model hidden, as step_render's bare render) from scratch copies, with the iso job's
  own arguments (`--side top --rotate -40,0,30 --zoom 0.8`, 1600 x 1200), also with `--perspective`, and sign checks
  (`--rotate 0,0,30` turns the board counter-clockwise on screen; `-40,0,0` brings the board's front edge, KiCad +y,
  nearer with the top face up). The board outline (geometry.json, extruded by its thickness) projected with candidate
  cameras and fitted to KiCad's silhouette by a SIMILARITY only (one scale + a shift; no rotation, shear or aspect):
  * view = Rx(ax) Ry(ay) Rz(az) on KiCad's 3D frame (X = x, Y = -y, Z out of the top face; 3d-viewer camera.cpp: the
    board turned about its normal first, then tilted about the screen's x), orthographic: IoU 0.9991 / 0.9987 / 0.9971
    (S304_Nano_27FPS / Nano / Compact_Pro), mean boundary 0.14-0.28 px of KiCad's frame; the other order (Rz Rx): IoU
    0.81-0.87, 21-26 px; z sign flipped: 0.28-0.74. A free fit of the three angles and the perspective (1 / distance)
    lands at (-40.15, 0.01, 29.94) / (-39.86, 0.02, 30.04) / (-40.12, -0.05, 29.94) degrees and 1 / distance 0.0003 /
    0 / 0.0006 per mm: orthographic. KiCad's `--perspective` render needs 0.016-0.033 per mm (a 30-60 mm camera), and
    the plain orthographic camera fits it only at IoU 0.89-0.93: site_data's renders (no `--perspective`) are
    orthographic; the "~1.2x near / far" the owner saw is not in KiCad's image (it was ours).
  * In the viewer's world (X = KiCad x, Y up, Z = KiCad y) that camera looks from (-sin 30 sin 40, cos 40, cos 30
    sin 40) = (-0.321, 0.766, 0.557), up = the board's normal: the direction the angled shot already had; what was
    wrong was the projection (the 3D tab's 35 degree perspective at its fit distance).
- **The angled image now**: `__m3d.shot({view: "iso"})` draws with that direction and an ORTHOGRAPHIC camera (whatever
  the 3D tab's field of view; `fov` asks for a perspective, for measurements: `npm run shots -- --iso-fov 35 --frames
  DIR --frames-only` draws the old angled frames). Agreement with KiCad, all nine boards (frames at 2400 px):
  * bare angled frame vs KiCad's bare render (image to image, similarity fit): IoU 0.9972-0.9990, mean boundary
    0.12-0.34 px, max <= 1.9 px of KiCad's frame; the old angled shot: IoU 0.912-0.957, 5.6-18.4 px, up to 49 px;
  * with the parts vs KiCad's published `render/iso.avif` (alpha >= 0.85: KiCad's floor shadow reaches ~0.8): IoU
    0.9963-0.9988, mean boundary 0.15-0.33 px, p99 <= 1.5 px; the old one 0.909-0.954, 7.3-16.4 px. The parts stand
    up on both, so the tilt's sign is KiCad's too (a bare silhouette cannot tell +40 from -40).
  * The check (`tools/site_shots.py --check`, every run of `npm run shots`; computed from the published files, ~2-3 s
    a board, and stored in `_shots.json` `angled`): (a) `render3d/iso.avif` vs `render/iso.avif`, (b) the bare angled frame's
    alpha (`render3d/_iso_bare.png`, not published) vs the outline projected with KiCad's camera; each IoU >= 0.99 and
    mean boundary <= 1 px (ANGLED_IOU_MIN, ANGLED_BD_MAX; the old shot fails both by far). Now: (a) IoU 0.9963-0.9984,
    mean 0.17-0.32 px; (b) IoU 0.9968-0.9990, mean 0.16-0.38 px (the fits restart the simplex twice from its best
    point: one run stopped a pixel off once, on S206_8FPS's Linux frame: 0.9954 / 0.85 px, then 0.9985 / 0.25 px).
    Contact sheets (KiCad | before | after, both backdrops): `work/site/angled/contact_angled_{dark,light}.png`.
- **Framed by the board** (all shots, all boards; the owner: "crop nano to the board only"): the frame's extents are
  every visible vertex with its x / z clamped into the board body's box (the outline's box; the height kept), so the
  parts over the board are in frame (in the angled view: up to their tops) and a part past the outline runs off the
  edge; the whole model's extents give the sides cut (`cut` in frames.json, `_shots.json`, board.json
  `shot_frames.cut`). site_shots.py crops to the alpha + 1 % within the board's extents + 1 % (`fit_px`); the
  "nothing at the frame's edge" and "transparent corners" checks skip the cut sides. On the other eight boards no part
  reaches past the outline: their frames keep their sizes, the board boxes move <= 0.11 px (S206_32FPS, S304_9FPS
  bit-identical), mean pixel difference <= 0.14 levels. Nano: frames 1202 x 2400 -> 1629 x 2400, the board 70.8 % ->
  97.9 % of the home tile's height; the plug is cut at the bottom (top, bottom, tile) / bottom right (angled). The
  home photo's alignment is unchanged (IoU camera 0.99985-0.99999, photo 0.99986-1.00000, box edges <= 0.055 / 0.114
  px).
- **"Field of view"** (Customise, under "Parts gloss"): 0-70 degrees in steps of 5, shown as "orthographic" at 0 and
  "45°" etc.; DEFAULT 45 degrees (the owner's choice; the 3D tab had a fixed 35 before), "Orthographic camera (as
  KiCad's renders)" in Start from. Look token `fv<deg>`, written only when not 45 (`fv0` = orthographic); old links
  and kept looks without it get 45; it travels in `look=`, "apply to every board" and copy link like the other
  numbers. How: the controls keep turning a REFERENCE perspective camera (fov 35): `cam` links (position, target, up),
  the fit, the view buttons, the axis legend, the zoom limits and the pan keep their meaning at every field of view.
  The picture is drawn by a camera that follows it every frame (Model3D `drawCam`), looking the same way:
  orthographic with the reference's picture height at the target, or a perspective at the look's angle, placed so the
  plane through the board's centre has the orthographic picture's scale / k and the centre its place on screen
  (scaled about the board's centre, not the target: a pan or an old link may put the target elsewhere, and a turn
  would then move the board). k is ONE number per field of view (per board and view shape), never a function of the
  view direction, so turning never changes the scale: k = the geometric mean of the k that keeps the board's top face
  at its orthographic on-screen area in the top view and in the opening angled view (with k = 1, a plain dolly zoom,
  a tilted board's near half grows more than its far half shrinks: +9 % at 70 degrees in the angled view; the top
  view +2.7 %, its top face nearer than the centre). Measured (Compact_Pro, the board outline's box on its top face,
  sqrt of its on-screen area, against orthographic): top view +0.14 / -0.12 / -0.48 / -0.72 / -2.23 % at 15 / 35 /
  45 / 50 / 70 degrees, angled view -0.10 / +0.23 / +0.65 / +0.93 / +2.88 %; the board's centre stays put.
  **The owner's bug** ("when i rotate the 3d view and view is at the side of pcb ... pcb is becoming smaller"): the
  first version matched k to EACH view direction (the board box's area at that orientation); near an edge-on view
  that area is a thin strip and perspective widens it most, so k jumped up and the board shrank, then grew back
  (measured on that build: the board's x span through the front edge-on view varied by 4.9 % at 45 degrees; 0 % in
  orthographic). It came with this section's change (the 3D tab had a fixed 35 degree camera and no k before).
  Now 0.000 % at 0 / 45 / 70 degrees (test below). Near / far follow the model (the depth
  buffer's precision where the model is). Picking, the screen positions (tests), full screen and the phone sheet's
  view offset use the drawing camera; a pan moves the target's plane with the pointer (its scale 1 / k).
- **"Parts gloss"** (next to "Parts lightness"): 0-3 in steps of 0.05; each part's roughness r (the plastic bodies,
  the metal pins, the coil's copper, the gold contacts: all together) is drawn as r ^ gloss: 1.00 = the parts as
  loaded (the GLB fix-up and the looks: plastic 0.5 / 0.42, metal 0.32, coil 0.42, gold 0.35), 0 = all fully rough
  (matte), 3 = r^3 (0.03-0.13: clear, sharp reflections). DEFAULT 0.60 (the owner's choice: r^0.6, a little more
  matte than as loaded), every board, the Overview / home images too (made again). Look token `pg<x.xx>`, written only
  when not 0.60 (`pg1.00` = the parts as loaded); old links without it get 0.60. The board faces and the board's side
  are not touched (their own materials). The hint (hover): "How shiny the parts are: their plastic bodies, metal pins
  and the coil together (0 = fully matte, 1 = as the models come, higher = glossier)". On S304_Nano_27FPS's angled
  view the parts' pixels move by 7.1 (1.00), 17.9 (3.00), 6.5 (0.00) levels on average against the default; the
  board's pixels not at all.
- The default look's code is unchanged (`L2-PB-E0-s1.00-c0.00-g0.30-w4.0-pl1.60` / `L2-PG-...`: neither token is
  written at its default); what it draws changed twice by the owner's choices: a 45 degree perspective with the
  dolly instead of the fixed 35 degrees, parts at gloss 0.60. The 3D tab's "angled" button keeps its own direction
  ((0.5, 0.62, 0.75), not KiCad's: the owner has not decided that).
- The drawer's value column is 6.4em (was 4.6em) so "orthographic" fits; with a wider monospace font (DejaVu Sans
  Mono on Linux) it breaks at a soft hyphen ("ortho-graphic") instead of running out of its box.
- **Tests** (`site/tests/camera.spec.ts`, new): the tokens round-trip (both written, clamped, the defaults dropped,
  `fv0`, `pg1.00`, short links); the drawer's two sliders (next to Parts lightness, values and hints, the keyboard,
  the value fits its box), Start from (default, orthographic), apply to every board, reset; the board's size on
  screen within 3 % from orthographic to 70 degrees (top and angled) and its centre within 2 px; at 0 and 65 degrees:
  a `cam` link (its target off the board's centre), the drawing camera looking the same way, a straight drag keeping
  the board's centre on a line (< 3 px), the top button, picking a part, the axis legend, wheel zoom to both limits,
  full screen; the phone sheet at 65 degrees; turning through an edge-on view (a drag from 20 degrees above the
  front edge to 30 below in 2.6 degree steps at 0 / 45 / 70 degrees: the board's x span on its middle plane within
  1 %; the axis legend's right and front views at the top view's scale within 1 %); the parts gloss (default =
  r^0.6, `pg0.60` = the same pixels, 1.00 / 3.00 / 0.00 change the parts' pixels and not one of the board's); the
  angled shot = KiCad's direction, orthographic, Nano cut at the bottom. Changed (the framing): `shots.spec.ts`'s Overview, nine-board and
  home-tile tests (the cut sides from board.json; Nano's plug runs off the bottom; the board fills >= 93 % of the
  tile both ways) and the shot-mode test (the angled frame orthographic; Nano's board fills the top frame).
  Five camera tests are `test.slow()` (minutes in software WebGL on 4 CPUs).
- **Results** (the final code): Windows (Edge, GPU) 153 passed, 37 skipped (2.3 min); `CI=1` 153 / 37, nothing
  flaky (6.2 min) (the totals include the Boardview tests added beside this work); `PW_SWIFTSHADER=1 --grep 3D`
  46 passed, 26 skipped, 0 failed (12.6 min). Linux (section 36's image `mcr.microsoft.com/playwright:v1.66.0-noble`, DejaVu Sans, `--cpuset-cpus 0-3`,
  8 GB): `npm run shots` 274 s (frames 244 s incl. the new iso_bare frame, Python 29 s; section 35's run: 345 s / 18
  s), memory peak 2.5 GB, 0 problems, the angled check (a) IoU 0.9963-0.9984, (b) 0.9966-0.9989 (mean 0.17-0.39
  px); `CI=1 --grep "3D|overview|home"` 55 passed, 27 skipped, 0 failed (24.8 min; camera.spec.ts 9.0 min of it).
  UI screenshots: `work/site/angled/ui/` (sheet_fov*.png, sheet_gloss_zoom.png, drawer_*.png); the measurements and
  logs: `work/site/angled/` (PROGRESS.md, measure/, linux/).

## 38. React Boardview (the owner, 2026-12-14)

The owner: "i want react boardview, no downloadable boardview html, only raw boardview file to be viewed by a common
viewer".

- **The tab** (`site/src/components/Boardview.tsx` + `Boardview.css`, lazy: its code (25.3 kB, 9.1 kB gzip; CSS
  1.4 / 0.6 kB) and its data load only when the tab opens; the first load is unchanged). No iframe, no page of its
  own: the Layers grid (`.lv .lvb`): a left panel "View" (search, side, vias / other side / labels, orientation:
  rotate 90, flips, free rotation, zoom, fit, reset; the colour key; the raw files), the view, a right panel "Info"
  (nothing selected: the board, how to use it, its counts; a part; a net; a search's list / "not found").
  Collapsible panels (kinds `boardview-left`, `boardview-right`: the old page's key, so its stored state carries
  over), full screen with drawers (F, `Fullscreen.tsx`), the phone layout (view first, Info under it, View below),
  the site's theme on the panels; the stage stays dark in both themes with the old page's board colours.
- **Drawn** on one 2D canvas (the largest board: Compact_Pro 74 parts / 317 pads / 137 vias; one Path2D per pad
  and body, built once; pan / zoom only redraw, no React render), through `src/viewxf.ts` (side, rotation, flips;
  every hit test through its inverse; pads hit with isPointInPath on the same paths).
- **Every feature of the old page**: top / bottom (the bottom seen from below, mirrored), the real pad shapes
  (round / oval / rect / roundrect / custom / chamfered), part bodies (Fab, else courtyard), vias (through on both
  sides, a blind one on its side), through-hole drills; the other side faint (switch), vias (switch), labels
  (switch: part refs by zoom, pin numbers once a pad is 16 px); click a pad or via -> its net on both sides (the
  other side's pads as dashed rings, also with "other side" off), "clicked: pad REF.PIN"; a pad with no net -> its
  part; click a part -> value, order code, replacement, description, footprint, side, pins with their nets; search
  (Enter: a ref -> the part, zoomed to it on its side; a net exactly, else the nets holding the text: one -> it,
  several -> a list); hover tooltip; rotate 90 / flips / slider / reset; fit; the colour key; keys Space (side),
  0 (fit), r / R, h / v, F (full screen), Esc (clear; in full screen it leaves only).
  Added: pin names from parts.json (when loaded), MPN / value search, + / -, arrows, / (search), double click
  zooms, pinch zoom and one-finger pan, a "⇄ bottom / top" button on the view (phones), "zoom to it", links to the
  part / net in Layers, 3D, the schematic and the datasheet.
- **URL** (section 9): `side`, `rot`, `fh`, `fv` (as before: the old tab's links open the same view), `net`, `part`,
  `pin` (a clicked pad = all three), `z` / `cx` / `cy` in Layers' frame (board-frame mm: the Layers and Boardview
  tab links keep side, orientation, selection and camera), `vias=0`, `other=0`, `labels=0`. `side=B` / `side=T`
  (the old page's own hash values) are read and rewritten as `bottom` / nothing. A link with a part and no camera
  zooms to the part when the tab opens (on its side unless the link names one); a net / part not on the board says
  so. Selections push history entries; the camera replaces the entry (350 ms after the move).
- **Data** (`tools/site_boardview.py`, step `boardview` of `site_data.py`; `site_data.py` has only the hooks):
  `boards/<B>/boardview/boardview.json` from `tools/boardview.py`'s own `load()` (the model the `.brd` is written
  from) + copies of `<B>.brd` and `<B>.d356` (Downloads, and the View panel's "Files"). Format `boardview/1`: KiCad
  mm (y down); `pads` [part, num, x, y, side, shape, w, h, angle, rratio, poly, net, tht], `vias` [x, y, d, drill,
  net, side], `parts` {ref, side, tht, value, mpn, mfr, rmpn, rmfr, desc, fp, dnp, body, bb}, `nets`, `loops`,
  `origin_brd_mm` (the .brd's origin), `counts`. Sizes: 16.7-50.4 kB (3.9-10.4 kB gzip) per board (the old pages
  were 46-79 kB). board.json `files`: `boardview_json`, `boardview_brd`, `boardview_d356` (no `boardview_html`).
  `--check`: the `.brd` copy read back by OpenBoardView's rules and byte-equal to the board folder's; every part of
  the .brd in the JSON in the same order and side, each part's pins with the .brd's nets at the .brd's positions
  (within 1 mil through `origin_brd_mm`), the same pad nets, the counts equal (nine boards: 0 problems, worst
  0.63-0.7 mil).
- **No HTML any more**: `tools/boardview.py` writes the `.brd` (and with `--check` the `.d356`) only and removes a
  `<B>_boardview.html` of earlier runs; `tools/boardview_page.html` is gone (ci_checks.py LINK_ALLOW names it, as
  the sections above do); `publish_export.py`: boardview = `.brd` + `.d356` (an `.html` is no published kind);
  pages.yml copies `site_boardview.py` + `boardview.py` from `site_ref` instead of the page template; the Downloads
  tab lists `<B>.brd` ("opens in OpenBoardView, FlexBV and other boardview viewers") and `<B>.d356`.
- **Tests**: `site/tests/boardview.spec.ts` (13 tests x desktop / phone): no page scroll on opening or clicking, a
  pad's net on both sides (canvas pixels in the net's colour on each side), a part's pins, search, URL state / old
  links / the camera on reload / shared with Layers / back, keys and hover, theme, full screen (API and fallback),
  panels, phones (tap, pinch, pan), all nine boards without console errors, the lazy load, the raw files in
  Downloads. smoke.spec.ts: the four iframe tests went (their content is in the new file), the 1920 px layout and
  the theme tests adapted.

## 39. S304_Nano_27FPS turned in the site's views (the owner, 2026-12-14)

The owner: turn S304_Nano_27FPS 90 degrees counter-clockwise, seen from its top (the coil side), so it matches the
other four sensor boards (the coil on the left, the sensor to its right; their render3d top images); "Coil side" (its
bottom then shows the connector at the top instead of the left: accepted) and "Site views only": the KiCad files, the
fab outputs and the Boardview tab stay as drawn.

- **The setting**: `site/content/boards.yaml` `turn` (degrees counter-clockwise seen from the top, a multiple of 90,
  default 0): S304_Nano_27FPS 90, the others none. `site_data.py` (`board_turn`) writes it into board.json and
  index.json (`turn`; older data: none = 0). Nothing in `pcb/` changes.
- **Where it applies**: the Overview's images (`render3d/` top / bottom / angled) and the home tile with its photo(s);
  the Overview's "KiCad render" images (`render/`); the 3D tab's opening view and its top / bottom / angled buttons
  (and the axis legend's top / bottom balls); the Layers tab's default orientation (photos, X-rays and drawing
  together, the phase-A fallback viewer too); the layer stack (3D "its layers, pulled apart": its opening view and
  legend); the pair page's board (BoardMini). Not: the Boardview tab (as drawn, the owner's choice), the KiCad files,
  the fab outputs.
- **The 2D rule (links)**: `rot`, `fh`, `fv` are ABSOLUTE, relative to the board as drawn in KiCad, as every link made
  before meant them. A link with NONE of the three opens the board's default orientation: the top view at `rot = 360 -
  turn` (S304_Nano_27FPS: 270, i.e. 90 counter-clockwise), the bottom view at `rot = turn` (90: the same physical turn
  seen from below goes the other way, so the bottom view is the top view mirrored left-right on screen, as the 3D
  tab's bottom view). A link with any of them is taken as it stands (a missing `rot` = 0): an old `rot=90` link shows
  what it showed, an old `fh=1` link the drawing flipped (rot 0), not the turn. The app writes `rot` whenever the view
  is not the board's default, `rot=0` included (on a turned board 0 is not the default), and always with a flip (a
  flip on S304_Nano_27FPS's default writes `rot=270&fh=1`); back at the default it writes nothing. "reset" = the
  board's default; the info line says "turned 90° as the site shows this board" at the default, "rotated N°" / "as
  drawn in KiCad" otherwise (`src/viewxf.ts`: `defaultRot`, `orientOf(query, turn)`, `orientQuery`, `orientActions`,
  `orientNote`). Old links without orientation open the new default (sensibly turned); `side=bottom` gets the bottom
  default. The Layers <-> Boardview tab links keep `rot` / `fh` / `fv` (absolute), so a Layers view at the default (no
  `rot`) opens the Boardview as drawn.
- **The 3D rule**: the camera RIG turns about the board's normal (`turn.ts` `turnQuat`: the top view's "up" -Z becomes
  +X, KiCad's x), the model does not move. So `cam` (position, target, up in KiCad's frame) stays absolute: a `cam`
  link made before shows exactly the board as then (unturned); without `cam` the opening view is the angled view
  turned; the top / bottom / angled buttons, the legend's top / bottom balls (the side balls look with the board's
  normal up, unchanged) and the dolly's k (its top and opening views) use the turned directions. The layer stack's
  opening direction is turned the same way.
- **The shots** (`npm run shots`): `__m3d.shot()` uses the turned cameras (top / bottom "up", the angled direction =
  KiCad's angled camera turned with the board) and reports `turn` in frames.json; `site_shots.py` refuses frames whose
  turn is not board.json's; the photos go into the turned images exactly (`site_data.thumb_photo`: made in the top view,
  then `orient_img` = PIL's quarter turns; `unorient_box` maps the board box back), the outline checks the same way
  (`outline_oriented`); the angled check projects the outline with Rz(30 + turn).
- **KiCad's renders** (`site_data.py` step render, `render_rotate`): top `--rotate 0,0,turn`, bottom
  `--rotate 0,0,turn`, angled `--rotate -40,0,30+turn`. Checked on the images (S304_Nano_27FPS, against the renders
  before, turned by np.rot90): top = before turned counter-clockwise (mean |RGB difference| 0.80 levels; clockwise
  38.9), bottom = before turned CLOCKWISE (1.77; counter-clockwise 36.8): with `--side bottom` the same `--rotate`
  turns the picture the other way on screen (the camera looks from below), which is the physical turn seen from
  below; the first try (`-turn` for the bottom) turned it counter-clockwise and was wrong. `_render.json` records
  `turn`; `--check` fails when it is not boards.yaml's.
- **Result**: S304_Nano_27FPS's 3D images 1200 x 1063 (before 1063 x 1200), as the other sensor boards' 1200 x
  1061-1069; the coil on the left, the sensor to its right on the top images and the tile; the bottom image has the
  connector (P3) at the top. Its angled image against KiCad's turned angled render: IoU 0.99797, mean boundary 0.220
  px (camera check: 0.99853 / 0.237 px), within the other boards' 0.9963-0.9983. Home photo alignment unchanged
  (S304_Nano_27FPS: IoU camera 0.99987, photo 0.99984, box edges 0.055 / 0.043 px). Contact sheets:
  `work/site/nano_turn/sensors_turned_{dark,light}.png` (the five sensor boards: 3D top / bottom / angled, the tile,
  KiCad top / bottom; S304_Nano_27FPS before for comparison).
- **Tests** (`site/tests/turn.spec.ts`): the data (`turn` 90 / 0); the Overview's 3D and KiCad images and the tile turned
  (the board box's aspect = h / w on S304_Nano_27FPS, w / h on the other sensor boards); Layers opens turned (rot 270,
  the board's top-right corner at the screen's top left), the bottom view (rot 90) = the top view mirrored left-right
  (three board points, < 1 px), other boards as drawn; links keep their meaning (`rot=90`, `fh=1`, `rot=0`), the
  buttons write `rot=0` / nothing / `rot=270&fh=1` as above, reset; the Boardview as drawn; 3D: the opening direction,
  the legend's top ball and the top / bottom buttons with up = +X (the board's right edge at the top), a `cam` link
  as linked, another board unturned; the layer stack's opening direction; the pair page's board at rot 90 on its
  connector side. Changed: `layers_photos.spec.ts`'s caption-strip test links `rot=0` (its boxes are upright).

## 40. The home tiles' four hover zones (the owner, 2026-12-14)

The owner: "split image into 4 hover sections (invisible) top right and left of image is our render front and back,
bottom right and left of image is real images front and back"; left = front, right = back.

- **The zones** (`site/src/pages/Home.tsx`, `styles.css .thumb .zone`): four invisible quarters of the tile's picture:
  top left = our render of the front (the top face, as before), top right = our render of the back (the bottom face
  seen from below, mirrored as the Overview's bottom image), bottom left = the photo of the front, bottom right = the
  photo of the back. No hover = the front render; pointing at the tile's text = the front render; keyboard focus = the
  front render (no change on focus any more). Only a mouse or a pen switches (`pointerType`); touch screens keep a
  tap = open the board. The same 200 ms crossfade (the image arriving ease-out, the leaving one ease-in; instant with
  reduced motion); a zone's image shows once loaded (until then the front stays: never an empty tile). One alt text
  per tile (the front render's); the other images and the zones are `aria-hidden`. The intro line says how to use it.
- **The images** (`tools/site_shots.py`, one more frame `bottom_bare` per board in `shots.mjs`):
  `render3d/thumb_bottom.avif` = the bottom frame resampled (one Lanczos from the 2x frame over a sub-pixel source box,
  `back_source_box`) so that its analytic board box lands on the FRONT thumb's board box in the front thumb's size:
  the board stays in place, only its look changes; `render3d/thumb_photo_bottom.avif` = the bottom photo resampled
  into that box (`site_data.thumb_photo(face="B")`), mirrored to "seen from below" like the render, its alpha the
  outline (mirrored); `_bare_thumb_bottom.png` (not published) = the bare bottom board in the same pixels: the check's
  reference. index.json: `thumb_bottom`, `photo_thumb_bottom` (the frame: `thumb_size`, `thumb_board_px`, shared);
  board.json `shots` the two new keys. Data without them (older data, KiCad's fallback tile): the right zones show
  the front render.
- **The back photo per board**: the bottom face's outer photo, by the front's rule (the photo holding the face's mask
  layer): `B.Mask` on all nine boards (the front: `F.Mask` on the four camera boards, `F.Cu+F.Mask` on the five sensor
  boards), stored in top view like every photo and mirrored for the tile.
- **The checks** (`site_data.check_shots`, every `npm run shots` and `site_data.py --check`): all four tile images the
  same size (= `shot_frames.thumb`), the back render's corners transparent, and for the back pair as for the front:
  the bare bottom board against the outline seen from below at the FRONT's board box (IoU, each side of the box:
  "the board stays in place") and against the back photo's own outline; limits as section 35 (IoU >= 0.995, <= 0.25
  px). All nine boards: IoU camera 0.99983-0.99999, IoU photo 0.99984-1.00000, box edges camera <= 0.055 px, photo <=
  0.122 px (the front: 0.99985-0.99999 / 0.99984-1.00000, <= 0.055 / 0.114 px). Contact sheets of the four states:
  `work/site/nano_turn/tiles_four_states_{dark,light}.png`.
- **Loading** (the first load small): the page fetches the nine front renders only; a tile's three other images load
  on its first pointer enter (mouse / pen), and every tile's when the page is idle after its load and after the front
  renders (`requestIdleCallback`, at most 4 s for the fronts), on devices that can hover only (none on touch screens).
  Measured (the preview build, Edge, raw bytes; `work/site/nano_turn/home_load_{before,after}.json`): before 25
  requests, 592.8 kB (images 331.5 kB: front renders 114.5 + photos 217.0); now the first load 16 requests, 378.4 kB
  (-214.3 kB, -36 %; images 114.8 kB: the front renders), JS +1.3 kB raw (index chunk 74.8 kB gzip), index.json +1.5
  kB raw; on a desktop the other 27 images follow when idle (663.0 kB: back renders 175.3, front photos 216.9, back
  photos 270.8; the first of them ~0.5 s after the page started, after the fronts); on a phone nothing more.
- **Tests** (`site/tests/home.spec.ts`): all nine tiles: each zone shows its image (`data-zone`, the visible image's
  source, opacity 1), the four images one pixel box (= `thumb_size`) and one screen box, the front and back photos'
  boards at `thumb_board_px` (1 px) and on their render's solid pixels (> 0.97), leaving = the front; the fade 150-250
  ms, none with reduced motion; keyboard focus = the front, one alt text, the zones hidden from assistive technology;
  the first load: the nine front renders before any other tile image, 27 more when idle (desktop), none on a phone and
  a tap opens the board; a tile's three images on its first pointer enter (idle held back). Changed: `smoke.spec.ts`'s
  hover-photo test points at the front photo's zone (bottom left) and takes the images by `data-z`.

## 41. Layers: the part outlines on all nine boards (the owner, 2026-12-14)

Until now only Mosaic showed the "part outlines" checkbox (only its footprints have courtyards). The owner: outlines
on every board, from the footprint's Fab drawing, else its courtyard, the Boardview's rule; "the part outlines
checkbox should be off by default".

- **The rule** = the Boardview's part bodies (section 38), shared code: `tools/boardview.py` `fp_body` (now a function;
  `load()` uses it, the boardview data of all nine boards byte-identical before / after): the footprint's F.Fab / B.Fab
  graphics (texts left out), else its F.CrtYd / B.CrtYd graphics; a part with neither: the Boardview's own fallback,
  the box of its pads (each pad's centre +- half its diagonal, `bb`). For every part the Boardview draws (every
  footprint with copper pads, fiducials and plain holes left out).
- **Found**: only Mosaic's footprints carry Fab / courtyard graphics; the other eight boards' footprints hold pads and
  properties only. So Mosaic: 48 Fab bodies + 1 box; Compact 78 boxes, Compact_Pro 74, Nano 54, S206_32FPS 20,
  S206_8FPS 28, S304_18FPS 40, S304_9FPS 27, S304_Nano_27FPS 18: on those boards the outlines are the pads' boxes,
  exactly what the Boardview tab draws there. (Real body outlines there would need Fab drawings in the footprints, a
  board-file change outside this site work.)
- **Data**: `site_data.py` step geometry adds `footprints[].body` (polylines, flat board-frame micrometres) and
  `body_kind` ("body" / "box") to geometry.json from `site_boardview.model` (tools/boardview.py's reading of the built
  board, as the Boardview's own data); +1.5-6.5 kB per geometry.json raw. `--check`: every part the Boardview draws has
  its outline, equal to the rule run again within 1 um.
- **Layers**: the checkbox "part outlines" is always shown and OFF by default; `outl=1` turns it on (an old `outl=0`
  link: off, the default); the outlines of the view's side (the bottom view: B-side parts), 1 px, light grey at 55 %,
  on the highlight canvas; older data without `body`: the courtyards as before. Hover title: "each part's body (its Fab
  drawing, else its courtyard, else the box of its pads: as the Boardview)".
- **Tests** (`site/tests/outlines.spec.ts`): the data on all nine boards (every Boardview part's outline = its
  boardview.json body, else its `bb` box, within 1 um); the checkbox on every board, unchecked, no outline layer; check
  -> `outl=1` and the layer drawn, uncheck -> removed; `outl=0` off, `outl=1` on; on screen (Mosaic top, Fab bodies;
  S304_Nano_27FPS bottom, turned, boxes): the picture with the outlines differs from the one without at > 90 % of the
  outline segments' middles. UI screenshots: `work/site/nano_turn/layers_*.png`.

### Sections 39-41: data, checks, runs (2026-12-14)

- **Data regenerated** after the coordinator's full rebuild (site_data exit 0, 0 problems; glb; shots exit 0):
  `site_data.py --only geometry` (all nine: the part outlines), `--only render --boards S304_Nano_27FPS` (KiCad's
  turned renders), `npm run shots` (all nine: the turned shots, the tiles' backs; 96 s on the GPU, 0 problems), then
  `site_data.py --only thumb --check` on all nine: 0 problems (the leak scan 17,041 files). `tools/ci_checks.py`: OK.
- **Test hooks** (for the tests only): `__layers` names its `board` and `query` (a hash change keeps the document: a
  test waits for THIS view's hook), `hl` (the highlight canvas's layer ids) and `orient` (rot, def, explicit, side,
  flips); `__stack.camera()`; BoardMini's canvas `data-rot`; the home tile's `data-zone`, its images' `data-z`.
- **Runs**: Windows (Edge, GPU) 171 passed, 46 skipped, 1 failed (2.2 min); `CI=1` the same, 0 flaky (6.8 min);
  `PW_SWIFTSHADER=1 --grep "3D|turn|home|outlines"` 66 passed, 36 skipped, 2 failed: the same test, and home.spec's
  zones test at its 180 s limit beside the other WebGL tests (it sent four pixel lists per tile back to the test; it
  now reads them in the page, returns numbers and is `slow()`: home.spec 5 passed in 14.6 s in SwiftShader). Linux
  (`mcr.microsoft.com/playwright:v1.66.0-noble`, `--cpuset-cpus 0-3`, 8 GB, DejaVu Sans, nothing downloaded; a clone
  of 0620b7c; `CI=1`, the full suite): 171 passed, 46 skipped, 1 failed (the same test), 0 flaky (28.2 min); turn /
  home / outlines specs 19 passed. The one failure everywhere is not this work: smoke.spec "3D looks: every board of a
  family has the SAME default colours" expects the 3D board side `#6D744B`; the GLBs of the full rebuild carry the
  stack-up's new KiCad render colour (`render_colors.dielectric`, e.g. Nano `#66662AFF`: section 19), so the side is
  `#66662A`: the test's expectation is the render-colour work's to update (its value or a family rule).

## 42. The 3D board side keeps the site's olive (fixed after the render colours, 2026-12-15)

- **What broke**: the KiCad render colours (section 19, docs/METHOD.md step 9) put a raw dielectric colour into each
  board's stack-up, solved so that KiCad's *lit* edge comes out near olive `#6D744B`. The GLB export carries that raw
  colour as the board body, and the 3D view used the GLB's colour as the side's default: after the full rebuild the
  side was dark green `#245D24` on the green boards and `#66662A` / `#575A2A` / `#5A5D21` / `#5D601E` on the blue
  ones, no longer one colour per family. smoke.spec "3D looks: every board of a family has the SAME default colours"
  caught it (section 41's one failure).
- **The fix**: the side's default is the site's own constant `SD_AUTO = "#6D744B"` (looks.ts, beside the coil's
  `CM_AUTO`), set on the GLB body when the model loads; a manual `sd` colour still wins. The 3D view's side is what it
  was before the render colours on all nine boards; the KiCad renders (the Overview's KiCad toggle) keep KiCad's edge.
  The test's expectation stays `#6D744B`. The Overview / home images (`npm run shots`) and the thumbnails were redone.

## 43. The home tiles' corner dot (the owner, 2026-12-15)

- While a mouse or pen is over a tile's picture, a small dot (8 px, the accent colour, as the tile's hover border) sits
  in the hovered zone's corner (section 40: top left render front, top right render back, bottom left photo front,
  bottom right photo back), centred in the picture's 6 % margin (3 % from its edges, at every tile size: section
  44), so it never covers the board. No dot without a hover, on keyboard focus or on touch screens. It is `aria-hidden` and not a pointer target
  (`pointer-events: none`), so the four zones work as before. Home.tsx (`over` state, `.zone-dot`), styles.css.
- Test: home.spec "a dot marks the hovered zone's corner" (each zone, dark and light: the dot within 16 px of that
  corner, outside the image's box, not transparent; none after leaving, none on focus). home.spec 6 passed, 4 skipped.

## 44. Site review 7 applied (2026-12-15)

The review (schematic/reviews/site_review_cp7.md): no must-fix; everything since v1.2.0 met the owner's decisions,
all runs passed (Windows normal / `CI=1` 172 passed, SwiftShader subset 99 passed, the Linux container 172 passed,
the KiCad container's data job on S304_Nano_27FPS + Mosaic_PCB604_REV_B 0 problems).

- **S1** the shots' own check files (`render3d/_shots.json`, `_bare_thumb*.png`, `_iso_bare.png`, 36 files) were
  published by the Pages run (its web job writes them into `site/public/data`, which Vite copies whole): pages.yml
  now deletes `public/data/**/_*` right after the shots step (they are checked by then), as the data artifacts do.
- **S2** the web job: `timeout-minutes` 60 -> 90 (GitHub's runner is ~1.1x slower than the Linux container of section
  36, measured on v1.2.0's run: the job takes ~46 min now); the smoke tests' results are uploaded on `failure() ||
  cancelled()` (a time-out cancels the job).
- **N1** S304_Nano_27FPS's Overview photo strip is turned with the board (`turn`: the photos are in the board's frame,
  so a CSS rotation by `-turn`, counter-clockwise; at 90 / 270 the image's box is the frame's, swapped, so it fills the
  same 3 / 4 frame). The Facts' size stays as drawn (KiCad's width x height).
- **N2** the home intro's "Point at a tile's picture" sentence only where a pointer can hover (`(hover: hover)`).
- **N3** the corner dot centred in the picture's margin at every tile size (`calc(3% - 4px)`), not 5 px from the edge
  (below ~440 px windows it reached 1-2 px into the image's box).
- **N4** (KiCad's renders of the blue boards: the mask over copper pours looks lavender-grey) is the owner's chosen
  "A step 5" model as specified (docs/METHOD.md step 9): shown to the owner, unchanged unless they say so.
- **N5** section 36's runner sentence corrected.

## 45. Languages: the i18n system, the switch, the dictionaries and 19 translations (the owner, 2026-12-15)

The owner asked for a language switch "in the same way as implemented" in seek-thermal-firmware-toolkit (the owner's
other repository, MIT): its `packages/web/src/i18n` and `LanguageSwitch`. Three phases: **1** (this section) the
system, the switch, the site's own English text of the shell and the text pages moved into English dictionaries, the
checks; **2** the viewers' text (Layers, LayerView, Model3D with the Customise drawer, Stack3D, Boardview, Schematic,
BoardMini), one agent; **3** the translations, several agents at once, each writing only `site/src/i18n/locales/<code>/`.
The rules for all three are `site/src/i18n/README.md` (using it, adding a key, namespaces and owners, params and
plurals, markup and slots, `t` outside React, text the data carries, what stays English, how to add a language, the
conventions and the glossary for translators, how the language is chosen, the checks).

### The design (ported; the files say so in their first line)

- `site/src/i18n/`: typed keys `namespace:key` read from the English dictionaries (a missing key, a missing or an
  unknown param is a compile error); `{param}` interpolation; plurals by `Intl.PluralRules`, with `PluralCategoriesOf`
  for all twenty languages, so a translated file that names its language (`Translation<"common", "lv">`) must give
  exactly its plural forms; `rich()` mini-markup (`**bold**`, `*em*`, `` `code` ``) and slots (`<name>…</name>`,
  `<name/>`) for links inside sentences; `t()` outside React, `useT()`, `useLanguage()`, `useLanguageSwitch()`; one
  store, no provider; App calls `useLanguage()`, so a switch re-renders the page.
- Left out, as asked: the toolkit's grammatical cases (`names.ts`, the case selectors, `listCase`, `NameValue`, the
  bank / key names) and its English-for-the-log reader (`tEnglish`): this site declines no names and writes no log.
- Detection, first match wins: `?lang=` before the `#` → the choice saved in localStorage
  (`seek-thermal-pcb-redraw:lang`, beside the theme's `:theme`) → `navigator.languages` by exact tag, then primary
  subtag → English. `<html lang>` follows the language in use (`htmlLang`: `pt-PT`, `sr-Latn`). A pick loads the
  language, then switches, saves the choice and drops `?lang=` (the hash stays); other open tabs follow it (the
  `storage` event, as the theme); a language that fails to load leaves the page as it was.
- English is bundled; every other language is its own lazy chunk (a temporary `de` folder made a 13 kB `de-*.js`,
  fetched only with `?lang=de`; the folder was deleted again). The entry chunk grew from 236.9 to 255.1 kB (+6.3 kB
  gzip): the i18n code and every English dictionary, the board page's words among them.
- New: `formatNumber` / `num()` writes a measurement the language's way (16.38 mm, German 16,38 mm; no grouping;
  English exactly as before), used for the Facts, the tiles' sizes and `mb()` (whose kB / MB are now
  `common:size.*`). `listComma()` / `listNodes()` join ids and links as `common:list.comma` does.
- `LanguageSwitch` (`site/src/components/LanguageSwitch.tsx`) beside the theme button: a pill drawn like it (border,
  radius, 28 px), an inline-SVG translate icon, the language's own name, a caret; an invisible native `<select>` over
  it (16 px, so iOS does not zoom); a screen-reader `<label>` "Language" in the language in use; each option the
  language's own name with its own `lang`; no flags.

### Decisions (and why)

1. **A language is offered when its folder exists.** `languages.ts` keeps the toolkit's full, ordered table of the
   twenty languages (codes, native names, `htmlLang`, the switch's order: English, Čeština, Deutsch, Eesti, Español,
   Français, Italiano, Latviešu, Lietuvių, Magyar, Polski, Português, Română, Slovenčina, Slovenščina, Srpski,
   Български, Русский, Українська, 简体中文). `import.meta.glob("./locales/*/index.ts")` finds the folders at build
   time, each a lazy import. A translator adds `locales/<code>/` and edits no shared file, so phase 3's parallel agents
   never collide; the toolkit's agents, one at a time, added a registry entry each. The glob is inside a function so
   that Node (the tests read the table) can load the module.
2. **The switch hides itself while English is the only language** (phase 1): a select with one choice does nothing and
   costs a tab stop; it appears with the first translated folder, with no code change. To look at it now: the dev
   server with `?i18n=pseudo` before the `#` (`http://localhost:5178/?i18n=pseudo#/`) offers the pseudo language as
   "Pseudo (en-XA)"; that code is dev-only and not in the production bundle (checked: no pseudo text in `dist/`).
3. **The first render waits for the language, without a top-level await.** The toolkit's `await initI18n()` at the top
   of main.tsx made the bundler (rolldown) split every module the entry shares with the lazy pages into chunks of its
   own (the Layers chunk into seven, the deck.gl parts apart); an `async start()` that renders after `initI18n()` gives
   the same "no English first" with the chunks as before.
4. **The header's links, theme button and language switch are one group** (`.top-ctl`, right-aligned), so on a
   narrow screen they wrap to the second row together instead of one at a time. The language's name shows from
   **720 px** (the toolkit: 640): this header is wider (the release badge), and from 640 to 719 px the name pushed the
   group to a second row in English. On phones the switch is the icon alone. English layout unchanged (the header is
   two rows at 360 / 390 px, as before: brand and badge; links and buttons).
5. **The data's English.** Each board's `title` / `text` (`site/content/boards.yaml`) is the `boards` namespace, keyed
   by board id; the page shows it through `dataText()`: the translation where the dictionary's English still equals
   the data's, else the data's English (a board the dictionary lacks, or a text edited in the yaml), never a stale
   translation; the dictionary test fails on any difference. The release files' labels (tools/site_data.py) are
   matched by their English (`board:dl.boardZip`, `board:dl.allZip`, `pair:dl.pairZip`); KiCad's silkscreen colour
   "White" by its name. The pair maps' notes (a pair page's lead sentence, notes and contacts' notes, from
   `schematic_common/pairs/`, shared with the KiCad pair projects) and the parts' descriptions stay English, marked
   `lang="en"` for screen readers; a later phase can key the pair notes like the boards if the owner wants them
   translated.
6. **Panel names inside a tooltip.** `PanelFold` takes an optional `inSentence` (the panel's name as said inside a
   sentence) for its titles; without it the name is lower-cased, which is right for English only (German keeps its
   nouns' capitals). Phase 2 passes both from its dictionary.
7. **Test languages.** The production bundle accepts fake languages from `window.__siteI18nTest` (set by Playwright's
   `addInitScript` before the app starts; a few lines in `src/i18n/extra.ts`), as it already exposes `window.__site`
   for the tests (now with `lang` and `languages`). A visitor's page never has them.
8. **"The header in one row"** is read as: the header's links and buttons with the switch stay together in one row,
   and nothing in the header passes the screen's edge; the phone test checks both, in every language. The header's
   rows are not counted: on a phone it is two rows in English (the name and the release badge; the links and buttons),
   and with the Linux runner's wider font (DejaVu Sans, emulated on Windows by injecting the font) three at 360 px
   already in English when the badge reads "dev (not released)" (a build whose release does not exist yet: the local
   previews and the tests' data); the deployed site's badge is a bare tag (v1.3.0) and keeps two.
9. **Names that never translate are not in a dictionary**: the project's name and the licence ids live in
   `site/src/site.ts` (`SITE_NAME`, `LICENCE`) and go into sentences as params; the header's "GitHub" link stays in
   Layout.tsx.

### What stays English

README.md, "What stays English": refs, net / pin names, part values and numbers, manufacturers, part descriptions,
layer names and the photos' names, board ids and markings, file names and paths, URLs and URL tokens, product,
program and format names, licence ids, the project's name, the pair maps' notes, the schematic SVGs and KiCad
renders, `docs/`, index.html's static text (the title before the app runs, the meta description, the no-JavaScript
line).

### The checks (Playwright, `site/tests/`)

- `i18n_dict.spec.ts` (Node, no browser): every translated folder against English (keys, `{params}`, `<slots>`, its
  language's plural categories; a folder name outside the table); the table's order from the native names and its
  plural categories against `Intl.PluralRules`; every English key used and every `"ns:key"` the source names defined;
  the `boards` namespace against the data; the release labels; the types (`@ts-expect-error` lines, checked by `tsc`).
- `i18n.spec.ts`: the switch only with a second language, its order, each option's `lang`, its label; `?lang=` (and a
  pick dropping it, the hash kept); the saved choice and `?lang=` over it; `navigator.languages` (pt-BR → pt with
  `<html lang="pt-PT">`, sr-Cyrl-RS → sr-Latn, zh-TW → zh-Hans, an exact tag before a primary subtag, none →
  English); plurals and numbers in a fake German ("6 Kupferlagen, 16,38 x 18,41 mm"); no English before a slow
  language (the first render, seen by a MutationObserver); a failing load; a later pick over a slow one; two tabs
  following each other.
- `i18n_pseudo.spec.ts`: home, two Overviews (3D and KiCad renders, a part's pins, the mechanical footprints),
  Downloads, the PDF schematic, About, two pairs and the three not-found pages in the pseudo language (accented
  look-alikes in `⟦…⟧`): 1429 texts and labels, none with English outside the data (every string of the JSON the page
  shows) and a six-line commented allowlist (the project's name, GitHub, the licence ids, URLs, the repository link,
  repository paths). `SKIP` leaves phase 2's BoardMini and Schematic out. A self-check plants English and finds it.
- `i18n_phone.spec.ts`: every offered language plus the pseudo one, at 360 x 740 and 390 x 844 on a phone (Pixel 7),
  on home, About, two Overviews, Downloads and a pair: no sideways overflow, nothing past the edge outside the
  tables built to scroll, no spilling labels, the header's links and buttons together in one row. A self-check plants
  each fault and finds it.
- `playwright.config.ts`: `locale: "en-US"`, so the other tests stay English on any machine once languages exist;
  `SITE_PORT` (default 5179) moves the preview server, so phase 3's translators, each in a git worktree of its own,
  can run the tests at once (checked from a second checkout on 5181; Vite refuses a second preview of one checkout).
- The English pages before and after, compared by a scratch script (30 page views at 1440 and 360 px: every text
  line, every alt / title / aria-label, the document titles): 0 differences.

### Runs

The suite after phase 1: 282 tests, of which 58 new (i18n_dict 6, i18n 16, i18n_pseudo 2, i18n_phone 5, each on the
desktop and the mobile project; the Node-only and own-context ones skip on mobile). Final code, commit 8ef953f:

| Run | Passed | Skipped | Failed / flaky | Time |
| --- | --- | --- | --- | --- |
| Windows (Edge), normal | 221 (44 of them i18n) | 61 | 0 / 0 | 2.3 min |
| Windows (Edge), `CI=1` (one worker, retries) | 221 | 61 | 0 / 0 | 7.3 min |
| Linux container (`mcr.microsoft.com/playwright:v1.66.0-noble`, DejaVu Sans, 4 CPUs, `CI=1`) | 221 | 61 | 0 / 0 | 30.7 min |

Before it, on the way: 183 passed after the port and the text moves (34bb6f6), 221 normal and 221 `CI=1` with the
i18n tests (1dbcb3f). The pseudo test: 11 pages, 1429 texts, 0 with English. The phone test: English and the pseudo
language at 360 and 390 px, 6 pages each, no problem; with DejaVu Sans emulated on Windows the English header at 360 px
is three rows with the dev badge (decision 8).

### For phase 2

- Namespaces ready (empty English files): `layers`, `model3d`, `stack3d`, `boardview`, `schematic`, `boardMini`;
  owners in the README. `common` has the panel and full-screen words already (`PanelFold` takes `inSentence`).
- API: `const { t, rich, num, lang } = useT()`; plain `t` in libs (`turn.ts`, `looks.ts`: translate at render, keep
  tables of keys); `num()` for mm values; `mb()` is translated; `listComma()`, `listNodes()`; a canvas or WebGL label
  made outside React needs `lang` in its effect's deps.
- The pseudo test: remove `.mini` and `.sch` from `SKIP` as they are translated, and add the viewer tabs (3D, Layers,
  Boardview, Schematic, with their panels and drawers open) to `PAGES`; the phone test's `PAGES` likewise.
- `scripts/screens.mjs` opens its own browser context without a locale: once a language exists, a machine set to it
  would take the screenshots in it; give the context `locale: "en-US"` (or `?lang=`) when that matters.

### Phase 2: the viewers' text, the pair maps' sentences (2026-12-15)

The viewers' own words moved into English dictionaries, English exactly as before: the Layers tab and its fallback
without WebGL 2 (components/Layers.tsx, LayerView.tsx), the 3D tab (Model3D.tsx with the Customise drawer, the looks'
names in looks.ts, the axis legend in turn.ts), the layer stack (Stack3D.tsx), Boardview.tsx, Schematic.tsx (the
board's tab and the pair page) and the pair page's board previews (BoardMini.tsx), with the info line of
src/viewxf.ts (`orientNote`). The pair maps' sentences on a pair's page are a namespace of their own. Phase 1's seven
namespaces were not changed (translators were writing them at the same time).

| Namespace | Keys (plural entries) | What |
| --- | --- | --- |
| `viewer` | 47 | the words the viewers share: side, orientation, zoom, the info line, the photo credit, the links to the other tabs, a part's rows, the pins table, the selection panel |
| `layers` | 46 (2) | Layers and its fallback (`fallback.*`) |
| `model3d` | 94 | the 3D view, the Customise drawer, the looks' names, the axis legend |
| `stack3d` | 7 | the layer stack |
| `boardview` | 56 (4) | Boardview |
| `schematic` | 25 (3) | the schematic viewer |
| `boardMini` | 4 | the pair page's previews |
| `pairs` | 16 | the pair maps' sentences, by pair id (data) |

Decisions (and why):

1. **A shared `viewer` namespace** (not one of the six planned): a word two viewers say with one meaning ("top",
   "Rotate 90 degrees clockwise", "in the schematic", "zoom to it", a part's "replacement" row) is one key, so every
   viewer says it alike in every language and the translators write it once. A viewer's own words stay in its
   namespace; a key of another area with the same meaning is used as it is (Boardview's loading line
   `board:loading.boardview`, the schematic's `common:loadingSchematic`, BoardMini's `common:noNet`, Boardview's
   counts `common:count.parts` / `count.pads`).
2. **English exactly as before, also where it reads oddly.** Layers' net line says "1 vias" and Boardview's "1 pad(s)":
   these four are plural entries whose English `one` is the same as `other`, so English does not change and a
   translation gives its real forms (the README tells the translators). Where English already chose singular or
   plural (the schematic's wires and pins), or a count is never 1 (sheets 3-11, a board's nets and vias), they are
   ordinary plurals.
3. **The pair maps' sentences are translated** (phase 1 left them English, decision 5): the `pairs` namespace, keyed
   `<pair id>.split`, `.note1` …, `.contact1` … in the data's order, English copied from pair.json; the page shows them
   through `dataText()` as the boards' texts (`pairText()` in pages/Pair.tsx): the translation while the dictionary's
   English is the data's, else the data's English, then marked `lang="en"`. A contact's note is also the tooltip of
   its "open" badge in the join map.
4. **The photos' credit** ("Photo: <owner>, CC BY-SA 4.0, aligned to the board", tools/site_data.py) is translated by
   its form (`photoCredit()` in src/data.ts, `viewer:photoCredit`), as phase 1 matched the release labels; another
   wording shows as it is.
5. **What stays English, added:** "X-ray 1 raw" (the raw X-ray's name in the Layers list, beside the X-ray renders'
   names X-ray 2 global … that are data), the 3D looks' codes, colour values, the axis letters X / Y / Z; the part
   descriptions now carry `lang="en"` in the viewers' part panels and the 3D part card too. The top schematic sheet's
   name "root" is the data's but a word: it translates (`schematic:root`) wherever a sheet's name shows.
6. **A sentence that names a viewer's own button gets the button's word as a param** (`{bottom}` in the fallback's
   help, `{render}`, `{photos}`, `{customise}` in the 3D note and the drawer), so the two never differ.
7. **Text made outside a render follows a switch:** the 3D views' status lines are kept as functions that make the
   text (`setStatus(() => t(...))`), the layer stack's loading line is derived at render, a search's miss keeps the
   query and the drawer's "link copied" its key; the axis legend's `aria-label` / `title` (a canvas made by turn.ts)
   are set again by `AxisGizmo.label()` from an effect on `lang` in Model3D and Stack3D; the hover tooltips of Layers
   and Boardview are hidden on a switch. The canvases draw data only (refs, pin numbers, X / Y / Z): nothing to redraw.
8. The English dictionaries are bundled (phase 1's design): the entry chunk grew from 255.2 to 270.8 kB (+5.0 kB gzip),
   the chunks are the same as before.

The checks:

- `i18n_dict.spec.ts`: the `pairs` keys are built from the data like the `boards` keys (`pairText`); the `pairs`
  namespace must equal the pair maps' sentences in pair.json; every photo credit of the data must have the form
  `photoCredit()` translates.
- `i18n_pseudo.spec.ts`: no `SKIP` for the previews and the schematic any more; `VIEWS` adds the viewer tabs (the 3D
  view with the photos, a picked part and the Customise drawer open with a look that has a colour set by hand and an
  outline; the layer stack with a net and the photos; Layers with a part and a missed search, an X-ray layer with a
  net turned and flipped with the outlines and the swipe line, the turned board; Boardview with a part, a clicked pad
  turned and flipped, a net it lacks, a search with several nets and one with none; schematic sheets with a part, and
  a net on a sub-sheet with the path over the drawing and a missed search; a pair with a join row clicked), and a
  second page opens Layers without WebGL 2 (its fallback, four views). The data strings now include the schematic,
  the boardview and the copper's net names; the data's own translated texts (the pair sentences, the photo credit) are
  left out; the data is subtracted longest first. The allowlist grew by two commented lines ("X-ray 1 raw", colour
  values).
- `i18n_phone.spec.ts`: the viewer tabs (3D, the layer stack with a net, Layers, Boardview and Schematic with a part) in
  every language at 360 and 390 px.
- The scripts that open a browser (`scripts/screens.mjs`, `screens3d.mjs`, `shot.mjs`, `shots.mjs`) use `locale:
  "en-US"`, as the tests do.
- English before and after, compared by a scratch script (work/site/i18n_p2/scripts/compare.mjs, the build of 6944ac9
  against this one): the phase-1 pages and 20 viewer views (3D with the Customise drawer open, three looks; the layer
  stack; Layers with a part, a net, a missed search, an X-ray layer turned and flipped, a bottom view; Boardview with
  a part, a clicked pad, a net it lacks, two searches; schematic sheets; two pairs with a join row clicked) and five
  views of the fallback without WebGL 2, at 1440 and 360 px: every text line, every aria-label / title / alt /
  placeholder, every list option, the document titles, and the hover tooltips of Layers and Boardview over a grid of
  points; 76 page loads a build, 98 views, 15003 lines and labels: 0 differences.

Runs (final code, commit 6666776):

| Run | Passed | Skipped | Failed / flaky | Time |
| --- | --- | --- | --- | --- |
| Windows (Edge), normal | 225 (48 of them i18n) | 65 | 0 / 0 | 2.4 min |
| Windows (Edge), `CI=1` (one worker, retries) | 225 | 65 | 0 / 0 | 8.0 min |
| Linux container (`mcr.microsoft.com/playwright:v1.66.0-noble`, DejaVu Sans, 4 CPUs, `CI=1`) | 225 | 65 | 0 / 0 | 31.8 min (memory peak 3.9 GB) |

The suite has 290 tests now, 8 of them new (i18n_dict 2, i18n_pseudo 2, each on both projects; the Node-only and
own-context ones skip on mobile). The `CI=1` run on Windows ran beside the Linux one. On the way: the pseudo test found
the top sheet's name "root" (data) left untranslated in a sheet's name for screen readers and in a net's list of
sheets (now `schematic:root` wherever a sheet's name shows), and its own data subtraction cutting "USB_DM_CONN" short
after a searched "USB" (the data now subtracted longest first).

For the translators of round 2: the namespaces above (`viewer`, `layers`, `model3d`, `stack3d`, `boardview`,
`schematic`, `boardMini`, `pairs`); site/src/i18n/README.md has the conventions, the glossary (new: track, zone,
drawing, swipe line, look, field of view, layer stack, the schematic's terms, order code) and the notes on params,
plurals and slots.

### Phase 3: the 19 translations (2026-12-15)

- **The owner's word**: the same 20 languages as seek-thermal-firmware-toolkit (English, Čeština, Deutsch, Eesti,
  Español, Français, Italiano, Latviešu, Lietuvių, Magyar, Polski, Português (European), Română, Slovenčina,
  Slovenščina, Srpski, Български, Русский, Українська, 简体中文); no "machine translation" note (as on the toolkit's
  page).
- **Six translator agents** (Opus), three or four languages each, grouped by family: de / et / hu, es / fr / it / pt,
  cs / sk / sl, pl / lt / lv, ro / sr / bg, ru / uk / zh-Hans. Each kept a terms list per language (the glossary's
  words, chosen from KiCad 10's own catalogues where it has them, and the toolkit's words for the shared UI: language,
  theme), so one English term is one word in all namespaces.
- **Staging, then the move** (they ran beside phase 2 in one checkout): round 1 wrote the seven phase-1 namespaces
  into `src/i18n/staging/<code>/` (type-checked, outside the registry and the parity test) while phase 2 was still
  filling the viewers' English; round 2 translated the eight phase-2 namespaces, then `git mv`ed the folder into
  `locales/<code>/` with its `index.ts`, which makes the language live. Commits: round 1 b5e865c, eca196f, 8387eb7,
  09f92a9, 414f7c3, ff55286; round 2 701c3f4, 9dd4661, 696511e, 4094f4b, 8288dc3, 5129331.
- **Decisions across languages** (the coordinator): units `kB` / `MB` in Latin script (this site's English; not the
  toolkit's KB), French `ko` / `Mo`, ru / uk / bg `КБ` / `МБ`, zh-Hans `KB` / `MB`; "Copyright" or "©" as each
  language prefers; the Layers tab's group names (Photos, X-ray) are the words `board:photos.text` uses; button names
  inside sentences in the language's quotation marks.
- **What the translators measured and worked around** (each looked at its languages at 360 and 1440 px on the dev
  server): the Customise drawer's selects cut long options (English's "Orthographic camera (as KiCad's renders)" too),
  the search fields' placeholders had ~194 px (several languages dropped "; Enter"), the left panel's zoom row cut
  "fit" / "reset" in longer words, the selection panel's pins table cuts long net names (English too). Review 8 (S1-S4)
  fixes these in the layout and the tests (below, when applied).
- **Runs at a448b62** (all 20 languages): Windows normal 263 passed, 103 skipped, 0 failed (3.2 min); `CI=1` the same
  (10.7 min); the Linux container (DejaVu Sans, 4 CPUs, `CI=1`) 263 / 103 / 0 in 35.2 min.
- **Size**: the entry chunk 272.0 kB (86.5 kB gzip; v1.3.0: 74.8 kB gzip); each language its own chunk of 29-47 kB
  (10-12 kB gzip), fetched only when picked; a first visit in English fetches none.
- **Review 8** (schematic/reviews/site_review_cp8.md): six reviewer agents read every entry of all 19 languages; M1
  (the KiCad library licence sentence said "except the libraries" in nine languages) and the per-language fixes went
  back to the translators (round 3); S1-S4 (layout, the checks) to a fixer.
- **Round 3** (the review's per-language fixes, M1 in all nine; French and Russian made unambiguous too): e07ef99
  (pl / lt / lv), bfc77f3 (ro / sr / bg), 37da412 (es / fr / it / pt), 33c430f (cs / sk / sl), 9b15224 (de / et / hu),
  c3691f8 (ru / uk / zh-Hans).

#### Review 8 applied: layout and checks (2026-12-15)

- **The zoom row (S1)**: Layers, Boardview and the fallback viewer split the left panel's zoom row into the zoom group
  (+, -, fit) and the reset button (`.seg-row`, markup in Layers.tsx, LayerView.tsx, Boardview.tsx): side by side
  where both fit, the reset button on a row of its own where they do not (Bulgarian, Hungarian, French ... with the
  Linux font). A fieldset no longer takes its widest row's width (`min-inline-size: 0`: one row too wide had widened
  every row of the panel), and a button row in a side panel wraps rather than run past the panel's edge.
- **The search fields (S3)**: the left panels are 20 px wider (Layers / Boardview 250 -> 270 px, Schematic 230 ->
  250 px; section 29's widths), the hint is the panel's small size (0.85em), the field's side padding 6 px, and
  Chrome's clear button (x) takes no room while the field is empty (it kept 14 px of the hint). The hint now has
  214 px in Layers and Boardview, 194 in the Schematic; the widest of the 20 languages with DejaVu Sans uses 176 (bg, Layers / Boardview) and 167
  (hu, Schematic). Room for the words the translators cut: the plausible full hints measure 183-212 px (bg, ro, ru,
  uk, hu, et, sl, fr, es, pt, lv: they fit), lt 230 and it 262 (they do not). A longer hint ends in an ellipsis, and
  the tests fail on it.
- **The Customise drawer (S2)**: a list field's label above its select, the select the drawer's full width (~300 px
  of text on desktop, 282 on a 360 px phone with DejaVu: English's "Orthographic camera (as KiCad's renders)" 278 fits).
  The slider rows share one grid (`.lk-sliders`, CSS subgrid), so the sliders line up: the label column is 7.5em (6.5em
  on phones) or the longest word of a label, whichever is wider (on phones ten languages' words ran over their
  sliders); the value column widens for a value that cannot wrap. The colour rows likewise (`.lk-cols`; the hex field
  keeps 6em, the notes wrap first). Model3D.tsx: the two wrapper divs.
- **The 3D tab's mode buttons (N1)**: a grid of two equal columns, each as wide as the wider label (no 460 px limit:
  German wrapped with DejaVu at 1440 px), never wider than the page (on a phone they wrap as before).
- **Found by the new checks, English too**: the Layers selection panel's pins table (Mosaic's U2: net names wider
  than the panel) wraps its name and net columns as the Schematic's does; the schematic search's hits wrap.
- **The checks (S4)**, in `site/tests/`:
  - `i18n_layout.ts` (new): one layout check for the phone and desktop tests, run in the page: the page wider than
    the window; an element past its edge; a panel that scrolls sideways (but the tables built to scroll, the schematic's
    path line, and on a phone the tab row); text cut by a box that clips or shortened with an ellipsis; a button,
    label, heading, table header, tab or link, or any box's own text, spilling out of its box (in the panels too:
    the old phone test exempted everything inside a scrolling panel); each select option against the select's text
    area (its content box less ~20 px of arrow); a placeholder against its room as Chrome lays it out
    (`getComputedStyle(input, "::placeholder").width`, which leaves out a search field's clear button); on desktop a
    tab, segmented button or header link on two lines; the header in one row. `LINUX_FONTS=<folder>` draws the pages in
    DejaVu Sans / Sans Mono on Windows or macOS, to see what CI sees.
  - `i18n_phone.spec.ts`: the same pages at 360 / 390 px in every language and the pseudo one, each waiting for its
    panel (the parts table, the 3D gate, the selection panel); new: the phone's 3D tab past its tap-to-load gate, the
    Customise drawer and its colours open, every language by the switch (one model load). The self-check plants each
    kind of problem.
  - `i18n_desktop.spec.ts` (new): 1440 x 900, nine views (Overview with a part's pins, a pair, 3D with the drawer, the
    layer stack, Layers twice, Boardview with a search, Schematic twice), each loaded once in English and then shown
    in every real language by the language switch (as a visitor switches: the view stays, the words change).
  - `i18n_dict.spec.ts`: no translated value identical to English, but for the README's technical names (KiCad, MPN,
    the units ...) and a short commented list of the words each language keeps (pin, pad, via, footprint, auto,
    Copyright ...: site review 8's list).
  - `i18n.spec.ts`: the real language chunks (no fakes): an English first load fetches none, a pick only its own and
    once, `?lang=de` only de.
- **Proof**: on the old layout (c3691f8's styles.css, looks.css and the four components, the new tests) the desktop
  test failed 8 of its 9 views with DejaVu (panels scrolling sideways, cut selects and placeholders, the mode buttons
  on two lines) and the phone tests failed (the selection panel, the drawer); in the Linux container the same tests
  on the old layout: 51 failed (8 of 9 desktop views, all 42 phone widths, the phone drawer), 2 passed (the desktop
  Overview, the self-check). On the new layout they pass.
- **Speed in CI**: the 3D view's animation loop, drawn in software on the runner, holds the page's main thread up to
  a second a frame; the language loops hide the 3D canvases (visibility, the layout stays), force the switch's pick
  and wait a task, not frames (the 3D tests 1.5 min -> 18 s in the container). The phone test now waits for each
  page's panel (the pages after the first are hash changes, so its old idle wait returned at once).
- **Runs at 42e49c0**: Windows (Edge) normal 275 passed, 115 skipped, 0 failed (3.4 min); `CI=1` the same, 0 flaky
  (11.3 min); the Linux container (DejaVu Sans, 4 CPUs, `CI=1`) 275 / 115 / 0, 0 flaky, 38.2 min (was 35.2; the
  i18n tests 7.9 min, were 3.8), memory peak 4.5 GB. The web job: ~42 min for the smoke step on GitHub's runner (x 1.1),
  ~51 min in all against its 90 min. smoke.spec's 1920 px test: the Layers view is 1300 px now (the bound 1280).

#### Round 4: the words cut for room, back (2026-12-15)

- **What**: with the layout's room (above), the translators put back what they had cut: the search hints' "; Enter"
  and full words (an abbreviation or a shorter word for the part), the zoom row's full words (cs / sk / sl "celá deska"
  / "celá doska" / "cela plošča", sk "predvolená", et "lähtesta"), Ukrainian's net «зв’язок» in the hints too, and some
  of the Customise drawer's options (no wider than English's longest). Limits, DejaVu Sans at 12.75 px: Layers /
  Boardview 210 px, Schematic 190 (4 px under the room). Where the full form does not fit, the short one stays (lt
  "detalė", it "parte", sl "oznaka"; a comma for "or" in ru, uk, hu, pt, lv, ro, sr, bg). Commits 5a2bb11, 0cafb8f,
  43d3807, e22a86f, 9d97a91, 3ed8208.
- **Found by the checks**: German's "Bestückungsdruck" without its soft hyphen spilled out of the phone drawer's colour
  column with DejaVu (121 px in 118): the hyphen is back (44981ec).
- **Review 8b** (work notes, a reviewer agent): M1 right in all 19 languages, every must / should item applied or
  skipped with a reason, round 4 clean, nothing left in English; one should: Estonian's palette names, "vaikimisi" (an
  adverb) -> "vaikevärv" (ce3c2e7).
- **Runs**: at 44981ec Windows (Edge) normal 275 passed, 115 skipped, 0 failed (3.5 min); `CI=1` the same, 0 flaky
  (11.6 min); the Linux container 275 / 115 / 0 (39.4 min, beside the Windows runs). At ce3c2e7 (the Estonian words):
  the i18n tests on Windows with DejaVu 98 passed, 68 skipped, 0 failed; in the Linux container the same (8.2 min).
