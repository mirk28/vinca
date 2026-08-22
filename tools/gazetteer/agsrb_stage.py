"""Extract the site catalogues of the `Arheološka građa Srbije` district volumes.

These are the working successor to the `Arheološka nalazišta u Srbiji` /
`Arheološki spomenici i nalazišta u Srbiji` volumes named in the task: the same
publisher tradition (Arheološki institut with the regional museums), the same
purpose, and a per-district catalogue of every known prehistoric findspot. Two of
them use Stojić's numbered layout, which this script parses:

    <Village>, локалитет <Potes> (<n>)
    ... discussion, with footnotes to the original report ...
    <Village>, локалитет <Potes> <A|B|C> <period, epoch, culture>

The trailing attribution line, repeated once per stratigraphic horizon, is what
makes the volumes usable: it states the culture for each horizon separately, so a
findspot with a Vinča layer can be told apart from a purely Bronze Age one.

No coordinates are published in these volumes, so `lat`/`lon` are left null and
the verbatim locality name plus any distance-and-bearing phrase from the prose is
recorded instead.

Sources, both open access at rai.ai.ac.rs:
  Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских
    локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац.
  Булатовић, А., Капуран, А. и Јањић, Г. 2013 (Неготин): културна стратиграфија
    праисторијских локалитета Неготинске Крајине, Археолошка грађа Србије,
    Београд–Неготин.
"""
import json, os, re, sys
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import catalog_index

RAW = os.path.join(HERE, "_raw")
OUT = os.path.join(HERE, "agsrb-district-sites.ndjson")

VOLUMES = [
    {"key": "sabac-podrinje",
     "cite": ("Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија "
              "праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, "
              "Београд–Шабац"),
     "region": "Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, "
               "Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub)",
     "handle": "https://rai.ai.ac.rs/handle/123456789/574"},
    {"key": "negotin",
     "cite": ("Булатовић, А., Капуран, А. и Јањић, Г., Неготин: културна "
              "стратиграфија праисторијских локалитета Неготинске Крајине, "
              "Археолошка грађа Србије, Београд–Неготин"),
     "region": "Negotinska Krajina (Negotin, Kladovo, Majdanpek)",
     "handle": "https://rai.ai.ac.rs/handle/123456789/568"},
    {"key": "pozarevac",
     "cite": ("Стојић, М. и Јацановић, Д., Пожаревац: културна стратиграфија "
              "праисторијских локалитета у Браничеву, Археолошка грађа Србије"),
     "region": ("Braničevo: Požarevačko Pomoravlje, Podunavlje with Stig, "
                "Zvižd and Homolje"),
     "handle": "https://rai.ai.ac.rs/handle/123456789/1959"},
]

# "локалитет", or the abbreviations "лок." and "л." that the Požarevac volume
# uses in its attribution lines.
LOK = r"(?:локалитет|лок\.|л\.)"

# "Village, локалитет Potes (137)" — the entry that opens a site. The village
# must not contain a digit or a dash, which is what separates a catalogue heading
# from a line of the plate index ("131 – Глушци, локалитет Старо село (2)").
# The locality may wrap onto the next line, so newlines are allowed inside it.
HEAD = re.compile(r"(?m)^[ \t]*([^\n,()\d–—]{2,34}?),\s*локалитет\s+([^(]{2,70}?)"
                  r"\s*\((\d{1,4})\)[ \t]*$")
# The plate index repeats every illustrated findspot as
#   "167 – Красава, локалитет Просек"
#   "T. LXVIII – винчанска култура"
# keyed by catalogue number, and covers entries whose own attribution line the
# typesetter ran into the surrounding prose.
PLATE = re.compile(r"(?m)^\s*(\d{1,4})\s*[–—-]\s*([^\n,]{2,34}),\s*локалитет\s*"
                   r"([^\n]{0,60})\n\s*[TТ]\.\s*[IVXLC]+\s*[–—-]\s*([^\n]{2,160})")
# "..., локалитет Potes A" followed by "Млађе камено доба, винчанска култура".
# Group 1 is the horizon letter; the attribution is whatever follows it. The
# Požarevac volume numbers sub-horizons, as in "л. Топлик A 1" and "A 2".
ATTR = re.compile(LOK + r"[^\n]{0,60}?\s([A-ZА-Я])(?:\s*\d)?\b")

CULTURE = [
    ("vinčanska kultura", r"винчанск"),
    ("starčevačka kultura", r"старчевачк"),
    ("Bubanj–Salkuca–Krivodol", r"бубањ|салкуц|криводол"),
    ("kostolačka kultura", r"костолачк"),
    ("badenska kultura", r"баденск"),
    ("Kocofeni–Kostolac", r"коцофен"),
    ("vučedolska kultura", r"вучедолск"),
    ("Tiszapolgár", r"тисаполгар|тисополгар"),
    ("Obrovac type", r"обровац"),
]
EPOCH = [
    ("neolithic", r"млађе\s*камено\s*доба|неолит|камено\s*доба"),
    ("eneolithic / copper age", r"бакарно\s*доба|енеолит"),
    ("bronze age", r"бронзано\s*доба"),
    ("iron age", r"гвоздено\s*доба"),
    ("roman / late antique", r"римск|антик|позноантичк"),
    ("medieval", r"средњовековн|средњи\s*век"),
]
# Distance-and-bearing phrases, the only locational precision these volumes give.
WHERE = re.compile(
    r"(?:око\s+)?\d[\d.,]*\s*(?:km|км|m|м)\s+(?:[а-яА-Я\-]+но|"
    r"северно|јужно|источно|западно|североисточно|northwest|"
    r"северозападно|југоисточно|југозападно)[^.;]{0,90}")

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


def lat(s):
    return "".join(CYR.get(c, c) for c in s or "")


def unwrap(s):
    return re.sub(r"[\u00ad\u200b]", "", re.sub(r"\s+", " ", s or "")).strip()


def norm_key(village, potes):
    return (unwrap(village).lower(), unwrap(potes).lower().rstrip(" ?"))


def horizons(block):
    """Horizon attributions inside one catalogue entry's own text block.

    Matching attributions to entries by name fails on a fifth of the volume,
    because the typesetter hyphenates and rewraps the locality freely between the
    heading and the attribution line. Scanning within the block sidesteps the
    problem: the attributions for entry n always sit between heading n and n+1.
    """
    out = []
    marks = list(ATTR.finditer(block))
    for i, m in enumerate(marks):
        end = marks[i + 1].start() if i + 1 < len(marks) else len(block)
        blob = unwrap(block[m.end(1):end])
        # Attributions stop at the footnote block or at running heads.
        blob = re.split(r"\d{2,4}\s+(?:Ibid|Vasiljevi|Трбухов|[А-Я][а-я]+,)", blob)[0]
        cultures = [n for n, p in CULTURE if re.search(p, blob, re.I)]
        epochs = [n for n, p in EPOCH if re.search(p, blob, re.I)]
        if not (cultures or epochs):
            continue
        out.append({"horizon": m.group(1),
                    "attribution_verbatim": blob[:170],
                    "cultures": cultures, "epochs": epochs})
    return out


def plate_index(text):
    """Catalogue number -> attribution, from the volume's plate index."""
    out = {}
    for m in PLATE.finditer(text):
        num, _, _, attr = m.groups()
        blob = unwrap(attr)
        cultures = [n for n, p in CULTURE if re.search(p, blob, re.I)]
        epochs = [n for n, p in EPOCH if re.search(p, blob, re.I)]
        if cultures or epochs:
            out.setdefault(int(num), {"horizon": "plate index",
                                      "attribution_verbatim": blob[:170],
                                      "cultures": cultures, "epochs": epochs})
    return out


def main():
    recs = []
    for vol in VOLUMES:
        path = os.path.join(RAW, "rai-%s.txt" % vol["key"])
        if not os.path.exists(path):
            print("missing", path)
            continue
        text = open(path, encoding="utf-8").read()
        plates = plate_index(text)
        heads = list(HEAD.finditer(text))
        for i, m in enumerate(heads):
            village, potes, num = (unwrap(x) for x in m.groups())
            end = heads[i + 1].start() if i + 1 < len(heads) else len(text)
            prose = text[m.end():end]
            got = horizons(prose)
            if not got and int(num) in plates:
                got = [plates[int(num)]]
            cultures = sorted({c for h in got for c in h["cultures"]})
            epochs = sorted({e for h in got for e in h["epochs"]})
            where = [unwrap(w) for w in WHERE.findall(prose)][:3]
            rec = {
                "source": "arheoloska-grada-srbije",
                "volume": vol["key"],
                "region": vol["region"],
                "entry_no": int(num),
                "site_name": f"{lat(potes)}, {lat(village)}",
                "locality": lat(potes),
                "locality_cyrillic": potes,
                "settlement": lat(village),
                "settlement_cyrillic": village,
                "municipality": [],
                "lat": None, "lon": None,
                "location_note": ("no coordinate published in this volume; "
                                  "locality name recorded verbatim"),
                "location_phrases_from_prose": where,
                "horizons": got,
                "culture_phase": cultures,
                "epochs": epochs,
                "is_vinca": "vinčanska kultura" in cultures,
                "is_neolithic_or_eneolithic": bool(
                    {"neolithic", "eneolithic / copper age"} & set(epochs)),
                "source_ref": f"{vol['cite']}, katalog br. {num}",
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
    print(f"{len(recs)} catalogue entries -> {os.path.basename(OUT)}")
    print("  by volume:", dict(Counter(r["volume"] for r in recs)))
    print("  with a horizon attribution parsed:",
          sum(1 for r in recs if r["horizons"]))
    print(f"  Vinča culture: {len(vin)}   Neolithic or Eneolithic: {len(neo)}")
    print("  cultures:", dict(Counter(c for r in recs for c in r["culture_phase"])))
    print("  Vinča entries new to catalogue:",
          sum(1 for r in vin if not r["in_catalog"]))
    print("  Vinča entries already present:",
          sum(1 for r in vin if r["in_catalog"]))
    print("\n  sample Vinča entries:")
    for r in vin[:18]:
        print(f"   {r['entry_no']:>4} {r['site_name'][:52]:52} "
              f"{'/'.join(r['culture_phase'])[:34]}")


if __name__ == "__main__":
    main()
