"""Harvest an OAI-PMH repository's Dublin Core records and grep the titles.

Serbian repositories mostly run DSpace with a working /oai/request endpoint even
when their HTML search is JavaScript-only, so this is the reliable way to find
out whether a given book or dissertation is actually deposited.

Usage: oai_scan.py <base-oai-url> <cache-name> [pattern ...]
"""
import json, os, re, sys, time, urllib.request, urllib.parse

RAW = os.path.join(os.path.dirname(os.path.abspath(__file__)), "_raw")
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120 Safari/537.36"}


def get(url, tries=3):
    for i in range(tries):
        try:
            r = urllib.request.Request(url, headers=UA)
            return urllib.request.urlopen(r, timeout=90).read().decode("utf-8", "replace")
        except Exception as e:
            if i == tries - 1:
                raise
            time.sleep(3 * (i + 1))


def harvest(base, cache, mprefix="oai_dc", limit_pages=400):
    path = os.path.join(RAW, cache + ".json")
    if os.path.exists(path):
        return json.load(open(path, encoding="utf-8"))
    recs, token, page = [], None, 0
    while page < limit_pages:
        page += 1
        if token:
            url = base + "?verb=ListRecords&resumptionToken=" + urllib.parse.quote(token)
        else:
            url = base + "?verb=ListRecords&metadataPrefix=" + mprefix
        try:
            xml = get(url)
        except Exception as e:
            print("  stopped at page", page, repr(e)[:90])
            break
        for m in re.finditer(r"<record>(.*?)</record>", xml, re.S):
            b = m.group(1)
            def f(tag):
                return [re.sub(r"\s+", " ", x).strip() for x in
                        re.findall(r"<dc:%s[^>]*>(.*?)</dc:%s>" % (tag, tag), b, re.S)]
            ident = re.search(r"<identifier>(.*?)</identifier>", b)
            recs.append({"oai": ident.group(1) if ident else "",
                         "title": f("title"), "creator": f("creator"),
                         "date": f("date"), "ident": f("identifier"),
                         "type": f("type"), "desc": [d[:300] for d in f("description")]})
        t = re.search(r"<resumptionToken[^>]*>(.*?)</resumptionToken>", xml, re.S)
        token = t.group(1).strip() if t and t.group(1).strip() else None
        print("  page %d, %d records so far" % (page, len(recs)))
        if not token:
            break
    json.dump(recs, open(path, "w", encoding="utf-8"), ensure_ascii=False)
    return recs


def main():
    base, cache = sys.argv[1], sys.argv[2]
    pats = sys.argv[3:] or [r"nalazi|topografij|gazetteer|katalog"]
    recs = harvest(base, cache)
    print("total records:", len(recs))
    for p in pats:
        rx = re.compile(p, re.I)
        hits = [r for r in recs
                if any(rx.search(t) for t in r["title"])
                or any(rx.search(c) for c in r["creator"])]
        print("\n== /%s/ : %d hits" % (p, len(hits)))
        for r in hits[:60]:
            print("  -", (r["title"] or [""])[0][:110])
            print("    ", "; ".join(r["creator"])[:70], "|", (r["date"] or [""])[0][:10],
                  "|", next((i for i in r["ident"] if i.startswith("http")), ""))


if __name__ == "__main__":
    main()
