// The site-data contract (docs/SITE.md section 5), as tools/site_data.py writes it.

export interface Download {
  label: string;
  name: string;
  bytes?: number;
  planned?: boolean; // no release yet: the name follows release.yml's naming (docs/SITE.md section 20)
  missing?: boolean; // the release exists but has no such asset
}

export interface BoardSummary {
  id: string;
  group: "camera" | "sensor";
  model: string;
  revision: string;
  title: string;
  marking: string;
  text: string;
  used_with: string[];
  copper: number;
  size_mm: [number, number];
  parts: number;
  thumb?: string;
  // whose render the tile shows: "3d" = the site's own 3D view in the board's default look (docs/SITE.md section 35),
  // "kicad" = KiCad's render (data without the shots); older data: no field (KiCad's)
  thumb_kind?: "3d" | "kicad";
  // the top photo in thumb's exact pixel box, cut to the board outline (tools/site_shots.py for the 3D render,
  // site_data.py step thumb for KiCad's); thumb_size and thumb_board_px (the board's box in both images, px, edge
  // convention) come with it; older data: the photo preview
  photo_thumb?: string;
  thumb_size?: [number, number];
  thumb_board_px?: [number, number, number, number];
  // the tile's back (docs/SITE.md section 40): the 3D render's bottom face (seen from below, mirrored as the Overview's
  // bottom image) and the bottom photo (the B.Mask photo, mirrored the same way), both in the front thumb's exact frame
  // and board box (thumb_size, thumb_board_px); older data: none
  thumb_bottom?: string;
  photo_thumb_bottom?: string;
  // degrees counter-clockwise (seen from the top) the site's views turn this board (docs/SITE.md section 39)
  turn?: number;
}

export interface SiteIndex {
  release: {
    tag: string;
    commit: string;
    built: string;
    kicad: string;
    repo: string;
    ref: string;
    released: boolean;
    all_zip: Download;
    site_data_zip: Download;
  };
  owner: string;
  boards: BoardSummary[];
  pairs: { id: string; slug: string; sensor: string; main: string; complete: string }[];
  licences: Record<string, string>;
}

export interface Preview {
  src: string;
  w: number;
  h: number;
  bytes: number;
}

export interface PhotoInfo {
  id: string;
  slug: string;
  layers: string[];
  photo_layer: string;
  source: string;
  source_sha256: string;
  credit: string;
  xray: boolean;
  previews: Record<string, Preview>;
  tiles: { path: string; tile: number; levels: [number, number][]; count: number; bytes: number } | null;
}

export interface LayerInfo {
  id: string;
  kind: "copper" | "mask" | "silk" | "paste" | "fab" | "edge" | "xray";
  side: "F" | "B" | "inner" | "board";
  color: string;
  svg?: string;
  svg_bytes?: number;
  photo?: string;
}

export interface SkinFace {
  color: Record<string, string>;
  orm: string;
  height: string;
  colours: Record<string, string>;
  photo: Record<string, string> | null;
  /** the 3D looks' class map (docs/SITE.md section 30), by long side */
  cls?: Record<string, string> | null;
}

/** A 3D look palette (sRGB hex): bare mask, copper under the mask (its hue), finish, laminate, silk, hole, outline. */
export type LookPalette = Record<"bare" | "cu" | "finish" | "laminate" | "silk" | "hole" | "edge", string>;

export interface BoardMeta {
  id: string;
  group: "camera" | "sensor";
  model: string;
  revision: string;
  title: string;
  marking: string;
  text: string;
  used_with: string[];
  // degrees counter-clockwise, seen from the top (site/content/boards.yaml `turn`), that the site's views turn the board
  // (docs/SITE.md section 39: S304_Nano_27FPS 90, as the other sensor boards; the KiCad files, fab outputs and the
  // Boardview tab stay as drawn); older data: none = 0
  turn?: number;
  facts: {
    size_mm: [number, number];
    copper_layers: number;
    thickness_mm: number;
    finish: string;
    mask: string;
    silk: string;
    parts: number;
    footprints: number;
    pads: number;
    nets: number;
    vias: number;
    tracks: number;
    zones: number;
  };
  frame: {
    origin_kicad_mm: [number, number];
    size_um: [number, number];
    px_per_mil: number;
    margin_mil: number;
    grid_px: [number, number];
    box_mm: [number, number, number, number];
  };
  layers: LayerInfo[];
  photos: PhotoInfo[];
  renders: Partial<Record<"top" | "bottom" | "iso" | "thumb" | "thumb_photo", string>>;
  // the board's box in top.avif / thumb.avif (px, edge convention), measured on KiCad's render of the bare board
  render_frames?: Record<"top" | "thumb", { size: [number, number]; board_px: [number, number, number, number] }> | null;
  // the same images made by the site's own 3D view in the board's default look (render3d/, docs/SITE.md section 35:
  // npm run shots); the Overview shows them by default, KiCad's `renders` with `render=kicad`
  shots?: Partial<Record<"top" | "bottom" | "iso" | "thumb" | "thumb_photo" | "thumb_bottom" | "thumb_photo_bottom", string>> | null;
  // the board's box in render3d/top.avif / thumb.avif (px, edge convention): analytic (the orthographic shot camera);
  // `cut`: the image sides a part past the outline runs off on purpose (framed by the board: Nano's plug; section 37)
  shot_frames?: (Record<"top" | "thumb", { size: [number, number]; board_px: [number, number, number, number] }>
    & { cut?: Partial<Record<"top" | "bottom" | "iso" | "thumb", string[]>> }) | null;
  shot_look?: string | null;
  skin: (Record<"F" | "B", SkinFace> & {
    outline_mm: number[][][];
    /** per face: P1 the board's own, P2 the owner's reference (blue / green), P3 KiCad-like */
    palettes?: Record<"F" | "B", Record<"P1" | "P2" | "P3", LookPalette>> | null;
    family?: "blue" | "green" | null;
  }) | null;
  model3d: { glb: string; bytes: number } | null;
  // boardview_json: the Boardview tab's data; boardview_brd / _d356: the raw boardview files (tools/site_boardview.py)
  files: Partial<Record<"schematic_pdf" | "schematic_json" | "boardview_json" | "boardview_brd" | "boardview_d356",
    { src: string; bytes: number }>>;
  downloads: Download[];
  source: { decisions: string; photos: string; readme: string };
}

export interface Pin {
  num: string;
  net: string;
  name?: string;
  type?: string;
  sch_net?: string;
}

export interface Part {
  ref: string;
  value: string;
  side: "F" | "B";
  fp: string;
  dnp: boolean;
  bom: boolean;
  at_um: [number, number];
  rot: number;
  bbox_um: [number, number, number, number];
  sheet: string;
  mpn?: string;
  manufacturer?: string;
  replacement_mpn?: string;
  replacement_manufacturer?: string;
  description?: string;
  datasheet?: string;
  pins: Pin[];
}

export interface PairData {
  id: string;
  slug: string;
  sensor: string;
  main: string;
  complete: string;
  split: string;
  notes: string[];
  mate: {
    a: { board: string; ref: string };
    b: { board: string; ref: string };
    pins: { a_pin: string; b_pin: string; a_net: string; b_net: string }[];
  }[];
  contacts: { pins: string[]; join: boolean; note: string }[];
  prefixes: Record<string, string>;
  files: Partial<Record<"schematic_pdf" | "schematic_json", { src: string; bytes: number }>>;
  downloads: Download[];
}
