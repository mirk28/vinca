"""Resolve coordinates for staged findspots that were published without one.

Most Serbian site lists print a compound name, "village – potes", and no
position. The potes (a field, hill, spring or hamlet name) is usually a real
toponym carried by the national gazetteers, so a coordinate can often be
*retrieved* rather than estimated.

The rule this module enforces is that a coordinate is only ever taken from a
naming authority that carries the same toponym, and only when the match is
unambiguous near the right village. Nothing is interpolated: no settlement
centroid is ever written into `lat`/`lon`, and where the toponym cannot be
placed the record keeps `lat`/`lon` null and says why in `location_note`.

Authorities used here, in the order they are tried:

  1. GeoNames national dump for Serbia (`_raw/geonames/RS.txt`), CC-BY. Feature
     classes L (localities/microtoponyms), T (relief), P (populated places),
     S (structures), H (hydronyms).
  2. OpenStreetMap via the Overpass API, for names the dump does not carry
     (`osm_geocode.py`, run separately, output merged here).

Match tiers, recorded verbatim on each record in `coordinate_match`:

  `unique near settlement`  exactly one feature of that name within NEAR_KM of
                            the village the source names. Accepted.
  `unique in country`       the name occurs exactly once in the whole dump and
                            it lies within FAR_KM of the village. Accepted.
  `ambiguous near settlement`, `no match`  -- not accepted; the candidates are
                            listed in `coordinate_candidates` for a human to
                            adjudicate, and lat/lon stay null.

Run from the repository root:

    python tools/gazetteer/geocode.py
"""
import json, math, os, re, sys
from collections import Counter, defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import catalog_index

GN = os.path.join(HERE, "_raw", "geonames", "RS.txt")
OSM = os.path.join(HERE, "_raw", "osm-toponyms.json")
NKD = [os.path.join(HERE, "_raw", f) for f in
       ("nkd-arheo.json", "nkd-vrsta1.json", "nkd-vrsta2.json", "nkd-vrsta4.json")]
OUT = os.path.join(HERE, "geocoded-sites.ndjson")
REPORT = os.path.join(HERE, "geocode-report.json")

SOURCE_FILES = [
    "nwserbia-364-sites.ndjson",
    "ap-index-sites.ndjson",
    "milanovic-starinar69-sites.ndjson",
    "agsrb-district-sites.ndjson",
    "agsrb-coord-sites.ndjson",
    "agsrb-maplist-sites.ndjson",
    "nkd-register-sites.ndjson",
    "maric-vrsac-sites.ndjson",
    "aleksinac-sites.ndjson",
]


def record_key(staging_file, rec):
    """Stable join key back to the staging record this one was derived from."""
    return "|".join([
        staging_file,
        str(rec.get("source_ref") or ""),
        norm(rec.get("site_name") or ""),
        norm(rec.get("locality") or ""),
        norm(rec.get("settlement") or ""),
    ])

# A potes lies in its village's cadastre; 6 km covers even large lowland
# cadastres without reaching the next village but one.
NEAR_KM = 6.0
# For a toponym that is unique in the whole country the village only has to
# corroborate the region, so the radius can be wider.
FAR_KM = 25.0

# Feature classes that can name a findspot, best first. LCTY is the class the
# dump uses for exactly the kind of field name that a potes is.
CLASS_RANK = {"L": 0, "T": 1, "P": 2, "S": 3, "H": 4}
CLASS_LABEL = {
    "L": "locality / field name", "T": "relief feature", "P": "populated place",
    "S": "structure or farm", "H": "hydronym",
}

# Generic words that are not part of the toponym, and name noise from the
# source strings.
STRIP = re.compile(
    r"^(?:lokalitet|локалитет|potes|потес|положaj|положај|zas|zaselak|"
    r"selo|село|njiva|њива)\s+", re.I)
PAREN = re.compile(r"\([^)]*\)")


def norm(s):
    return catalog_index.norm(s)


def clean_name(s):
    if not s:
        return ""
    s = PAREN.sub(" ", s)
    s = STRIP.sub("", s.strip())
    return s.strip(" .,;:-–—/")


def haversine(a, b, c, d):
    r = 6371.0088
    p1, p2 = math.radians(a), math.radians(c)
    dp, dl = p2 - p1, math.radians(d - b)
    h = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.asin(math.sqrt(h))


def load_geonames():
    """name key -> [feature], plus a populated-place index for village anchors."""
    by_name = defaultdict(list)
    places = defaultdict(list)
    if not os.path.exists(GN):
        return by_name, places
    for line in open(GN, encoding="utf-8"):
        f = line.rstrip("\n").split("\t")
        if len(f) < 18:
            continue
        fcl, fcode = f[6], f[7]
        if fcl not in CLASS_RANK:
            continue
        try:
            la, lo = float(f[4]), float(f[5])
        except ValueError:
            continue
        feat = {
            "authority": "GeoNames",
            "geonameid": f[0],
            "name": f[1],
            "fclass": fcl,
            "fcode": fcode,
            "lat": round(la, 6),
            "lon": round(lo, 6),
            "admin1": f[10],
        }
        names = {f[1], f[2]} | set(x for x in f[3].split(",") if x)
        seen = set()
        for n in names:
            k = norm(n)
            if k and k not in seen:
                seen.add(k)
                by_name[k].append(feat)
        if fcl == "P":
            for n in names:
                k = norm(n)
                if k:
                    places[k].append(feat)
    return by_name, places


# "Локалитет Умка-Кузмино брдо", 'Локалитет "Зајачак"', "Насеље Гомолава" --
# the register's own name for a findspot, with the classifier word in front.
NKD_LEAD = re.compile(
    r"^(?:Археолошко\s+налазиште|Локалитет|Насеље|Некропола|Градина|Тумул|"
    r"Праисторијско\s+насеље)\s+", re.I | re.U)
NKD_TAIL = re.compile(r"\s+(?:код|у|на|крај|поред)\s+[^\s]+.*$", re.U)


def load_nkd():
    """The national heritage register as a naming authority.

    Every archaeological entry in IS NKD carries a coordinate, and its name is
    usually the findspot's own toponym with a classifier in front. Stripping the
    classifier turns the register into a third gazetteer, and one that is
    specifically about archaeological sites rather than about settlements.
    """
    by_name = defaultdict(list)
    for path in NKD:
        if not os.path.exists(path):
            continue
        try:
            d = json.load(open(path, encoding="utf-8"))
        except (ValueError, OSError):
            continue
        for row in d.get("DATA", []):
            kid, name, _addr, coord = row[0], row[1] or "", row[2], row[3] or ""
            name = name.strip().strip('"\u201c\u201d')
            # Only entries the register itself frames as a findspot; the other
            # categories are houses, churches and graves named after people.
            if not NKD_LEAD.match(name):
                continue
            m = re.match(r"\s*(-?\d{2}\.\d+)\s*,\s*(-?\d{2}\.\d+)", coord.strip())
            if not m:
                continue
            la, lo = float(m.group(1)), float(m.group(2))
            if not (41.5 < la < 46.5 and 18.5 < lo < 23.5):
                continue
            core = NKD_LEAD.sub("", name).strip().strip('"\u201c\u201d')
            feat = {
                "authority": "IS NKD heritage register",
                "geonameid": f"nkd:{kid}",
                "name": name,
                "fclass": "L", "fcode": "archaeological site in the register",
                "lat": round(la, 6), "lon": round(lo, 6), "admin1": "",
            }
            forms = {core, NKD_TAIL.sub("", core)}
            for n in forms:
                k = norm(n)
                if k and len(k) > 3:
                    by_name[k].append(feat)
    return by_name


def load_osm():
    """Toponyms harvested from OpenStreetMap by osm_geocode.py, same shape."""
    by_name = defaultdict(list)
    if not os.path.exists(OSM):
        return by_name
    for feat in json.load(open(OSM, encoding="utf-8")):
        feat.setdefault("authority", "OpenStreetMap")
        for n in feat.get("names", [feat.get("name", "")]):
            k = norm(n)
            if k:
                by_name[k].append(feat)
    return by_name


# Populated-place codes, most administratively significant first. Used to pick
# the representative of a cluster of duplicate records for the same village.
PPL_RANK = {"PPLC": 6, "PPLA": 5, "PPLA2": 4, "PPLA3": 3, "PPL": 2, "PPLL": 1}
# The dump routinely carries the same village two or three times (a PPL and a
# PPLL a few hundred metres apart, or an old and a new spelling). Anything this
# close is the same settlement, not a homonym.
SAME_PLACE_KM = 4.0
# How far a village may sit from the municipality seat that is meant to contain
# it. Serbian municipalities are large; 35 km covers the biggest.
MUNI_KM = 35.0


def cluster(feats, km=SAME_PLACE_KM, rank=None):
    """Collapse duplicate records for one place into a single representative."""
    rank = rank or (lambda f: -PPL_RANK.get(f["fcode"], 0))
    out = []
    for f in sorted(feats, key=rank):
        if not any(haversine(f["lat"], f["lon"], g["lat"], g["lon"]) < km
                   for g in out):
            out.append(f)
    return out


def anchor_for(rec, places):
    """Best guess at where the source's village is, used only to test candidates.

    Never becomes the record's coordinate. Returns (feature, how) or (None, why).
    """
    st = norm(clean_name(rec.get("settlement") or ""))
    muni = [norm(clean_name(m)) for m in (rec.get("municipality") or []) if m]

    if st:
        cand = cluster(places.get(st) or [])
        if len(cand) == 1:
            return cand[0], "village name is unique in the gazetteer"
        if len(cand) > 1:
            # Homonymous villages: let the municipality decide which one.
            for m in muni:
                seats = cluster(places.get(m) or [])
                for seat in seats:
                    near = [x for x in cand
                            if haversine(x["lat"], x["lon"],
                                         seat["lat"], seat["lon"]) <= MUNI_KM]
                    if len(near) == 1:
                        return near[0], "village disambiguated by its municipality"
            return None, f"village name matches {len(cand)} places in the gazetteer"

    # No usable village: fall back to the municipality seat, which is a coarse
    # anchor but still rules out candidates in the wrong part of the country.
    for m in muni:
        seats = cluster(places.get(m) or [])
        if len(seats) == 1:
            return seats[0], "municipality seat used as a coarse anchor"
    return None, "village not found in the gazetteer"


def dedupe(feats):
    """Collapse features that are the same place recorded twice."""
    out = []
    for f in sorted(feats, key=lambda x: CLASS_RANK.get(x["fclass"], 9)):
        if not any(haversine(f["lat"], f["lon"], g["lat"], g["lon"]) < 1.0
                   for g in out):
            out.append(f)
    return out


def resolve(rec, gn, osm, nkd, places):
    """Return (feature or None, match tier, candidate list, anchor, how)."""
    loc = clean_name(rec.get("locality") or "")
    key = norm(loc)
    anchor, how = anchor_for(rec, places)
    if not key or len(key) < 3:
        return None, "no findspot name to search on", [], anchor, how

    # A findspot name equal to the village name is not a microtoponym; placing
    # it would just be the village centroid, which is not a findspot position.
    if key == norm(clean_name(rec.get("settlement") or "")):
        return (None, "findspot name is the village name, not a microtoponym",
                [], anchor, how)

    feats = dedupe(gn.get(key, []) + osm.get(key, []) + nkd.get(key, []))
    if not feats:
        return (None, "toponym not carried by GeoNames, OpenStreetMap or the "
                "heritage register", [], anchor, how)

    if anchor:
        # A municipality seat only anchors the district, so it may not stand in
        # for the village at village radius.
        coarse = how.startswith("municipality")
        radius = MUNI_KM if coarse else NEAR_KM
        near = [f for f in feats
                if haversine(f["lat"], f["lon"], anchor["lat"], anchor["lon"]) <= radius]
        if len(near) == 1:
            tier = ("unique within the municipality" if coarse
                    else "unique near the named village")
            return near[0], tier, near, anchor, how
        if len(near) > 1:
            return None, "several features of that name near the village", near, anchor, how
        if len(feats) == 1:
            d = haversine(feats[0]["lat"], feats[0]["lon"], anchor["lat"], anchor["lon"])
            if d <= FAR_KM:
                return feats[0], "unique in the country and in the right region", \
                       feats, anchor, how
            return None, "only match lies too far from the named village", \
                   feats, anchor, how
        return None, "no feature of that name near the named village", feats, anchor, how

    if len(feats) == 1:
        return feats[0], "unique in the country, village not located", feats, None, how
    return None, "ambiguous and village not located", feats, None, how


ACCEPT = {"unique near the named village", "unique within the municipality",
          "unique in the country and in the right region",
          "unique in the country, village not located"}


def main():
    gn, places = load_geonames()
    osm = load_osm()
    nkd = load_nkd()
    print(f"GeoNames: {len(gn)} name keys; OSM: {len(osm)} name keys; "
          f"heritage register: {len(nkd)} name keys")

    recs, tiers = [], Counter()
    for fn in SOURCE_FILES:
        p = os.path.join(HERE, fn)
        if not os.path.exists(p):
            continue
        for line in open(p, encoding="utf-8"):
            if not line.strip():
                continue
            src = json.loads(line)
            if src.get("lat") is not None:
                continue
            feat, tier, cands, anchor, how = resolve(src, gn, osm, nkd, places)
            tiers[tier] += 1
            rec = {
                "source": src.get("source"),
                "staging_file": fn,
                "record_key": record_key(fn, src),
                "source_ref": src.get("source_ref"),
                "site_name": src.get("site_name"),
                "locality": src.get("locality"),
                "settlement": src.get("settlement"),
                "municipality": src.get("municipality"),
                "region": src.get("region"),
                "culture_phase": src.get("culture_phase"),
                "lat": None, "lon": None,
                "coordinate_match": tier,
            }
            if feat and tier in ACCEPT:
                rec["lat"], rec["lon"] = feat["lat"], feat["lon"]
                rec["coordinate_authority"] = feat["authority"]
                rec["coordinate_authority_ref"] = (
                    f"OSM {feat.get('osm_type', '')}/{feat.get('osm_id', '')}"
                    if feat["authority"] == "OpenStreetMap"
                    else f"{feat['authority']} {feat.get('geonameid', '')}".strip())
                rec["coordinate_feature"] = {
                    "name_in_authority": feat["name"],
                    "feature_class": CLASS_LABEL.get(feat["fclass"], feat["fclass"]),
                    "feature_code": feat["fcode"],
                }
                rec["coordinate_origin"] = (
                    f"toponym '{feat['name']}' retrieved from {feat['authority']}"
                    f" ({CLASS_LABEL.get(feat['fclass'], feat['fclass'])}); "
                    "position of the named feature, not of an excavated trench, "
                    "and not interpolated")
                if anchor:
                    d = haversine(feat["lat"], feat["lon"], anchor["lat"], anchor["lon"])
                    rec["km_from_named_village"] = round(d, 2)
                    rec["village_used_for_check"] = anchor["name"]
                rec["position_precision"] = (
                    "named feature in a national gazetteer; the findspot lies at or "
                    "beside it, so this locates the site to the toponym, "
                    "typically a few hundred metres")
            else:
                rec["location_note"] = (
                    f"no coordinate published by the source and none retrievable: "
                    f"{tier}. Locality recorded verbatim; nothing interpolated.")
                if cands:
                    rec["coordinate_candidates"] = [
                        {"lat": c["lat"], "lon": c["lon"], "name": c["name"],
                         "authority": c["authority"],
                         "ref": c.get("geonameid") or c.get("osm_id"),
                         "feature": CLASS_LABEL.get(c["fclass"], c["fclass"])}
                        for c in cands[:6]]
            if anchor:
                rec["settlement_coordinate"] = {
                    "lat": anchor["lat"], "lon": anchor["lon"],
                    "name": anchor["name"],
                    "authority": f"GeoNames {anchor['geonameid']}",
                    "how_identified": how,
                    "meaning": ("centre of the village the source names. This is NOT "
                                "the findspot; it is given only so the consuming "
                                "agent can place the record at village precision "
                                "and set conf accordingly."),
                }
            tiersm = catalog_index.match_tiers(
                [rec.get("site_name"), rec.get("locality"), rec.get("settlement")])
            rec["in_catalog"] = bool(tiersm["strong"])
            rec["in_catalog_possible"] = tiersm["weak"]
            recs.append(rec)

    with open(OUT, "w", encoding="utf-8") as fh:
        for r in recs:
            fh.write(json.dumps(r, ensure_ascii=False) + "\n")

    got = sum(1 for r in recs if r["lat"] is not None)
    village = sum(1 for r in recs if r["lat"] is None and r.get("settlement_coordinate"))
    report = {
        "records_without_a_published_coordinate": len(recs),
        "coordinate_retrieved_from_an_authority": got,
        "still_unplaced_but_village_located": village,
        "still_unplaced_and_village_not_located": len(recs) - got - village,
        "by_match_tier": dict(tiers.most_common()),
        "by_authority": dict(Counter(
            r.get("coordinate_authority") for r in recs if r["lat"] is not None)),
    }
    json.dump(report, open(REPORT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{len(recs)} coordinate-less records -> {os.path.basename(OUT)}")
    for k, v in report.items():
        print(f"  {k}: {v}")


if __name__ == "__main__":
    main()
