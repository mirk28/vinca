import re, sys, urllib.parse
h = open(sys.argv[1], encoding='utf-8', errors='replace').read()
pat = sys.argv[2] if len(sys.argv) > 2 else ''
seen = set()
for m in re.finditer(r'<a\b[^>]*href=["\']([^"\']+)["\'][^>]*>(.*?)</a>', h, re.S | re.I):
    href, txt = m.group(1), re.sub(r'<[^>]+>', '', m.group(2))
    txt = re.sub(r'\s+', ' ', txt).strip()
    dec = urllib.parse.unquote(href)
    key = (href, txt)
    if key in seen:
        continue
    seen.add(key)
    if pat and not (re.search(pat, dec, re.I) or re.search(pat, txt, re.I)):
        continue
    print(f'{txt[:90]!r}\n  {href}\n  ({dec[:160]})')
