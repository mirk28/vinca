"""Merge the staging files into one list, cross-linking records across sources.

The point of the merge is the join between sources that name a findspot but give
no coordinate (the three literature appendices and the AP index) and the one
source that publishes coordinates (the IS NKD register). Where a name and a
settlement agree across the two, the register's coordinate is attached to the
literature record as a *candidate*, never silently as the record's own position:
the field is `nkd_coordinate_candidate`, and `lat`/`lon` stay null.
"""
import json, os, sys
from collections import Counter, defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import catalog_index

FILES = ["nwserbia-364-sites.ndjson", "ap-index-sites.ndjson",
         "milanovic-starinar69-sites.ndjson", "nkd-register-sites.ndjson",
         "agsrb-coord-sites.ndjson", "agsrb-district-sites.ndjson",
         "agsrb-maplist-sites.ndjson", "maric-vrsac-sites.ndjson",
         "aleksinac-sites.ndjson"]
# Not a source of records but of coordinates: geocode.py re-emits the
# coordinate-less records of the files above with a position retrieved from a
# naming authority. Those positions are merged back in here, so the combined
# file stays one record per findspot.
GEOCODED = "geocoded-sites.ndjson"
OUT = os.path.join(HERE, "combined-sites.ndjson")
SUMMARY = os.path.join(HERE, "summary.json")


def load(name):
    p = os.path.join(HERE, name)
    if not os.path.exists(p):
        return []
    return [json.loads(l) for l in open(p, encoding="utf-8") if l.strip()]


def key(rec):
    """Join key: normalised findspot name plus normalised settlement name."""
    loc = catalog_index.norm(rec.get("locality") or "")
    st = catalog_index.norm(rec.get("settlement") or "")
    return (loc, st) if loc else None


def geocode_index():
    """record_key -> the geocoder's result for that staging record."""
    import geocode
    out = {}
    for r in load(GEOCODED):
        if r.get("record_key"):
            out[r["record_key"]] = r
    return out, geocode


def apply_geocode(rec, fn, gidx, geocode):
    """Attach a retrieved coordinate, or the reason there is none."""
    hit = gidx.get(geocode.record_key(fn, rec))
    if not hit:
        return
    if hit.get("lat") is not None and rec.get("lat") is None:
        rec["lat"], rec["lon"] = hit["lat"], hit["lon"]
        rec["coordinate_origin"] = hit.get("coordinate_origin")
        rec["coordinate_authority"] = hit.get("coordinate_authority")
        rec["coordinate_authority_ref"] = hit.get("coordinate_authority_ref")
        rec["coordinate_feature"] = hit.get("coordinate_feature")
        rec["coordinate_match"] = hit.get("coordinate_match")
        rec["position_precision"] = hit.get("position_precision")
        for k in ("km_from_named_village", "village_used_for_check"):
            if hit.get(k) is not None:
                rec[k] = hit[k]
    elif rec.get("lat") is None:
        rec["coordinate_match"] = hit.get("coordinate_match")
        if hit.get("coordinate_candidates"):
            rec["coordinate_candidates"] = hit["coordinate_candidates"]
    if hit.get("settlement_coordinate"):
        rec["settlement_coordinate"] = hit["settlement_coordinate"]


def main():
    by_file = {f: load(f) for f in FILES}
    nkd = by_file["nkd-register-sites.ndjson"]
    gidx, geocode = geocode_index()

    # Index the register both on locality+settlement and on locality alone.
    coord_pair, coord_loc = {}, defaultdict(list)
    for r in nkd:
        if not r.get("lat"):
            continue
        k = key(r)
        if k:
            coord_pair.setdefault(k, r)
            coord_loc[k[0]].append(r)

    recs, joined_pair, joined_loc = [], 0, 0
    for f, rows in by_file.items():
        for r in rows:
            r = dict(r)
            r["staging_file"] = f
            apply_geocode(r, f, gidx, geocode)
            if f != "nkd-register-sites.ndjson":
                k = key(r)
                hit = coord_pair.get(k) if k else None
                if hit:
                    joined_pair += 1
                    conf = "findspot name and settlement both agree"
                elif k and len(coord_loc.get(k[0], [])) == 1:
                    hit = coord_loc[k[0]][0]
                    joined_loc += 1
                    conf = ("findspot name agrees and is unique in the register, "
                            "settlement not confirmed")
                if hit:
                    r["nkd_coordinate_candidate"] = {
                        "lat": hit["lat"], "lon": hit["lon"],
                        "nkd_site_name": hit["site_name"],
                        "nkd_settlement": hit.get("settlement", ""),
                        "nkd_municipality": hit.get("municipality", []),
                        "source_ref": hit["source_ref"],
                        "match": conf,
                    }
            recs.append(r)

    with open(OUT, "w", encoding="utf-8") as fh:
        for r in recs:
            fh.write(json.dumps(r, ensure_ascii=False) + "\n")

    # Distinct findspots across all sources, by join key.
    seen, dupes = {}, 0
    for r in recs:
        k = key(r)
        if not k:
            continue
        if k in seen:
            dupes += 1
        seen.setdefault(k, []).append(r["staging_file"])

    summary = {
        "generated": "2026-08-21",
        "catalogue_records_at_start": len(catalog_index.load()[0]),
        "records_by_file": {f: len(v) for f, v in by_file.items()},
        "records_total": len(recs),
        "distinct_findspot_keys": len(seen),
        "records_sharing_a_key_with_another_record": dupes,
        "new_to_catalogue": sum(1 for r in recs if not r.get("in_catalog")),
        "already_in_catalogue": sum(1 for r in recs if r.get("in_catalog")),
        "with_any_coordinate": sum(1 for r in recs if r.get("lat")),
        "with_a_coordinate_published_by_the_source": sum(
            1 for r in recs if r.get("lat") and not r.get("coordinate_authority")),
        "with_a_coordinate_retrieved_from_a_naming_authority": sum(
            1 for r in recs if r.get("lat") and r.get("coordinate_authority")),
        "coordinate_retrieval_by_authority": dict(Counter(
            r["coordinate_authority"] for r in recs if r.get("coordinate_authority"))),
        "still_without_a_coordinate": sum(1 for r in recs if not r.get("lat")),
        "still_without_a_coordinate_but_village_located": sum(
            1 for r in recs if not r.get("lat") and r.get("settlement_coordinate")),
        "with_a_register_coordinate_candidate":
            sum(1 for r in recs if r.get("nkd_coordinate_candidate")),
        "coordinate_candidates_by_match_quality": dict(Counter(
            r["nkd_coordinate_candidate"]["match"] for r in recs
            if r.get("nkd_coordinate_candidate"))),
        "with_findspot_name_distinct_from_settlement":
            sum(1 for r in recs if r.get("locality") and r.get("settlement")
                and catalog_index.norm(r["locality"]) != catalog_index.norm(r["settlement"])),
        "nwserbia_position_precision": dict(Counter(
            r.get("position_precision") for r in by_file["nwserbia-364-sites.ndjson"])),
        "on_chapman_1981_vinca_list": sum(
            1 for r in recs if r.get("in_chapman_1981_vinca_list")),
        "records_the_source_calls_vinca": sum(1 for r in recs if r.get("is_vinca")),
        "records_dated_neolithic_or_eneolithic": sum(
            1 for r in recs if r.get("is_neolithic_or_eneolithic")),
        "neolithic_or_eneolithic_with_a_coordinate": sum(
            1 for r in recs if r.get("is_neolithic_or_eneolithic") and r.get("lat")),
        "how_to_read_a_coordinate": {
            "published by the source":
                "lat/lon present and no coordinate_authority field",
            "retrieved from a naming authority":
                "lat/lon present and coordinate_authority names GeoNames, "
                "OpenStreetMap or the IS NKD heritage register; "
                "coordinate_match says how safe the match is",
            "not placed":
                "lat/lon null. coordinate_match says why; coordinate_candidates "
                "lists rejected name matches; settlement_coordinate, when "
                "present, is the village centre and NOT the findspot",
        },
        "nothing_is_interpolated": (
            "No coordinate in this file was estimated, averaged or read off a "
            "printed map. Every one is either published by the source or is the "
            "position a named authority gives for the same toponym."),
    }
    json.dump(summary, open(SUMMARY, "w", encoding="utf-8"),
              ensure_ascii=False, indent=1)
    print(f"{len(recs)} records -> {os.path.basename(OUT)}")
    for k, v in summary.items():
        print(f"  {k}: {v}")


if __name__ == "__main__":
    main()
