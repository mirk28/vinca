import os, time
import ap_query, ap_parse

HERE = os.path.dirname(os.path.abspath(__file__))
JOBS = []
for rep in ("Srbija", "AP Vojvodina", "AP Kosovo"):
    for hro in ("8.1.2. Praistorija Neolit", "8.1.3. Praistorija Eneolit"):
        JOBS.append((f"ap-{rep.replace(' ', '_')}-{hro.split()[-1]}.html",
                     {"ddl_Republika": rep, "ddl_Hronologija": hro}))
for rep in ("Srbija", "AP Vojvodina"):
    JOBS.append((f"ap-{rep.replace(' ', '_')}-rekognosciranje.html",
                 {"ddl_Republika": rep, "ddl_VrstaIstraz": "Rekognosciranje"}))

for out, kv in JOBS:
    try:
        code, html = ap_query.query(**kv)
        open(os.path.join(HERE, out), "w", encoding="utf-8").write(html)
        rows = ap_parse.parse(os.path.join(HERE, out))
        print(f"{out}: HTTP {code}, {len(rows) - 1} result rows")
    except Exception as e:
        print(f"{out}: FAILED {e}")
    time.sleep(1.5)
