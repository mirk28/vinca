"""How far the 'not in OpenStreetMap' verdict can actually be trusted.

The OSM harvest is incomplete. Only the southern latitude bands came back before
the public Overpass servers started refusing the query, so for records in the
north -- Belgrade, Srem, Banat, Bačka, northern Mačva, which is a large part of
the Vinča distribution -- `geocode.py` reported "toponym not carried by
OpenStreetMap" without ever having asked OpenStreetMap.

This splits the unplaced records by whether OSM was actually consulted for them,
using the latitude of the village the record names, so the README does not claim
a negative result that was never tested.
"""
import json, os, sys
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

# The bands that returned data in the bulk harvest.
HARVESTED = [(41.7, 42.6), (43.3, 44.4)]
PARTIAL = [(42.6, 43.3)]


def band(la):
    for s, n in HARVESTED:
        if s <= la < n:
            return "OSM harvested"
    for s, n in PARTIAL:
        if s <= la < n:
            return "OSM band failed"
    return "OSM never harvested"


def main():
    comb = [json.loads(l) for l in
            open(os.path.join(HERE, "combined-sites.ndjson"), encoding="utf-8")
            if l.strip()]

    unplaced = [r for r in comb if r.get("lat") is None]
    notcarried = [r for r in unplaced
                  if "not carried by" in (r.get("coordinate_match") or "")]

    known, unknown = Counter(), 0
    for r in notcarried:
        sc = r.get("settlement_coordinate")
        if sc and sc.get("lat"):
            known[band(sc["lat"])] += 1
        else:
            unknown += 1

    print(f"records with no coordinate:                        {len(unplaced)}")
    print(f"  of which 'toponym not carried by any authority': {len(notcarried)}")
    print("\nwas OpenStreetMap actually consulted for them?")
    for k, v in known.most_common():
        print(f"   {v:5}  {k}")
    print(f"   {unknown:5}  village not located, so band unknown")
    print("\nGeoNames and the heritage register are national and were consulted")
    print("for all of them; only the OpenStreetMap half of the verdict is partial.")


if __name__ == "__main__":
    main()
