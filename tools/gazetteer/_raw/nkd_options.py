import re, os
HERE = os.path.dirname(os.path.abspath(__file__))
h = open(os.path.join(HERE, 'nasledje-home.html'), encoding='utf-8', errors='replace').read()
for sel in ('ddlVrstaSpomenika', 'ddlKategorija'):
    m = re.search(r'<select[^>]*id="%s".*?</select>' % sel, h, re.S | re.I)
    print('===', sel)
    if m:
        for o in re.finditer(r'<option[^>]*value="([^"]*)"[^>]*>([^<]*)</option>', m.group(0)):
            print(' ', repr(o.group(1)), o.group(2).strip())
