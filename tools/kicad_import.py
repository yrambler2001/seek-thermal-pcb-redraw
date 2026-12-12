"""kicad_import.py BOARD [--from PCB] [--layers In1.Cu,In2.Cu] [--write] -- the user's tracks drawn in KiCad -> decisions.

The user draws (re-routes) tracks in a COPY of the shared KiCad project, output/user/<B> draw/ (tools/paths.py
user_draw_dir; made by --make-copy; draw.py
rebuilds never touch it), saves, and this tool takes the tracks of the named copper layers (default: the inner ones)
back into the decision files. Nothing else is read from the copy (vias, zones, parts: a difference there is reported,
not taken).

  --make-copy   copy the board folder's KiCad project (not its fab/, boardview/, review / variant folders) to the
                drawing copy (refuses if it exists)
  (default)     compare: the copy's tracks per layer with the decisions' (the board as drawn by draw.py), and list
                  unchanged   decision tracks found in the copy as drawn (same net, width, points within 0.01)
                  re-routed   a decision track gone and a new track with the same two ends: keeps the decision's id
                  removed     a decision track gone (no new track with its ends)
                  new         a track in the copy that is not in the decisions
  --write       apply it: removed / re-routed entries are taken out of their files (one-line entries only), re-routed
                and new ones written to decisions/tracks/<layer>/user.yaml (ids TU001 ... for new ones), each with a
                note "drawn by the user in KiCad"
Router leftovers of a route moved to the other layer are tidied first (tidy()): a piece lying wholly inside one via's
copper is dropped, a free end inside a via's copper is taken onto its centre. Removed / re-routed ids still named in
decisions/variants/*.yaml are reported (a variant track_paths entry replaces the whole path: it would put the old route
back in that fab set; take it out and nudge the new route if the fab needs it).
Tracks are compared as chains: a chain runs between ends (a via / pad centre, a junction of 3+ segments, a free end),
collinear pieces merged, so splitting a segment in KiCad without moving it changes nothing. A chain end on a via / pad
centre is written as its name (V043, TH2.1), anything else as [x, y] (board units, from the board's origin).
After --write: draw.py BOARD (rebuild) and innercheck.py BOARD; step 9 (the fab sets) is out of date for the board.
"""
from __future__ import annotations

import argparse
import datetime
import json
import math
import re
import shutil
from collections import defaultdict
from pathlib import Path

import fa
import decisions
import paths

TOL = 0.01  # board units: same point


class Snap:
    """Point keys: a point within TOL of one seen before gets that point's key (grid cells of TOL, the 3 x 3 cells
    around looked up), so two copies of one point never split on a rounding edge."""
    def __init__(self):
        self.cells = {}

    def __call__(self, p):
        cx, cy = round(p[0] / TOL), round(p[1] / TOL)
        for dx in (0, -1, 1):
            for dy in (0, -1, 1):
                for q in self.cells.get((cx + dx, cy + dy), ()):
                    if math.dist(q, p) <= TOL:
                        return (round(q[0] / TOL), round(q[1] / TOL))
        self.cells.setdefault((cx, cy), []).append(tuple(p))
        return (cx, cy)


key = Snap()


def parse_tracks(text: str, layers):
    """(layer, net, width mm, [start, end] mm) of every segment on `layers`; arcs are reported, not taken."""
    segs, arcs = [], 0
    for m in re.finditer(r"\n\t\((segment|arc)\n(.*?)\n\t\)", text, re.S):
        body = m.group(2)
        lay = re.search(r'\(layer "([^"]+)"\)', body).group(1)
        if lay not in layers:
            continue
        if m.group(1) == "arc":
            arcs += 1
            continue
        s = list(map(float, re.search(r"\(start ([-\d.e]+) ([-\d.e]+)\)", body).groups()))
        e = list(map(float, re.search(r"\(end ([-\d.e]+) ([-\d.e]+)\)", body).groups()))
        w = float(re.search(r"\(width ([-\d.e]+)\)", body).group(1))
        net = re.search(r'\(net "([^"]*)"\)', body)
        segs.append((lay, net.group(1) if net else "", w, s, e))
    return segs, arcs


def parse_vias(text: str):
    out = []
    for m in re.finditer(r"\n\t\(via\n(.*?)\n\t\)", text, re.S):
        at = list(map(float, re.search(r"\(at ([-\d.e]+) ([-\d.e]+)\)", m.group(1)).groups()))
        out.append(at)
    return out


def chains(segs, terminals):
    """segs: [(net, w, (x1, y1), (x2, y2))] in board units -> chains [(net, w, [pts])], collinear points merged.
    A node is an end when it is a terminal (via / pad centre), has degree != 2, or its two segments differ in net /
    width."""
    adj = defaultdict(list)
    segs = [s for s in segs if key(s[2]) != key(s[3])]
    for i, (net, w, a, b) in enumerate(segs):
        adj[key(a)].append(i)
        adj[key(b)].append(i)
    term = {key(t) for t in terminals}

    def is_end(k):
        es = adj[k]
        if k in term or len(es) != 2:
            return True
        (n1, w1, *_), (n2, w2, *_) = segs[es[0]], segs[es[1]]
        return n1 != n2 or abs(w1 - w2) > 1e-6

    used, out = set(), []
    for start in list(adj):
        if not is_end(start):
            continue
        for i in adj[start]:
            if i in used:
                continue
            net, w, a, b = segs[i]
            pts = [a, b] if key(a) == start else [b, a]
            used.add(i)
            while not is_end(key(pts[-1])):
                j = next(j for j in adj[key(pts[-1])] if j not in used)
                used.add(j)
                _, _, c, d = segs[j]
                pts.append(d if key(c) == key(pts[-1]) else c)
            out.append((net, w, simplify(pts)))
    for i in range(len(segs)):  # closed loops with no end: start anywhere
        if i not in used:
            net, w, a, b = segs[i]
            pts = [a, b]
            used.add(i)
            while True:
                nxt = [j for j in adj[key(pts[-1])] if j not in used]
                if not nxt:
                    break
                used.add(nxt[0])
                _, _, c, d = segs[nxt[0]]
                pts.append(d if key(c) == key(pts[-1]) else c)
            out.append((net, w, simplify(pts)))
    return out


def simplify(pts):
    out = [pts[0]]
    for k in range(1, len(pts) - 1):
        a, b, c = out[-1], pts[k], pts[k + 1]
        cross = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])
        if abs(cross) > 1e-4 * max(1.0, math.dist(a, b) * math.dist(b, c)) or (
                (b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1]) < 0):
            out.append(b)
    out.append(pts[-1])
    return out


def canon(net, w, pts):
    p = [key(q) for q in pts]
    return (net, round(w, 3), tuple(min(p, p[::-1])))


def ends(pts):
    return frozenset([key(pts[0]), key(pts[-1])])


def fmt(v):
    s = f"{v:.4f}".rstrip("0").rstrip(".")
    return s if s not in ("-0", "") else "0"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board")
    ap.add_argument("--from", dest="src", help="the edited board (default <drawing copy>/<B>.kicad_pcb)")
    ap.add_argument("--layers", default="In1.Cu,In2.Cu")
    ap.add_argument("--make-copy", action="store_true")
    ap.add_argument("--write", action="store_true")
    a = ap.parse_args()
    b = fa.Board(a.board)
    shared = paths.board_out(a.board)
    draw_dir = paths.user_draw_dir(a.board)
    if a.make_copy:
        if draw_dir.exists():
            fa.die(f"{draw_dir} exists (it may hold the user's drawing): not overwritten")
        inner = paths.inner_folders()  # fab/, boardview/, the review pages, the variant builds: not the project

        def skip(d, names):
            top = Path(d).resolve() == shared.resolve()
            return {n for n in names if (top and n in inner) or n.endswith(("-backups", ".lck")) or n == "fp-info-cache"}
        shutil.copytree(shared, draw_dir, ignore=skip)
        print(f"copied {paths.rel(shared)} -> {paths.rel(draw_dir)} (open "
              f"{paths.rel(draw_dir)}/{a.board}.kicad_pro, draw, save)")
        return
    pcb = Path(a.src) if a.src else draw_dir / f"{a.board}.kicad_pcb"
    if not pcb.exists():
        fa.die(f"no {pcb} (make the copy with --make-copy)")
    layers = a.layers.split(",")
    work = fa.work_dir(a.board)
    plan = json.loads((work / "plan.json").read_text(encoding="utf-8"))
    ox, oy = plan["board"]["origin_mm"]
    mpu = plan["mm_per_unit"]
    U = lambda p: ((p[0] - ox) / mpu, (p[1] - oy) / mpu)
    rb = json.loads((work / "readback.json").read_text(encoding="utf-8"))
    names = {}  # point key -> via / pad name
    for it in rb["items"]:
        if it["kind"] == "via":
            names[key(it["at"])] = str(it["id"])
        elif it["kind"] == "pad" and it.get("pad") not in (None, ""):
            names.setdefault(key(it["at"]), f"{it['ref']}.{it['pad']}")
    term = [it["at"] for it in rb["items"] if it["kind"] in ("via", "pad")]
    text = pcb.read_text(encoding="utf-8")
    segs, arcs = parse_tracks(text, layers)
    D = decisions.Design(a.board)
    ids = {str(t.get("id")) for t in D.tracks} | {str(v.get("id")) for v in D.vias}
    # vias in the copy vs the build (not taken: reported)
    rb_vias = {key(it["at"]) for it in rb["items"] if it["kind"] == "via"}
    cp_vias = {key(U(v)) for v in parse_vias(text)}
    if rb_vias != cp_vias:
        print(f"NOTE vias differ from the build: {len(cp_vias - rb_vias)} new / moved, {len(rb_vias - cp_vias)} gone or "
              f"moved (vias are not taken from the copy: say where they go, they are decisions of vias.yaml)")
    if arcs:
        print(f"NOTE {arcs} arc track(s) on {', '.join(layers)} not taken (draw straight segments)")
    plan_out = defaultdict(lambda: {"drop": [], "add": []})
    today = datetime.date.today().isoformat()
    n_new = 0
    for L in layers:
        mine = tidy(chains([(n, w / mpu, U(s), U(e)) for (l, n, w, s, e) in segs if l == L], term), rb, L, names)
        dec = [t for t in D.tracks if t["layer"] == L]
        # the decisions' chains, each with the decision ids it is made of
        dsegs, owner = [], []
        for t in dec:
            p = t["_pts"]
            for k in range(len(p) - 1):
                dsegs.append((t.get("net"), float(t.get("w")), tuple(p[k]), tuple(p[k + 1])))
                owner.append(str(t["id"]))
        dch = chains(dsegs, term)
        seg_owner = {canon(n, w, [a_, b_]): o for (n, w, a_, b_), o in zip(dsegs, owner)}

        def owners(net, w, pts):  # decision ids of a decision chain: owners of its original pieces inside it
            got = set()
            for k in range(len(pts) - 1):
                for c, o in seg_owner.items():
                    if c[0] == net and c[1] == round(w, 3):
                        pa, pb = c[2][0], c[2][-1]
                        if on_seg(pa, pts[k], pts[k + 1]) and on_seg(pb, pts[k], pts[k + 1]):
                            got.add(o)
            return got
        mine_c = {canon(*c): c for c in mine}
        dec_c = {canon(*c): c for c in dch}
        same = mine_c.keys() & dec_c.keys()
        gone = [dec_c[k] for k in dec_c.keys() - same]
        new = [mine_c[k] for k in mine_c.keys() - same]
        same_ids = set().union(*[owners(*dec_c[k]) for k in same]) if same else set()
        print(f"{L}: {len(dec)} decision tracks, {sum(1 for x in segs if x[0] == L)} segments in the copy; "
              f"{len(same)} chains unchanged ({len(same_ids)} decision tracks)")
        gone_by_ends = defaultdict(list)
        for c in gone:
            gone_by_ends[(c[0], ends(c[2]))].append(c)
        for c in new:
            net, w, pts = c
            match = gone_by_ends.get((net, ends(pts)))
            if match:
                old = match.pop(0)
                gone.remove(old)
                oids = sorted(owners(*old))
                tid, why = (oids[0], f"re-routed by the user in KiCad ({today}; was {', '.join(oids)}: the agent's "
                                     f"route is in git history)")
                plan_out[L]["drop"] += oids
                print(f"  re-routed {', '.join(oids)} ({net}, w {fmt(w)}): {len(old[2])} -> {len(pts)} points")
            else:
                n_new += 1
                tid = f"TU{n_new:03d}"
                while tid in ids:
                    n_new += 1
                    tid = f"TU{n_new:03d}"
                why = f"drawn by the user in KiCad ({today})"
                print(f"  new {tid} ({net or 'NO NET'}, w {fmt(w)}): {len(pts)} points, "
                      f"{names.get(key(pts[0]), 'free end')} -> {names.get(key(pts[-1]), 'free end')}")
            ids.add(tid)
            path = [names.get(key((x, y))) or f"[{fmt(x)}, {fmt(y)}]" for x, y in pts]
            plan_out[L]["add"].append(f"- {{id: {tid}, net: {json.dumps(net)}, w: {fmt(w)}, path: [{', '.join(path)}], "
                                      f"note: \"{why}\"}}")
        for c in gone:
            oids = sorted(owners(*c))
            plan_out[L]["drop"] += oids
            print(f"  removed {', '.join(oids)} ({c[0]}, w {fmt(c[1])}): not in the copy")
        # a decision track that is only partly changed (it runs on through a via / junction): its unchanged chains are
        # written again (id + "u1", "u2" ...), as they are in the copy
        for tid in sorted(set(plan_out[L]["drop"]) & same_ids):
            for j, k in enumerate(k for k in sorted(same) if tid in owners(*dec_c[k])):
                net, w, pts = mine_c[k]
                path = [names.get(key((x, y))) or f"[{fmt(x)}, {fmt(y)}]" for x, y in pts]
                plan_out[L]["add"].append(f"- {{id: {tid}u{j + 1}, net: {json.dumps(net)}, w: {fmt(w)}, path: "
                                          f"[{', '.join(path)}], note: \"the unchanged part of {tid} (the user re-routed "
                                          f"the rest in KiCad, {today})\"}}")
                print(f"  {tid} is only partly changed: its unchanged part kept as {tid}u{j + 1}")
    changes = sum(len(v["drop"]) + len(v["add"]) for v in plan_out.values())
    if not changes:
        print("no track changes")
        return
    dropped = {t for v in plan_out.values() for t in v["drop"]}
    vdir = b.dir / "decisions" / "variants"
    for f in sorted(vdir.glob("*.yaml")) if vdir.is_dir() else []:
        hit = sorted(t for t in dropped if re.search(rf"\b{re.escape(t)}\b", f.read_text(encoding="utf-8")))
        if hit:
            print(f"NOTE variants/{f.name} names {', '.join(hit)}: step 9's entries for them need redoing")
    if not a.write:
        print("(compare only: --write applies it)")
        for L, v in plan_out.items():
            for line in v["add"]:
                print(f"  {L}/user.yaml + {line}")
        return
    files = defaultdict(set)
    for L, v in plan_out.items():
        for tid in v["drop"]:
            t = next(t for t in D.tracks if str(t["id"]) == tid)
            files[t["_where"].split(" ")[0]].add(tid)
    for rel, tids in files.items():
        p = b.dir / "decisions" / rel
        lines = p.read_text(encoding="utf-8").split("\n")
        keep = []
        for ln in lines:
            m = re.match(r"- \{id: ([^,}]+)[,}]", ln)
            if m and m.group(1).strip() in tids:
                if not ln.rstrip().endswith("}"):
                    fa.die(f"{rel}: entry {m.group(1)} spans lines: take it out by hand")
                tids = tids - {m.group(1).strip()}
                continue
            keep.append(ln)
        if tids:
            fa.die(f"{rel}: entries {sorted(tids)} not found as one-line entries")
        p.write_text("\n".join(keep), encoding="utf-8", newline="\n")
        print(f"wrote {rel}: {len(lines) - len(keep)} entries taken out")
    for L, v in plan_out.items():
        if not v["add"]:
            continue
        p = b.dir / "decisions" / "tracks" / L / "user.yaml"
        head = "" if p.exists() else (f"# {a.board} {L} -- tracks drawn by the user in KiCad ({paths.rel(draw_dir)}), taken "
                                      f"by tools/kicad_import.py. They are the user's decisions: drafters keep them.\n")
        old = p.read_text(encoding="utf-8") if p.exists() else ""
        if old and not old.endswith("\n"):
            old += "\n"
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(head + old + "\n".join(v["add"]) + "\n", encoding="utf-8", newline="\n")
        print(f"wrote tracks/{L}/user.yaml: {len(v['add'])} entries")
    print(f"next: draw.py {a.board} (rebuild) and innercheck.py {a.board}; step 9 (fab sets) is out of date")


def tidy(chs, rb, L, names):
    """Router leftovers of a route moved to another layer (the user's S206 drawings, 2026-12-03): a chain lying
    wholly inside one via's copper on this layer is dropped (a stub left on the old layer), and a free chain end inside
    a via's copper but off its centre is taken onto the centre (the last segment extended when it points there, else a
    short piece added), so the track joins the via as every drawn track does."""
    vias = [(str(it["id"]), tuple(it["at"]), float((it.get("dia_by_layer") or {}).get(L, it["dia"])) / 2)
            for it in rb["items"] if it["kind"] == "via"]
    inside = lambda p: next((v for v in vias if math.dist(p, v[1]) < v[2] - 0.05), None)
    count = defaultdict(int)
    for _, _, pts in chs:
        count[key(pts[0])] += 1
        count[key(pts[-1])] += 1
    out = []
    for net, w, pts in chs:
        v = inside(pts[0])
        if v and all(math.dist(p, v[1]) < v[2] for p in pts):
            print(f"  {L} {net}: dropped a {math.dist(pts[0], pts[-1]):.2f} long piece inside {v[0]} (router leftover)")
            continue
        pts = list(pts)
        for end in (0, -1):
            p = pts[end]
            if key(p) in names or count[key(p)] > 1:
                continue  # on a via / pad centre already, or a junction of chains
            v = inside(p)
            if not v:
                continue
            q = pts[end + 1] if end == 0 else pts[end - 1]  # the neighbour along the chain
            cross = (p[0] - q[0]) * (v[1][1] - p[1]) - (p[1] - q[1]) * (v[1][0] - p[0])
            if abs(cross) < 1e-3 * max(1.0, math.dist(q, p)):
                pts[end] = v[1]
            elif end == 0:
                pts.insert(0, v[1])
            else:
                pts.append(v[1])
            print(f"  {L} {net}: end {math.dist(p, v[1]):.2f} off {v[0]}'s centre taken onto it")
        out.append((net, w, pts))
    return out


def on_seg(pk, a, b):
    """is point key pk (rounded by TOL) on segment a-b (board units)?"""
    p = (pk[0] * TOL, pk[1] * TOL)
    L = math.dist(a, b)
    if L < 1e-9:
        return math.dist(p, a) < 2 * TOL
    t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / L ** 2
    if t < -1e-6 or t > 1 + 1e-6:
        return False
    q = (a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]))
    return math.dist(p, q) < 2 * TOL


if __name__ == "__main__":
    main()
