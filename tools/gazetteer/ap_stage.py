"""Write the Arheoloski pregled index harvest out as a staging NDJSON file.

One object per AP article that reports a Neolithic/Eneolithic/undated-prehistoric
site. No coordinates are produced: the AP index gives locality names only, and
inventing a coordinate from a name is exactly what this file exists to avoid.
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import ap_extract, catalog_index

OUT = os.path.join(HERE, "ap-index-sites.ndjson")

CITE_BOOK = ("Popis članaka časopisa „Arheološki pregled“, digitalna baza "
             "Srpskog arheološkog društva (arheologija.rs / SAD prikaz.aspx)")


def match_catalog(idx, *names):
    """Catalogue ids whose name or its parts match any of the given source names.

    Deliberately generous: a false positive here only means the resolver is told
    to look at an existing record, whereas a miss would look like a new site.
    """
    strong, weak = set(), set()
    for n in names:
        if not n:
            continue
        full = catalog_index.norm(n)
        for k in catalog_index.variants(n):
            if k not in idx:
                continue
            (strong if k == full and len(k) > 6 else weak).update(idx[k])
    return sorted(strong), sorted(weak - strong)


def match_tiers(idx, strong_names, weak_names):
    """Split catalogue hits into confident and possible.

    A confident hit needs the source's whole compound name to equal a catalogue
    name. Matching on one element alone is only ever a hint: 'Selište' and
    'Gradac' each name a dozen unrelated findspots in Serbia.
    """
    strong = set()
    for n in strong_names:
        s, _ = match_catalog(idx, n)
        strong |= set(s)
    weak = set()
    for n in list(strong_names) + list(weak_names):
        s, w = match_catalog(idx, n)
        weak |= set(s) | set(w)
    return sorted(strong), sorted(weak - strong)


def main():
    sites, idx = catalog_index.load()
    arts = ap_extract.load_all()
    pre = {k: v for k, v in arts.items() if ap_extract.is_prehistoric(v)}

    SRB = {"Srbija", "AP Vojvodina", "AP Kosovo"}
    recs, n_new, n_precise, dropped = [], 0, 0, 0
    for aid in sorted(pre):
        a = pre[aid]
        rep = a["republic"]
        if rep and not (rep & SRB):
            dropped += 1
            continue
        if not rep and not a["region"] and not a["municipality"]:
            dropped += 1
            continue
        muni = sorted(a["municipality"])
        p = ap_extract.parse_citation(a["citation"], muni)
        combined = ", ".join(x for x in (p["locality"], p["settlement"]) if x)
        hits, weak = match_tiers(
            idx, [p["locus_verbatim"], combined], [p["locality"], p["settlement"]])
        # A findspot counts as named only when the citation gives a locality *and*
        # something else to hang it on; a bare single name is usually the village.
        precise = bool(p["locality"] and p["settlement"]) and (
            catalog_index.norm(p["locality"]) != catalog_index.norm(p["settlement"]))
        if precise:
            n_precise += 1
        if not hits:
            n_new += 1
        recs.append({
            "source": "AP-index",
            "source_ref": f"AP article id {aid}, sveska {a['sveska']}",
            "site_name": p["locus_verbatim"] or p["title"],
            "locality": p["locality"],
            "settlement": p["settlement"],
            "municipality": muni,
            "republic": sorted(rep),
            "region": sorted(a["region"]),
            "name_atoms": p["atoms"],
            "admin_atoms": p["admin_atoms"],
            "lat": None, "lon": None,
            "location_note": ("locality name only; no coordinate in source"
                              if precise else "no findspot name in source"),
            "culture_phase": p["culture_phase"],
            "sitetype": p["sitetype"],
            "chronology_index": sorted(a["chronology"]),
            "dig_type": sorted(a["dig_type"]),
            "authors": p["authors"],
            "title": p["title"],
            "citation": a["citation"],
            "citation_pages": p["pages"],
            "citation_volume": p["volume"],
            "citation_year": p["year"],
            "bibliography": CITE_BOOK,
            "pdf_available": "PDF" in a["citation"] or True,
            "in_catalog": hits,
            "in_catalog_possible": weak,
            "parse_note": p["note"],
        })

    with open(OUT, "w", encoding="utf-8") as f:
        for r in recs:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    print(f"{len(recs)} records -> {os.path.relpath(OUT, HERE)}")
    print(f"  dropped as outside Serbia or unlocatable: {dropped}")
    print(f"  new to catalogue: {n_new}; already present: {len(recs) - n_new}")
    print(f"  with a named findspot beyond the settlement: {n_precise}")
    print(f"  with a municipality from the index facet: "
          f"{sum(1 for r in recs if r['municipality'])}")


if __name__ == "__main__":
    main()
