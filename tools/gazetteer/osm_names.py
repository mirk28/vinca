"""Ask OpenStreetMap for the specific toponyms the geocoder could not place.

Bulk-downloading every named feature in Serbia is the obvious approach and the
wrong one: the public Overpass servers throttle it to a crawl, and almost all of
what comes back is irrelevant. This script instead takes the findspot names that
`geocode.py` failed to match and asks for exactly those, forty at a time, as a
name regex over the Serbian bounding box.

Both the Cyrillic and the Latin form of each name are asked for, because the
staging files hold the transliterated name while OSM usually carries Serbian
places under a Cyrillic `name` with `name:sr-Latn` alongside.

Output is appended to `_raw/osm-toponyms.json` in the shape `geocode.py` reads,
so the two harvests accumulate rather than overwrite.

Run from the repository root, after geocode.py:

    python tools/gazetteer/osm_names.py
"""
import json, os, re, sys, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import catalog_index

RAW = os.path.join(HERE, "_raw")
OUT = os.path.join(RAW, "osm-toponyms.json")
CACHE = os.path.join(RAW, "osm-name-batches")
GEOCODED = os.path.join(HERE, "geocoded-sites.ndjson")

ENDPOINTS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass.osm.ch/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
]

BBOX = "41.7,18.7,46.3,23.1"
BATCH = 40

# Only the tags a findspot name plausibly sits on. `landuse` and `waterway` were
# dropped: they roughly doubled the cost of every query and almost never carry a
# potes name that `place` or `natural` does not already have.
KINDS = ["place", "natural", "historic"]
# Serbian OSM objects carry the Cyrillic spelling in `name` and the Latin one in
# `name:sr-Latn`. Asking only about `name` misses every record whose findspot
# the staging file spells in Latin, which is most of them.
MATCH_KEYS = ["name", "name:sr-Latn"]

NAME_KEYS = ("name", "name:sr", "name:sr-Latn", "alt_name", "old_name",
             "loc_name", "int_name")

CYR2LAT = {
    "А": "A", "Б": "B", "В": "V", "Г": "G", "Д": "D", "Ђ": "Đ", "Е": "E",
    "Ж": "Ž", "З": "Z", "И": "I", "Ј": "J", "К": "K", "Л": "L", "Љ": "Lj",
    "М": "M", "Н": "N", "Њ": "Nj", "О": "O", "П": "P", "Р": "R", "С": "S",
    "Т": "T", "Ћ": "Ć", "У": "U", "Ф": "F", "Х": "H", "Ц": "C", "Ч": "Č",
    "Џ": "Dž", "Ш": "Š",
    "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "ђ": "đ", "е": "e",
    "ж": "ž", "з": "z", "и": "i", "ј": "j", "к": "k", "л": "l", "љ": "lj",
    "м": "m", "н": "n", "њ": "nj", "о": "o", "п": "p", "р": "r", "с": "s",
    "т": "t", "ћ": "ć", "у": "u", "ф": "f", "х": "h", "ц": "c", "ч": "č",
    "џ": "dž", "ш": "š",
}
LAT2CYR = {
    "a": "а", "b": "б", "v": "в", "g": "г", "d": "д", "e": "е", "z": "з",
    "i": "и", "j": "ј", "k": "к", "l": "л", "m": "м", "n": "н", "o": "о",
    "p": "п", "r": "р", "s": "с", "t": "т", "u": "у", "f": "ф", "h": "х",
    "c": "ц", "č": "ч", "ć": "ћ", "ž": "ж", "š": "ш", "đ": "ђ",
}


def to_cyrillic(s):
    """Best-effort Latin -> Cyrillic, for asking OSM in the script it uses."""
    out, i = [], 0
    digraphs = {"lj": "љ", "nj": "њ", "dž": "џ", "dj": "ђ", "Lj": "Љ",
                "Nj": "Њ", "Dž": "Џ", "Dj": "Ђ"}
    while i < len(s):
        two = s[i:i + 2]
        if two.lower() in ("lj", "nj", "dž", "dj"):
            out.append(digraphs.get(two, digraphs.get(two.lower())))
            i += 2
            continue
        ch = s[i]
        low = ch.lower()
        if low in LAT2CYR:
            c = LAT2CYR[low]
            out.append(c.upper() if ch.isupper() else c)
        else:
            out.append(ch)
        i += 1
    return "".join(out)


def wanted_names():
    """Distinct findspot names the geocoder could not place, both scripts."""
    if not os.path.exists(GEOCODED):
        print("run geocode.py first")
        return []
    forms = {}
    for line in open(GEOCODED, encoding="utf-8"):
        r = json.loads(line)
        if r.get("lat") is not None:
            continue
        if "not carried by" not in (r.get("coordinate_match") or ""):
            continue
        loc = (r.get("locality") or "").strip()
        if not loc or len(loc) < 3 or len(loc) > 44:
            continue
        # Skip the descriptive phrases and parse debris that the sources print
        # where a toponym would go. None of these is a name OSM could carry, and
        # asking for them only makes the batches fail.
        if re.search(r"\d|nepoznat|непознат", loc, re.I):
            continue
        if re.search(r"[,/(){}\[\]?;:]", loc):
            continue
        if len(loc.split()) > 4:
            continue
        # Ask in Cyrillic only. Serbian OSM objects carry the Cyrillic spelling
        # in `name` and add `name:sr-Latn` alongside, so the Cyrillic form
        # reaches everything the Latin form would and there is no point paying
        # for both: the first run spent six batches on Latin forms for two hits.
        forms[to_cyrillic(loc)] = loc
    return forms


def esc(s):
    """Escape a literal for a regex inside an Overpass quoted string.

    Two levels of escaping are needed and only doing one silently fails:
    Overpass unescapes the string first, so a single backslash is eaten before
    the regex engine ever sees it and `(` arrives as a group opener.
    """
    return re.sub(r"([.^$*+?()\[\]{}|\\/-])", r"\\\\\1", s)


# Some public mirrors answer 200 with an empty element list instead of failing.
# That is indistinguishable from a genuine "this toponym is not in OSM", and
# caching it turns the whole harvest into silent zeroes. Every batch therefore
# carries a control name that is certainly mapped, and a response that does not
# contain the control is treated as a broken endpoint, not as an answer.
CONTROL = "Винча"


def query(names, tries=8):
    alt = "|".join(esc(n) for n in list(names) + [CONTROL])
    parts = []
    for kind in KINDS:
        for key in MATCH_KEYS:
            for typ in ("node", "way"):
                parts.append(f'  {typ}["{kind}"]["{key}"~"^({alt})$"]({BBOX});\n')
    q = f"[out:json][timeout:180];\n(\n{''.join(parts)});\nout center tags;"
    last = None
    for attempt in range(tries):
        ep = ENDPOINTS[attempt % len(ENDPOINTS)]
        host = ep.split("//")[1].split("/")[0]
        try:
            req = urllib.request.Request(
                ep, data=q.encode("utf-8"),
                headers={"User-Agent": "vinca-gazetteer/1.0 (archaeology research)",
                         "Content-Type": "text/plain; charset=utf-8"})
            with urllib.request.urlopen(req, timeout=300) as fh:
                data = json.loads(fh.read().decode("utf-8"))
            els = data.get("elements", [])
            if not any((e.get("tags") or {}).get("name") == CONTROL for e in els):
                raise RuntimeError(
                    f"control name {CONTROL!r} absent from a {len(els)}-element "
                    f"response; treating {host} as broken")
            data["elements"] = [
                e for e in els if (e.get("tags") or {}).get("name") != CONTROL]
            return data
        except Exception as ex:                        # noqa: BLE001
            last = ex
            wait = 15 + 15 * attempt
            print(f"      {host} failed ({ex}); retry in {wait} s", flush=True)
            time.sleep(wait)
    print(f"      GIVING UP on this batch: {last}", flush=True)
    return None


def main():
    os.makedirs(CACHE, exist_ok=True)
    forms = wanted_names()
    names = sorted(forms)
    print(f"{len(names)} name forms to ask OSM about "
          f"({len(set(forms.values()))} distinct findspot names)")

    elements = []
    batches = [names[i:i + BATCH] for i in range(0, len(names), BATCH)]
    for bi, batch in enumerate(batches, 1):
        path = os.path.join(CACHE, f"batch-{bi:04d}.json")
        if os.path.exists(path):
            data = json.load(open(path, encoding="utf-8"))
        else:
            print(f"  batch {bi}/{len(batches)} ({len(batch)} names) ...", flush=True)
            data = query(batch)
            if data is None:
                continue
            json.dump(data, open(path, "w", encoding="utf-8"))
            time.sleep(3)
        got = data.get("elements", [])
        elements.extend(got)
        if got:
            print(f"  batch {bi}/{len(batches)}: {len(got)} features", flush=True)

    existing, seen = [], set()
    if os.path.exists(OUT):
        existing = json.load(open(OUT, encoding="utf-8"))
        seen = {(f.get("osm_type"), f.get("osm_id")) for f in existing}

    added = 0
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
        nm = []
        for k in NAME_KEYS:
            for part in (t.get(k) or "").split(";"):
                part = part.strip()
                if part and part not in nm:
                    nm.append(part)
        # Index the transliteration too, so a Cyrillic OSM name matches a
        # staging record that spells the same place in Latin.
        for n in list(nm):
            tr = "".join(CYR2LAT.get(c, c) for c in n)
            if tr != n and tr not in nm:
                nm.append(tr)
        kind = (t.get("place") or t.get("natural") or t.get("historic")
                or t.get("landuse") or t.get("waterway") or "named feature")
        existing.append({
            "authority": "OpenStreetMap",
            "osm_type": el["type"], "osm_id": el["id"],
            "name": t["name"], "names": nm,
            "lat": round(la, 6), "lon": round(lo, 6),
            "fclass": "L" if t.get("place") else ("T" if t.get("natural") else "S"),
            "fcode": kind,
        })
        added += 1

    json.dump(existing, open(OUT, "w", encoding="utf-8"), ensure_ascii=False)
    print(f"{added} new features added; {len(existing)} total in "
          f"{os.path.basename(OUT)}")


if __name__ == "__main__":
    main()
