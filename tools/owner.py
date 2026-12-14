"""The owner's GitHub name: the published attribution, their choice (2026-12-13): the boards' silk mark, the photo
captions and EXIF (tools/publish_photos.py), the title blocks' company (schematics: tools/sch.py; boards:
tools/draw.py; fab drawings: tools/fab.py) and the PDFs' /Author (2026-12-14), later README / LICENSE. The one place
a tool writes it; tools/publish_export.py allows it as a plain word only, never inside a path, host name or e-mail
address.

  owner.py pdf-author FILE.pdf ...   set each PDF's /Author to OWNER (pdf_author: the file's bytes are kept, an
                                     incremental update is appended; tools/build_all.py runs it on the schematic PDFs)
"""
from __future__ import annotations

import io
import re
import sys
from pathlib import Path

OWNER = "yrambler2001"


def pdf_author(path, author: str = OWNER) -> bool:
    """Set a PDF's document-information /Author (the attribution in the PDF metadata) WITHOUT rewriting the file: an
    incremental update (ISO 32000-1 7.5.6) appends the changed information dictionary, a cross-reference section for
    it and a trailer to the file's unchanged bytes, so every page stays byte for byte what kicad-cli wrote (kicad-cli
    leaves /Author empty: its schematic PDFs take only the title from the title block). A file whose last
    cross-reference section is a stream (not kicad-cli's classic table): pypdf's own incremental writer.
    -> False when /Author was that already (nothing appended). Needs pypdf (requirements.txt)."""
    from pypdf import PdfReader, PdfWriter
    from pypdf.generic import DictionaryObject, NameObject, create_string_object
    p = Path(path)
    data = p.read_bytes()
    r = PdfReader(io.BytesIO(data))
    ref = r.trailer.raw_get("/Info") if "/Info" in r.trailer else None
    info = DictionaryObject(ref.get_object()) if ref is not None else DictionaryObject()
    if info.get("/Author") == author:
        return False
    m = re.search(rb"startxref\s+(\d+)\s+%%EOF\s*$", data)
    if not m or not data[int(m.group(1)):].startswith(b"xref"):
        w = PdfWriter(io.BytesIO(data), incremental=True)
        w.add_metadata({"/Author": author})
        buf = io.BytesIO()
        w.write(buf)
        out = buf.getvalue()
    else:
        info[NameObject("/Author")] = create_string_object(author)
        size = int(r.trailer["/Size"])
        num, gen = (ref.idnum, ref.generation) if ref is not None else (size, 0)
        root = r.trailer.raw_get("/Root")
        body = io.BytesIO()
        info.write_to_stream(body)
        tr = (f"/Size {max(size, num + 1)} /Root {root.idnum} {root.generation} R /Info {num} {gen} R "
              f"/Prev {m.group(1).decode()}")
        if "/ID" in r.trailer:
            ids = io.BytesIO()
            r.trailer["/ID"].write_to_stream(ids)
            tr += " /ID " + ids.getvalue().decode("latin-1")
        out = bytearray(data if data.endswith(b"\n") else data + b"\n")
        at = len(out)
        out += f"{num} {gen} obj\n".encode() + body.getvalue() + b"\nendobj\n"
        xref = len(out)
        # the section: the free-list head (object 0, as in the first table: readers that expect a section to
        # start at 0 read it plainly) and the information dictionary
        out += (f"xref\n0 1\n0000000000 65535 f \n{num} 1\n{at:010d} {gen:05d} n \ntrailer\n<< {tr} >>\n"
                f"startxref\n{xref}\n%%EOF\n").encode("latin-1")
        out = bytes(out)
    if not out.startswith(data.rstrip(b"\r\n")):
        raise RuntimeError(f"{p}: the update would change the file's existing bytes")
    tmp = p.with_name(p.name + ".tmp")
    tmp.write_bytes(out)
    tmp.replace(p)
    return True


if __name__ == "__main__":
    if sys.argv[1:2] != ["pdf-author"] or len(sys.argv) < 3:
        print(__doc__)
        sys.exit(2)
    for f in sys.argv[2:]:
        got = pdf_author(f)
        print(f"{f}: /Author {OWNER}" + ("" if got else " (already)"))
