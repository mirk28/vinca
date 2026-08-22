"""Harvest the Serbian Archaeological Society's Arheoloski pregled article index.

The app (http://109.111.226.146:40004/SAD/prikaz.aspx) returns the whole result
set in one grid, so one POST per filter combination is enough. Results are
written raw into _raw/ap2/ and then parsed by ap_extract.py.
"""
import os, sys, time
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "_raw"))
import ap_query, ap_parse

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "_raw", "ap2")
os.makedirs(OUT, exist_ok=True)

REPUBLICS = ["Srbija", "AP Vojvodina", "AP Kosovo"]
CHRON = ["8.1.2. Praistorija Neolit", "8.1.3. Praistorija Eneolit"]
DIGS = ["Iskopavanje", "Zaštitno iskopavanje", "Rekognosciranje"]
# Free-text on the locality/site-name field catches records the chronology
# facet misses (many AP entries were never assigned a chronology code).
TERMS = ["vincan", "vinča", "vinca", "neolit", "eneolit", "starcev", "starčev",
         "praistorij", "pločnik", "plocnik", "gradac", "selevac", "potporanj"]


def jobs():
    for rep in REPUBLICS:
        for hro in CHRON:
            yield (f"chron-{rep.replace(' ', '_')}-{hro.split()[-1]}.html",
                   {"ddl_Republika": rep, "ddl_Hronologija": hro})
    for rep in REPUBLICS:
        for d in DIGS:
            yield (f"dig-{rep.replace(' ', '_')}-{d.split()[0]}.html",
                   {"ddl_Republika": rep, "ddl_VrstaIstraz": d})
    for t in TERMS:
        yield (f"term-naziv-{t}.html", {"txtNaziv": t})
        yield (f"term-lok-{t}.html", {"txtNazivLokaliteta": t})
    # The grid needs at least one filter, so sweep it volume by volume instead;
    # that is the only way to get complete coverage of the index.
    for v in range(1, 41):
        yield (f"sveska-{v:02d}.html", {"txtBrSveske": str(v)})


def rowcount(path):
    try:
        return len(ap_parse.parse(path)) - 1
    except Exception:
        return -1


ALL_REP = ["Srbija", "AP Vojvodina", "AP Kosovo", "Crna Gora", "Hrvatska",
           "Bosna ", "Makedonija", "Slovenija"]


def rep_jobs():
    """Republic per article: the free-text facets are not region-scoped, so
    without this a Croatian or Bosnian site can leak into a Serbian harvest."""
    for rep in ALL_REP:
        yield (f"rep-{rep.strip().replace(' ', '_')}.html", {"ddl_Republika": rep})


def muni_jobs():
    """The index stores a municipality per article but never shows it, so recover
    it by querying the municipality facet with every name we know of."""
    p = os.path.join(HERE, "_raw", "municipalities.txt")
    names = [l.strip() for l in open(p, encoding="utf-8") if l.strip()]
    for n in names:
        # Exact match: the default "contains" mode files Subotica under Ub.
        yield (f"opstina-{n.replace(' ', '_').replace('/', '-')}.html",
               {"txtOpstina": n, "rblFilter": "1"})


if __name__ == "__main__":
    force = "--force" in sys.argv
    src = (muni_jobs() if "--muni" in sys.argv else
           rep_jobs() if "--rep" in sys.argv else jobs())
    for name, kv in src:
        p = os.path.join(OUT, name)
        if os.path.exists(p) and os.path.getsize(p) > 15000 and not force:
            print(f"{name}: cached, {rowcount(p)} rows")
            continue
        try:
            code, html = ap_query.query(**kv)
            open(p, "w", encoding="utf-8").write(html)
            print(f"{name}: HTTP {code}, {rowcount(p)} rows")
        except Exception as e:
            print(f"{name}: FAILED {type(e).__name__} {e}")
        time.sleep(1.2)
