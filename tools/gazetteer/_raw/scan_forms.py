import re, sys
h = open(sys.argv[1], encoding='utf-8', errors='replace').read()
print('=== FORMS ===')
for m in re.finditer(r'<form[^>]*>', h, re.I):
    print(m.group(0)[:300])
print('=== AJAX / cfc / api ===')
for m in set(re.findall(r'["\'][^"\']{0,80}(?:\.cfc|\.cfm|/api/|ajax|json)[^"\']{0,120}["\']', h, re.I)):
    print(m[:220])
print('=== SELECT NAMES ===')
for m in re.finditer(r'<select[^>]*>', h, re.I):
    print(m.group(0)[:200])
print('=== INPUT NAMES ===')
for m in sorted(set(re.findall(r'<input[^>]*name=["\']([^"\']+)', h, re.I))):
    print(m)
print('=== ARHEO OPTIONS ===')
for m in re.finditer(r'<option[^>]*>[^<]*(?:рхеол|rheol)[^<]*</option>', h, re.I):
    print(m.group(0)[:200])
