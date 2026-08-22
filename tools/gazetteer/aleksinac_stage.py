"""Extract the findspots of the Aleksinac basin monograph from its finds catalogue.

Source: Милојевић, П. и Трајковић-Филиповић, Т., Праисторијска налазишта у
алексиначкој котлини: евиденција и ревизија старих података, Завичајни музеј
Алексинац / Народни музеј Ниш. Open access at rai.ai.ac.rs.

The volume prints no site gazetteer. What it prints is a catalogue of the finds
held in the Aleksinac and Niš museum depots, one numbered entry per object:

    Кат. 1, ЛОКАЛИТЕТ: Штолна, Алексиначки Рудник; ПРЕДМЕТ: конична здела;
    ... ПОРЕКЛО НАЛАЗА: случајан налаз; ДАТОВАЊЕ: позни неолит

Every entry names its findspot and dates it, so folding the catalogue on the
findspot yields a site list with a per-site dating that is grounded in the
material rather than in the older literature -- which is the point of the
volume, whose subtitle is "revision of the old data".

`artefact_count` is how many catalogued objects the site accounts for, which is
a rough guide to how substantial it is; `datings_verbatim` keeps every dating
the volume gives across those objects, because a site with both an early and a
late Neolithic object is evidence of two horizons.

No coordinates are published, so `lat`/`lon` stay null.

Run from the repository root:

    python tools/gazetteer/aleksinac_stage.py
"""
import json, os, re, sys
from collections import Counter, OrderedDict

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import catalog_index
from agsrb_stage import lat, unwrap
from agsrb_maplist import dehyphen

TXT = os.path.join(HERE, "_raw", "rai-aleksinacka-kotlina.txt")
OUT = os.path.join(HERE, "aleksinac-sites.ndjson")

CITE = ("Милојевић, П. и Трајковић-Филиповић, Т., Праисторијска налазишта у "
        "алексиначкој котлини: евиденција и ревизија старих података, "
        "Завичајни музеј Алексинац и Народни музеј Ниш, Каталог")
HANDLE = "https://rai.ai.ac.rs/handle/123456789/1091"
REGION = ("Aleksinac basin, lower Južna Morava (Aleksinac, with the Niš and "
          "Sokobanja basins adjoining)")

# "Кат. 12," / "Kat.12," / "Kат.12," -- the volume mixes Cyrillic and Latin K
# and is inconsistent about the space.
ENTRY = re.compile(r"[КK][аa]?[тt]\.?\s*(\d{1,4})\s*,(.{0,700}?)(?=[КK][аa]?[тt]\.?\s*\d{1,4}\s*,|$)",
                   re.S)
FIELD = re.compile(r"ЛОКАЛИТЕТ:\s*(?:ЛОКАЛИТЕТ:\s*)?([^;]{3,80}?)\s*;", re.S)
DATING = re.compile(r"ДАТОВАЊЕ:\s*([^;\n]{3,80})", re.S)
OBJECT = re.compile(r"ПРЕДМЕТ:\s*([^;]{2,60}?)\s*;", re.S)
ORIGIN = re.compile(r"ПОРЕКЛО НАЛАЗА:\s*([^;]{3,90}?)\s*;", re.S)

PHASE = [
    ("late Neolithic (Vinča culture in this region)", r"позни неолит|касни неолит"),
    ("middle Neolithic", r"средњи неолит"),
    ("early Neolithic (Starčevo)", r"рани неолит|ранo/средњи"),
    ("early or middle Neolithic", r"рани/средњи неолит"),
    ("Eneolithic", r"енеолит|бакарно доба"),
    ("Bronze Age", r"бронзано доба"),
    ("Iron Age", r"гвоздено доба"),
]


def main():
    text = dehyphen(open(TXT, encoding="utf-8").read())
    # The catalogue is the last of the two "КАТАЛОГ" headings; the first is the
    # table of contents.
    starts = [m.start() for m in re.finditer(r"КАТАЛОГ", text)]
    body = text[starts[-1]:] if starts else text

    sites = OrderedDict()
    entries = 0
    for m in ENTRY.finditer(body):
        num, blob = m.group(1), unwrap(m.group(2))
        fm = FIELD.search(blob)
        if not fm:
            continue
        entries += 1
        raw = unwrap(fm.group(1))
        parts = [p.strip() for p in raw.split(",")]
        locality = parts[0]
        village = parts[1] if len(parts) > 1 else ""
        key = (catalog_index.norm(locality), catalog_index.norm(village))
        slot = sites.setdefault(key, {
            "locality": locality, "village": village, "nums": [],
            "datings": [], "objects": [], "origins": [],
        })
        slot["nums"].append(int(num))
        for pat, store in ((DATING, "datings"), (OBJECT, "objects"),
                           (ORIGIN, "origins")):
            mm = pat.search(blob)
            if mm:
                v = unwrap(mm.group(1)).strip(" .,;")
                if v and v not in slot[store]:
                    slot[store].append(v)

    recs = []
    for slot in sites.values():
        joined = "; ".join(slot["datings"])
        phases = [label for label, pat in PHASE if re.search(pat, joined, re.I)]
        rec = {
            "source": "aleksinac-basin-monograph",
            "region": REGION,
            "site_name": (f"{lat(slot['locality'])}, {lat(slot['village'])}"
                          if slot["village"] else lat(slot["locality"])),
            "locality": lat(slot["locality"]),
            "locality_cyrillic": slot["locality"],
            "settlement": lat(slot["village"]),
            "settlement_cyrillic": slot["village"],
            "municipality": ["Aleksinac"],
            "lat": None, "lon": None,
            "location_note": ("no coordinate published in this volume; the "
                              "findspot is named in the finds catalogue only. "
                              "Locality recorded verbatim; nothing interpolated."),
            "culture_phase": phases,
            "datings_verbatim": slot["datings"],
            "artefact_count": len(slot["nums"]),
            "catalogue_entry_nos": [min(slot["nums"]), max(slot["nums"])],
            "object_types": slot["objects"][:8],
            "how_found": slot["origins"][:4],
            "is_neolithic_or_eneolithic": bool(
                [p for p in phases if "Neolithic" in p or "Eneolithic" in p]),
            "source_ref": (f"{CITE}, кат. {min(slot['nums'])}"
                           f"{'-' + str(max(slot['nums'])) if len(slot['nums']) > 1 else ''}"),
            "source_url": HANDLE,
        }
        tiers = catalog_index.match_tiers(
            [rec["site_name"], rec["locality"], rec["settlement"]])
        rec["in_catalog"] = bool(tiers["strong"])
        rec["in_catalog_possible"] = tiers["weak"]
        recs.append(rec)

    recs.sort(key=lambda r: -r["artefact_count"])
    with open(OUT, "w", encoding="utf-8") as fh:
        for r in recs:
            fh.write(json.dumps(r, ensure_ascii=False) + "\n")

    print(f"{entries} catalogue entries fold into {len(recs)} findspots "
          f"-> {os.path.basename(OUT)}")
    print("  Neolithic or Eneolithic:",
          sum(1 for r in recs if r["is_neolithic_or_eneolithic"]))
    print("  new to catalogue:", sum(1 for r in recs if not r["in_catalog"]))
    print("  phases:", dict(Counter(p for r in recs for p in r["culture_phase"])))
    for r in recs:
        print(f"   {r['artefact_count']:>3} finds  {r['site_name'][:44]:44}"
              f" {'/'.join(r['culture_phase'])[:46]}")


if __name__ == "__main__":
    main()
