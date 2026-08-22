"""Download and text-extract chosen papers from the rai.ai.ac.rs pick list.

`rai_pick.py` produced `_raw/rai-oai-picks.json`, 114 candidate field-survey and
site-topography papers. This fetches the ones named on the command line, by
substring of the title, resolves the DSpace bitstream, and writes both the PDF
and a text extraction into `_raw/` under a short slug.

    python tools/gazetteer/rai_fetch.py aleksinack rudnik kosmaj
"""
import json, os, re, subprocess, sys, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, "_raw")
PICKS = os.path.join(RAW, "rai-oai-picks.json")
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/126 Safari/537.36"}


def get(url, timeout=300):
    return urllib.request.urlopen(
        urllib.request.Request(url, headers=UA), timeout=timeout).read()


def bitstreams(handle_url):
    try:
        h = get(handle_url, 90).decode("utf-8", "replace")
    except Exception as e:                              # noqa: BLE001
        print("    item page failed:", e)
        return []
    out = []
    for m in re.findall(r'href="(/bitstream[^"]+?\.pdf[^"]*)"', h):
        out.append("https://rai.ai.ac.rs" + m.replace("&amp;", "&"))
    return sorted(set(out))


def slug(title):
    # Most of these titles are Cyrillic, which a naive [^a-zA-Z0-9] filter
    # reduces to the empty string, so every one of them lands on the same
    # filename and they overwrite each other.
    from agsrb_stage import CYR
    s = "".join(CYR.get(c, c) for c in title).lower()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return re.sub(r"-+", "-", s).strip("-")[:44] or "untitled"


def to_text(pdf_path, txt_path):
    """Extract text with whatever PDF tool this machine has."""
    for cmd in (["pdftotext", "-layout", pdf_path, txt_path],
                [sys.executable, "-m", "fitz", "gettext", pdf_path, "-o", txt_path]):
        try:
            r = subprocess.run(cmd, capture_output=True, timeout=600)
            if r.returncode == 0 and os.path.exists(txt_path) \
                    and os.path.getsize(txt_path) > 400:
                return True
        except (OSError, subprocess.SubprocessError):
            continue
    try:
        import pymupdf
        doc = pymupdf.open(pdf_path)
        with open(txt_path, "w", encoding="utf-8") as fh:
            for page in doc:
                fh.write(page.get_text())
        return os.path.getsize(txt_path) > 400
    except Exception:                                   # noqa: BLE001
        return False


def main():
    wants = [w.lower() for w in sys.argv[1:]]
    if not wants:
        print(__doc__)
        return
    picks = json.load(open(PICKS, encoding="utf-8"))
    for want in wants:
        hits = [p for p in picks if want in p["title"].lower()]
        if not hits:
            print(f"no pick matches {want!r}")
            continue
        for p in hits:
            name = "rai-" + slug(p["title"])
            pdf = os.path.join(RAW, name + ".pdf")
            txt = os.path.join(RAW, name + ".txt")
            if os.path.exists(txt) and os.path.getsize(txt) > 400:
                print(f"  have {name}.txt")
                continue
            print(f"  {p['title'][:80]}")
            urls = bitstreams(p["handle"])
            if not urls:
                print("    no PDF bitstream on the item page")
                continue
            try:
                data = get(urls[0])
            except Exception as e:                      # noqa: BLE001
                print("    download failed:", e)
                continue
            open(pdf, "wb").write(data)
            ok = to_text(pdf, txt)
            size = os.path.getsize(txt) if os.path.exists(txt) else 0
            print(f"    -> {name}.pdf ({len(data)} b), text {size} b"
                  f"{'' if ok else '  [EXTRACTION FAILED]'}")


if __name__ == "__main__":
    main()
