"""items.py BOARD X0 Y0 X1 Y1 [--kind pad,via,track,zone,edge,graphic,footprint,label] [--layer L] [--work NAME]
List what the generated KiCad board contains inside a box (board units), from work/<B>/readback.json.
Shows geometry and nets only -- never the decision notes -- so reviewers can use it without seeing the
drafter's reasoning.
"""
import argparse
import json

import fa


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board")
    ap.add_argument("box", nargs=4, type=float)
    ap.add_argument("--kind")
    ap.add_argument("--layer")
    ap.add_argument("--work", metavar="NAME", help="private build of draw.py --work NAME")
    a = ap.parse_args()
    rb = json.loads((fa.work_dir(a.board, a.work) / "readback.json").read_text(encoding="utf-8"))
    x0, y0, x1, y1 = a.box
    kinds = set(a.kind.split(",")) if a.kind else None

    def inside(pts):
        return any(x0 <= x <= x1 and y0 <= y <= y1 for x, y in pts)

    for it in rb["items"]:
        k = it["kind"]
        if kinds and k not in kinds:
            continue
        lay = it.get("layer") or it.get("layers")
        if a.layer and a.layer not in (lay if isinstance(lay, list) else [lay]):
            continue
        if k == "pad":
            if not inside([it["at"]]):
                continue
            xs = [q[0] for poly in it["polys"] for q in poly]
            ys = [q[1] for poly in it["polys"] for q in poly]
            size = f"{max(xs) - min(xs):.2f} x {max(ys) - min(ys):.2f}" if xs else "?"
            dr = f" drill {it['drill'][0]:.2f}" if it.get("drill") else ""
            cu = [l for l in it["layers"] if l.endswith(".Cu")]
            print(f"pad   {it['ref']}.{it['pad']:4s} at ({it['at'][0]:.3f}, {it['at'][1]:.3f}) bbox {size}{dr} "
                  f"{it['attrib']} {','.join(cu)} net {it['net'] or '-'}")
        elif k == "via":
            if inside([it["at"]]):
                inner = sorted({d for l, d in (it.get("dia_by_layer") or {}).items() if l not in ("F.Cu", "B.Cu")})
                di = f" (inner {'/'.join(f'{d:.2f}' for d in inner)})" if inner and inner != [it["dia"]] else ""
                print(f"via   {it['id']:6s} at ({it['at'][0]:.3f}, {it['at'][1]:.3f}) dia {it['dia']:.2f}{di} drill "
                      f"{it['drill']:.2f} {it['span'][0]}-{it['span'][1]} net {it['net']}")
        elif k == "track":
            if inside([it["a"], it["b"]]):
                print(f"track {it['id']:8s} {it['layer']} w {it['w']:.2f} ({it['a'][0]:.3f}, {it['a'][1]:.3f}) -> "
                      f"({it['b'][0]:.3f}, {it['b'][1]:.3f}) net {it['net']}")
        elif k == "footprint":
            if inside([it["at"]]):
                print(f"part  {it['ref']:6s} {it['fp']} {it['side']} at ({it['at'][0]:.3f}, {it['at'][1]:.3f}) "
                      f"rot {it['rot']:g}")
        elif k == "zone":
            if inside(it["outline"]):
                print(f"zone  {it['id']} {it['layer']} net {it['net'] or '-'} outline "
                      + " ".join(f"({x:.2f},{y:.2f})" for x, y in it["outline"]))
        elif k == "label":
            # a part's designator (its reference text): the drawn ink box from the glyph polygons
            if inside([it["at"]]):
                xs = [q[0] for poly in it.get("polys") or [] for q in poly]
                ys = [q[1] for poly in it.get("polys") or [] for q in poly]
                box = (f" ink x {min(xs):.2f}..{max(xs):.2f} y {min(ys):.2f}..{max(ys):.2f}" if xs else " (no ink)")
                print(f"label {it['ref']:6s} {it['layer']} at ({it['at'][0]:.3f}, {it['at'][1]:.3f}) rot {it['rot']:g} "
                      f"size [{it['size'][0]:.2f}, {it['size'][1]:.2f}] thick {it['thick']:.2f}"
                      f"{' mirrored' if it.get('mirror') else ''}{'' if it.get('visible', True) else ' HIDDEN'}{box}")
        elif k in ("edge", "graphic", "court"):
            if inside(it["poly"]):
                pts = it["poly"]
                show = pts if len(pts) <= 4 else [pts[0], pts[len(pts) // 2], pts[-1]]
                print(f"{k:5s} {it.get('id', '') or it.get('ref', '')} {it['layer']} "
                      + " ".join(f"({x:.2f},{y:.2f})" for x, y in show) + (" ..." if len(pts) > 4 else ""))


if __name__ == "__main__":
    main()
