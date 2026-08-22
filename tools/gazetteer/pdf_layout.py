"""Re-extract a PDF in pypdf's layout mode.

The default extraction drops the first glyph of some cells in the Starinar
appendix tables ("Njive" comes out as "ive"), which would silently corrupt site
names; layout mode preserves them.
"""
import os, sys
from pypdf import PdfReader

src = sys.argv[1]
out = sys.argv[2] if len(sys.argv) > 2 else os.path.splitext(src)[0] + "-layout.txt"
pages = None
if len(sys.argv) > 3:
    a, _, b = sys.argv[3].partition("-")
    pages = range(int(a) - 1, int(b or a))

r = PdfReader(src)
parts = []
for i, page in enumerate(r.pages):
    if pages is not None and i not in pages:
        continue
    try:
        t = page.extract_text(extraction_mode="layout") or ""
    except Exception as e:
        t = f"[extract error: {e}]"
    parts.append(f"\n===== PAGE {i + 1} =====\n" + t)
open(out, "w", encoding="utf-8").write("".join(parts))
print(f"{len(parts)} pages -> {out}")
