"""build_all.py -- rebuild every board from its decisions as a TASK GRAPH, check the results, print a summary table.

The repository's own copy of the local rebuild graph (work/pcbmove/pm_build.py, 2026-12-13); the CI workflows
(.github/workflows/build.yml) run it per board. Every step starts as soon as the steps it needs are done, up to
--jobs at once (default: the CPU count):

  per board B   draw B --drc | draw B --variant V --drc for each fab set's variant (decisions/fab.yaml)   (at once)
                sch B -> schcheck B [-> review page] -> schematic PDF -> its /Author (after B's faithful draw)
                fab B --set S                                                       (after the draw S is made from)
                [gerbcheck B --set S]  (--gerbcheck: needs the full-resolution photo sets, not in the repository)
                boardview B --check                                                 (after B's faithful draw)
  per pair S+M  sch --pair --publish -> schcheck --pair, lint [-> review page] -> PDF -> its /Author (after both
                boards' sch; schematic_common/pairs/<S>+<M>.yaml)
  (/Author: tools/owner.py pdf-author, the owner's published name in the PDF metadata; the pages stay as kicad-cli
  wrote them)
  selftest      draw selftest --drc                                                 (the tools' self-test)

  python tools/build_all.py [--boards B1,B2|selftest] [--no-pairs | --pairs-only] [--jobs N] [--no-photos]
                            [--no-review] [--gerbcheck] [--logs DIR] [--summary-json F] [--summary-md F]
  python tools/build_all.py --merge-summaries JSON... [--summary-md F]   (one table from the CI matrix's jobs)

--boards: only these boards (comma list; "selftest" = only the self-test); their pairs only when both boards are
in the list. Without --boards: the nine boards, the five pairs and the self-test. --pairs-only: only the pairs,
from the boards' builds already in the output tree (the CI pairs job: the board jobs' artifacts). --no-photos is the
default when the environment variable CI is set (GitHub Actions sets CI=true): the photo sets are not in the
repository. The output tree is tools/paths.py's (PCB_OUTPUT_ROOT moves it); the work files go to work/<B>/.

Checks (any failure -> exit 1, listed under the table): a step's non-zero exit; draw: readback differences != 0,
DRC violations / unconnected != 0 (selftest: its by-design EXPECTED_DRC), any PROBLEM line (a decision-file
problem); sch: errors != 0; schcheck: ERC / parity items left, netlist split / joined / problems, drawing-lint
problems; pairs: publish problems, unexplained differences, ERC items left, lint problems; boardview: errors or
unmatched pins. Logs: --logs DIR/<step>.log; the DRC / ERC / check reports are copied to DIR/reports/<B or pair>/.
"""
from __future__ import annotations

import argparse
import concurrent.futures as cf
import json
import os
import re
import shutil
import subprocess
import sys
import threading
import time
from pathlib import Path

import yaml

sys.path.insert(0, str(Path(__file__).resolve().parent))
import paths  # noqa: E402

ROOT = paths.ROOT
PY = sys.executable
KCLI = str(paths.KICAD_CLI)
SELFTEST = "selftest"
EXPECTED_DRC = {SELFTEST: (50, 0)}   # the self-test board's deliberate DRC errors (violations, unconnected)
LOCK = threading.Lock()
GB_PER_JOB = 2.0     # memory budget per parallel step on Linux (default_jobs)


def default_jobs():
    """The CPU count; on Linux at most one step per GB_PER_JOB of the memory available (the container's limit when
    there is one): a draw with DRC peaks at ~1.7 GB (KiCad, the largest camera boards), and twelve at once swapped a
    16 GB Docker VM to a halt (ci1, 2026-12-14). Windows: the CPU count, as before."""
    n = os.cpu_count() or 4
    if paths.WINDOWS:
        return n
    avail = None
    try:
        for ln in Path("/proc/meminfo").read_text().splitlines():
            if ln.startswith("MemAvailable:"):
                avail = int(ln.split()[1]) * 1024
        lim = Path("/sys/fs/cgroup/memory.max")
        if lim.is_file() and lim.read_text().strip().isdigit():
            avail = min(avail or 1 << 62, int(lim.read_text().strip()))
    except (OSError, ValueError):
        pass
    return max(1, min(n, int(avail / GB_PER_JOB / 2 ** 30))) if avail else n


def rd(p):
    try:
        return Path(p).read_text(encoding="utf-8", errors="replace")
    except OSError:
        return ""


def num(rx, text, default=None):
    m = re.search(rx, text, re.M)
    return int(m.group(1)) if m else default


def last(p):
    xs = [x for x in rd(p).splitlines() if x.strip()]
    return xs[-1] if xs else ""


def fab_sets(B):
    """decisions/fab.yaml sets -> [(set name, variant or None)]."""
    F = yaml.safe_load((paths.board_dir(B) / "decisions" / "fab.yaml").read_text(encoding="utf-8")) or {}
    return [(s["name"], s.get("variant")) for s in F.get("sets") or []]


def all_pairs():
    return sorted(p.stem for p in (ROOT / "schematic_common" / "pairs").glob("*+*.yaml"))


class Task:
    def __init__(self, name, cmd, log, deps=(), prio=5, unit=None, kind=None, mkdir=None):
        self.name, self.cmd, self.log, self.deps, self.prio = name, cmd, log, set(deps), prio
        self.unit, self.kind, self.mkdir = unit, kind, mkdir
        self.rc, self.secs, self.peak_mb = None, 0.0, None


def build_tasks(a, L):
    if a.boards:
        sel = [x.strip() for x in a.boards.split(",") if x.strip()]
        unknown = [x for x in sel if x not in paths.boards()]
        if unknown:
            paths.die(f"unknown board(s) {unknown}; boards: {', '.join(paths.boards())}")
    else:
        sel = list(paths.boards())
    boards = [] if a.pairs_only else [b for b in sel if b != SELFTEST]
    drawopt = ["--no-photos"] if a.no_photos else []
    tasks = []

    def add(*x, **k):
        t = Task(*x, **k)
        tasks.append(t)
        return t

    for b in boards:
        bd, rdir = paths.board_out(b), paths.review_sch_out(b)
        sets = fab_sets(b)
        for v in [None] + sorted({v for _s, v in sets if v}):
            tag = f"_{v}" if v else ""
            add(f"draw:{b}:{v}", [PY, "tools/draw.py", b] + (["--variant", v] if v else []) + ["--drc"] + drawopt,
                L / f"draw_{b}{tag}.log", prio=0, unit=b, kind=("draw", v or "faithful"))
        add(f"sch:{b}", [PY, "tools/sch.py", b], L / f"sch_{b}.log", [f"draw:{b}:None"], prio=1, unit=b, kind=("sch",))
        add(f"schcheck:{b}", [PY, "tools/schcheck.py", b], L / f"schcheck_{b}.log", [f"sch:{b}"], prio=1, unit=b,
            kind=("schcheck",))
        pdf_dep = f"schcheck:{b}"
        if not a.no_review:
            add(f"review:{b}", [PY, "tools/sch_review_html.py", b], L / f"review_{b}.log", [f"schcheck:{b}"], prio=2,
                unit=b, kind=("review",))
            pdf_dep = f"review:{b}"
        add(f"pdf:{b}", [KCLI, "sch", "export", "pdf", "-o", str(rdir / f"{b}_schematic.pdf"),
                         str(bd / f"{b}.kicad_sch")], L / f"pdf_{b}.log", [pdf_dep], prio=3, unit=b, kind=("pdf",),
            mkdir=rdir)
        add(f"pdfa:{b}", [PY, "tools/owner.py", "pdf-author", str(rdir / f"{b}_schematic.pdf")], L / f"pdfa_{b}.log",
            [f"pdf:{b}"], prio=3, unit=b, kind=("pdf",))
        for s, v in sets:
            add(f"fab:{b}:{s}", [PY, "tools/fab.py", b, "--set", s], L / f"fab_{b}_{s}.log", [f"draw:{b}:{v}"],
                prio=2, unit=b, kind=("fab", s))
            if a.gerbcheck:
                add(f"gerbcheck:{b}:{s}", [PY, "tools/gerbcheck.py", b, "--set", s], L / f"gerbcheck_{b}_{s}.log",
                    [f"fab:{b}:{s}"], prio=3, unit=b, kind=("gerbcheck", s))
        add(f"bv:{b}", [PY, "tools/boardview.py", b, "--check"], L / f"bv_{b}.log", [f"draw:{b}:None"], prio=2,
            unit=b, kind=("bv",))
    if a.pairs_only or not a.no_pairs:
        for P in all_pairs():
            s_, m_ = paths.pair_boards(P)
            if not a.pairs_only and (s_ not in boards or m_ not in boards):
                continue
            if a.pairs_only and a.boards and (s_ not in sel or m_ not in sel):
                continue
            S = P.replace("+", "_")
            pd, rdir = paths.pair_out(P), paths.review_sch_out(S)
            deps = [] if a.pairs_only else [f"sch:{s_}", f"sch:{m_}"]
            add(f"psch:{S}", [PY, "tools/sch.py", "--pair", P, "--publish"], L / f"psch_{S}.log", deps, prio=1,
                unit=P, kind=("psch",))
            add(f"pcheck:{S}", [PY, "tools/schcheck.py", "--pair", P, "--dir", str(pd / f"{S}.kicad_sch")],
                L / f"pcheck_{S}.log", [f"psch:{S}"], prio=2, unit=P, kind=("pcheck",))
            # the lint as tools/schcheck.py runs it on a board schematic (the main board's settings), its report in
            # the logs folder (one per pair: the pairs run in parallel)
            add(f"plint:{S}", [PY, "tools/schcheck.py", m_, "--dir", str(pd / f"{S}.kicad_sch"), "--no-erc",
                               "--no-parity", "--no-net", "--report", str(L / "lint" / S)], L / f"plint_{S}.log",
                [f"psch:{S}"], prio=2, unit=P, kind=("plint",))
            pdf_dep = f"pcheck:{S}"
            if not a.no_review:
                add(f"preview:{S}", [PY, "tools/sch_review_html.py", S, "--dir", str(pd / f"{S}.kicad_sch")],
                    L / f"preview_{S}.log", [f"pcheck:{S}"], prio=3, unit=P, kind=("review",))
                pdf_dep = f"preview:{S}"
            add(f"ppdf:{S}", [KCLI, "sch", "export", "pdf", "-o", str(rdir / f"{S}_schematic.pdf"),
                              str(pd / f"{S}.kicad_sch")], L / f"ppdf_{S}.log", [pdf_dep], prio=4, unit=P,
                kind=("pdf",), mkdir=rdir)
            add(f"ppdfa:{S}", [PY, "tools/owner.py", "pdf-author", str(rdir / f"{S}_schematic.pdf")],
                L / f"ppdfa_{S}.log", [f"ppdf:{S}"], prio=4, unit=P, kind=("pdf",))
    if not a.pairs_only and (not a.boards or SELFTEST in sel):
        add("selftest", [PY, "tools/draw.py", SELFTEST, "--drc"] + drawopt, L / "draw_selftest.log", prio=0,
            unit=SELFTEST, kind=("draw", "faithful"))
    return tasks


def run(t):
    t.log.parent.mkdir(parents=True, exist_ok=True)
    if t.mkdir:
        Path(t.mkdir).mkdir(parents=True, exist_ok=True)
    t0 = time.time()
    with open(t.log, "w", encoding="utf-8", errors="replace") as fh:
        try:
            pr = subprocess.Popen(t.cmd, cwd=ROOT, stdout=fh, stderr=subprocess.STDOUT)
            if hasattr(os, "wait4"):    # Linux: the step's peak memory (its largest process, KiCad's included)
                _pid, status, ru = os.wait4(pr.pid, 0)
                pr.returncode = t.rc = os.waitstatus_to_exitcode(status)
                t.peak_mb = ru.ru_maxrss / 1024
            else:
                t.rc = pr.wait()
        except OSError as e:
            fh.write(f"build_all: cannot start {t.cmd[0]}: {e}\n")
            t.rc = 127
    t.secs = time.time() - t0
    return t


# ------------------------------------------------------------------------------------------------- checks
def check(t, R):
    """Read a finished step's log into R[unit] (the summary row) and return a list of failures."""
    log = rd(t.log)
    row = R.setdefault(t.unit, {"unit": t.unit, "fail": []})
    k = t.kind[0]
    bad = [f"{t.name}: exit {t.rc}"] if t.rc else []
    if k == "draw":
        rb = num(r"^readback check: (\d+) differences", log)
        v = num(r"^DRC: (\d+) violations", log)
        u = num(r"^DRC: \d+ violations, (\d+) unconnected", log)
        pr = len(re.findall(r"^PROBLEM:", log, re.M))
        row.setdefault("readback", {})[t.kind[1]] = rb
        row.setdefault("drc", {})[t.kind[1]] = None if v is None else [v, u]
        if pr:
            row.setdefault("problems", {})[t.kind[1]] = pr
        want = EXPECTED_DRC.get(t.unit, (0, 0))
        if rb != 0:
            bad.append(f"{t.name}: readback {'missing' if rb is None else f'{rb} differences'}")
        if v is None or (v, u) != want:
            bad.append(f"{t.name}: DRC {'missing' if v is None else f'{v} violations, {u} unconnected'}"
                       f" (want {want[0]} / {want[1]})")
        if pr:
            bad.append(f"{t.name}: {pr} PROBLEM line(s) (decision-file problems)")
    elif k == "sch":
        e = num(r"(\d+) error\(s\)", log)
        row["sch_errors"] = e
        if e != 0:
            bad.append(f"{t.name}: schematic {'result missing' if e is None else f'{e} error(s)'}")
    elif k == "schcheck":
        erc = num(r"^ERC: .*?(\d+) left", log)
        par = num(r"^Parity: .*?(\d+) left", log)
        m = re.search(r"^Netlist .*?(\d+) split, (\d+) joined", log, re.M)
        lint = num(r"^Drawing lint: .*?(\d+) problems", log)
        row["erc_left"], row["parity_left"], row["lint"] = erc, par, lint
        row["net_split_joined"] = [int(m.group(1)), int(m.group(2))] if m else None
        for what, n in (("ERC items left", erc), ("parity items left", par), ("drawing-lint problems", lint)):
            if n != 0:
                bad.append(f"{t.name}: {what}: {'missing' if n is None else n}")
        if not m or m.group(1) != "0" or m.group(2) != "0":
            bad.append(f"{t.name}: netlist vs nets.yaml: {m.group(0) if m else 'missing'}")
    elif k == "fab":
        row.setdefault("fab", {})[t.kind[1]] = "ok" if not t.rc else "FAIL"
    elif k == "gerbcheck":
        row.setdefault("gerbcheck", {})[t.kind[1]] = "ok" if not t.rc else "FAIL"
    elif k == "bv":
        m = re.search(r"check: (\d+)/(\d+) pins matched.*?(\d+) error\(s\)", log)
        row["boardview"] = f"{m.group(1)}/{m.group(2)} pins, {m.group(3)} errors" if m else "FAIL"
        if not m or m.group(1) != m.group(2) or m.group(3) != "0":
            bad.append(f"{t.name}: boardview check: {last(t.log)[:200]}")
    elif k == "psch":
        p = num(r"; (\d+) problem\(s\)", log)
        e = num(r"^== pair .*?: (\d+) error\(s\)", log)
        row["publish_problems"] = p
        if p != 0 or e not in (0, None):
            bad.append(f"{t.name}: pair publish: {last(t.log)[:200]}")
    elif k == "pcheck":
        un = [int(x) for x in re.findall(r"(\d+) unexplained", log)]
        erc = num(r"^\s*ERC: .*?(\d+) left", log)
        row["unexplained"], row["erc_left"] = sum(un) if un else None, erc
        if not un or sum(un) or erc != 0:
            bad.append(f"{t.name}: pair check: {len(un)} unexplained counts {un}, ERC left {erc}")
    elif k == "plint":
        lint = num(r"^Drawing lint: .*?(\d+) problems", log)
        row["lint"] = lint
        if lint != 0:
            bad.append(f"{t.name}: drawing-lint problems: {'missing' if lint is None else lint}")
    elif k in ("pdf", "review"):    # pdf: the export and its /Author step
        row[k] = "FAIL" if t.rc or row.get(k) == "FAIL" else "ok"
    row["fail"] += bad
    return bad


def copy_reports(units, L):
    """The DRC / ERC / check reports into L/reports/<unit>/ (the work files stay where the tools wrote them)."""
    for u in units:
        d = L / "reports" / u
        src = []
        if u in paths.boards():
            w = ROOT / "work" / u
            src.append((w / "drc.json", "drc_faithful.json"))
            for vd in sorted((w / "variants").glob("*")) if (w / "variants").is_dir() else []:
                src.append((vd / "drc.json", f"drc_{vd.name}.json"))
            for n in ("erc.json", "drc_parity.json", "schcheck.json"):
                src.append((w / "schematic" / "check" / n, n))
        else:
            S = u.replace("+", "_")
            ck = paths.pair_out(u) / "check"
            for n in ("erc.json", "schcheck.json", "pair_check.json"):
                src.append((ck / n, n))
            src.append((L / "lint" / S / "schcheck.json", "lint_schcheck.json"))
        for s, n in src:
            if s.is_file():
                d.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(s, d / n)


# ------------------------------------------------------------------------------------------------- summary
def fmt_drc(x):
    return "-" if x is None else f"{x[0]}/{x[1]}"


def ordered(d):
    """A per-build / per-set dict, faithful first (the steps finish in any order)."""
    return sorted((d or {}).items(), key=lambda kv: (kv[0] != "faithful", kv[0]))


def table(R, units):
    """Markdown table rows: one per board / pair."""
    out = ["| unit | readback (faithful, variants) | DRC viol/unconn | sch / ERC / parity / lint | fab | boardview | "
           "result |", "|---|---|---|---|---|---|---|"]
    for u in units:
        r = R.get(u)
        if not r:
            continue
        rb = ", ".join(f"{k} {v if v is not None else '?'}" for k, v in ordered(r.get("readback"))) or "-"
        drc = ", ".join(f"{k} {fmt_drc(v)}" for k, v in ordered(r.get("drc"))) or "-"
        if "unexplained" in r or "publish_problems" in r:
            sch = (f"publish problems {r.get('publish_problems')}, unexplained {r.get('unexplained')}, "
                   f"ERC left {r.get('erc_left')}, lint {r.get('lint')}")
        elif "sch_errors" in r:
            sch = (f"{r.get('sch_errors')} err, ERC {r.get('erc_left')}, parity {r.get('parity_left')}, "
                   f"lint {r.get('lint')}")
        else:
            sch = "-"
        fab = ", ".join(f"{k} {v}" for k, v in ordered(r.get("fab"))) or "-"
        bv = r.get("boardview", "-")
        res = "FAIL" if r["fail"] else "ok"
        out.append(f"| {u} | {rb} | {drc} | {sch} | {fab} | {bv} | {res} |")
    return out


def merge_summaries(a):
    R, fails, files = {}, [], 0
    for f in a.merge_summaries:
        p = Path(f)
        if not p.is_file():
            fails.append(f"{f}: missing (that job did not finish)")
            continue
        files += 1
        d = json.loads(p.read_text(encoding="utf-8"))
        for u in d.get("units") or []:
            R[u["unit"]] = u
        fails += d.get("failures") or []
    order = [b for b in paths.boards() if b != SELFTEST] + all_pairs() + [SELFTEST]
    units = [u for u in order if u in R] + sorted(u for u in R if u not in order)
    rows = table(R, units)
    verdict = f"BUILD {'FAILED' if fails else 'OK'}: {len(units)} boards / pairs from {files} job(s); {len(fails)} failure(s)"
    print("\n".join(rows + ["", verdict] + [f"  FAIL {x}" for x in fails]))
    if a.summary_md:
        with open(a.summary_md, "a", encoding="utf-8") as fh:
            fh.write("\n".join([f"### {verdict}", ""] + rows + [""] + [f"- FAIL {x}" for x in fails] + [""]) + "\n")
    return 1 if fails else 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--boards", help="only these boards (comma list); 'selftest' = the self-test")
    ap.add_argument("--no-pairs", action="store_true", help="no pair schematics")
    ap.add_argument("--pairs-only", action="store_true", help="only the pairs (the boards are built already)")
    ap.add_argument("--jobs", type=int, default=int(os.environ.get("JOBS") or 0) or default_jobs(),
                    help="steps at once (default: the CPU count; on Linux also at most one per GB_PER_JOB of memory)")
    ph = ap.add_mutually_exclusive_group()
    ph.add_argument("--no-photos", dest="no_photos", action="store_true", default=bool(os.environ.get("CI")),
                    help="draw.py --no-photos (default when CI is set)")
    ph.add_argument("--photos", dest="no_photos", action="store_false", help="put the layer photos in (local)")
    ap.add_argument("--no-review", action="store_true", help="no schematic review pages (the PDFs still)")
    ap.add_argument("--gerbcheck", action="store_true", help="also gerbcheck.py per fab set (needs the photo sets)")
    ap.add_argument("--logs", default="work/build/logs", help="log folder (relative to the project root)")
    ap.add_argument("--summary-json", metavar="FILE")
    ap.add_argument("--summary-md", metavar="FILE", help="append the summary table (e.g. $GITHUB_STEP_SUMMARY)")
    ap.add_argument("--merge-summaries", nargs="+", metavar="JSON",
                    help="build nothing: one table from these --summary-json files (the CI matrix's jobs); exit 1 "
                         "when any of them failed or is missing a unit")
    a = ap.parse_args()
    if a.merge_summaries:
        return merge_summaries(a)
    if a.no_pairs and a.pairs_only:
        paths.die("--no-pairs and --pairs-only exclude each other")
    L = (ROOT / a.logs).resolve()
    L.mkdir(parents=True, exist_ok=True)
    tasks = build_tasks(a, L)
    if not tasks:
        paths.die("nothing to build")
    byname = {t.name: t for t in tasks}
    for t in tasks:
        t.deps &= set(byname)
    if not paths.KICAD_CLI.exists():
        paths.die(f"kicad-cli not found: {paths.KICAD_CLI} (set KICAD_DIR)")
    if not paths.WINDOWS:   # a fresh Linux user (the CI container's root) has no global library tables yet
        cfg = Path(os.environ.get("KICAD_CONFIG_HOME") or
                   Path(os.environ.get("XDG_CONFIG_HOME") or Path.home() / ".config") / "kicad") / "10.0"
        if not (cfg / "sym-lib-table").is_file():
            print(f"NOTE: no global symbol library table {cfg / 'sym-lib-table'}: the schematic ERC will report "
                  f"lib_symbol_issues; copy {paths.KICAD_SHARE / 'template' / 'sym-lib-table'} (and fp-lib-table) "
                  f"there (KiCad's first run does it)", flush=True)
    head = subprocess.run(["git", "rev-parse", "--short", "HEAD"], cwd=ROOT, capture_output=True, text=True).stdout
    print(f"BUILD at {head.strip() or '?'}, {time.strftime('%Y-%m-%d %H:%M')}, output root {paths.rel(paths.out_root())}, "
          f"KiCad {paths.KICAD_DIR}; {len(tasks)} steps, up to {a.jobs} at once; photos {'off' if a.no_photos else 'on'}",
          flush=True)
    t0 = time.time()
    done, running, R, fails = set(), {}, {}, []
    units = list(dict.fromkeys(t.unit for t in tasks))
    with cf.ThreadPoolExecutor(max_workers=a.jobs) as ex:
        while len(done) < len(tasks):
            ready = sorted((t for t in tasks if t.name not in done and t.name not in running and t.deps <= done),
                           key=lambda t: (t.prio, t.name))
            for t in ready[:max(0, a.jobs - len(running))]:
                if any(byname[d].rc for d in t.deps):       # a step it needs failed: skipped, counted as failed
                    t.rc = -1
                    t.log.parent.mkdir(parents=True, exist_ok=True)
                    t.log.write_text("skipped: a step it needs failed\n", encoding="utf-8")
                    running[t.name] = ex.submit(lambda t=t: t)
                else:
                    running[t.name] = ex.submit(run, t)
            if not running:
                print(f"STOP: {len(tasks) - len(done)} steps can never start (a dependency missing)", flush=True)
                return 2
            fin, _ = cf.wait(running.values(), return_when=cf.FIRST_COMPLETED)
            for f in fin:
                t = f.result()
                del running[t.name]
                done.add(t.name)
                bad = check(t, R) if t.rc != -1 else [f"{t.name}: skipped (a step it needs failed)"]
                if t.rc == -1:
                    R.setdefault(t.unit, {"unit": t.unit, "fail": []})["fail"] += bad
                fails += bad
                with LOCK:
                    mem = f", {t.peak_mb / 1024:.1f} GB" if t.peak_mb else ""
                    print(f"[{time.strftime('%H:%M:%S')}] {t.name} exit {t.rc} ({t.secs:.0f} s{mem})"
                          + (f"  <-- {'; '.join(bad)}" if bad else ""), flush=True)
    copy_reports([u for u in units if u != SELFTEST], L)
    rows = table(R, units)
    mins = (time.time() - t0) / 60
    print("\n".join([""] + rows + [""]))
    verdict = (f"BUILD {'FAILED' if fails else 'OK'}: {len(tasks)} steps in {mins:.1f} min; "
               f"{len(fails)} failure(s)")
    print(verdict)
    for x in fails:
        print("  FAIL", x)
    if a.summary_json:
        Path(a.summary_json).parent.mkdir(parents=True, exist_ok=True)
        Path(a.summary_json).write_text(json.dumps({"ok": not fails, "minutes": round(mins, 1), "failures": fails,
                                                    "units": [R[u] for u in units if u in R]}, indent=1),
                                        encoding="utf-8")
    if a.summary_md:
        with open(a.summary_md, "a", encoding="utf-8") as fh:
            fh.write("\n".join([f"### {verdict}", ""] + rows + [""] + [f"- FAIL {x}" for x in fails] + [""]) + "\n")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
