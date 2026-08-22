import re, sys
h = open(sys.argv[1], encoding='utf-8', errors='replace').read()
pat = sys.argv[2] if len(sys.argv) > 2 else ''
urls = set(re.findall(r'https?://[A-Za-z0-9_.:/?&=%~,+-]{6,160}', h))
urls |= set(re.findall(r'["\'](/[A-Za-z0-9_./?&=%~-]{4,120}\.(?:js|json|php|aspx|xml))["\']', h))
for u in sorted(urls):
    if not pat or re.search(pat, u, re.I):
        print(u)
