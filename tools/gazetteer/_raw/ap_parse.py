"""Parse the AP index result grid into TSV rows."""
import re, sys, os, html as ihtml

HERE = os.path.dirname(os.path.abspath(__file__))


def cells(tr):
    out = []
    for m in re.finditer(r'<t[dh][^>]*>(.*?)</t[dh]>', tr, re.S | re.I):
        c = m.group(1)
        link = re.search(r'href="([^"]+)"', c)
        c = re.sub(r'<[^>]+>', ' ', c)
        c = ihtml.unescape(c)
        c = re.sub(r'\s+', ' ', c).strip()
        if link and link.group(1) not in ('#', ''):
            c = (c + ' <' + link.group(1) + '>').strip()
        out.append(c)
    return out


def parse(path):
    h = open(path, encoding='utf-8', errors='replace').read()
    tables = re.findall(r'<table[^>]*>.*?</table>', h, re.S | re.I)
    best = max(tables, key=len) if tables else ''
    rows = [cells(tr) for tr in re.findall(r'<tr[^>]*>.*?</tr>', best, re.S | re.I)]
    return [r for r in rows if any(c for c in r)]


if __name__ == '__main__':
    rows = parse(os.path.join(HERE, sys.argv[1]))
    print(f'# {len(rows)} rows')
    for r in rows:
        print(' | '.join(r))
