"""Deterministic schematic IDs and the footprint -> symbol link (shared by tools/sch.py and the PCB build).

Import-light on purpose (yaml + the standard library; no KiCad, no cv2): the PCB build imports it.

IDs are uuid5 values in one family namespace, from the board name and the item's key, so a rebuild writes the same
UUIDs and the PCB's footprint links stay valid:
- root sheet:       root_uuid(board)                     key "<board>/root"
- sheet symbol:     sheet_uuid(board, sheet_id)          key "<board>/sheet/<sheet id>" (the sub-sheet's own file
                    header carries another one, key "<board>/sheetfile/<sheet id>")
- placed symbol:    symbol_uuid(board, ref, unit)        key "<board>/symbol/<ref>/<unit>" (independent of the sheet,
                    so moving a unit to another sheet keeps its uuid; the link path follows the sheet)

KiCad's footprint link (tested on KiCad 10's demos / netlist export): `path` = "/<sheet symbol uuid>/.../<symbol
uuid>" WITHOUT the root sheet's uuid (a symbol on the root sheet: "/<symbol uuid>"); `sheetname` = "/" on the root,
"/<Sheetname>/.../" below it; `sheetfile` = the file of the sheet that holds the symbol. For a multi-unit symbol
KiCad links the footprint to the unit it finds first: the first sheet in page order holding a unit of the ref
(the root first), and on it the lowest unit number.
"""
from __future__ import annotations

import uuid as _uuid
from pathlib import Path

import yaml

import paths  # noqa: E402  (tools/ is on sys.path: the board's source folder)

ROOT = Path(__file__).resolve().parents[1]
NS = _uuid.UUID("1d0d3c2e-5b7a-4c1f-9e43-7a2f0c6b9d55")   # the family namespace (never change: links depend on it)


def uid(key: str) -> str:
    return str(_uuid.uuid5(NS, key))


def root_uuid(board: str) -> str:
    return uid(f"{board}/root")


def sheet_uuid(board: str, sheet_id: str) -> str:
    return uid(f"{board}/sheet/{sheet_id}")


def symbol_uuid(board: str, ref: str, unit: int = 1) -> str:
    return uid(f"{board}/symbol/{ref}/{int(unit)}")


def _load(p: Path):
    if not p.is_file():
        return None
    with open(p, encoding="utf-8") as f:
        return yaml.safe_load(f)


def sheet_tree(board: str, sch_dir: Path | None = None):
    """[(sheet id, Sheetname path list, file name, page)] in page order (root first), or None (no schematic yet)."""
    d = Path(sch_dir) if sch_dir else paths.board_dir(board) / "decisions" / "schematic"
    top = _load(d / "schematic.yaml")
    if not isinstance(top, dict):
        return None
    sheets = top.get("sheets") or []
    by_id = {s.get("id"): s for s in sheets if isinstance(s, dict)}

    def names(sid):
        out, seen = [], set()
        while sid and sid != "root" and sid not in seen:
            seen.add(sid)
            s = by_id.get(sid) or {}
            out.insert(0, str(s.get("name", sid)))
            sid = s.get("parent", "root")
        return out

    tree = [("root", [], f"{board}.kicad_sch", 1)]
    for i, s in enumerate(sheets):
        if not isinstance(s, dict) or not s.get("id"):
            continue
        tree.append((s["id"], names(s["id"]), s.get("file") or f"{board}_{s['id']}.kicad_sch",
                     int(s.get("page", i + 2))))
    tree.sort(key=lambda t: t[3])
    return tree


def _template_refs(tpl_name: str, mapping: dict, omit: set, template_dirs=()) -> list:
    dirs = [ROOT / "schematic_common" / "templates"] + [Path(d) for d in template_dirs]
    t = next((_load(d / f"{tpl_name}.yaml") for d in dirs if (d / f"{tpl_name}.yaml").is_file()), None) or {}
    out = []
    for e in t.get("symbols") or []:
        if isinstance(e, dict) and e.get("ref") and e["ref"] not in omit:
            out.append((str(mapping.get(e["ref"], e["ref"])), int(e.get("unit", 1))))
    return out


def sheet_units(board: str, sheet_id: str, sch_dir: Path | None = None, template_dirs=()) -> list:
    """[(ref, unit)] placed on one sheet (its own entries and its template placements)."""
    d = Path(sch_dir) if sch_dir else paths.board_dir(board) / "decisions" / "schematic"
    s = _load(d / "sheets" / f"{sheet_id}.yaml") or {}
    out = []
    for e in s.get("symbols") or []:
        if isinstance(e, dict) and e.get("ref"):
            out.append((str(e["ref"]), int(e.get("unit", 1))))
    for t in s.get("templates") or []:
        if isinstance(t, dict) and t.get("template"):
            out += _template_refs(t["template"], t.get("refs") or {}, set(t.get("omit") or []), template_dirs)
    return out


def footprint_link(board: str, ref: str, sch_dir: Path | None = None, template_dirs=()):
    """{path, sheetname, sheetfile} for the footprint of `ref` on `board`, or None when the board has no schematic
    decisions yet or the ref is not placed on any sheet. (sch_dir / template_dirs: other folders, for tests.)"""
    tree = sheet_tree(board, sch_dir)
    if tree is None:
        return None
    by_id = {t[0]: t for t in tree}
    d = Path(sch_dir) if sch_dir else paths.board_dir(board) / "decisions" / "schematic"
    top = _load(d / "schematic.yaml") or {}
    parent = {s["id"]: s.get("parent", "root") for s in top.get("sheets") or [] if isinstance(s, dict) and s.get("id")}
    for sid, nm, fname, page in tree:
        units = sorted(u for r, u in sheet_units(board, sid, sch_dir, template_dirs) if r == ref)
        if not units:
            continue
        chain, cur = [], sid
        while cur != "root" and cur in parent and cur not in chain:
            chain.insert(0, cur)
            cur = parent[cur]
        path = "/" + "".join(f"{sheet_uuid(board, c)}/" for c in chain) + symbol_uuid(board, ref, units[0])
        sheetname = "/" + "".join(f"{n}/" for n in nm)
        return {"path": path, "sheetname": sheetname, "sheetfile": fname}
    return None


if __name__ == "__main__":
    import sys
    b = sys.argv[1]
    for r in sys.argv[2:]:
        print(r, footprint_link(b, r))
