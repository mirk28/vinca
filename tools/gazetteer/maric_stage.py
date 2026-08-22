"""Extract the Vršac / Bela Crkva late Neolithic site catalogue with UTM coordinates.

Source: Marić, Miroslav M., "Географски информациони системи у истраживању
насеља винчанске културе: моделовање предвидљивости" (Geographic information
systems in the study of Vinča culture settlements: predictive modelling), PhD
thesis, University of Belgrade, Faculty of Philosophy, 2016. Chapter 5.4,
pp. 108-227. Deposited in DAIS (dais.sanu.ac.rs) and in the Belgrade e-theses
repository, full text open, https://fedorabg.bg.ac.rs/fedora/get/o:12790.

Every entry in this catalogue carries a published UTM zone 34T grid reference,
which makes it the only source in this staging set besides the IS NKD register
that gives a findspot position rather than a settlement name. The UTM pair is
recorded verbatim in `utm_34t`; `lat`/`lon` are a straight inverse projection of
that pair (WGS84), not an estimate, and `coordinate_origin` says so.
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import catalog_index

TXT = os.path.join(HERE, "_raw", "maric-gis-vinca.txt")
OUT = os.path.join(HERE, "maric-vrsac-sites.ndjson")

CITE = ("Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja "
        "vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University "
        "of Belgrade, Faculty of Philosophy, ch. 5.4")

# The two catalogue sub-sections, and what the division means for the record.
SECTIONS = [
    ("5.4.1", "late Neolithic sites in the Vršac and Bela Crkva municipalities "
              "whose finds are held in the Vršac City Museum depot",
     "finds in museum depot"),
    ("5.4.2", "late Neolithic sites in the Vršac and Bela Crkva municipalities "
              "with no surviving mobile finds",
     "no surviving finds, site known from literature"),
]

# Cyrillic -> Latin, for the transliterated form used to match the catalogue.
CYR = {
    "А": "A", "Б": "B", "В": "V", "Г": "G", "Д": "D", "Ђ": "Đ", "Е": "E",
    "Ж": "Ž", "З": "Z", "И": "I", "Ј": "J", "К": "K", "Л": "L", "Љ": "Lj",
    "М": "M", "Н": "N", "Њ": "Nj", "О": "O", "П": "P", "Р": "R", "С": "S",
    "Т": "T", "Ћ": "Ć", "У": "U", "Ф": "F", "Х": "H", "Ц": "C", "Ч": "Č",
    "Џ": "Dž", "Ш": "Š",
    "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "ђ": "đ", "е": "e",
    "ж": "ž", "з": "z", "и": "i", "ј": "j", "к": "k", "л": "l", "љ": "lj",
    "м": "m", "н": "n", "њ": "nj", "о": "o", "п": "p", "р": "r", "с": "s",
    "т": "t", "ћ": "ć", "у": "u", "ф": "f", "х": "h", "ц": "c", "ч": "č",
    "џ": "dž", "ш": "š",
}


def lat(s):
    return "".join(CYR.get(c, c) for c in s)


def toc_block(text):
    """The catalogue portion of the table of contents.

    The same headings appear in the body, so the block has to be bounded, not
    just matched: everything between the 5.4 heading and chapter 6.
    """
    i = text.find("5.4.1.")
    j = text.find("МОДЕЛОВАЊЕ ПРЕДВИДЉИВОСТИ ЛОКАЦИЈЕ", i)
    return text[i:j]


# Entry numbers sit alone on a line in the extracted table of contents, so the
# entries are found by splitting on those markers rather than by matching a whole
# heading: two of the forty headings are long enough that the typesetter dropped
# the dot leader, and a single-regex heading match then runs two entries together.
MARK = re.compile(r"(?m)^\s*(\d{1,2})\.\s*$")
PAGE = re.compile(r"\.{2,}\s*(\d{2,3})\s*$|\)\s*(\d{2,3})\s*$|\s(\d{2,3})\s*$")
# Any UTM pair inside a heading, in either published order.
UTM = re.compile(r"(?:34\s*[TТ]\s*)?(\d{6})\s*,?\s+(\d{7})\s*(?:34\s*[TТ]\s*)?",
                 re.U)

# Words the thesis uses for the settlement a findspot belongs to; the catalogue
# names are mostly "Village - Potes", so the head is the village.
DASH = re.compile(r"\s*[–—-]\s*")

PHASE = [
    ("Vinča A", r"Винча\s*А|Vinča\s*A"),
    ("Vinča B", r"Винча\s*Б|Vinča\s*B"),
    ("Vinča C", r"Винча\s*Ц|Vinča\s*C"),
    ("Vinča D", r"Винча\s*Д|Vinča\s*D"),
    ("Vinča culture, phase unspecified", r"винчанск"),
    ("Starčevo-Körös (early Neolithic)", r"Старчево|Кереш"),
    ("Banat culture", r"[Бб]анатск[аеио]\s+култур"),
]


def unwrap(s):
    return re.sub(r"\s+", " ", s).strip()


def split_utm(head):
    """Separate the name text from the coordinate parentheses in a heading."""
    coords = [(int(a), int(b)) for a, b in UTM.findall(head)]
    name = re.sub(r"\([^()]*(?:UTM|УТМ)[^()]*\)?", " ", head)
    name = re.sub(r"\([^()]*\d{6}[^()]*$", " ", name)
    return unwrap(name.strip(" .,-–—")), coords


def to_wgs84(easting, northing):
    from pyproj import Transformer
    tr = Transformer.from_crs("EPSG:32634", "EPSG:4326", always_xy=True)
    lon, la = tr.transform(easting, northing)
    return round(la, 6), round(lon, 6)


def body_prose(text, name):
    """The prose that follows a catalogue heading, for phase and locality cues."""
    key = name.split("(")[0].strip()[:24]
    hits = [m.start() for m in re.finditer(re.escape(key), text)]
    if len(hits) < 2:
        return ""
    return text[hits[-1]:hits[-1] + 4000]


def phases(prose):
    return [label for label, pat in PHASE if re.search(pat, prose)]


def main():
    text = open(TXT, encoding="utf-8").read()
    toc = toc_block(text)

    # Split the ToC into the two sub-sections so each entry keeps its provenance.
    cut = toc.find("5.4.2.")
    parts = [(SECTIONS[0], toc[:cut]), (SECTIONS[1], toc[cut:])]

    recs = []
    for (sec, sec_desc, finds), chunk in parts:
        marks = list(MARK.finditer(chunk))
        for i, m in enumerate(marks):
            num = m.group(1)
            end = marks[i + 1].start() if i + 1 < len(marks) else len(chunk)
            head = unwrap(chunk[m.end():end])
            if "UTM" not in head and "УТМ" not in head:
                continue
            pm = PAGE.search(head)
            page = int(next(g for g in pm.groups() if g)) if pm else 0
            head = head[:pm.start()] if pm else head
            name, coords = split_utm(head)
            if not coords:
                continue
            # Entry 10 of 5.4.2 covers two separately named findspots.
            names = re.split(r"\s+и\s+(?=[А-ЯA-Z])", name) if len(coords) > 1 else [name]
            if len(names) != len(coords):
                names = [name] * len(coords)
            prose = body_prose(text, name)
            ph = phases(prose)
            for idx, ((e, n), nm) in enumerate(zip(coords, names)):
                la, lo = to_wgs84(e, n)
                parts_nm = DASH.split(nm)
                village = parts_nm[0].strip() if len(parts_nm) > 1 else ""
                locality = parts_nm[-1].strip() if len(parts_nm) > 1 else nm
                rec = {
                    "source": "maric-2016-thesis",
                    "catalogue_section": sec,
                    "section_meaning": sec_desc,
                    "finds_status": finds,
                    "entry_no": int(num),
                    "site_name": lat(nm),
                    "site_name_cyrillic": nm,
                    "locality": lat(locality),
                    "settlement": lat(village),
                    "municipality": ["Vršac", "Bela Crkva"],
                    "region": "north-eastern Serbian Banat (Vršac and Bela Crkva)",
                    "utm_34t": {"easting": e, "northing": n, "zone": "34T",
                                "as_printed": head[:160]},
                    "lat": la,
                    "lon": lo,
                    "coordinate_origin": ("inverse UTM 34T (EPSG:32634) projection of "
                                          "the grid reference printed in the thesis; "
                                          "not estimated"),
                    "position_precision": "findspot grid reference to 1 m as published",
                    "culture_phase": ph,
                    "part_of_multi_locus_entry": len(coords) > 1,
                    "source_ref": f"{CITE}, entry {sec}.{num}, p. {page}",
                    "page": page,
                }
                tiers = catalog_index.match_tiers([rec["site_name"], rec["locality"],
                                                   rec["settlement"]])
                rec["in_catalog"] = bool(tiers["strong"])
                rec["in_catalog_possible"] = tiers["weak"]
                rec["catalog_match"] = tiers["strong"] or tiers["weak"]
                recs.append(rec)

    with open(OUT, "w", encoding="utf-8") as fh:
        for r in recs:
            fh.write(json.dumps(r, ensure_ascii=False) + "\n")

    print(f"{len(recs)} records -> {os.path.basename(OUT)}")
    print("  with coordinates:", sum(1 for r in recs if r["lat"]))
    print("  already in catalogue (strong):", sum(1 for r in recs if r["in_catalog"]))
    print("  possible catalogue match only:",
          sum(1 for r in recs if not r["in_catalog"] and r["in_catalog_possible"]))
    print("  new:", sum(1 for r in recs
                        if not r["in_catalog"] and not r["in_catalog_possible"]))
    for r in recs:
        print(f"   {r['catalogue_section']}.{r['entry_no']:>2} {r['site_name'][:42]:42}"
              f" {r['lat']:.5f},{r['lon']:.5f}  {'/'.join(r['culture_phase'])[:40]}")


if __name__ == "__main__":
    main()
