"""Query the IS NKD (nasledje.gov.rs) map endpoint for archaeological sites."""
import json, os, sys, urllib.parse, urllib.request, gzip

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
BASE = "https://nasledje.gov.rs"
HERE = os.path.dirname(os.path.abspath(__file__))


def post(path, params):
    body = urllib.parse.urlencode(params).encode()
    req = urllib.request.Request(BASE + path, data=body, headers={
        "User-Agent": UA,
        "X-Requested-With": "XMLHttpRequest",
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        "Accept": "*/*",
        "Referer": BASE + "/index.cfm?jezik=Serbian_CIR",
        "Accept-Encoding": "gzip, deflate",
    })
    with urllib.request.urlopen(req, timeout=180) as r:
        data = r.read()
        if r.headers.get("Content-Encoding") == "gzip":
            data = gzip.decompress(data)
        return r.status, data


if __name__ == "__main__":
    vrsta = sys.argv[1] if len(sys.argv) > 1 else "3"
    out = sys.argv[2] if len(sys.argv) > 2 else f"nkd-vrsta{vrsta}.json"
    code, data = post("/index.cfm/index/mapa", {
        "zavod": "", "okrug": "", "opstina": "", "mesto": "",
        "kategorijaSpomenika": "", "vrstaSpomenika": vrsta,
    })
    p = os.path.join(HERE, out)
    with open(p, "wb") as f:
        f.write(data)
    print(f"HTTP {code}, {len(data)} bytes -> {out}")
    txt = data.decode("utf-8", "replace").strip()
    print("HEAD:", txt[:1200])
