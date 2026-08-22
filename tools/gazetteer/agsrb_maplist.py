"""Extract the distribution-map legends of the `Arheološka građa Srbije` volumes.

Every volume in the series prints a map of the region's prehistoric findspots
and, facing it, a numbered legend that names each one and lists the periods
represented:

    22. Доња Слатина, локалитет Дачки рид (Ортачки рид), млађи неолит,
        рани енеолит, развијени енеолит и позни енеолит, позно бронзано доба

The legend is far easier to read reliably than the catalogue proper, which is
per-village narrative prose, and for several volumes it is also more complete:
the Požarevac legend lists 232 findspots where `agsrb_stage.py` recovers 84
numbered catalogue headings, and the Loznica legend 213 where only the 50
GPS-bearing entries were taken. It is therefore harvested as its own file rather
than folded into the others, and `agsrb_entry_no` lets the two be joined.

No volume in this series prints a coordinate in the legend, so `lat`/`lon` are
null throughout and `geocode.py` is left to try to place the locality.

Run from the repository root:

    python tools/gazetteer/agsrb_maplist.py
"""
import json, os, re, sys
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import catalog_index
from agsrb_stage import CYR, CULTURE, EPOCH, lat, unwrap

RAW = os.path.join(HERE, "_raw")
OUT = os.path.join(HERE, "agsrb-maplist-sites.ndjson")

VOLUMES = [
    {"key": "leskovac", "series": "Археолошка грађа Србије V",
     "cite": ("Булатовић, А. и Јовић, С. 2009, Лесковац: културна стратиграфија "
              "праисторијских локалитета у лесковачкој регији, Археолошка грађа "
              "Србије V, Београд–Лесковац, Карта 1"),
     "region": "Leskovac region (Jablanica, Veternica and the middle Južna Morava)",
     "handle": "https://rai.ai.ac.rs/handle/123456789/571"},
    {"key": "vranje", "series": "Археолошка грађа Србије III",
     "cite": ("Булатовић, А. 2007, Врање: културна стратиграфија праисторијских "
              "локалитета у врањској регији, Археолошка грађа Србије III, "
              "Београд–Врање, Карта 1"),
     "region": "Vranje region (upper Južna Morava, Pčinja, Vlasina)",
     "handle": "https://rai.ai.ac.rs/handle/123456789/572"},
    {"key": "pozarevac", "series": "Археолошка грађа Србије IV",
     "cite": ("Стојић, М. и Јацановић, Д. 2008, Пожаревац: културна стратиграфија "
              "праисторијских локалитета у Браничеву, Археолошка грађа Србије IV, "
              "Београд–Пожаревац, Карта 1"),
     "region": ("Braničevo: Požarevačko Pomoravlje, Podunavlje with Stig, "
                "Zvižd and Homolje"),
     "handle": "https://rai.ai.ac.rs/handle/123456789/1959"},
    {"key": "sabac-podrinje", "series": "Археолошка грађа Србије VII",
     "cite": ("Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија "
              "праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, "
              "Београд–Шабац, Карта 1"),
     "region": "Podrinje and Mačva",
     "handle": "https://rai.ai.ac.rs/handle/123456789/574"},
    {"key": "negotin", "series": "Археолошка грађа Србије",
     "cite": ("Булатовић, А., Капуран, А. и Јањић, Г. 2013, Неготин: културна "
              "стратиграфија праисторијских локалитета Неготинске Крајине, "
              "Археолошка грађа Србије, Београд–Неготин, Карта 1"),
     "region": "Negotinska Krajina",
     "handle": "https://rai.ai.ac.rs/handle/123456789/568"},
    {"key": "loznica", "series": "Археолошка грађа Србије",
     "cite": ("Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна "
              "стратиграфија праисторијских локалитета у Јадру, Рађевини и "
              "Азбуковици, Археолошка грађа Србије, Карта 1"),
     "region": "Jadar, Rađevina and Azbukovica",
     "handle": "https://rai.ai.ac.rs/handle/123456789/992"},
    {"key": "bor-majdanpek", "series": "Археолошка грађа Србије",
     "cite": ("Капуран, А., Булатовић, А. и Јовановић, И., Бор и Мајданпек: "
              "културна стратиграфија праисторијских локалитета између Ђердапа "
              "и Црног Тимока, Археолошка грађа Србије, Карта 1"),
     "region": "Bor and Majdanpek",
     "handle": "https://rai.ai.ac.rs/handle/123456789/567"},
]

# A legend line: number, an optional typographic bullet, then the entry text,
# running on until the next number begins a line.
ENTRY = re.compile(r"(?m)^[ \t]*(\d{1,3})\.[ \t\x07]*([^\n]{4,}(?:\n(?!\s*\d{1,3}\.)"
                   r"[^\n]+){0,3})")
SPLIT = re.compile(r",\s*локалитет[иa]?\s*", re.U)

# Where the periods start, and therefore where the toponym ends. Ordered so the
# longest qualifier wins; the qualifier has to be part of the match, otherwise
# "млађи неолит" cuts at "неолит" and leaves "млађи" glued to the toponym.
PERIOD_HEAD = re.compile(
    r"(?:(?:рани|ранији|средњи|млађи|старији|позни|развијени|прелазни)\s+)?"
    r"(?:неолит|енеолит|праистори\w*)"
    r"|(?:(?:рано|средње|позно|раног|позног)\s+)?(?:бронзано\s+доба|"
    r"гвоздено\s+доба|камено\s+доба|бакарно\s+доба)"
    r"|(?:млађе|старије)\s+камено\s+доба"
    r"|винчанск\w*|старчевачк\w*|костолачк\w*|баденск\w*|вучедолск\w*"
    r"|бубањ\w*|салкуц\w*|криводол\w*|антик\w*|римск\w*|средњи\s+век", re.U)

UNKNOWN = re.compile(r"^непознат", re.U)


def dehyphen(t):
    """Undo the typesetter's line-end hyphenation and the soft hyphens."""
    t = t.replace("\u00ad\n", "").replace("\u00ad", "")
    return t.replace("\u200b", "")


def legend_entries(text):
    """Every numbered legend line, in document order.

    Each volume prints one map per period -- prehistoric, Neolithic, Eneolithic,
    Bronze Age, Iron Age -- and a separately numbered legend for each, so the
    same findspot recurs under different numbers. The lines are therefore
    returned as they stand and merged later on the name pair, not on the number.
    """
    out = []
    for m in ENTRY.finditer(text):
        num, body = int(m.group(1)), unwrap(m.group(2))
        if "локалитет" not in body:
            continue
        # Guard against the plate index, which is "N – Village, локалитет X".
        if re.match(r"^[–—-]", body):
            continue
        out.append((num, body))
    return out


def parse(body):
    """-> (village, locality, period text) from one legend line."""
    parts = SPLIT.split(body, maxsplit=1)
    if len(parts) != 2:
        return None
    village = parts[0].strip(" .,;")
    rest = parts[1].strip()
    m = PERIOD_HEAD.search(rest)
    if m and m.start() > 0:
        locality = rest[:m.start()].strip(" .,;–—")
        periods = rest[m.start():].strip(" .,;")
    elif m and m.start() == 0:
        locality, periods = "", rest
    else:
        locality, periods = rest.strip(" .,;"), ""
    if UNKNOWN.match(locality):
        locality = ""
    return village, locality, periods


def main():
    recs = []
    for vol in VOLUMES:
        path = os.path.join(RAW, "rai-%s.txt" % vol["key"])
        if not os.path.exists(path):
            print("missing", path)
            continue
        text = dehyphen(open(path, encoding="utf-8").read())
        merged = {}
        for num, body in legend_entries(text):
            got = parse(body)
            if not got:
                continue
            village, locality, periods = got
            if not village or len(village) > 40:
                continue
            k = (catalog_index.norm(village), catalog_index.norm(locality))
            slot = merged.setdefault(k, {"village": village, "locality": locality,
                                         "nums": [], "periods": []})
            if num not in slot["nums"]:
                slot["nums"].append(num)
            if periods and periods not in slot["periods"]:
                slot["periods"].append(periods)
            # Prefer the fullest spelling of each name seen across the maps.
            if len(locality) > len(slot["locality"]):
                slot["locality"] = locality

        kept = 0
        for slot in merged.values():
            village, locality = slot["village"], slot["locality"]
            periods = "; ".join(slot["periods"])
            num = min(slot["nums"])
            cultures = [n for n, p in CULTURE if re.search(p, periods, re.I)]
            epochs = [n for n, p in EPOCH if re.search(p, periods, re.I)]
            name = (f"{lat(locality)}, {lat(village)}" if locality
                    else lat(village))
            rec = {
                "source": "arheoloska-grada-srbije-map-legend",
                "volume": vol["key"],
                "series": vol["series"],
                "region": vol["region"],
                "agsrb_entry_no": num,
                "agsrb_entry_nos_across_maps": slot["nums"],
                "site_name": name,
                "locality": lat(locality),
                "locality_cyrillic": locality,
                "settlement": lat(village),
                "settlement_cyrillic": village,
                "municipality": [],
                "lat": None, "lon": None,
                "location_note": (
                    "the volume's distribution-map legend names the findspot but "
                    "publishes no coordinate; the position is shown only as a dot "
                    "on the printed map, which cannot be read off to a coordinate. "
                    "Locality recorded verbatim; nothing interpolated."),
                "periods_verbatim": periods,
                "culture_phase": cultures,
                "epochs": epochs,
                "is_vinca": "vinčanska kultura" in cultures,
                "is_neolithic_or_eneolithic": bool(
                    {"neolithic", "eneolithic / copper age"} & set(epochs)),
                "locality_unknown_in_source": not locality,
                "source_ref": f"{vol['cite']}, бр. {num}",
                "source_url": vol["handle"],
            }
            tiers = catalog_index.match_tiers(
                [rec["site_name"], rec["locality"], rec["settlement"]])
            rec["in_catalog"] = bool(tiers["strong"])
            rec["in_catalog_possible"] = tiers["weak"]
            recs.append(rec)
            kept += 1
        print(f"  {vol['key']:20} {kept:4} legend entries")

    with open(OUT, "w", encoding="utf-8") as fh:
        for r in recs:
            fh.write(json.dumps(r, ensure_ascii=False) + "\n")

    vin = [r for r in recs if r["is_vinca"]]
    neo = [r for r in recs if r["is_neolithic_or_eneolithic"]]
    print(f"\n{len(recs)} legend entries -> {os.path.basename(OUT)}")
    print(f"  Vinča culture named: {len(vin)}   Neolithic or Eneolithic: {len(neo)}")
    print("  with a named locality:",
          sum(1 for r in recs if r["locality"]))
    print("  epochs:", dict(Counter(e for r in recs for e in r["epochs"])))
    print("  new to catalogue:", sum(1 for r in recs if not r["in_catalog"]))
    for r in vin[:12]:
        print(f"   {r['volume'][:9]:9} {r['agsrb_entry_no']:>4} "
              f"{r['site_name'][:48]:48} {r['periods_verbatim'][:44]}")


if __name__ == "__main__":
    main()
