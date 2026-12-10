"""rename_check.py -- the board rename's verification (rename_plan.md 5.1.2 and 5.2: V1-V10). Report-only: it changes
nothing in the project and decides nothing; it writes only its snapshot folder and its report.

  rename_check.py --snapshot work/rename_before [--logs work/rename/logs] [--tag rn0]
      step S2 (rn0_baseline.sh calls it after the baseline rebuild, old names): copies what the checks compare into
      the snapshot folder (refuses an existing one; never touched later):
        meta.json                       BASE commit, boards, pairs, date
        manifest.json                   sha256 of every file in the board folders A/ B/ C/ D/ (tracked and ignored)
        boards/<B>/pcb/<build>/         readback.json, drc.json (build: shared, jlcpcb, pcbway)
        boards/<B>/sch/                 out/<B>/: *.kicad_sch, <B>.kicad_pro, fp-lib-table, sym-lib-table,
                                        family.kicad_sym; netlist.xml (a fresh kicad-cli kicadxml export);
                                        schcheck.json (work/<B>/schematic/check/)
        boards/<B>/fab/<set>/           first/ (the first finish's folder: Gerbers, drill + maps, job file, d356,
                                        fab_notes.txt, drawing), notes/<finish>.txt (every finish), assembly/,
                                        zips.json (every zip's file list), step.json (size)
        pairs/<stem>/                   out/pairs/<stem>/ the same files + netlist.xml + check/schcheck.json
        logs/                           the baseline run's logs (<tag>_*)
  rename_check.py [--before work/rename_before] [--plan work/rename/plan.yaml] [--logs work/rename/logs]
                  [--tag rn1] [--before-tag rn0] [--report FILE] [--only V4,V6] [--identity]
      V1-V10 of the renamed tree (the rebuild rn1_rebuild.sh made) against the snapshot; every difference is listed
      as EXPECTED (with the reason) or UNEXPECTED; exit 0 only when nothing is UNEXPECTED or missing.
      --identity: every board maps to itself (a test of the checks on a tree that was not renamed).

Names: schematic/rename/boards.yaml (boards, pair_prefix, land_types) and boards_text.yaml (the emitted texts). The
before side is mapped to the new names in known contexts only (file names, lib nicknames, project names, sheet
paths, the pair ref prefix, the planned texts; board letters elsewhere through the residual scan's false-positive
list), UUIDs are numbered in order of first appearance per file; then before and after must be equal.
  V1  moves: the manifest (every file at its new place, same sha256 unless a planned edit); the first commit after
      BASE = exactly the planned moves (same blobs, nothing else)
  V2  content edits: BASE's blob + the plan's changes = HEAD's blob (line ends normalised); docs may hold more
      (the D1b prose of the docs agents: listed)
  V3  the residual scan (tools/board_rename.py's) of the working tree: no hit outside the kept classes
  V4  PCB x 3 builds + selftest: the draw logs' readback / DRC lines; samecopper on the snapshot's readback (land
      types and symbol-link paths / sheet files mapped) vs the new build: IDENTICAL
  V5  schematic per board: sch.py's error / warning line, schcheck's ERC / Parity / Netlist / names / Drawing lines
  V6  schematic files compared as text (UUIDs numbered, names mapped)
  V7  netlists (kicadxml) compared: components (ref, value, footprint, fields, sheet path) and nets (name, nodes)
  V8  pairs: publish / schcheck --pair / lint lines from the logs; V6 / V7 on the pair folders (the overview's
      texts compared as sets: re-wrapped lines listed as EXPECTED, look at page 1)
  V9  fab per board x set: file lists, CSVs, d356, drill / job / Gerber files (headers dropped; copper rasterised
      when the fill differs), fab notes, drawing text (pdftotext), STEP size, gerbcheck lines
  V10 schematic review pages: exit line, sheet count, PDF written
"""
from __future__ import annotations

import argparse
import datetime
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict
from pathlib import Path

import yaml

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(HERE))
import board_rename as BR  # noqa: E402

KCLI = Path(r"C:\Program Files\KiCad\10.0\bin\kicad-cli.exe")
BUILDS = {"shared": "", "jlcpcb": "variants/jlcpcb", "pcbway": "variants/pcbway"}
SETS = ("faithful", "jlcpcb", "pcbway")
UUID = re.compile(r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}")
SCH_TABLES = ("fp-lib-table", "sym-lib-table", "family.kicad_sym")


def die(msg):
    print(f"rename_check: {msg}", file=sys.stderr)
    sys.exit(2)


def sha_file(p):
    h = hashlib.sha256()
    with open(p, "rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def rtext(p):
    return Path(p).read_text(encoding="utf-8", errors="replace")


def git(*a, check=True):
    r = subprocess.run(["git", *a], cwd=ROOT, capture_output=True, encoding="utf-8", errors="replace")
    if check and r.returncode:
        die(f"git {' '.join(a)}: {r.stderr.strip()}")
    return r.stdout


def export_netlist(sch, out):
    r = subprocess.run([str(KCLI), "sch", "export", "netlist", "--format", "kicadxml", "-o", str(out), str(sch)],
                       capture_output=True, text=True, timeout=600)
    return r.returncode == 0 and Path(out).is_file()


# =========================================================================================== names
class Names:
    """The mapping old -> new in the contexts the generated files use."""

    def __init__(self, identity=False):
        dec, texts = BR.load_decisions()
        self.dec = dec
        self.B = {str(k): (str(k) if identity else str(v)) for k, v in dec["boards"].items()}
        self.sensors = [str(s) for s in dec["sensors"]]
        self.land = {} if identity else {str(k): str(v) for k, v in (dec.get("land_types") or {}).items()}
        self.pprefix = {str(k): str(v) for k, v in (dec.get("pair_prefix") or {}).items()}
        self.texts = [] if identity else [(e["old"], e["new"]) for e in texts
                                          if isinstance(e, dict) and e.get("old") != e.get("new")]
        self.fps = [re.compile(str(x["re"])) for x in dec.get("not_board_ids") or []]
        L = "".join(self.B)
        self.tok = re.compile(rf"(?<![A-Za-z0-9_])[{L}](?![A-Za-z0-9_])")
        self.identity = identity

    def boards(self):
        return [(o, n) for o, n in self.B.items()] + [(s, s) for s in self.sensors]

    def pair_new(self, pair):
        s, m = pair.split("+")
        return f"{s}+{self.B.get(m, m)}"

    def tokens(self, s):
        """Board letters (outside the false-positive spans) -> new names."""
        spans = [(q.start(), q.end()) for rx in self.fps for q in rx.finditer(s)]
        return self.tok.sub(lambda q: q.group(0) if any(a <= q.start() < b for a, b in spans)
                            else self.B.get(q.group(0), q.group(0)), s)

    def emitted(self, s, esc=None):
        for o, n in self.texts:
            if esc:
                o, n = esc(o), esc(n)
            if o in s:
                s = s.replace(o, n)
        for o, n in self.land.items():
            s = re.sub(rf"\b{re.escape(o)}(?=\b|__)", n, s)
        return s

    def files(self, s, old, new):
        """Generated file names / project names / lib nicknames of a board."""
        if old == new:
            return s
        o = re.escape(old)
        s = re.sub(rf'(?<![A-Za-z0-9_]){o}(?=\.kicad_\w+|\.pretty|\.d356|\.step|\.xml|_\w+\.kicad_sch)', new, s)
        s = re.sub(rf'(?<![A-Za-z0-9_]){o}(?=-(?:F|B|In\d)_\w+|-(?:Edge_Cuts|PTH|NPTH|job)\b)', new, s)
        s = re.sub(rf'(?<![A-Za-z0-9_]){o}(?=_(?:faithful|jlcpcb|pcbway|schematic)\b)', new, s)
        s = re.sub(rf'\(project "{o}"', f'(project "{new}"', s)
        s = re.sub(rf'(?<=")({o}):', rf"{new}:", s)                       # lib nickname "A:SMD0402..."
        s = re.sub(rf'\(name "{o}"\)', f'(name "{new}")', s)
        s = re.sub(rf'"name": "{o}"', f'"name": "{new}"', s)
        s = re.sub(rf'\(property "Sheetname" "{o}"', f'(property "Sheetname" "{new}"', s)
        s = re.sub(rf'(?<=[/\\]){o}(?=[/\\]{o}\.pretty)', new, s)          # ../../A/A.pretty
        return s

    def pair(self, s, pair, old_prefix):
        """A pair project's strings: stem, the main board's prefix, sheet paths /A/."""
        sensor, main = pair.split("+")
        newm = self.B.get(main, main)
        newp = self.pprefix.get(newm, f"{newm}_") if not self.identity else old_prefix
        s = s.replace(f"{sensor}_{main}", f"{sensor}_{newm}").replace(f"{sensor}+{main}", f"{sensor}+{newm}")
        s = re.sub(rf"(?<![A-Za-z0-9_]){re.escape(old_prefix)}(?=[A-Za-z0-9+~*)])", newp, s)
        s = re.sub(rf"(?<![A-Za-z0-9_])/{re.escape(main)}/", f"/{newm}/", s)
        return s


# =========================================================================================== snapshot
def snapshot(a):
    N = Names()
    dst = Path(a.snapshot)
    if not dst.is_absolute():
        dst = ROOT / dst
    if dst.exists():
        die(f"{dst} exists: a snapshot is made once (delete it by hand to make a new one)")
    dst.mkdir(parents=True)
    pairs = sorted(p.stem for p in (ROOT / "schematic_common" / "pairs").glob("*.yaml"))
    meta = {"made": datetime.datetime.now().isoformat(timespec="seconds"), "base": git("rev-parse", "HEAD").strip(),
            "boards": [b for b, _ in N.boards()], "pairs": pairs, "tag": a.tag}
    problems = []
    man = {}
    for b in N.B:
        for dp, dn, fn in os.walk(ROOT / b):
            for f in fn:
                p = Path(dp) / f
                man[p.relative_to(ROOT).as_posix()] = sha_file(p)
    (dst / "manifest.json").write_text(json.dumps(man, indent=0, sort_keys=True), encoding="utf-8")
    for b, _n in N.boards():
        d = dst / "boards" / b
        for build, sub in BUILDS.items():
            src = ROOT / "work" / b / sub
            (d / "pcb" / build).mkdir(parents=True)
            for f in ("readback.json", "drc.json"):
                if (src / f).is_file():
                    shutil.copy2(src / f, d / "pcb" / build / f)
                else:
                    problems.append(f"{b} {build}: no {src / f}")
        o = ROOT / "out" / b
        (d / "sch").mkdir(parents=True)
        for f in list(o.glob("*.kicad_sch")) + [o / f"{b}.kicad_pro"] + [o / t for t in SCH_TABLES]:
            if f.is_file():
                shutil.copy2(f, d / "sch" / f.name)
        if not export_netlist(o / f"{b}.kicad_sch", d / "sch" / "netlist.xml"):
            problems.append(f"{b}: netlist export failed")
        sj = ROOT / "work" / b / "schematic" / "check" / "schcheck.json"
        if sj.is_file():
            shutil.copy2(sj, d / "sch" / "schcheck.json")
        for st in SETS:
            fd = o / "fab" / st
            if not fd.is_dir():
                problems.append(f"{b}: no {fd}")
                continue
            t = d / "fab" / st
            fins = sorted(p for p in fd.iterdir() if p.is_dir() and p.name.startswith(f"{b}_{st}_"))
            if fins:
                shutil.copytree(fins[0], t / "first")
                (t / "first_name.txt").write_text(fins[0].name, encoding="utf-8")
            (t / "notes").mkdir(parents=True, exist_ok=True)
            for fin in fins:
                if (fin / "fab_notes.txt").is_file():
                    shutil.copy2(fin / "fab_notes.txt", t / "notes" / f"{fin.name}.txt")
            if (fd / "assembly").is_dir():
                shutil.copytree(fd / "assembly", t / "assembly")
            zips = {}
            import zipfile
            for z in sorted(fd.glob("*.zip")):
                with zipfile.ZipFile(z) as zf:
                    zips[z.name] = sorted(i.filename for i in zf.infolist())
            (t / "zips.json").write_text(json.dumps(zips, indent=1), encoding="utf-8")
            (t / "step.json").write_text(json.dumps({p.name: p.stat().st_size for p in fd.glob("*.step")}),
                                         encoding="utf-8")
    for pair in pairs:
        stem = pair.replace("+", "_")
        o = ROOT / "out" / "pairs" / stem
        d = dst / "pairs" / stem
        d.mkdir(parents=True)
        for f in list(o.glob("*.kicad_sch")) + [o / f"{stem}.kicad_pro"] + [o / t for t in SCH_TABLES]:
            if f.is_file():
                shutil.copy2(f, d / f.name)
        if not export_netlist(o / f"{stem}.kicad_sch", d / "netlist.xml"):
            problems.append(f"{stem}: netlist export failed")
        if (o / "check" / "schcheck.json").is_file():
            shutil.copy2(o / "check" / "schcheck.json", d / "schcheck.json")
    logs = Path(a.logs) if Path(a.logs).is_absolute() else ROOT / a.logs
    (dst / "logs").mkdir()
    for f in sorted(logs.glob(f"{a.tag}*")):
        shutil.copy2(f, dst / "logs" / f.name)
    meta["problems"] = problems
    (dst / "meta.json").write_text(json.dumps(meta, indent=1), encoding="utf-8")
    print(f"snapshot {dst.relative_to(ROOT) if dst.is_relative_to(ROOT) else dst}: {len(man)} board files in the "
          f"manifest, {len(N.boards())} boards, {len(pairs)} pairs, {len(list((dst / 'logs').iterdir()))} logs; "
          f"{len(problems)} problems")
    for p in problems:
        print("  PROBLEM:", p)
    return 1 if problems else 0


# =========================================================================================== the checks
class Report:
    def __init__(self):
        self.rows = defaultdict(list)       # check -> [(status, text)]

    def add(self, check, status, text):
        self.rows[check].append((status, text))

    def ok(self, check, text):
        self.add(check, "OK", text)

    def exp(self, check, text):
        self.add(check, "EXPECTED", text)

    def bad(self, check, text):
        self.add(check, "UNEXPECTED", text)

    def missing(self, check, text):
        self.add(check, "MISSING", text)

    def failed(self):
        return sum(1 for rs in self.rows.values() for s, _ in rs if s in ("UNEXPECTED", "MISSING"))


def norm_uuids(s):
    seen = {}

    def sub(m):
        return seen.setdefault(m.group(0), f"U{len(seen)}")
    return UUID.sub(sub, s)


def lf(s):
    return s.replace("\r\n", "\n")


def diff_lines(a, b, limit=8):
    import difflib
    out = []
    for ln in difflib.unified_diff(a.split("\n"), b.split("\n"), "before (mapped)", "after", n=0, lineterm=""):
        if ln.startswith(("---", "+++", "@@")):
            continue
        out.append(ln[:220])
        if len(out) >= limit:
            out.append("...")
            break
    return out


class Checker:
    def __init__(self, a):
        self.a = a
        self.N = Names(identity=a.identity)
        self.before = Path(a.before) if Path(a.before).is_absolute() else ROOT / a.before
        if not (self.before / "meta.json").is_file():
            die(f"no snapshot {self.before} (rn0_baseline.sh makes it)")
        self.meta = json.loads(rtext(self.before / "meta.json"))
        self.plan = None
        pp = Path(a.plan) if Path(a.plan).is_absolute() else ROOT / a.plan
        if pp.is_file():
            self.plan = yaml.safe_load(rtext(pp))
        self.logs = Path(a.logs) if Path(a.logs).is_absolute() else ROOT / a.logs
        self.R = Report()
        self.tmp = Path(tempfile.mkdtemp(prefix="rename_check_"))

    # ---------------------------------------------------------------- helpers
    def log(self, tag, name):
        """A log of the run `tag` (rn0 logs from the snapshot, others from --logs)."""
        p = (self.before / "logs" / f"{tag}_{name}.log") if tag == self.a.before_tag else (self.logs / f"{tag}_{name}.log")
        return rtext(p) if p.is_file() else None

    def lines(self, text, rx):
        return [ln.rstrip() for ln in (text or "").split("\n") if re.search(rx, ln)]

    def map_line(self, s, old, new):
        s = self.N.files(s, old, new)
        s = re.sub(rf"(?<![A-Za-z0-9_.\\/-]){re.escape(old)}(?=[/\\](?:decisions|netlist|reviews|schematic|README))",
                   new, s)
        s = re.sub(rf"\b(out|work)([/\\]){re.escape(old)}(?![A-Za-z0-9_])", rf"\g<1>\g<2>{new}", s)
        return self.N.tokens(s) if old != new else s

    def compare_lines(self, check, what, before, after, old, new):
        if before is None or after is None or (not before and not after):
            self.R.missing(check, f"{what}: log line(s) missing (before {len(before or [])}, after {len(after or [])})")
            return
        b = [self.map_line(x, old, new) for x in before]
        if b == after:
            self.R.ok(check, f"{what}: {len(after)} line(s) equal")
        else:
            self.R.bad(check, f"{what}: lines differ: " + " | ".join(diff_lines("\n".join(b), "\n".join(after), 6)))

    # ---------------------------------------------------------------- V1
    def v1(self):
        man = json.loads(rtext(self.before / "manifest.json"))
        planned = {}
        if self.plan:
            for e in self.plan.get("edits", []) + self.plan.get("docs", []):
                planned[e["base"]] = e
        moved, missing, changed, edited, docs_more = 0, [], [], 0, []
        seen_new = set()
        for old, h in man.items():
            top, rest = old.split("/", 1)
            new = f"{self.N.B.get(top, top)}/{rest}"
            seen_new.add(new)
            p = ROOT / new
            if not p.is_file():
                missing.append(new)
                continue
            h2 = sha_file(p)
            if h2 == h:
                moved += 1
            elif old in planned:
                if h2 == planned[old]["sha256_after"]:
                    edited += 1
                elif old.endswith(".md"):
                    docs_more.append(new)
                else:
                    changed.append(f"{new} (planned edit, but not the planned text)")
            else:
                changed.append(new)
        extra = []
        for o, n in self.N.B.items():
            for dp, dn, fn in os.walk(ROOT / n):
                for f in fn:
                    r = (Path(dp) / f).relative_to(ROOT).as_posix()
                    if r not in seen_new:
                        extra.append(r)
        self.R.ok("V1", f"manifest: {moved} files at their new place with the same sha256, {edited} edited as planned")
        if docs_more:
            self.R.exp("V1", f"{len(docs_more)} docs edited as planned and more (D1b prose / mapping notes): "
                       + ", ".join(docs_more[:6]))
        for m in missing[:30]:
            self.R.bad("V1", f"missing at its new place: {m}")
        for c in changed[:30]:
            self.R.bad("V1", f"content changed (not planned): {c}")
        if extra:
            self.R.exp("V1", f"{len(extra)} files in the new board folders that were not in the snapshot (written "
                       f"after S2, e.g. reviews): " + ", ".join(extra[:8]))
        if not self.plan:
            self.R.missing("V1", "no plan: the moves commit not checked")
            return
        base = self.plan["base"]
        commits = git("rev-list", "--reverse", f"{base}..HEAD").split()
        if not commits:
            self.R.missing("V1", f"no commit after BASE {base[:7]}: the moves are not committed")
            return
        c1 = commits[0]
        a_, b_ = BR.tree_at(base), BR.tree_at(c1)
        mv = {}
        for m in self.plan["moves"]:
            if m["kind"] == "folder":
                for f in a_:
                    if f.startswith(m["from"] + "/"):
                        mv[f] = m["to"] + f[len(m["from"]):]
            else:
                mv[m["from"]] = m["to"]
        bad = []
        for f, blob in a_.items():
            t = mv.get(f, f)
            if b_.get(t) != blob:
                bad.append(f"{f} -> {t}: {'missing' if t not in b_ else 'content differs'}")
            if f in mv and f in b_:
                bad.append(f"{f}: still present")
        extra_c1 = sorted(set(b_) - {mv.get(f, f) for f in a_})
        status = git("diff", "--name-status", "-M100%", base, c1)
        kinds = Counter(ln.split("\t")[0] for ln in status.splitlines() if ln.strip())
        if not bad and not extra_c1:
            self.R.ok("V1", f"commit {c1[:7]} (first after BASE): {len(mv)} planned renames, every blob the same, "
                      f"nothing else; git: {dict(kinds)}")
        else:
            for x in bad[:20]:
                self.R.bad("V1", f"commit {c1[:7]}: {x}")
            for x in extra_c1[:20]:
                self.R.bad("V1", f"commit {c1[:7]}: file not in the plan: {x}")

    # ---------------------------------------------------------------- V2
    def v2(self):
        if not self.plan:
            self.R.missing("V2", "no plan")
            return
        base = self.plan["base"]
        for sect in ("edits", "docs"):
            for e in self.plan.get(sect, []):
                try:
                    old = git("show", f"{base}:{e['base']}")
                    head = git("show", f"HEAD:{e['path']}", check=False)
                except SystemExit:
                    self.R.missing("V2", f"{e['base']}: not in BASE")
                    continue
                if not head:
                    self.R.missing("V2", f"{e['path']}: not in HEAD")
                    continue
                try:
                    want = BR.apply_changes(lf(old), e["changes"])
                except ValueError as x:
                    self.R.bad("V2", f"{e['path']}: the plan does not apply to BASE's blob: {x}")
                    continue
                if lf(head) == want:
                    self.R.ok("V2", f"{e['path']}: {len(e['changes'])} planned changes, nothing else")
                elif sect == "docs":
                    more = diff_lines(want, lf(head), 3)
                    n = sum(1 for x in BR.changed_lines(want, lf(head)) or []) if BR.changed_lines(want, lf(head)) \
                        is not None else "?"
                    self.R.exp("V2", f"{e['path']}: the planned changes + more lines ({n}; D1b prose / mapping "
                               f"note): {' | '.join(more)}")
                else:
                    self.R.bad("V2", f"{e['path']}: differs from BASE + plan: " + " | ".join(diff_lines(want, lf(head), 4)))

    # ---------------------------------------------------------------- V3
    def v3(self):
        dec, texts = BR.load_decisions()
        P = BR.Planner(dec, texts)
        tree = [(p, BR.read(p), p) for p in BR.text_files(P.files)]
        sc = BR.run_scan(P, tree)
        self.R.ok("V3", "kept: " + "; ".join(f"{k} {n}" for k, n in sc.kept.most_common(8)) + " ...")
        if not sc.listed:
            self.R.ok("V3", "no hit outside the kept classes")
        for h in sc.listed[:60]:
            self.R.bad("V3", f"{h['file']}:{h['line']} [{h['place']}{', ' + h['strong'] if h['strong'] else ''}] "
                       f"{h['text'][:150]}")

    # ---------------------------------------------------------------- V4
    def mapped_readback(self, src, dst, after_rb, old, new):
        rb = json.loads(rtext(src / "readback.json"))
        aft = {it["ref"]: it for it in after_rb["items"] if it["kind"] == "footprint"}
        for it in rb["items"]:
            if it["kind"] != "footprint":
                continue
            for o, n in self.N.land.items():
                if it.get("fp", "").startswith(o) and (it["fp"] == o or it["fp"].startswith(o + "__")):
                    it["fp"] = n + it["fp"][len(o):]
            a2 = aft.get(it["ref"])
            if it.get("sheetfile"):
                it["sheetfile"] = self.N.files(it["sheetfile"], old, new)
            if a2 and it.get("path") and a2.get("path") and it["path"].count("/") == a2["path"].count("/"):
                it["path"] = a2["path"]                              # new UUIDs, the same number of levels
            if isinstance(it.get("fields"), str):
                it["fields"] = self.N.emitted(it["fields"])
            elif isinstance(it.get("fields"), dict):
                it["fields"] = {k: self.N.emitted(v) if isinstance(v, str) else v for k, v in it["fields"].items()}
        dst.mkdir(parents=True, exist_ok=True)
        (dst / "readback.json").write_text(json.dumps(rb), encoding="utf-8")
        if (src / "drc.json").is_file():
            shutil.copy2(src / "drc.json", dst / "drc.json")

    def v4(self):
        py = sys.executable
        for old, new in self.N.boards():
            for build, sub in BUILDS.items():
                tag = "" if build == "shared" else f"_{build}"
                lb = self.log(self.a.before_tag, f"draw_{old}{tag}")
                la = self.log(self.a.tag, f"draw_{new}{tag}")
                self.compare_lines("V4", f"{new} {build} draw log", self.draw_lines(lb), self.draw_lines(la), old, new)
                src = self.before / "boards" / old / "pcb" / build
                aft = ROOT / "work" / new / sub
                if not (src / "readback.json").is_file() or not (aft / "readback.json").is_file():
                    self.R.missing("V4", f"{new} {build}: readback missing (before {src.is_dir()}, after {aft.is_dir()})")
                    continue
                mdir = self.tmp / "rb" / f"{old}_{build}"
                self.mapped_readback(src, mdir, json.loads(rtext(aft / "readback.json")), old, new)
                r = subprocess.run([py, str(HERE / "samecopper.py"), str(mdir), str(aft)], capture_output=True,
                                   text=True, encoding="utf-8", errors="replace")
                last = (r.stdout.strip().split("\n") or [""])[-1]
                if r.returncode == 0:
                    self.R.ok("V4", f"{new} {build}: samecopper {last}")
                else:
                    det = [ln.strip() for ln in r.stdout.split("\n") if "DIFFER" in ln or ln.startswith("    ")][:6]
                    self.R.bad("V4", f"{new} {build}: samecopper {last}: " + " | ".join(det))
        lb, la = self.log(self.a.before_tag, "draw_selftest"), self.log(self.a.tag, "draw_selftest")
        self.compare_lines("V4", "selftest draw log", self.draw_lines(lb), self.draw_lines(la), "selftest", "selftest")
        if la is not None and not re.search(r"^readback check: 0 differences", la, re.M):
            self.R.bad("V4", "selftest: readback check is not 0 differences")

    def draw_lines(self, t):
        """A draw log's readback check (count only) and DRC lines."""
        if t is None:
            return None
        return [re.sub(r" \(largest.*", "", x) for x in self.lines(t, r"^readback check|^DRC:")]

    # ---------------------------------------------------------------- V5
    def v5(self):
        for old, new in self.N.boards():
            for kind, rx in (("sch", r"error\(s\), \d+ warning"), ("schcheck", r"^ERC|^Parity|^Netlist|^Drawing|^  names")):
                lb, la = self.log(self.a.before_tag, f"{kind}_{old}"), self.log(self.a.tag, f"{kind}_{new}")
                self.compare_lines("V5", f"{new} {kind}", self.lines(lb, rx) if lb is not None else None,
                                   self.lines(la, rx) if la is not None else None, old, new)

    # ---------------------------------------------------------------- V6 / V8 text compare
    def sch_compare(self, check, label, bdir, adir, old_stem, new_stem, old, new, pair=None, old_prefix=None):
        files_b = sorted(p for p in bdir.iterdir() if p.suffix in (".kicad_sch", ".kicad_pro") or p.name in SCH_TABLES)
        nb = 0
        root_texts = None
        for fb in files_b:
            name = self.N.files(fb.name, old, new) if not pair else self.N.pair(self.N.files(fb.name, old, new),
                                                                                 pair, old_prefix)
            if pair:
                name = name.replace(old_stem, new_stem)
            fa_ = adir / name
            if not fa_.is_file():
                self.R.bad(check, f"{label}: {name} missing after (before: {fb.name})")
                continue
            tb, ta = lf(rtext(fb)), lf(rtext(fa_))
            tb = self.N.emitted(tb, esc=BR.kesc)
            tb = self.N.files(tb, old, new)
            if pair:
                tb = self.N.pair(tb, pair, old_prefix)
                tb = self.N.files(tb, old_stem, new_stem)
                if fb.name == f"{old_stem}.kicad_sch":
                    # the overview: generated texts with board names; compared as sets (re-wrapped lines)
                    tb = re.sub(r'(\((?:text|title|comment \d+) ")((?:[^"\\]|\\.)*)(")',
                                lambda q: q.group(1) + self.N.tokens(q.group(2)) + q.group(3), tb)
                    sb = Counter(re.findall(r'\(text "((?:[^"\\]|\\.)*)"', tb))
                    sa = Counter(re.findall(r'\(text "((?:[^"\\]|\\.)*)"', ta))
                    root_texts = (sb - sa, sa - sb)
                    continue
            tb, ta = norm_uuids(tb), norm_uuids(ta)
            if tb == ta:
                nb += 1
            else:
                self.R.bad(check, f"{label}: {name} differs: " + " | ".join(diff_lines(tb, ta, 6)))
        extra = sorted({p.name for p in adir.iterdir() if p.suffix in (".kicad_sch",)} -
                       {(self.N.pair(self.N.files(p.name, old, new), pair, old_prefix).replace(old_stem, new_stem)
                         if pair else self.N.files(p.name, old, new)) for p in files_b})
        for x in extra:
            self.R.bad(check, f"{label}: {x} after has no counterpart before")
        self.R.ok(check, f"{label}: {nb} of {len(files_b)} files equal after mapping")
        if root_texts:
            gone, came = root_texts
            if gone or came:
                self.R.exp(check, f"{label}: overview texts re-flowed (look at page 1): before only "
                           f"{sum(gone.values())}: {list(gone)[:4]}; after only {sum(came.values())}: {list(came)[:4]}")
            else:
                self.R.ok(check, f"{label}: overview texts equal (as a set)")

    def v6(self):
        for old, new in self.N.boards():
            bdir, adir = self.before / "boards" / old / "sch", ROOT / "out" / new
            if not bdir.is_dir() or not adir.is_dir():
                self.R.missing("V6", f"{new}: schematic folder missing")
                continue
            self.sch_compare("V6", new, bdir, adir, old, new, old, new)

    # ---------------------------------------------------------------- V7 netlists
    def netlist(self, path):
        t = ET.parse(path).getroot()
        comps = {}
        for c in t.iter("comp"):
            d = {"value": c.findtext("value") or "", "footprint": c.findtext("footprint") or "",
                 "datasheet": c.findtext("datasheet") or "", "description": c.findtext("description") or ""}
            d["fields"] = tuple(sorted((f.get("name"), f.text or "") for f in c.iter("field")))
            sp = c.find("sheetpath")
            d["sheet"] = sp.get("names") if sp is not None else ""
            comps[c.get("ref")] = d
        nets = {}
        for n in t.iter("net"):
            nets[n.get("name")] = tuple(sorted((x.get("ref"), x.get("pin")) for x in n.iter("node")))
        return comps, nets

    def net_compare(self, check, label, fb, fa_, old, new, pair=None, old_prefix=None):
        try:
            cb, nb = self.netlist(fb)
            ca, na = self.netlist(fa_)
        except (ET.ParseError, OSError) as e:
            self.R.missing(check, f"{label}: netlist unreadable ({e})")
            return

        def m(s):
            s = self.N.emitted(s)
            s = re.sub(rf"^{re.escape(old)}:", f"{new}:", s)
            if pair:
                s = self.N.pair(s, pair, old_prefix)
            return s
        cb2 = {m(r): {k: (tuple((m(x), m(y)) for x, y in v) if k == "fields" else m(v)) for k, v in d.items()}
               for r, d in cb.items()}
        nb2 = {m(n): tuple(sorted((m(r), p) for r, p in nodes)) for n, nodes in nb.items()}
        bad = []
        for r in sorted(set(cb2) | set(ca)):
            if r not in ca or r not in cb2:
                bad.append(f"component {r}: {'only before' if r in cb2 else 'only after'}")
            elif cb2[r] != ca[r]:
                k = [x for x in ca[r] if ca[r][x] != cb2[r].get(x)]
                bad.append(f"component {r}: {', '.join(k)}: {str(cb2[r][k[0]])[:90]} -> {str(ca[r][k[0]])[:90]}")
        for n in sorted(set(nb2) | set(na)):
            if n not in na or n not in nb2:
                bad.append(f"net {n}: {'only before' if n in nb2 else 'only after'}")
            elif nb2[n] != na[n]:
                bad.append(f"net {n}: nodes differ")
        if not bad:
            self.R.ok(check, f"{label}: netlist equal ({len(ca)} components, {len(na)} nets)")
        for x in bad[:12]:
            self.R.bad(check, f"{label}: {x}")

    def v7(self):
        for old, new in self.N.boards():
            fb = self.before / "boards" / old / "sch" / "netlist.xml"
            fa_ = self.tmp / f"{new}.xml"
            if not fb.is_file() or not export_netlist(ROOT / "out" / new / f"{new}.kicad_sch", fa_):
                self.R.missing("V7", f"{new}: netlist missing (before {fb.is_file()})")
                continue
            self.net_compare("V7", new, fb, fa_, old, new)

    # ---------------------------------------------------------------- V8 pairs
    def v8(self):
        for pair in self.meta["pairs"]:
            stem = pair.replace("+", "_")
            npair = self.N.pair_new(pair)
            nstem = npair.replace("+", "_")
            sensor, main = pair.split("+")
            newm = self.N.B.get(main, main)
            bmap = yaml.safe_load(git("show", f"{self.meta['base']}:schematic_common/pairs/{pair}.yaml", check=False)
                                  or "{}") or {}
            old_prefix = str(((bmap.get("boards") or {}).get(main) or {}).get("prefix") or f"{main}_")
            for kind, rx in (("psch", r"^wrote|JOIN|OPEN|problem"), ("pcheck", r"pair project vs|nets match|NOT declared|"
                                                                          r"not declared absent|ERC:|PROBLEM|DIFF|LEFT"),
                             ("plint", r"^Drawing"), ("preview", r"sheet\(s\)")):
                lb, la = self.log(self.a.before_tag, f"{kind}_{stem}"), self.log(self.a.tag, f"{kind}_{nstem}")
                b = [self.N.pair(x, pair, old_prefix) for x in self.lines(lb, rx)] if lb is not None else None
                self.compare_lines("V8", f"{nstem} {kind}", b, self.lines(la, rx) if la is not None else None,
                                   main, newm)
            bdir, adir = self.before / "pairs" / stem, ROOT / "out" / "pairs" / nstem
            if not bdir.is_dir() or not adir.is_dir():
                self.R.missing("V8", f"{nstem}: pair folder missing")
                continue
            self.sch_compare("V8", nstem, bdir, adir, stem, nstem, main, newm, pair=pair, old_prefix=old_prefix)
            fa_ = self.tmp / f"{nstem}.xml"
            if export_netlist(adir / f"{nstem}.kicad_sch", fa_) and (bdir / "netlist.xml").is_file():
                self.net_compare("V8", nstem, bdir / "netlist.xml", fa_, main, newm, pair=pair, old_prefix=old_prefix)
            else:
                self.R.missing("V8", f"{nstem}: netlist missing")

    # ---------------------------------------------------------------- V9 fab
    DROP = re.compile(r"TF\.CreationDate|TF\.ProjectId|Created by KiCad|DRILL file KiCad|\"CreationDate\"|"
                      r"\"GUID\"|^P  JOB|^G04 #@! TF\.CreationDate")

    def fab_text(self, s, old, new, mapped, prose=False):
        """A fab file's text, header lines that hold a date / the project id dropped; the before side mapped (file
        names, the job file's project name, the planned texts; board letters only in prose: notes, drawings)."""
        s = lf(s)
        if mapped:
            s = self.N.emitted(s)
            s = self.N.files(s, old, new)
            s = re.sub(rf'"Name": "{re.escape(old)}"', f'"Name": "{new}"', s)
            if prose and old != new:
                s = self.N.tokens(s)
        return "\n".join(ln for ln in s.split("\n") if not self.DROP.search(ln))

    def raster_same(self, fb, fa_):
        """Copper Gerbers whose text differs (kicad-cli's fill): rasterised at 5 um, XOR, 1-px erosion: '' when only
        edge pixels differ."""
        try:
            import cv2
            import numpy as np
            import gerber as G
            from gerbonara import GerberFile
            from gerbonara.utils import MM
            prims = []
            for f in (fb, fa_):
                g = GerberFile.open(str(f))
                prims.append([p for o in g.objects for p in o.to_primitives(MM)])
            xs, ys = [], []
            for ps in prims:
                for p in ps:
                    for k in ("x", "x1", "x2", "cx"):
                        if hasattr(p, k):
                            xs.append(getattr(p, k))
                    for k in ("y", "y1", "y2", "cy"):
                        if hasattr(p, k):
                            ys.append(getattr(p, k))
            r = 0.005
            x0, x1, y0, y1 = min(xs) - 1, max(xs) + 1, min(ys) - 1, max(ys) + 1
            cv = G.Canvas.__new__(G.Canvas)
            cv.mpu, cv.o, cv.r = 1.0, [0.0, 0.0], r
            cv.x0, cv.y0 = x0, -y1
            cv.W, cv.H = int((x1 - x0) / r) + 2, int((y1 - y0) / r) + 2
            imgs = []
            for ps in prims:
                img = np.zeros((cv.H, cv.W), np.uint8)
                for p in ps:
                    cv.draw(img, p)
                imgs.append(img)
            x = cv2.bitwise_xor(imgs[0], imgs[1])
            n0 = int(np.count_nonzero(x))
            n1 = int(np.count_nonzero(cv2.erode(x, np.ones((3, 3), np.uint8))))
            return "" if n1 == 0 else f"{n1} px differ beyond the edge pixels ({n0} with them)"
        except Exception as e:                                         # noqa: BLE001
            return f"raster compare failed: {e}"

    def v9(self):
        for old, new in self.N.boards():
            for st in SETS:
                bd = self.before / "boards" / old / "fab" / st
                ad = ROOT / "out" / new / "fab" / st
                lb, la = self.log(self.a.before_tag, f"gerbcheck_{old}_{st}"), self.log(self.a.tag, f"gerbcheck_{new}_{st}")
                self.compare_lines("V9", f"{new} {st} gerbcheck", self.lines(lb, r"summary:|^drills|Paste:|^Edge"),
                                   self.lines(la, r"summary:|^drills|Paste:|^Edge"), old, new)
                if not bd.is_dir() or not ad.is_dir():
                    self.R.missing("V9", f"{new} {st}: fab folder missing")
                    continue
                first = rtext(bd / "first_name.txt").strip() if (bd / "first_name.txt").is_file() else None
                if not first:
                    self.R.missing("V9", f"{new} {st}: no finish folder in the snapshot")
                    continue
                nfirst = self.N.files(first, old, new)
                fb_dir, fa_dir = bd / "first", ad / nfirst
                if not fa_dir.is_dir():
                    self.R.bad("V9", f"{new} {st}: {nfirst} missing")
                    continue
                names_b = {self.N.files(p.name, old, new): p for p in fb_dir.iterdir()}
                names_a = {p.name: p for p in fa_dir.iterdir()}
                if set(names_b) != set(names_a):
                    self.R.bad("V9", f"{new} {st}: file list differs: only before {sorted(set(names_b) - set(names_a))}, "
                               f"only after {sorted(set(names_a) - set(names_b))}")
                same, raster, bad = 0, 0, []
                for nm in sorted(set(names_b) & set(names_a)):
                    pb, pa = names_b[nm], names_a[nm]
                    if pb.suffix.lower() == ".pdf":
                        tb, ta = pdftext(pb), pdftext(pa)
                        if tb is None or ta is None:
                            self.R.missing("V9", f"{new} {st}: pdftotext not available for {nm}")
                            continue
                        tb = self.fab_text(tb, old, new, True, prose=True)
                        ta = self.fab_text(ta, new, new, False)
                        if re.sub(r"\d{4}-\d{2}-\d{2}", "DATE", tb) == re.sub(r"\d{4}-\d{2}-\d{2}", "DATE", ta):
                            same += 1
                        else:
                            bad.append(f"{nm} (text): " + " | ".join(diff_lines(tb, ta, 4)))
                        continue
                    tb = self.fab_text(rtext(pb), old, new, True, prose=(nm == "fab_notes.txt"))
                    ta = self.fab_text(rtext(pa), new, new, False)
                    if nm == "fab_notes.txt":
                        tb, ta = (re.sub(r"\(\d{4}-\d{2}-\d{2}\)", "(DATE)", x) for x in (tb, ta))
                    if tb == ta:
                        same += 1
                    elif re.search(r"_Cu\.g", nm):
                        why = self.raster_same(pb, pa)
                        if why:
                            bad.append(f"{nm}: {why}")
                        else:
                            raster += 1
                    else:
                        bad.append(f"{nm}: " + " | ".join(diff_lines(tb, ta, 4)))
                self.R.ok("V9", f"{new} {st} {nfirst}: {same} files equal after mapping" +
                          (f", {raster} copper layers equal as rasters (fill)" if raster else ""))
                if raster:
                    self.R.exp("V9", f"{new} {st}: {raster} copper Gerbers differ as text only in kicad-cli's fill "
                               f"(equal at 5 um after one edge pixel)")
                for x in bad:
                    self.R.bad("V9", f"{new} {st}: {x}")
                # every finish's notes, assembly, zip lists, STEP
                for f in sorted((bd / "notes").glob("*.txt")):
                    nf = self.N.files(f.stem, old, new)
                    pa = ad / nf / "fab_notes.txt"
                    if not pa.is_file():
                        self.R.bad("V9", f"{new} {st}: {nf}/fab_notes.txt missing")
                        continue
                    tb = re.sub(r"\(\d{4}-\d{2}-\d{2}\)", "(DATE)", self.fab_text(rtext(f), old, new, True, prose=True))
                    ta = re.sub(r"\(\d{4}-\d{2}-\d{2}\)", "(DATE)", self.fab_text(rtext(pa), new, new, False))
                    if tb != ta:
                        self.R.bad("V9", f"{new} {st} {nf} fab notes: " + " | ".join(diff_lines(tb, ta, 4)))
                if (bd / "assembly").is_dir():
                    for f in sorted((bd / "assembly").iterdir()):
                        pa = ad / "assembly" / self.N.files(f.name, old, new)
                        if not pa.is_file():
                            self.R.bad("V9", f"{new} {st}: assembly {pa.name} missing")
                        elif self.fab_text(rtext(f), old, new, True) != self.fab_text(rtext(pa), new, new, False):
                            self.R.bad("V9", f"{new} {st}: assembly {pa.name}: " + " | ".join(
                                diff_lines(self.fab_text(rtext(f), old, new, True), self.fab_text(rtext(pa), new, new, False), 4)))
                zb = json.loads(rtext(bd / "zips.json")) if (bd / "zips.json").is_file() else {}
                import zipfile
                for z, lst in zb.items():
                    za = ad / self.N.files(z, old, new)
                    if not za.is_file():
                        self.R.bad("V9", f"{new} {st}: zip {za.name} missing")
                        continue
                    with zipfile.ZipFile(za) as zf:
                        la_ = sorted(i.filename for i in zf.infolist())
                    if sorted(self.N.files(x, old, new) for x in lst) != la_:
                        self.R.bad("V9", f"{new} {st}: zip {za.name}: file list differs")
                sb = json.loads(rtext(bd / "step.json")) if (bd / "step.json").is_file() else {}
                for s, size in sb.items():
                    sa = ad / self.N.files(s, old, new)
                    if not sa.is_file():
                        self.R.bad("V9", f"{new} {st}: {sa.name} missing")
                    elif abs(sa.stat().st_size - size) > 0.01 * size:
                        self.R.bad("V9", f"{new} {st}: {sa.name} size {sa.stat().st_size} vs {size} (> 1 %)")

    # ---------------------------------------------------------------- V10
    def v10(self):
        items = [(o, n, f"review_{o}", f"review_{n}", ROOT / "out" / f"review_sch_{n}" / f"{n}_schematic.pdf")
                 for o, n in self.N.boards()]
        for pair in self.meta["pairs"]:
            s, ns = pair.replace("+", "_"), self.N.pair_new(pair).replace("+", "_")
            items.append((s, ns, f"preview_{s}", f"preview_{ns}", ROOT / "out" / f"review_sch_{ns}" / f"{ns}_schematic.pdf"))
        for o, n, lbn, lan, pdf in items:
            lb, la = self.log(self.a.before_tag, lbn), self.log(self.a.tag, lan)
            cb = re.findall(r"(\d+) sheet\(s\)", lb or "")
            ca = re.findall(r"(\d+) sheet\(s\)", la or "")
            if not ca:
                self.R.missing("V10", f"{n}: no review page line in the {self.a.tag} log")
            elif cb != ca:
                self.R.bad("V10", f"{n}: sheet count {cb} before, {ca} after")
            else:
                self.R.ok("V10", f"{n}: review page, {ca[-1]} sheet(s)")
            if not pdf.is_file():
                self.R.missing("V10", f"{n}: {pdf.relative_to(ROOT)} not written")

    # ---------------------------------------------------------------- run
    def run(self):
        checks = {"V1": self.v1, "V2": self.v2, "V3": self.v3, "V4": self.v4, "V5": self.v5, "V6": self.v6,
                  "V7": self.v7, "V8": self.v8, "V9": self.v9, "V10": self.v10}
        only = [c.strip().upper() for c in self.a.only.split(",")] if self.a.only else list(checks)
        for c in only:
            print(f"{c} ...", flush=True)
            try:
                checks[c]()
            except Exception as e:                                     # noqa: BLE001 (a check that cannot run)
                self.R.missing(c, f"the check failed to run: {type(e).__name__}: {e}")
        shutil.rmtree(self.tmp, ignore_errors=True)
        return only


def pdftext(p):
    exe = shutil.which("pdftotext")
    if not exe:
        return None
    r = subprocess.run([exe, "-layout", str(p), "-"], capture_output=True, text=True, encoding="utf-8",
                       errors="replace")
    return r.stdout if r.returncode == 0 else None


def write_report(C, only, path):
    R = C.R
    o = ["# Board rename: verification (tools/rename_check.py)\n",
         f"Run {datetime.datetime.now().isoformat(timespec='seconds')}; snapshot "
         f"`{C.before.relative_to(ROOT).as_posix() if C.before.is_relative_to(ROOT) else C.before}` (BASE "
         f"{C.meta.get('base', '?')[:7]}, logs {C.a.before_tag}); after: the working tree, logs {C.a.tag}"
         f"{'; IDENTITY MODE (test)' if C.a.identity else ''}.\n",
         "| Check | OK | EXPECTED | UNEXPECTED | MISSING |", "|---|---|---|---|---|"]
    for c in only:
        cnt = Counter(s for s, _ in R.rows[c])
        o.append(f"| {c} | {cnt['OK']} | {cnt['EXPECTED']} | {cnt['UNEXPECTED']} | {cnt['MISSING']} |")
    o.append("")
    o.append(f"**Result: {'PASS' if not R.failed() else f'{R.failed()} UNEXPECTED / MISSING'}**\n")
    for c in only:
        o.append(f"## {c}\n")
        for s, t in R.rows[c]:
            o.append(f"- {s}: {t}")
        o.append("")
    text = "\n".join(o) + "\n"
    if path:
        p = Path(path) if Path(path).is_absolute() else ROOT / path
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text, encoding="utf-8")
    return text


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--snapshot", metavar="DIR", help="make the snapshot (S2) into DIR")
    ap.add_argument("--before", default="work/rename_before")
    ap.add_argument("--plan", default="work/rename/plan.yaml")
    ap.add_argument("--logs", default="work/rename/logs")
    ap.add_argument("--tag", default=None, help="the run's log prefix (snapshot: rn0, checks: rn1)")
    ap.add_argument("--before-tag", default="rn0")
    ap.add_argument("--report", default="schematic/reviews/rename_check.md")
    ap.add_argument("--only", help="e.g. V1,V4")
    ap.add_argument("--identity", action="store_true", help="map every board to itself (a test on an unrenamed tree)")
    a = ap.parse_args()
    if a.snapshot:
        a.tag = a.tag or "rn0"
        sys.exit(snapshot(a))
    a.tag = a.tag or "rn1"
    C = Checker(a)
    only = C.run()
    text = write_report(C, only, a.report)
    print(text)
    sys.exit(1 if C.R.failed() else 0)


if __name__ == "__main__":
    main()
