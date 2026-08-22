"""Extract the coordinate-bearing site catalogues of the Serbian regional volumes.

Several volumes in the `Arheološka građa Srbije` / `kulturna stratigrafija
praistorijskih lokaliteta` series, and the survey papers by the same authors,
print a GPS reading and an elevation for every findspot in the catalogue. Those
are the entries this project needs most, because they arrive already located.

Each volume typesets the reading differently, and the entry heading differs too:

    B1. Kučajna, Bor; (N44º02'59.0520'' E022º06'4.4837''); NV 380 m; ...
    1. Бољетин, локалитет Арија Баби 2 – Кошобрдо (N44º55'00.84" E022º02'24.79"), н.в. 385 m.
    Брза Паланка локалитет Егета-блок III (3) N44º27'38.32'' E022º27'7.57''
    Доње Зуниће, локалитет Аџијско (N43º37.064' E022º16.421') (карта 1/5)
    1. Бања Ковиљача, локалитет Градац, општина Лозница ... n44°30.729' e19°09.934' 190 м. н. в.
    1. Жидовско / Сватовско гробље (43°56'59.5254" N, 21°07'10.6760" E, 225 м н. в.)

Rather than a regex per volume, the parse is anchored on the coordinate itself:
every reading is one findspot, the name sits in the text immediately before it and
the description immediately after. That survives the layout differences and the
hyphenation, at the cost of needing the name field cleaned up afterwards.

Coordinates are converted to decimal degrees, which is arithmetic on the
published reading, not an estimate. `coordinate_verbatim` keeps the original.
"""
import json, os, re, sys
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import catalog_index

RAW = os.path.join(HERE, "_raw")
OUT = os.path.join(HERE, "agsrb-coord-sites.ndjson")

VOLUMES = {
    "kapuran-ne-srbija": {
        "cite": ("Капуран, А., Праисторијски локалитети у североисточној Србији "
                 "(од раног неолита до доласка Римљана), Археолошки институт, "
                 "Београд, поглавље Katalog nalazišta"),
        "region": "north-eastern Serbia (Bor, Majdanpek, Negotin, Kladovo, Zaječar)",
        "handle": "https://rai.ai.ac.rs/handle/123456789/569"},
    "bor-majdanpek": {
        "cite": ("Капуран, А., Булатовић, А. и Јовановић, И., Бор и Мајданпек: "
                 "културна стратиграфија праисторијских локалитета између Ђердапа "
                 "и Црног Тимока, Археолошка грађа Србије"),
        "region": "Bor and Majdanpek, between the Iron Gates and the Crni Timok",
        "handle": "https://rai.ai.ac.rs/handle/123456789/567"},
    "negotin": {
        "cite": ("Булатовић, А., Капуран, А. и Јањић, Г., Неготин: културна "
                 "стратиграфија праисторијских локалитета Неготинске Крајине, "
                 "Археолошка грађа Србије"),
        "region": "Negotinska Krajina",
        "handle": "https://rai.ai.ac.rs/handle/123456789/568"},
    "loznica": {
        "cite": ("Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна "
                 "стратиграфија праисторијских локалитета у Јадру, Рађевини и "
                 "Азбуковици, Археолошка грађа Србије"),
        "region": "Jadar, Rađevina and Azbukovica (Loznica, Krupanj, Ljubovija)",
        "handle": "https://rai.ai.ac.rs/handle/123456789/992"},
    "timok-doline": {
        "cite": ("Капуран, А. и Булатовић, А., Праисторијски локалитети у долинама "
                 "Сврљишког, Трговишког и Белог Тимока"),
        "region": "Svrljiški, Trgoviški and Beli Timok valleys",
        "handle": "https://rai.ai.ac.rs/handle/123456789/575"},
    "rani-neolit-timok": {
        "cite": ("Капуран, А., Булатовић, А. и Јовановић, И., Naselja ranog neolita "
                 "u Timočkoj krajini i zaleđu Đerdapa"),
        "region": "Timočka krajina and the Iron Gates hinterland",
        "handle": "https://rai.ai.ac.rs/handle/123456789/127"},
    "belica-gornji-tok": {
        "cite": ("Милојевић, П. и Перић, С., Праисторијска налазишта у горњем току "
                 "Белице"),
        "region": "upper Belica valley (Jagodina)",
        "handle": "https://rai.ai.ac.rs/handle/123456789/2177"},
}

# One or more of the many apostrophe glyphs the volumes use for minutes/seconds.
# A seconds field must be followed by one of these; treating the mark as optional
# lets the pattern swallow the leading digits of the elevation that follows and
# silently corrupt the longitude.
Q = r"[\u2032\u2033\u2018\u2019\u201a\u201b\u201c\u201d\u2039\u203a\u0060\u00b4'\"]+"
D = r"[\u00b0\u00ba]"
NUM = r"(\d{1,2}(?:[.,]\d{1,6})?)"

# N44º02'59.0520'' E022º06'4.4837''  - degrees, minutes and seconds.
DMS = re.compile(r"(?i)\b[nн]\s*(\d{2})\s*" + D + r"\s*(\d{1,2})\s*" + Q +
                 r"\s*" + NUM + r"\s*" + Q + r"\s*[,;]?\s*"
                 r"[eе]\s*0?(\d{1,3})\s*" + D + r"\s*(\d{1,2})\s*" + Q +
                 r"\s*" + NUM + r"\s*" + Q)
# n44°30.729' e19°09.934'  - degrees and decimal minutes.
DM = re.compile(r"(?i)\b[nн]\s*(\d{2})\s*" + D + r"\s*" + NUM + r"\s*" + Q +
                r"\s*[,;]?\s*[eе]\s*0?(\d{1,3})\s*" + D + r"\s*" + NUM +
                r"\s*" + Q)
# 43°56'59.5254" N, 21°07'10.6760" E  - hemisphere letter after the value.
SUFFIX = re.compile(r"(\d{2})\s*" + D + r"\s*(\d{1,2})\s*" + Q + r"\s*" + NUM +
                    r"\s*" + Q + r"\s*[NН]\s*,?\s*(\d{1,3})\s*" + D +
                    r"\s*(\d{1,2})\s*" + Q + r"\s*" + NUM + r"\s*" + Q +
                    r"\s*[EЕ]")
ELEV = re.compile(r"(?i)(?:н\.\s*в\.|nv|н\s*в|м\.?\s*н\.?\s*в\.?)\s*[:,]?\s*(\d{2,4})"
                  r"|(\d{2,4})\s*(?:м|m)\s*\.?\s*н\.?\s*в")

CULTURE = [
    ("vinčanska kultura", r"винчанск|vinčansk|vincansk"),
    ("starčevačka kultura", r"старчевачк|starčevačk|starcevack|протостарчев"),
    ("Bubanj–Salkuca–Krivodol", r"бубањ|салкуц|криводол|bubanj|salkuc|krivodol"),
    ("kostolačka kultura", r"костолачк|kostolačk"),
    ("badenska kultura", r"баденск|badensk"),
    ("Kocofeni–Kostolac", r"коцофен|kocofen"),
    ("vučedolska kultura", r"вучедолск|vučedolsk"),
    ("Tiszapolgár / Bodrogkeresztúr", r"тисаполгар|бодрогкерештур|tiszapolg|bodrogker"),
]
EPOCH = [
    ("early neolithic", r"ран\w*\s+неолит|starij\w*\s+neolit|старији\s+неолит|rani\s+neolit"),
    ("late neolithic", r"позн\w*\s+неолит|млађи\s+неолит|pozni\s+neolit|kasni\s+neolit"),
    ("neolithic", r"неолит|neolit|млађе\s*камено\s*доба"),
    ("eneolithic", r"енеолит|eneolit|бакарно\s*доба|бакарн"),
    ("bronze age", r"бронзан|bronzan"),
    ("iron age", r"гвоздено\s*доба|gvozden"),
    ("roman / late antique", r"римск|rimsk|антика|antičk|позноантичк"),
    ("medieval", r"средњовековн|средњи\s+век|srednjovekov"),
]
SITETYPE = [
    ("visinsko naselje (hilltop settlement)", r"висинско\s+насељ|visinsko\s+nasel"),
    ("naselje na rečnoj terasi (river-terrace settlement)",
     r"речној\s+тераси|rečnoj\s+terasi"),
    ("gradinsko naselje (fortified hilltop)", r"градинско|gradinsko"),
    ("nizinsko naselje (lowland settlement)", r"низинско|nizinsko"),
    ("nekropola", r"некропол|nekropol"),
    ("pećina (cave)", r"пећин|pećin|pecin"),
    ("humka / tumul", r"хумк|тумул|humk|tumul"),
    ("rudnik (mine)", r"рудник|rudnik|копов"),
]

CYR = {"А": "A", "Б": "B", "В": "V", "Г": "G", "Д": "D", "Ђ": "Đ", "Е": "E",
       "Ж": "Ž", "З": "Z", "И": "I", "Ј": "J", "К": "K", "Л": "L", "Љ": "Lj",
       "М": "M", "Н": "N", "Њ": "Nj", "О": "O", "П": "P", "Р": "R", "С": "S",
       "Т": "T", "Ћ": "Ć", "У": "U", "Ф": "F", "Х": "H", "Ц": "C", "Ч": "Č",
       "Џ": "Dž", "Ш": "Š",
       "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "ђ": "đ", "е": "e",
       "ж": "ž", "з": "z", "и": "i", "ј": "j", "к": "k", "л": "l", "љ": "lj",
       "м": "m", "н": "n", "њ": "nj", "о": "o", "п": "p", "р": "r", "с": "s",
       "т": "t", "ћ": "ć", "у": "u", "ф": "f", "х": "h", "ц": "c", "ч": "č",
       "џ": "dž", "ш": "š"}


def lat_tr(s):
    return "".join(CYR.get(c, c) for c in s or "")


def unwrap(s):
    s = re.sub(r"[\u00ad\u200b]", "", s or "")
    return re.sub(r"\s+", " ", s.replace("\u2011", "-")).strip()


def f(x):
    return float(str(x).replace(",", "."))


def dms(deg, minutes, sec):
    return round(f(deg) + f(minutes) / 60.0 + f(sec) / 3600.0, 6)


def dm(deg, minutes):
    return round(f(deg) + f(minutes) / 60.0, 6)


def readings(text):
    """(start, end, lat, lon, verbatim) for every coordinate in the volume.

    Degrees-minutes-seconds is tried before degrees-decimal-minutes, because the
    shorter pattern also matches the front of a DMS reading.
    """
    out, taken = [], []
    for rx, conv in ((DMS, "dms"), (SUFFIX, "dms"), (DM, "dm")):
        for m in rx.finditer(text):
            if any(a < m.start() < b or a < m.end() < b for a, b in taken):
                continue
            g = m.groups()
            if conv == "dms":
                la, lo = dms(g[0], g[1], g[2]), dms(g[3], g[4], g[5])
            else:
                la, lo = dm(g[0], g[1]), dm(g[2], g[3])
            taken.append((m.start(), m.end()))
            out.append((m.start(), m.end(), la, lo, unwrap(m.group(0))))
    out.sort()
    # Serbia's bounding box, as a guard against parsing a temperature or a slope.
    return [r for r in out if 41.5 <= r[2] <= 46.5 and 18.5 <= r[3] <= 23.5]


# Where an entry heading starts: a catalogue number such as "B12." or "137.".
MARKER = re.compile(r"(?:^|[.;\n)])\s*((?:[A-ZА-Я]{1,3})?\d{1,4}[.)])\s+"
                    r"(?=[A-ZА-ЯЂЈЉЊЋЏШ])")


def head_of(text, start, prev_end):
    """The naming text that precedes a coordinate."""
    lo = max(prev_end, start - 260)
    chunk = text[lo:start]
    marks = list(MARKER.finditer(chunk))
    if marks:
        chunk = chunk[marks[-1].end():]
    else:
        # No number: fall back to the last sentence or line break.
        cut = max(chunk.rfind(". "), chunk.rfind("\n"), chunk.rfind("; "))
        if cut > 0:
            chunk = chunk[cut + 1:]
    num = marks[-1].group(1).rstrip(".)") if marks else ""
    return unwrap(chunk).strip(" ,;:.-–—("), num


LOKAL = re.compile(r"(?i)\b(?:локалитет[ауи]?|лок\.|lokalitet[uai]?|lok\.)\s*")
MUNI = re.compile(r"(?i)\b(?:општин[аеи]|opštin[aei])\s+([^,;()]{2,28})")
# The Loznica volume prints a site-type and period line between the heading and
# the coordinate, so the naming text has to be cut where that line begins.
TYPELINE = re.compile(
    r"(?i)\b(градинско|равничарско|висинско|низинско|пећина|некропол|"
    r"gradinsko|ravničarsko|visinsko|nizinsko|pećin|nekropol|"
    r"насеље\s+на|naselje\s+na|позни\s+неолит|рани\s+неолит|неолит|енеолит|"
    r"pozni\s+neolit|rani\s+neolit|neolit|eneolit|бронзано|гвоздено|"
    r"праисториј|praistorij|вишеслојн|više[sš]lojn)")
PLATE_REF = re.compile(r"\(\s*(?:[TТ]\.?|карта|Карта|Karta|Map|карт)[^)]*\)|"
                       r"\([IVXLCivxlc]+[^)]{0,14}\)|\(\s*\d{1,4}\s*\)")


def split_name(head):
    """Village, locality and municipality out of a heading."""
    head = PLATE_REF.sub(" ", head)
    muni = ""
    m = MUNI.search(head)
    if m:
        muni = unwrap(m.group(1))
        head = head[:m.start()] + " " + head[m.end():]
    head = unwrap(head).strip(" ,;:.")
    # Drop the site-type and period text that follows the name in some volumes.
    t = TYPELINE.search(head)
    if t and t.start() > 0:
        head = head[:t.start()].strip(" ,;:.-–—")
    m = LOKAL.search(head)
    if m:
        village = head[:m.start()].strip(" ,;:.")
        locality = head[m.end():].strip(" ,;:.")
        # Kapuran's volumes print "локалитет X, Village" the other way round.
        if not village and "," in locality:
            locality, village = [x.strip() for x in locality.rsplit(",", 1)]
    elif "," in head:
        # "Kučajna, Bor" - findspot first, settlement second.
        locality, village = [x.strip(" .;:") for x in head.rsplit(",", 1)]
    else:
        locality, village = head, ""
    locality = re.sub(r"\(\s*\d+\s*\)$", "", locality).strip(" ,;:.")
    return unwrap(village), unwrap(locality), muni


def main():
    recs = []
    for key, vol in VOLUMES.items():
        path = os.path.join(RAW, "rai-%s.txt" % key)
        if not os.path.exists(path):
            print("missing", path)
            continue
        text = open(path, encoding="utf-8").read()
        rs = readings(text)
        seen = set()
        for i, (s, e, la, lo, verb) in enumerate(rs):
            if (round(la, 5), round(lo, 5)) in seen:
                continue
            seen.add((round(la, 5), round(lo, 5)))
            prev_end = rs[i - 1][1] if i else 0
            head, num = head_of(text, s, prev_end)
            village, locality, muni = split_name(head)
            body = text[e:rs[i + 1][0] if i + 1 < len(rs) else min(len(text), e + 1800)]
            body = unwrap(body[:1800])
            em = ELEV.search(text[e:e + 90]) or ELEV.search(text[max(0, s - 90):s])
            elev = next((g for g in (em.groups() if em else ()) if g), None)
            # `head` is trimmed for naming; the untrimmed text before the reading
            # is where the Loznica volume states the period, so classify on both.
            blob = text[max(prev_end, s - 300):s] + " " + head + " " + body
            cultures = [n for n, p in CULTURE if re.search(p, blob, re.I)]
            epochs = [n for n, p in EPOCH if re.search(p, blob, re.I)]
            stypes = [n for n, p in SITETYPE if re.search(p, blob, re.I)]
            rec = {
                "source": "arheoloska-grada-srbije-coord",
                "volume": key,
                "region": vol["region"],
                "catalogue_no": num,
                "site_name": ", ".join(x for x in (lat_tr(locality),
                                                   lat_tr(village)) if x),
                "locality": lat_tr(locality),
                "locality_cyrillic": locality,
                "settlement": lat_tr(village),
                "settlement_cyrillic": village,
                "municipality": [lat_tr(muni)] if muni else [],
                "lat": la, "lon": lo,
                "coordinate_verbatim": verb,
                "coordinate_origin": ("GPS reading published in the volume, converted "
                                      "to decimal degrees; not estimated"),
                "position_precision": "findspot GPS reading as published",
                "elevation_m": int(elev) if elev else None,
                "culture_phase": cultures,
                "epochs": epochs,
                "site_type": stypes,
                "is_vinca": "vinčanska kultura" in cultures,
                "is_neolithic_or_eneolithic": bool(
                    {"neolithic", "early neolithic", "late neolithic",
                     "eneolithic"} & set(epochs)),
                "description_excerpt": body[:300],
                "source_ref": (f"{vol['cite']}" +
                               (f", kat. br. {num}" if num else "")),
                "source_url": vol["handle"],
            }
            tiers = catalog_index.match_tiers(
                [rec["site_name"], rec["locality"], rec["settlement"]])
            rec["in_catalog"] = bool(tiers["strong"])
            rec["in_catalog_possible"] = tiers["weak"]
            rec["catalog_match"] = tiers["strong"] or tiers["weak"]
            recs.append(rec)

    with open(OUT, "w", encoding="utf-8") as fh:
        for r in recs:
            fh.write(json.dumps(r, ensure_ascii=False) + "\n")

    vin = [r for r in recs if r["is_vinca"]]
    neo = [r for r in recs if r["is_neolithic_or_eneolithic"]]
    print(f"{len(recs)} coordinate-bearing entries -> {os.path.basename(OUT)}")
    print("  by volume:", dict(Counter(r["volume"] for r in recs)))
    print("  with elevation:", sum(1 for r in recs if r["elevation_m"]))
    print(f"  Vinča: {len(vin)}   Neolithic or Eneolithic: {len(neo)}")
    print("  cultures:", dict(Counter(c for r in recs for c in r["culture_phase"])))
    print("  new to catalogue (all):", sum(1 for r in recs if not r["in_catalog"]))
    print("  Vinča new to catalogue:", sum(1 for r in vin if not r["in_catalog"]))
    print("\n  sample Vinča entries:")
    for r in vin[:20]:
        print(f"   {r['volume'][:14]:14} {r['catalogue_no']:>4} "
              f"{r['site_name'][:44]:44} {r['lat']:.5f},{r['lon']:.5f} "
              f"{r['elevation_m'] or '':>5}")


if __name__ == "__main__":
    main()
