"""Check that the Overpass name query in osm_names.py actually matches.

A batch returning nothing is ambiguous: either the toponyms genuinely are not in
OpenStreetMap, or the query is malformed and silently matches nothing. This asks
for a handful of toponyms that certainly are mapped, alongside a few real ones
from the staging files, so the two cases can be told apart.
"""
import json, os, sys, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import osm_names as O

KNOWN = ["Винча", "Гомолава", "Плочник", "Старчево", "Дивостин"]


def build(names):
    alt = "|".join(O.esc(n) for n in names)
    parts = []
    for kind in O.KINDS:
        for key in O.MATCH_KEYS:
            for typ in ("node", "way"):
                parts.append(f'  {typ}["{kind}"]["{key}"~"^({alt})$"]({O.BBOX});\n')
    return f"[out:json][timeout:180];\n(\n{''.join(parts)});\nout center tags;"


def ask_one(ep, names):
    q = build(names)
    req = urllib.request.Request(
        ep, data=q.encode("utf-8"),
        headers={"User-Agent": "vinca-gazetteer/1.0",
                 "Content-Type": "text/plain; charset=utf-8"})
    with urllib.request.urlopen(req, timeout=240) as fh:
        return json.loads(fh.read().decode("utf-8"))


def ask(names):
    """Try each mirror and report what each one says, not just the first answer.

    A mirror that answers 200 with an empty element list looks identical to a
    genuine "not in OSM", and caching that is how a whole harvest silently
    becomes zeroes.
    """
    for ep in O.ENDPOINTS:
        host = ep.split("//")[1].split("/")[0]
        try:
            d = ask_one(ep, names)
            n = len(d.get("elements", []))
            print(f"   {host}: {n} features")
            if n:
                return d
        except Exception as ex:                         # noqa: BLE001
            print(f"   {host}: {ex}")
    return {"elements": []}


def bare():
    """The simplest possible query, to separate a bad mirror from a bad query."""
    q = ('[out:json][timeout:60];\n'
         'node["place"]["name"="Винча"](44.6,20.2,44.9,20.7);\nout tags;')
    print("bare query, node place name=Винча near Belgrade:")
    for ep in O.ENDPOINTS:
        host = ep.split("//")[1].split("/")[0]
        try:
            req = urllib.request.Request(
                ep, data=q.encode("utf-8"),
                headers={"User-Agent": "vinca-gazetteer/1.0",
                         "Content-Type": "text/plain; charset=utf-8"})
            with urllib.request.urlopen(req, timeout=120) as fh:
                d = json.loads(fh.read().decode("utf-8"))
            print(f"   {host}: {len(d.get('elements', []))} features")
        except Exception as ex:                         # noqa: BLE001
            print(f"   {host}: {ex}")


def main():
    bare()
    print()
    print("control set, all of these are mapped:", KNOWN)
    d = ask(KNOWN)
    if d is None:
        print("  every endpoint failed -- cannot tell query from coverage")
        return
    els = d.get("elements", [])
    print(f"  -> {len(els)} features")
    for e in els[:8]:
        t = e.get("tags", {})
        print("    ", t.get("name"), "|",
              t.get("place") or t.get("natural") or t.get("historic"))
    if not els:
        print("  QUERY IS BROKEN: these names are certainly in OSM")
        return

    forms = O.wanted_names()
    sample = sorted(forms)[:40]
    print(f"\nfirst real batch ({len(sample)} names):")
    print("  ", sample[:10])
    d2 = ask(sample)
    n = len(d2.get("elements", [])) if d2 else -1
    print(f"  -> {n} features")
    if n == 0:
        print("  query works, so these toponyms really are absent from OSM")


if __name__ == "__main__":
    main()
