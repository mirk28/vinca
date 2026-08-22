"""Print the staging figures quoted in README.md, so they can be re-checked."""
import json, os, sys
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import catalog_index
import combine

FILES = combine.FILES


def load(name):
    p = os.path.join(HERE, name)
    if not os.path.exists(p):
        return []
    return [json.loads(l) for l in open(p, encoding="utf-8") if l.strip()]


def main():
    comb = load("combined-sites.ndjson")
    after = Counter(r["staging_file"] for r in comb if r.get("lat") is not None)
    tot = Counter(r["staging_file"] for r in comb)

    print(f"{'file':36} {'rec':>5} {'src':>5} {'+got':>5} {'coord':>5}")
    for f in FILES:
        rs = load(f)
        src = sum(1 for r in rs if r.get("lat") is not None)
        print(f"{f:36} {len(rs):5} {src:5} {after[f] - src:5} {after[f]:5}")
    print(f"{'TOTAL':36} {len(comb):5} "
          f"{sum(1 for r in comb if r.get('lat') is not None and not r.get('coordinate_authority')):5} "
          f"{sum(1 for r in comb if r.get('coordinate_authority')):5} "
          f"{sum(1 for r in comb if r.get('lat') is not None):5}")

    print("\nretrieved coordinates by match tier:")
    for k, v in Counter(r.get("coordinate_match") for r in comb
                        if r.get("coordinate_authority")).most_common():
        print(f"   {v:5}  {k}")
    print("\nretrieved coordinates by authority:")
    for k, v in Counter(r["coordinate_authority"] for r in comb
                        if r.get("coordinate_authority")).most_common():
        print(f"   {v:5}  {k}")

    print("\nwhy the rest are still unplaced:")
    for k, v in Counter(r.get("coordinate_match") for r in comb
                        if r.get("lat") is None).most_common():
        print(f"   {v:5}  {k}")

    # Novelty against the live catalogue, on the distinct findspot rather than
    # on the record, since several sources name the same site.
    seen, new, known = set(), set(), set()
    for r in comb:
        k = (catalog_index.norm(r.get("locality") or ""),
             catalog_index.norm(r.get("settlement") or ""))
        if not k[0] and not k[1]:
            continue
        if k in seen:
            continue
        seen.add(k)
        (known if r.get("in_catalog") else new).add(k)
    print(f"\ndistinct findspots: {len(seen)}")
    print(f"  already in js/data-*.js (name match):     {len(known)}")
    print(f"  not matched to any catalogue record:      {len(new)}")
    nvin = [r for r in comb if r.get("is_vinca")]
    print(f"\nrecords the source itself calls Vinča:      {len(nvin)}")
    neo = [r for r in comb if r.get("is_neolithic_or_eneolithic")]
    print(f"records dated Neolithic or Eneolithic:      {len(neo)}")
    print(f"  of those, with a coordinate:              "
          f"{sum(1 for r in neo if r.get('lat') is not None)}")


if __name__ == "__main__":
    main()
