"""Pull every IS NKD type list, then every detail page, into _raw/nkd/."""
import json, os, re, sys, time, urllib.parse, urllib.request, gzip

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
BASE = "https://nasledje.gov.rs"
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "nkd")
os.makedirs(OUT, exist_ok=True)


def _req(req, tries=3):
    last = None
    for i in range(tries):
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                data = r.read()
                if r.headers.get("Content-Encoding") == "gzip":
                    data = gzip.decompress(data)
                return r.status, data
        except Exception as e:
            last = e
            time.sleep(2 + 3 * i)
    raise last


def post(path, params):
    body = urllib.parse.urlencode(params).encode()
    return _req(urllib.request.Request(BASE + path, data=body, headers={
        "User-Agent": UA, "X-Requested-With": "XMLHttpRequest",
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        "Accept": "*/*", "Referer": BASE + "/index.cfm?jezik=Serbian_CIR",
        "Accept-Encoding": "gzip, deflate"}))


def get(path):
    return _req(urllib.request.Request(BASE + path, headers={
        "User-Agent": UA, "Accept": "text/html,*/*",
        "Referer": BASE + "/index.cfm?jezik=Serbian_CIR",
        "Accept-Encoding": "gzip, deflate"}))


def lists():
    all_rows = {}
    for vrsta in ("1", "2", "3", "4", "5", "9"):
        code, data = post("/index.cfm/index/mapa", {
            "zavod": "", "okrug": "", "opstina": "", "mesto": "",
            "kategorijaSpomenika": "", "vrstaSpomenika": vrsta})
        p = os.path.join(OUT, f"list-vrsta{vrsta}.json")
        open(p, "wb").write(data)
        try:
            d = json.loads(data.decode("utf-8"))
            n = len(d["DATA"])
        except Exception as e:
            n = f"parse-fail {e}"
        print(f"vrsta {vrsta}: HTTP {code}, {len(data)} bytes, rows={n}")
        all_rows[vrsta] = p
        time.sleep(1)
    return all_rows


def details(vrsta):
    d = json.load(open(os.path.join(OUT, f"list-vrsta{vrsta}.json"), encoding="utf-8"))
    cols = d["COLUMNS"]
    i_id = cols.index("K_ID")
    ids = [r[i_id] for r in d["DATA"]]
    done = 0
    for sid in ids:
        p = os.path.join(OUT, f"det-{sid}.html")
        if os.path.exists(p) and os.path.getsize(p) > 5000:
            continue
        try:
            code, data = get(f"/index.cfm/spomenici/pregled_spomenika?spomenik_id={sid}")
            open(p, "wb").write(data)
            done += 1
        except Exception as e:
            print("FAIL", sid, e)
        time.sleep(0.35)
    print(f"vrsta {vrsta}: fetched {done} new detail pages of {len(ids)}")


if __name__ == "__main__":
    if sys.argv[1] == "lists":
        lists()
    else:
        for v in sys.argv[1:]:
            details(v)
