import sys, os
from pypdf import PdfReader
src = sys.argv[1]
out = sys.argv[2] if len(sys.argv) > 2 else os.path.splitext(src)[0] + '.txt'
r = PdfReader(src)
parts = []
for i, page in enumerate(r.pages):
    try:
        t = page.extract_text() or ''
    except Exception as e:
        t = f'[extract error: {e}]'
    parts.append(f'\n===== PAGE {i+1} =====\n' + t)
open(out, 'w', encoding='utf-8').write(''.join(parts))
print(f'{len(r.pages)} pages -> {out}')
