"""Build an index of the sites already in js/data-*.js.

Read-only over js/. Emits catalog-index.json (one object per catalogue site) and
provides norm()/lookup helpers used by the extractor scripts in this folder.
"""
import json, os, re, sys, unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
JS = os.path.join(ROOT, "js")

CYR = {
    "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "ђ": "dj", "е": "e",
    "ж": "z", "з": "z", "и": "i", "ј": "j", "к": "k", "л": "l", "љ": "lj",
    "м": "m", "н": "n", "њ": "nj", "о": "o", "п": "p", "р": "r", "с": "s",
    "т": "t", "ћ": "c", "у": "u", "ф": "f", "х": "h", "ц": "c", "ч": "c",
    "џ": "dz", "ш": "s",
}
LAT = {"č": "c", "ć": "c", "š": "s", "ž": "z", "đ": "dj", "ǆ": "dz"}


def norm(s):
    """Fold Cyrillic/Latin, diacritics, case and punctuation to a match key."""
    if not s:
        return ""
    s = s.lower().replace("\u2013", "-").replace("\u2014", "-")
    out = []
    for ch in s:
        if ch in CYR:
            out.append(CYR[ch])
        elif ch in LAT:
            out.append(LAT[ch])
        else:
            out.append(ch)
    s = "".join(out)
    s = unicodedata.normalize("NFKD", s)
    s = "".join(c for c in s if not unicodedata.combining(c))
    s = re.sub(r"[^a-z0-9]+", " ", s)
    return re.sub(r"\s+", " ", s).strip()


FIELD = {
    "id": r"id:\s*'([^']*)'",
    "name": r"name:\s*'((?:[^'\\]|\\.)*)'",
    "local": r"local:\s*'((?:[^'\\]|\\.)*)'",
    "culture": r"culture:\s*'([^']*)'",
    "phase": r"phase:\s*'((?:[^'\\]|\\.)*)'",
    "country": r"country:\s*'([^']*)'",
    "region": r"region:\s*'((?:[^'\\]|\\.)*)'",
    "conf": r"conf:\s*'([^']*)'",
    "sitetype": r"sitetype:\s*'([^']*)'",
}


def parse_sites():
    sites = []
    for fn in sorted(os.listdir(JS)):
        if not fn.startswith("data-") or not fn.endswith(".js"):
            continue
        txt = open(os.path.join(JS, fn), encoding="utf-8").read()
        # Site records start at column 0 with `{\n  id: '...'`.
        for m in re.finditer(r"\n\{\n(.*?)\n\}", txt, re.S):
            block = m.group(1)
            if not re.match(r"\s*id:\s*'", block):
                continue
            rec = {"file": fn}
            for k, pat in FIELD.items():
                mm = re.search(pat, block)
                rec[k] = mm.group(1) if mm else ""
            ll = re.search(r"lat:\s*(-?[\d.]+),\s*lon:\s*(-?[\d.]+)", block)
            if ll:
                rec["lat"], rec["lon"] = float(ll.group(1)), float(ll.group(2))
            else:
                rec["lat"] = rec["lon"] = None
            if rec["id"]:
                sites.append(rec)
    return sites


SEP = re.compile(r"\s*[-–—/(),]\s*|\s+(?:u|kod|pri|na|blizu)\s+")


def variants(name):
    """Match keys for one raw name: the whole string, plus each name element.

    Catalogue names are compounds like 'Beletinci — Obrež' or 'Gradac, Zlokućane',
    and sources cite either half, so both have to be indexed.
    """
    out = set()
    n = norm(name)
    if not n:
        return out
    out.add(n)
    for part in SEP.split(name or ""):
        p = norm(part)
        if len(p) > 3:
            out.add(p)
    return out


def keys(rec):
    """All match keys for a catalogue record: full names plus their parts."""
    out = set()
    for v in (rec.get("name"), rec.get("local")):
        out |= variants(v)
    return out


def build():
    sites = parse_sites()
    idx = {}
    for s in sites:
        for k in keys(s):
            idx.setdefault(k, []).append(s["id"])
    out = {"sites": sites, "keys": {k: v for k, v in sorted(idx.items())}}
    p = os.path.join(HERE, "catalog-index.json")
    json.dump(out, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    return sites, idx


def load():
    p = os.path.join(HERE, "catalog-index.json")
    if not os.path.exists(p):
        return build()
    d = json.load(open(p, encoding="utf-8"))
    return d["sites"], d["keys"]


def match_tiers(names, idx=None):
    """Split catalogue hits for a list of source names into confident and possible.

    A confident hit needs a whole compound source name to equal a whole catalogue
    name. Matching on a single element is only ever a hint, because 'Selište',
    'Gradac' and 'Livade' each name a dozen unrelated findspots in Serbia.
    """
    if idx is None:
        idx = load()[1]
    strong, weak = set(), set()
    for n in names:
        if not n:
            continue
        full = norm(n)
        for k in variants(n):
            if k not in idx:
                continue
            (strong if k == full and len(k) > 6 else weak).update(idx[k])
    return {"strong": sorted(strong), "weak": sorted(weak - strong)}


if __name__ == "__main__":
    sites, idx = build()
    print(f"{len(sites)} catalogue records, {len(idx)} match keys")
    from collections import Counter
    print("by file:", dict(Counter(s["file"] for s in sites)))
    print("by culture:", dict(Counter(s["culture"] for s in sites)))
    print("vin conf:", dict(Counter(s["conf"] for s in sites if s["culture"] == "vin")))
    if "-v" in sys.argv:
        for s in sites[:5]:
            print(s)
