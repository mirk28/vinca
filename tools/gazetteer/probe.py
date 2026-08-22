"""Fetch a list of URLs, save them, and print titles plus any repository links.

Used to probe the digital repositories named in the task; keeping it in a file
avoids fighting PowerShell over quoting on every attempt.
"""
import os, re, sys, html as ihtml

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "_raw"))
import fetch

LINK = re.compile(r'<a\b[^>]*href="([^"]+)"[^>]*>(.*?)</a>', re.S | re.I)


def show(url, out=None, pat=None, limit=25):
    try:
        code, ct, data = fetch.get(url, out)
    except Exception as e:
        print(f"FAIL {url}\n     {type(e).__name__}: {e}")
        return None
    s = data.decode("utf-8", "replace")
    t = re.search(r"(?is)<title[^>]*>(.*?)</title>", s)
    print(f"{code} {len(data):>8}B  {url}")
    if t:
        print(f"   title: {re.sub(r'[ \t\n]+', ' ', ihtml.unescape(t.group(1))).strip()[:120]}")
    if pat:
        seen, n = set(), 0
        for m in LINK.finditer(s):
            href = m.group(1)
            txt = re.sub(r"\s+", " ", ihtml.unescape(re.sub(r"<[^>]+>", "", m.group(2)))).strip()
            if not re.search(pat, href, re.I) and not re.search(pat, txt, re.I):
                continue
            if (href, txt) in seen:
                continue
            seen.add((href, txt))
            print(f"   - {txt[:95]!r}\n     {href[:150]}")
            n += 1
            if n >= limit:
                break
        if not n:
            print("   (no links matched)")
    return s


if __name__ == "__main__":
    args = sys.argv[1:]
    pat = None
    if "--pat" in args:
        i = args.index("--pat")
        pat = args[i + 1]
        args = args[:i] + args[i + 2:]
    out = None
    if "--out" in args:
        i = args.index("--out")
        out = args[i + 1]
        args = args[:i] + args[i + 2:]
    for u in args:
        show(u, out, pat)
        print()
