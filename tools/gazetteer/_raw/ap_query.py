"""Query the Serbian Archaeological Society's digitised Arheoloski pregled article index.

App: http://109.111.226.146:40004/SAD/prikaz.aspx (linked from arheologija.rs).
ASP.NET WebForms, so we need a GET to harvest __VIEWSTATE before POSTing filters.
"""
import gzip, http.cookiejar, os, re, sys, urllib.parse, urllib.request

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
BASE = "http://109.111.226.146:40004/SAD/prikaz.aspx"
HERE = os.path.dirname(os.path.abspath(__file__))
P = "ctl00$ContentPlaceHolder1$"

cj = http.cookiejar.CookieJar()
opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj))


def _open(req):
    with opener.open(req, timeout=180) as r:
        data = r.read()
        if r.headers.get("Content-Encoding") == "gzip":
            data = gzip.decompress(data)
        return r.status, data.decode("utf-8", "replace")


def hidden(html):
    out = {}
    for name in ("__VIEWSTATE", "__VIEWSTATEGENERATOR", "__EVENTVALIDATION"):
        m = re.search(r'name="%s"[^>]*value="([^"]*)"' % name, html)
        if m:
            out[name] = m.group(1)
    return out


def query(**filters):
    code, html = _open(urllib.request.Request(BASE, headers={"User-Agent": UA, "Accept-Encoding": "gzip"}))
    form = hidden(html)
    form["__EVENTTARGET"] = ""
    form["__EVENTARGUMENT"] = ""
    form[P + "rblFilter"] = filters.pop("rblFilter", "0")
    for f in ("txtNaziv", "txtAutor", "txtMesto", "txtOpstina", "txtNazivLokaliteta",
              "txtGodIstraz", "txtBrSveske", "txtGodIzdav", "txtMestoIzdav",
              "txtNapomena", "txtStranaOd", "txtStranaDo"):
        form[P + f] = filters.get(f, "")
    for d in ("ddl_Republika", "ddl_VrstaLokaliteta", "ddl_VrstaIstraz", "ddl_Hronologija"):
        form[P + d] = filters.get(d, "")
    form[P + "btnPretraga"] = "Pretraga"
    body = urllib.parse.urlencode(form, encoding="utf-8").encode()
    req = urllib.request.Request(BASE, data=body, headers={
        "User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded",
        "Referer": BASE, "Accept-Encoding": "gzip"})
    return _open(req)


if __name__ == "__main__":
    out = sys.argv[1]
    kv = dict(a.split("=", 1) for a in sys.argv[2:])
    code, html = query(**kv)
    open(os.path.join(HERE, out), "w", encoding="utf-8").write(html)
    rows = html.count("<tr")
    print(f"HTTP {code}, {len(html)} chars, ~{rows} table rows -> {out}")
