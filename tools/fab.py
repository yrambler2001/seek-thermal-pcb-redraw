"""fab.py BOARD [--set NAME] [--no-step] -- the fab outputs (step 9) from the built boards, as decisions/fab.yaml says.

For each set in fab.yaml (the faithful build in the board folder, or a variant's build <board folder>/<variant>/;
tools/paths.py; build them first with draw.py, fab.py refuses a board older than its decision files) it writes
<board folder>/fab/<set>/:
  <set> <finish>/          Gerber X2 (fab.yaml layers only: never the User photo layers) + job file, Excellon
                           drill files + drill map, IPC-D-356 netlist, fab_notes.txt, <B>_<set>_<finish>_drawing.pdf
                           (outline with dimensions, notes, stack-up, then the drill map); the folder's name has
                           spaces for underscores (schematic/output_layout.yaml fab_finish), the files keep theirs
  <B>_<set>_<finish>.zip   that folder's fab files (what is uploaded to the fab)
  assembly/                position file and BOM (fab.yaml assembly; JLCPCB's CPL / BOM columns for assembly: jlcpcb)
  <B>_<set>.step           the board with its 3D models
One copy of the board per finish is made in work/<B>/fab/<set>/ (photos stripped, the finish, the fab origin and a
title block set: its company and the drawing PDF's /Author are the owner's published name, tools/owner.py); the built
boards are not changed. Nothing here decides: values come from fab.yaml / board.yaml.
"""
from __future__ import annotations

import argparse
import csv
import datetime
import io
import json
import re
import shutil
import subprocess
import textwrap
import uuid
import zipfile
from collections import OrderedDict
from pathlib import Path

import decisions
import fa
import kicad_photos
import paths
from owner import OWNER  # the title block's company, the drawing's /Author (the published attribution)

KCLI = paths.KICAD_CLI
NS = uuid.UUID("0b9d3c1e-5f2a-4c8e-9d7b-2e6f1a4c8b30")  # ids of the drawing items (uuid5: same on re-runs)


def run(args, what):
    r = subprocess.run([str(KCLI)] + [str(x) for x in args], capture_output=True, text=True)
    if r.returncode:
        fa.die(f"kicad-cli {what} failed:\n{r.stdout}\n{r.stderr}")
    return r.stdout


def strip_photos(text, board):
    """The fab copy holds no photo: every (image ...) block goes, the layer photos and the sensor boards' extra
    X-ray renders alike (the GitHub audit's M2; before 2026-12-12 only the 11 layer-photo ids were dropped)."""
    text = kicad_photos.drop_all_images(text)
    if "\n\t(image" in text:
        fa.die(f"{board}: an (image ...) block survived the photo strip")
    return text


def sx(s):
    return '"' + str(s).replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\n") + '"'


def gr_text(txt, at, size, key, justify="left top", thick=None):
    th = thick or round(size * 0.13, 4)
    return (f'\t(gr_text {sx(txt)}\n\t\t(at {at[0]:.4f} {at[1]:.4f} 0)\n\t\t(layer "Dwgs.User")\n'
            f'\t\t(uuid "{uuid.uuid5(NS, key)}")\n\t\t(effects\n\t\t\t(font\n\t\t\t\t(size {size} {size})\n'
            f'\t\t\t\t(thickness {th})\n\t\t\t)\n\t\t\t(justify {justify})\n\t\t)\n\t)\n')


def dimension(p0, p1, height, key, size):
    mid = ((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2)
    return (f'\t(dimension\n\t\t(type aligned)\n\t\t(layer "Dwgs.User")\n\t\t(uuid "{uuid.uuid5(NS, key)}")\n'
            f'\t\t(pts\n\t\t\t(xy {p0[0]:.4f} {p0[1]:.4f}) (xy {p1[0]:.4f} {p1[1]:.4f})\n\t\t)\n\t\t(height {height})\n'
            f'\t\t(format\n\t\t\t(prefix "")\n\t\t\t(suffix "")\n\t\t\t(units 2)\n\t\t\t(units_format 1)\n'
            f'\t\t\t(precision 3)\n\t\t)\n\t\t(style\n\t\t\t(thickness {size * 0.12:.3f})\n\t\t\t(arrow_length {size:.3f})\n'
            f'\t\t\t(text_position_mode 0)\n\t\t\t(arrow_direction outward)\n\t\t\t(extension_height {size * 0.5:.3f})\n'
            f'\t\t\t(extension_offset {size * 0.4:.3f})\n\t\t\t(keep_text_aligned yes)\n\t\t)\n'
            f'\t\t(gr_text ""\n\t\t\t(at {mid[0]:.4f} {mid[1]:.4f} 0)\n\t\t\t(layer "Dwgs.User")\n'
            f'\t\t\t(uuid "{uuid.uuid5(NS, key + "/t")}")\n\t\t\t(effects\n\t\t\t\t(font\n\t\t\t\t\t(size {size} {size})\n'
            f'\t\t\t\t\t(thickness {size * 0.13:.3f})\n\t\t\t\t)\n\t\t\t)\n\t\t)\n\t)\n')


def append_items(text, items):
    t = text.rstrip()
    if not t.endswith(")"):
        fa.die("unexpected end of the board file")
    return t[:-1] + "".join(items) + ")\n"


def set_setup(text, aux_mm, title):
    text, n = re.subn(r"\(aux_axis_origin [-0-9.]+ [-0-9.]+\)", f"(aux_axis_origin {aux_mm[0]:.4f} {aux_mm[1]:.4f})", text)
    if n != 1:
        fa.die("no aux_axis_origin in the board's setup")
    text = re.sub(r"\n\t\(title_block\n.*?\n\t\)(?=\n)", "", text, count=1, flags=re.S)
    tb = "\n\t(title_block\n" + "".join(f"\t\t({k} {sx(v)})\n" for k, v in title if not k.startswith("comment"))
    tb += "".join(f"\t\t(comment {k[7:]} {sx(v)})\n" for k, v in title if k.startswith("comment")) + "\t)"
    k = text.index('\n\t(paper "')
    e = text.index("\n", k + 1)
    return text[:e] + tb + text[e:]


def set_finish(text, kicad_name):
    text, n = re.subn(r'\(copper_finish "[^"]*"\)', f'(copper_finish "{kicad_name}")', text)
    if n != 1:
        fa.die("no stack-up finish in the board (board.yaml stackup / finish, then draw.py)")
    return text


def facts(plan, BD, stack, cr):
    """What the built board says (from its plan.json): for the notes, next to the decided text."""
    xs = [p for e in plan["outline"] for k in ("a", "b", "start", "end", "mid") for p in [e.get(k)] if p]
    x0, x1 = min(p[0] for p in xs), max(p[0] for p in xs)
    y0, y1 = min(p[1] for p in xs), max(p[1] for p in xs)
    widths = sorted({round(t["w"], 4) for t in plan["tracks"]})
    vias = OrderedDict()
    nper = sum(1 for v in plan["vias"] if v.get("dia_layers"))
    for v in plan["vias"]:
        k = (round(v["drill"], 4), round(v["dia"], 4), round(v["dia_inner"], 4) if v.get("dia_inner") else None)
        vias[k] = vias.get(k, 0) + 1
    holes = OrderedDict()
    for f in plan["footprints"]:
        for q in f["pads"]:
            if q.get("drill"):
                k = (f["ref"], round(q["drill"][0], 4), q["attrib"])
                holes[k] = holes.get(k, 0) + 1
    zmin = sorted({round(z["min_width"], 4) for z in plan["zones"] if z.get("min_width")})
    L = [f"Board outline {x1 - x0:.3f} x {y1 - y0:.3f} mm" + (f", corner radius {cr:.3f} mm" if cr else "") +
         f", {plan['board']['copper_layers']} copper layers, {plan['board']['thickness_mm']:.2f} mm.",
         "Track widths (mm): " + ", ".join(f"{w:g}" for w in widths) + ".",
         "Zone minimum widths (mm): " + ", ".join(f"{w:g}" for w in zmin) + ".",
         "Vias: " + "; ".join(f"{n} x hole {d:g} mm / pad {p:g} mm" + (f" (inner layers {q:g} mm)" if q else "")
                             for (d, p, q), n in vias.items()) + "."
         + (f" {nper} of them have a smaller pad on some layers (per-layer sizes)." if nper else ""),
         "Plated holes in parts: " + ("; ".join(f"{r} {d:g} mm ({a.upper()}) x {n}" for (r, d, a), n in holes.items())
                                      or "none (the vias are the only holes)") + "."]
    L.append("Stack-up (top to bottom, mm): " + ", ".join(f"{l} {t:g}" for l, t, *_ in stack) + ".")
    return L


def corner_radius(D):
    """The outline's corner radius in mm when every outline arc has the same radius (board Mosaic_PCB604_REV_B: 4 rounded corners);
    None for an outline with several radii (board Nano_PCB5070_REV_8: the drawing's Edge.Cuts shows them, the notes give them)."""
    rs = {round(D.L(e["r"]) * D.b.mm_per_unit, 4) for e in D.outline if e.get("kind") == "arc" and e.get("r") is not None}
    return rs.pop() if len(rs) == 1 else None


def write_bom(parts, skip, path, jlcpcb=False):
    """The BOM from the parts (parts.yaml): one line per value + MPN + manufacturer + replacement MPN + replacement
    manufacturer + description + land type, parts in `skip` (fab.yaml assembly not_placed) left out. Columns: ours
    (with the part fields of the schematic stage: MPN, Manufacturer, Replacement MPN / Manufacturer (a second source,
    RP 2026-12-07; empty where the part has none), Description: the ratings live there, the value is the bare value),
    or JLCPCB's for assembly: jlcpcb (the main part only: its format has no second-source column, so its lines are
    grouped without the replacement fields). Returns the groups."""
    groups = OrderedDict()
    fld = lambda p, k: str(p.get(k, "") or "")
    for p in parts:
        if str(p["ref"]) in skip:
            continue
        alt = ("", "") if jlcpcb else (fld(p, "replacement_mpn"), fld(p, "replacement_manufacturer"))
        k = (str(p.get("value", "")), fld(p, "mpn"), fld(p, "manufacturer")) + alt + (fld(p, "description"), p["fp"])
        groups.setdefault(k, []).append(p)
    key = lambda r: (re.sub(r"\d+", "", r), int(re.sub(r"\D+", "", r) or 0))
    with open(path, "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        if jlcpcb:
            w.writerow(["Comment", "Designator", "Footprint", "JLCPCB Part #"])
        else:
            w.writerow(["Item", "Qty", "Designators", "Value", "MPN", "Manufacturer", "Replacement MPN",
                        "Replacement Manufacturer", "Description", "Land pattern", "Side"])
        for i, ((val, mpn, mfr, alt_mpn, alt_mfr, desc, fp), ps) in enumerate(
                sorted(groups.items(), key=lambda kv: key(str(kv[1][0]["ref"])))):
            refs = ",".join(sorted((str(p["ref"]) for p in ps), key=key))
            if jlcpcb:
                w.writerow([f"{val} {mpn}".strip(), refs, fp, ""])
            else:
                w.writerow([i + 1, len(ps), refs, val, mpn, mfr, alt_mpn, alt_mfr, desc, fp,
                            "/".join(sorted({p["side"] for p in ps}))])
    return groups


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("board")
    ap.add_argument("--set", metavar="NAME", help="only this set of fab.yaml")
    ap.add_argument("--no-step", action="store_true", help="skip the STEP export (slow)")
    a = ap.parse_args()
    D = decisions.Design(a.board)
    b, B = D.b, a.board
    F = fa.load_yaml(b.dir / "decisions" / "fab.yaml") or {}
    BD = D.board
    mpu = b.mm_per_unit
    org = [D.L(v) for v in BD["kicad_origin"]]
    oat = [D.L(v) for v in F["origin"]["at"]]
    aux = ((org[0] + oat[0]) * mpu, (org[1] + oat[1]) * mpu)
    ddir = b.dir / "decisions"
    base_files = [q for q in ddir.rglob("*.yaml") if q.name != "fab.yaml" and "variants" not in q.relative_to(ddir).parts]
    sets = [s for s in F["sets"] if not a.set or s["name"] == a.set]
    if not sets:
        fa.die(f"no set {a.set!r} in fab.yaml")
    import draw  # stack-up helpers (the same code that wrote it)
    stack = draw.stackup_items(BD, lambda v: D.L(v) * mpu)
    cr = corner_radius(D)
    for s in sets:
        name, var = s["name"], s.get("variant")
        src = paths.build_out(B, var)
        plan_p = fa.work_dir(B) / ("variants/" + var if var else "") / "plan.json"
        pcb = src / f"{B}.kicad_pcb"
        newest = max(q.stat().st_mtime for q in base_files + ([ddir / "variants" / f"{var}.yaml"] + list((ddir / "variants").glob(f"{var}.*.yaml")) if var else []))
        if not pcb.exists() or pcb.stat().st_mtime < newest:
            fa.die(f"{pcb} is missing or older than the decision files: run draw.py {B}"
                   f"{' --variant ' + var if var else ''} --drc first")
        plan = json.loads(plan_p.read_text(encoding="utf-8"))
        dst = paths.fab_out(B, name)
        tmp = fa.work_dir(B) / "fab" / name
        for d in (dst, tmp):
            if d.exists():
                shutil.rmtree(d)
            d.mkdir(parents=True)
        for n in (f"{B}.kicad_pro", f"{B}.kicad_dru", "fp-lib-table"):
            if (src / n).exists():
                shutil.copyfile(src / n, tmp / n)
        for n in (f"{B}.pretty", "3dmodels"):
            if (src / n).is_dir():
                shutil.copytree(src / n, tmp / n)
        base = strip_photos(pcb.read_text(encoding="utf-8"), B)
        today = datetime.date.today().isoformat()
        fx = facts(plan, BD, stack, cr)
        notes_t = F["notes"][name]
        for fin in s["finishes"]:
            kname = decisions.FINISHES[fin]
            ftext = F["finish_text"][fin]
            tag = f"{B}_{name}_{fin}"
            mk = F["marking"]
            title = [("title", f"Board {B} redraw: {name} set, {ftext.split(' (')[0]}"), ("date", today),
                     ("rev", str(mk["rev"])), ("company", OWNER),
                     ("comment1", "Fab drawing: outline, notes, stack-up (page 1); drill map (page 2)"),
                     ("comment2", f"Original marking {mk['text']}; set '{name}'; finish {fin}")]
            text = set_finish(set_setup(base, aux, title), kname)
            board = tmp / f"{B}.kicad_pcb"
            board.write_text(text, encoding="utf-8")
            fd = paths.fab_finish_dir(B, name, fin)
            fd.mkdir()
            ga = ["pcb", "export", "gerbers", "-o", fd, "--layers", ",".join(F["layers"]), "--use-drill-file-origin",
                  "--precision", str(F["gerber"]["precision"])]
            if F["gerber"].get("subtract_mask_from_silk"):
                ga.append("--subtract-soldermask")
            if not F["gerber"].get("x2", True):
                ga.append("--no-x2")
            if not F["gerber"].get("netlist_attributes", True):
                ga.append("--no-netlist")
            run(ga + [board], "gerbers")
            dr = F["drill"]
            da = ["pcb", "export", "drill", "-o", str(fd) + "/", "--format", "excellon", "--drill-origin", "plot",
                  "--excellon-units", dr["units"], "--excellon-zeros-format", dr["zeros"],
                  "--excellon-oval-format", dr["oval"], "--generate-map", "--map-format", dr["map"]]
            if dr.get("separate_pth_npth"):
                da.append("--excellon-separate-th")
            run(da + [board], "drill")
            run(["pcb", "export", "ipcd356", "-o", fd / f"{B}.d356", board], "ipcd356")
            # notes
            notes = [n.replace("{finish}", ftext) for n in notes_t]
            body = [f"Board {B} ({name} set), finish {fin}. Fab notes ({today}).", ""]
            body += [f"{i + 1}. {n}" for i, n in enumerate(notes)]
            body += ["", "From the files:"] + [f"- {x}" for x in fx]
            files = sorted(p.name for p in fd.iterdir())
            body += ["", "Files: " + ", ".join(files + ["fab_notes.txt", f"{tag}_drawing.pdf"])]
            (fd / "fab_notes.txt").write_text("\n".join(body) + "\n", encoding="utf-8")
            # drawing (page 1): outline + dimensions + notes, drill shapes; page 2: the drill map
            x0, y0 = org[0] * mpu, org[1] * mpu
            xs = [p for e in plan["outline"] for k in ("a", "b", "start", "end", "mid") for p in [e.get(k)] if p]
            W = max(p[0] for p in xs) - min(p[0] for p in xs)
            H = max(p[1] for p in xs) - min(p[1] for p in xs)
            sz = round(max(W, H) / 40, 3)
            items = [dimension((x0, y0), (x0 + W, y0), -3 * sz, f"{tag}/dimW", sz),
                     dimension((x0, y0 + H), (x0, y0), -3 * sz, f"{tag}/dimH", sz)]
            if cr:
                items.append(gr_text(f"4 x R {cr:.3f} mm", (x0 + W + 0.5 * sz, y0 + H + 1.5 * sz), sz, f"{tag}/r"))
            items.append(gr_text(f"Origin (0, 0) of the fab files: this corner", (x0, y0 + H + 1.5 * sz), sz * 0.8,
                                 f"{tag}/o"))
            wrap = lambda t, w=95: textwrap.wrap(t, w) or [""]
            lines = [f"FAB NOTES: board {B}, {name} set, finish {fin}"]
            for i, n in enumerate(notes):
                ww = wrap(n)
                lines += [f"{i + 1}. {ww[0]}"] + [f"    {x}" for x in ww[1:]]
            lines += ["", "FROM THE FILES"]
            for x in fx:
                ww = wrap(x)
                lines += [f"- {ww[0]}"] + [f"  {x2}" for x2 in ww[1:]]
            items.append(gr_text("\n".join(lines), (x0 + W + 6 * sz, y0 - 3 * sz), sz * 0.9, f"{tag}/notes"))
            dtext = append_items(text, items)
            dboard = tmp / "drawing" / f"{B}.kicad_pcb"
            dboard.parent.mkdir(exist_ok=True)
            for n in (f"{B}.kicad_pro", f"{B}.kicad_dru", "fp-lib-table"):
                if (tmp / n).exists():
                    shutil.copyfile(tmp / n, dboard.parent / n)
            dboard.write_text(dtext, encoding="utf-8")
            p1 = tmp / "drawing" / "page1.pdf"
            run(["pcb", "export", "pdf", "-o", p1, "--layers", "Edge.Cuts,Dwgs.User", "--mode-single",
                 "--include-border-title", "--scale", "0", "--drill-shape-opt", "2", "--black-and-white", dboard], "pdf")
            from pypdf import PdfWriter
            wr = PdfWriter()
            wr.append(str(p1))
            has_npth = any(q["attrib"] == "npth" for f in plan["footprints"] for q in f["pads"])
            for m in sorted(fd.glob("*drl_map.pdf")):
                if "NPTH" not in m.name or has_npth:
                    wr.append(str(m))
            wr.add_metadata({"/Author": OWNER})  # metadata only: the pages are as kicad-cli plotted them
            with open(fd / f"{tag}_drawing.pdf", "wb") as fh:
                wr.write(fh)
            zp = dst / f"{tag}.zip"
            with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
                for p in sorted(fd.iterdir()):
                    z.write(p, p.name)
            print(f"{name} / {fin}: {len(list(fd.iterdir()))} files in {paths.rel(fd)}, zip "
                  f"{zp.stat().st_size / 1e3:.0f} kB")
        # assembly (one per set: the finish does not change it); the last finish's board copy is in tmp
        board = tmp / f"{B}.kicad_pcb"
        asm = dst / "assembly"
        asm.mkdir()
        skip = {str(r) for r in F["assembly"].get("not_placed", [])}
        raw = tmp / "pos_raw.csv"
        run(["pcb", "export", "pos", "-o", raw, "--format", "csv", "--units", F["assembly"]["units"], "--side", "both",
             "--use-drill-file-origin", board], "pos")
        rows = [r for r in csv.DictReader(io.StringIO(raw.read_text(encoding="utf-8"))) if r["Ref"] not in skip]
        parts = {str(p["ref"]): p for p in D.parts}
        if s.get("assembly") == "jlcpcb":
            with open(asm / f"{B}_{name}_CPL.csv", "w", newline="", encoding="utf-8") as fh:
                w = csv.writer(fh)
                w.writerow(["Designator", "Mid X", "Mid Y", "Layer", "Rotation"])
                for r in rows:
                    w.writerow([r["Ref"], f'{float(r["PosX"]):.4f}mm', f'{float(r["PosY"]):.4f}mm',
                                "Top" if r["Side"] == "top" else "Bottom", f'{float(r["Rot"]):g}'])
        else:
            with open(asm / f"{B}_{name}_pos.csv", "w", newline="", encoding="utf-8") as fh:
                w = csv.writer(fh)
                w.writerow(["Ref", "Value", "Land pattern", "X (mm)", "Y (mm)", "Rotation", "Side"])
                for r in rows:
                    w.writerow([r["Ref"], parts[r["Ref"]].get("value", ""), r["Package"], r["PosX"], r["PosY"],
                                r["Rot"], r["Side"]])
        groups = write_bom(D.parts, skip, asm / f"{B}_{name}_BOM.csv", s.get("assembly") == "jlcpcb")
        print(f"{name}: assembly {len(rows)} placements, {len(groups)} BOM lines in {paths.rel(asm)}")
        if not a.no_step:
            st = dst / f"{B}_{name}.step"
            run(["pcb", "export", "step", "-o", st, "--drill-origin", "--subst-models", "-f", board], "step")
            print(f"{name}: STEP {st.stat().st_size / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
