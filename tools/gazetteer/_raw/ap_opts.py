import re, os
HERE = os.path.dirname(os.path.abspath(__file__))
h = open(os.path.join(HERE, 'ap-app.html'), encoding='utf-8', errors='replace').read()
for sel in ('ddl_Hronologija', 'ddl_Republika', 'ddl_VrstaLokaliteta', 'ddl_VrstaIstraz'):
    m = re.search(r'<select[^>]*id="ContentPlaceHolder1_%s".*?</select>' % sel, h, re.S)
    print('===', sel)
    if m:
        for o in re.finditer(r'<option[^>]*value="([^"]*)"[^>]*>([^<]*)</option>', m.group(0)):
            print('  %-6s %s' % (o.group(1), o.group(2).strip()))
print('=== radio rblFilter ===')
for m in re.finditer(r'<input[^>]*name="ctl00\$ContentPlaceHolder1\$rblFilter"[^>]*>', h):
    print(m.group(0)[:200])
