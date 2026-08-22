import re, sys
h = open(sys.argv[1], encoding='utf-8', errors='replace').read()
needle = sys.argv[2]
before = int(sys.argv[3]) if len(sys.argv) > 3 else 600
after = int(sys.argv[4]) if len(sys.argv) > 4 else 2500
for m in re.finditer(re.escape(needle), h, re.I):
    s = max(0, m.start() - before)
    e = min(len(h), m.end() + after)
    print('=' * 30, 'offset', m.start())
    print(h[s:e])
