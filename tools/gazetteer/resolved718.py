"""How much of the original coordinate gap has been closed.

The earlier pass reported 718 records that named a findspot distinct from its
settlement and carried no coordinate, across the four staging files it had then.
This recomputes that same set against the current combined file and counts how
many now carry a position, so the figure quoted in README.md is the same
quantity the earlier pass measured rather than a differently-drawn one.
"""
import json, os, sys
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import catalog_index

ORIGINAL_FOUR = {"nwserbia-364-sites.ndjson", "ap-index-sites.ndjson",
                 "milanovic-starinar69-sites.ndjson", "nkd-register-sites.ndjson"}


def main():
    comb = [json.loads(l) for l in
            open(os.path.join(HERE, "combined-sites.ndjson"), encoding="utf-8")
            if l.strip()]

    def named_findspot(r):
        loc, st = r.get("locality") or "", r.get("settlement") or ""
        return bool(loc and st and catalog_index.norm(loc) != catalog_index.norm(st))

    old = [r for r in comb
           if r["staging_file"] in ORIGINAL_FOUR and named_findspot(r)]
    old_gap = [r for r in old if not r.get("coordinate_authority")
               and r.get("lat") is None] + \
              [r for r in old if r.get("coordinate_authority")]
    got = [r for r in old if r.get("coordinate_authority")]

    print("the set the earlier pass called '718':")
    print(f"  records in the original four files naming a findspot: {len(old)}")
    print(f"  of those, had no coordinate then:                     {len(old_gap)}")
    print(f"  now carry a coordinate retrieved from an authority:   {len(got)}")
    print(f"  still unplaced:                                       "
          f"{len(old_gap) - len(got)}")
    print("\n  resolved, by authority:",
          dict(Counter(r["coordinate_authority"] for r in got)))
    print("  resolved, by staging file:",
          dict(Counter(r["staging_file"] for r in got)))

    village = sum(1 for r in old_gap
                  if r.get("lat") is None and r.get("settlement_coordinate"))
    print(f"\n  still unplaced but with the village located:          {village}")

    whole = [r for r in comb if named_findspot(r)]
    wgot = [r for r in whole if r.get("coordinate_authority")]
    print(f"\nacross all nine staging files:")
    print(f"  records naming a findspot distinct from its village:  {len(whole)}")
    print(f"  of those with a coordinate from the source:           "
          f"{sum(1 for r in whole if r.get('lat') is not None and not r.get('coordinate_authority'))}")
    print(f"  of those with a coordinate retrieved here:            {len(wgot)}")
    print(f"  still unplaced:                                       "
          f"{sum(1 for r in whole if r.get('lat') is None)}")


if __name__ == "__main__":
    main()
