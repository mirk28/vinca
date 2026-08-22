"""Harvest named toponyms and archaeological sites for Serbia from OpenStreetMap.

GeoNames carries about 3 900 Serbian microtoponyms; OSM carries many times that,
because Serbian mappers have imported and surveyed field, hill and hamlet names
(`place=locality` in particular is the tag a *potes* usually gets). This script
bulk-downloads the relevant named features once, so the matching in
`geocode.py` can run offline and be re-run freely.

It also pulls `historic=archaeological_site`, which is both a geocoding
authority and a source of findspots in its own right.

Output:
  `_raw/osm-toponyms.json`     every named feature, for geocode.py
  `_raw/osm-archaeology.json`  the archaeological sites only

Run from the repository root:

    python tools/gazetteer/osm_geocode.py
"""
import json, os, time, urllib.error, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, "_raw")
OUT = os.path.join(RAW, "osm-toponyms.json")
ARCH = os.path.join(RAW, "osm-archaeology.json")

ENDPOINTS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass.osm.ch/api/interpreter",
]

# Serbia including Vojvodina and Kosovo. The public Overpass servers time out on
# a whole-country query for these tags, and on a full-width band across the
# denser north, so the area is cut into tiles small enough to always come back.
LAT_EDGES = [41.7, 42.4, 43.0, 43.5, 44.0, 44.4, 44.8, 45.2, 45.6, 46.3]
LON_EDGES = [18.7, 19.8, 20.9, 22.0, 23.1]

# The feature kinds a findspot name can attach to, grouped so each query stays
# cheap. `place=locality` is the tag a Serbian *potes* normally carries.
GROUPS = {
    "place": [
        'node["place"~"^(locality|hamlet|isolated_dwelling|farm|neighbourhood|village|suburb|quarter)$"]["name"]',
        'way["place"~"^(locality|hamlet|isolated_dwelling|farm|neighbourhood|village|suburb|quarter)$"]["name"]',
    ],
    "natural": [
        'node["natural"~"^(peak|hill|ridge|saddle|valley|spring|cape|dune)$"]["name"]',
        'way["natural"~"^(ridge|valley|scrub|wood|grassland|wetland)$"]["name"]',
    ],
    "historic": [
        'node["historic"]["name"]',
        'way["historic"]["name"]',
        'relation["historic"]["name"]',
    ],
    "landuse": [
        'way["landuse"~"^(meadow|farmland|orchard|vineyard)$"]["name"]',
    ],
}

NAME_KEYS = ("name", "name:sr", "name:sr-Latn", "name:hu", "name:ro", "alt_name",
             "old_name", "official_name", "loc_name", "int_name")


def query(selectors, bbox, tries=6):
    s, w, n, e = bbox
    sel = "".join(f"  {x}({s},{w},{n},{e});\n" for x in selectors)
    q = f"[out:json][timeout:300];\n(\n{sel});\nout center tags;"
    last = None
    for attempt in range(tries):
        ep = ENDPOINTS[attempt % len(ENDPOINTS)]
        try:
            req = urllib.request.Request(
                ep, data=q.encode("utf-8"),
                headers={"User-Agent": "vinca-gazetteer/1.0 (archaeology research)",
                         "Content-Type": "text/plain; charset=utf-8"})
            with urllib.request.urlopen(req, timeout=420) as fh:
                return json.loads(fh.read().decode("utf-8"))
        except Exception as ex:                        # noqa: BLE001
            last = ex
            wait = 20 + 20 * attempt
            print(f"      {ep.split('//')[1].split('/')[0]} failed ({ex}); "
                  f"retry in {wait} s")
            time.sleep(wait)
    print(f"      GIVING UP on {bbox}: {last}")
    return None


def tiles():
    for i in range(len(LAT_EDGES) - 1):
        for j in range(len(LON_EDGES) - 1):
            yield (LAT_EDGES[i], LON_EDGES[j], LAT_EDGES[i + 1], LON_EDGES[j + 1])


def main():
    os.makedirs(RAW, exist_ok=True)
    feats, arch, seen = [], [], set()
    elements, failures = [], []
    for bbox in tiles():
        s, w, n, e = bbox
        for group, selectors in GROUPS.items():
            cache = os.path.join(RAW, f"osm-{group}-{s}-{w}-{n}-{e}.json")
            if os.path.exists(cache):
                data = json.load(open(cache, encoding="utf-8"))
            else:
                print(f"  {group:8} {s},{w} .. {n},{e} ...", flush=True)
                data = query(selectors, bbox)
                if data is None:
                    failures.append((group, bbox))
                    continue
                # Only cache a real answer, never a timeout.
                json.dump(data, open(cache, "w", encoding="utf-8"))
                time.sleep(4)
            elements.extend(data.get("elements", []))
        print(f"tile {s},{w} .. {n},{e}: {len(elements)} cumulative", flush=True)

    if failures:
        print("FAILED tiles (re-run to retry):")
        for g, b in failures:
            print("   ", g, b)

    for el in elements:
        t = el.get("tags", {})
        if not t.get("name"):
            continue
        key = (el["type"], el["id"])
        if key in seen:
            continue
        seen.add(key)
        la = el.get("lat") or (el.get("center") or {}).get("lat")
        lo = el.get("lon") or (el.get("center") or {}).get("lon")
        if la is None or lo is None:
            continue
        names = []
        for k in NAME_KEYS:
            for part in (t.get(k) or "").split(";"):
                part = part.strip()
                if part and part not in names:
                    names.append(part)
        kind = (t.get("place") or t.get("natural") or t.get("historic")
                or t.get("landuse") or t.get("man_made") or "named feature")
        rec = {
            "authority": "OpenStreetMap",
            "osm_type": el["type"], "osm_id": el["id"],
            "name": t["name"], "names": names,
            "lat": round(la, 6), "lon": round(lo, 6),
            "fclass": "L" if t.get("place") else ("T" if t.get("natural") else "S"),
            "fcode": kind,
        }
        feats.append(rec)
        if t.get("historic") in ("archaeological_site", "tumulus", "ruins"):
            a = dict(rec)
            a["site_type"] = t.get("site_type", "")
            a["historic"] = t.get("historic")
            a["wikidata"] = t.get("wikidata", "")
            a["heritage_ref"] = t.get("ref:nkd") or t.get("heritage:ref") or ""
            a["description"] = t.get("description", "")[:300]
            arch.append(a)

    json.dump(feats, open(OUT, "w", encoding="utf-8"), ensure_ascii=False)
    json.dump(arch, open(ARCH, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{len(feats)} named features -> {os.path.basename(OUT)}")
    print(f"{len(arch)} archaeological features -> {os.path.basename(ARCH)}")


if __name__ == "__main__":
    main()
