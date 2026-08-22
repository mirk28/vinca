"""Write the IS NKD (nasledje.gov.rs) register out as a staging NDJSON file.

Only records whose dating, name or description points at the Neolithic or
Eneolithic are kept. The coordinate comes from the register's own map layer, so
unlike every other source here these entries arrive already located.
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import catalog_index, nkd_parse

OUT = os.path.join(HERE, "nkd-register-sites.ndjson")
CITE = ("Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički "
        "zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis {id}"
        "{reg}, preuzeto 2026-08-21")

VINCA = re.compile(r"(?i)vin[čc]ansk|vin[čc]a[\s\-–]|plo[čc]ni[čc]k|tordo[šs]")
NEO = re.compile(r"(?i)neolit|star[čc]eva[čc]k|neolitsk")
ENEO = re.compile(r"(?i)eneolit|bado?ensk|kostola[čc]k|tiszapolg|tisapolg|"
                  r"bubanj[\s\-–]*hum|salkuc|vu[čc]edol")
PREHIST = re.compile(r"(?i)praistorij|prahistorij")
# A mound-type settlement site. In the Pannonian part of Serbia a tell is a
# Neolithic or Eneolithic settlement mound almost by definition, and the register
# describes a few of them without ever using a period word.
TELL = re.compile(r"(?i)\btel\b|\btell\b|mo[ćc]an\s+tel")
# Roman-numeral millennia BC used in the register's dating field.
MILL_BC = re.compile(r"(?i)\b(IV|V|VI|VII)\.?\s*(?:mileniju|milenijum|"
                     r"milenij|mil\.)\s*(?:p\.?\s*n\.?\s*e|pre\s*n)")

PHASE = [
    (r"(?i)vin[čc]ansk\w*[\s\-–]*plo[čc]ni[čc]k\w*", "vinčansko-pločnička faza"),
    (r"(?i)vin[čc]ansk\w*[\s\-–]*tordo[šs]\w*", "vinčansko-tordoška faza"),
    (r"(?i)vin[čc]ansk\w*", "vinčanska kultura"),
    (r"(?i)star[čc]eva[čc]k\w*", "starčevačka kultura"),
    (r"(?i)kostola[čc]k\w*", "kostolačka kultura"),
    (r"(?i)bado?ensk\w*", "badenska kultura"),
    (r"(?i)bubanj[\s\-–]*hum", "Bubanj–Hum"),
    (r"(?i)vu[čc]edol", "vučedolska kultura"),
    (r"(?i)eneolit\w*", "eneolit"),
    (r"(?i)neolit\w*", "neolit"),
]
SITETYPE = [(r"(?i)nekropol", "nekropola"), (r"(?i)utvr[đd]en|gradin", "utvrđenje"),
            (r"(?i)nasel", "naselje"), (r"(?i)pe[ćc]in", "pećina"),
            (r"(?i)humk|tumul", "humka")]


def haystack(r):
    return " \u00b7 ".join(str(r.get(k) or "") for k in
                           ("name", "dating", "description", "kind", "literature"))


def classify(r):
    h = haystack(r)
    tags = []
    if VINCA.search(h):
        tags.append("vinča")
    if NEO.search(h):
        tags.append("neolit")
    if ENEO.search(h):
        tags.append("eneolit")
    if MILL_BC.search(h):
        tags.append("V–VI milenijum p.n.e. u dataciji")
    if not tags and PREHIST.search(h):
        tags.append("praistorija, nespecifikovano")
    if not tags and TELL.search(h):
        tags.append("naselje tipa tel, period nije naveden u registru")
    return tags


def findspot_name(r):
    """The register names most sites 'Lokalitet <Potes>' or '<Potes> u <Selu>'."""
    n = (r.get("name") or "").strip()
    m = re.match(r"(?i)^(?:arheolo[šs]k\w*\s+)?(?:lokalitet|nalazi[šs]te)\s+"
                 r"[\"'„»]?(.+?)[\"'”«]?$", n)
    core = m.group(1).strip() if m else n
    core = re.sub(r"(?i)\s+(?:u|kod|na|pri)\s+(?:selu\s+)?"
                  r"([A-ZČĆŠŽĐ][\wčćšžđ]+)\w*$", "", core).strip()
    return core or n


def main():
    sites, idx = catalog_index.load()
    recs_all = nkd_parse.load()
    sys.path.insert(0, HERE)
    from ap_stage import match_tiers

    out, n_new, n_coord = [], 0, 0
    for sid in sorted(recs_all):
        r = recs_all[sid]
        if not r.get("has_detail"):
            continue
        tags = classify(r)
        if not tags:
            continue
        h = haystack(r)
        spot = findspot_name(r)
        combined = ", ".join(x for x in (spot, r.get("settlement") or "") if x)
        hits, weak = match_tiers(idx, [r.get("name"), combined],
                                [spot, r.get("settlement")])
        if not hits:
            n_new += 1
        if r["lat"]:
            n_coord += 1
        out.append({
            "source": "IS-NKD",
            "source_ref": f"nasledje.gov.rs spomenik_id={sid}",
            "site_name": r.get("name", ""),
            "site_name_cyr": r.get("name_cyr", ""),
            "locality": spot,
            "settlement": r.get("settlement", ""),
            "settlement_cyr": r.get("settlement_cyr", ""),
            "municipality": [r["municipality"]] if r.get("municipality") else [],
            "lat": r["lat"], "lon": r["lon"],
            "location_note": ("coordinate published by the register's own map layer"
                              if r["lat"] else "no coordinate in register record"),
            "coords_raw": r.get("coords_raw", ""),
            "culture_phase": next((v for p, v in PHASE if re.search(p, h)), ""),
            "sitetype": next((v for p, v in SITETYPE if re.search(p, h)), ""),
            "dating_register": r.get("dating", ""),
            "chronology_tags": tags,
            "kind": r.get("kind", ""),
            "protection_category": r.get("category", ""),
            "register_no": r.get("register_no", ""),
            "authority": r.get("authority", ""),
            "bibliography": CITE.format(
                id=sid, reg=f", centralni registar {r['register_no']}"
                if r.get("register_no") else ""),
            "literature_in_record": (r.get("literature") or "")[:600],
            "in_catalog": hits,
            "in_catalog_possible": weak,
        })

    with open(OUT, "w", encoding="utf-8") as f:
        for r in out:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    print(f"{len(out)} records -> {os.path.relpath(OUT, HERE)}")
    print(f"  new to catalogue: {n_new}; already present: {len(out) - n_new}")
    print(f"  with a published coordinate: {n_coord}")
    from collections import Counter
    print("  tags:", Counter(t for r in out for t in r["chronology_tags"]))
    print(f"  detail pages parsed so far: "
          f"{sum(1 for r in recs_all.values() if r.get('has_detail'))} of {len(recs_all)}")


if __name__ == "__main__":
    main()
