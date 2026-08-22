"""Merge the harvested Arheoloski pregled index pages into one article table.

Every harvested file is a facet of the same database, so the facet a row appears
under is itself data: chron-*-Neolit.html tells us the article is indexed as
Neolithic, dig-*-Rekognosciranje.html that it reports a field survey, and
opstina/*.html which municipality it is filed under.
"""
import json, os, re, sys, html as ihtml

HERE = os.path.dirname(os.path.abspath(__file__))
AP2 = os.path.join(HERE, "_raw", "ap2")
sys.path.insert(0, os.path.join(HERE, "_raw"))
import ap_parse

CHRON_NAME = {"Neolit": "neolit", "Eneolit": "eneolit"}
REP_NAME = {"Srbija": "Srbija - centralna", "AP_Vojvodina": "Srbija - AP Vojvodina",
            "AP_Kosovo": "Srbija - AP Kosovo"}


def load_all():
    arts = {}
    for fn in sorted(os.listdir(AP2)):
        if not fn.endswith(".html"):
            continue
        rows = ap_parse.parse(os.path.join(AP2, fn))
        for r in rows[1:]:
            if len(r) < 3 or not r[1].isdigit():
                continue
            aid = int(r[1])
            a = arts.setdefault(aid, {
                "ap_id": aid, "sveska": r[0], "citation": r[2],
                "chronology": set(), "region": set(), "dig_type": set(),
                "municipality": set(), "republic": set(), "facets": set()})
            a["facets"].add(fn)
            m = re.match(r"chron-(.+)-(Neolit|Eneolit)\.html", fn)
            if m:
                a["region"].add(REP_NAME.get(m.group(1), m.group(1)))
                a["chronology"].add(CHRON_NAME[m.group(2)])
            m = re.match(r"dig-(.+?)-(\w+)\.html", fn)
            if m:
                a["region"].add(REP_NAME.get(m.group(1), m.group(1)))
                a["dig_type"].add({"Iskopavanje": "iskopavanje",
                                   "Zaštitno": "zaštitno iskopavanje",
                                   "Rekognosciranje": "rekognosciranje"}[m.group(2)])
            m = re.match(r"opstina-(.+)\.html", fn)
            if m:
                a["municipality"].add(m.group(1).replace("_", " "))
            m = re.match(r"rep-(.+)\.html", fn)
            if m:
                a["republic"].add(m.group(1).replace("_", " "))
    return arts


def admin_names():
    p = os.path.join(HERE, "_raw", "municipalities.txt")
    names = set()
    if os.path.exists(p):
        names = {l.strip() for l in open(p, encoding="utf-8") if l.strip()}
    # Districts and regions used as the trailing element of AP headings.
    names |= {"Srem", "Banat", "Bačka", "Šumadija", "Podrinje", "Mačva", "Kosovo",
              "Metohija", "Pomoravlje", "Braničevo", "Fruška gora", "Fruška Gora",
              "Vojvodina", "Srbija", "Beograd", "Podunavlje", "Timočka krajina",
              "Đerdap", "Gornje Podunavlje", "Južni Banat", "Severni Banat"}
    return {norm_simple(n): n for n in names}


# --- citation parsing -------------------------------------------------------
# Shape: "<authors>, <title>, Arheološki pregled <vol>, <place> <year>, <pages>"
CIT = re.compile(
    r"^(?P<authors>.+?),\s*(?P<title>.+?),\s*"
    r"Arheolo[šs]ki pregled\s*(?P<vol>n\.\s*s\.\s*\d+|\d+)\s*,\s*"
    r"(?P<place>[^,\d]+?)\s*(?P<year>1[89]\d\d|20\d\d)\s*,\s*(?P<pages>[\d\-–\s,]+)$")

# Co-authors after the first are always given as initials + surname, so keep the
# promotion test narrow: a looser pattern swallows place names like "Fafos II".
AUTH = re.compile(r"^(?:[A-ZČĆŠŽĐ]|Lj|Nj|Dž)\.\s*(?:(?:[A-ZČĆŠŽĐ]|Lj)\.\s*)?"
                  r"[A-ZČĆŠŽĐ][\wčćšžđ\-]+$")

CULTURE = [
    (r"vin[čc]ansk\w*[\s\-]*plo[čc]ni[čc]k\w*", "vinčansko-pločnička faza"),
    (r"vin[čc]ansk\w*[\s\-]*tordo[šs]\w*", "vinčansko-tordoška faza"),
    (r"vin[čc]a\s*[\-–]?\s*plo[čc]nik", "Vinča–Pločnik"),
    (r"vin[čc]a\s*[\-–]?\s*tordo[šs]", "Vinča–Tordoš"),
    (r"vin[čc]ansk\w*", "vinčanska kultura"),
    (r"star[čc]eva[čc]k\w*", "starčevačka kultura"),
    (r"bado\w*", "badenska kultura"),
    (r"tiszapolg\w*|tisapolg\w*", "Tiszapolgár"),
    (r"bubanj\w*[\s\-]*hum", "Bubanj–Hum"),
    (r"salkuc\w*|sălcu\w*", "Salcuța"),
    (r"kostolac\w*", "kostolačka kultura"),
    (r"eneolit\w*", "eneolit"),
    (r"ranog?\s+neolit\w*|starije?g?\s+neolit\w*", "stariji neolit"),
    (r"pozn\w*\s+neolit\w*|kasn\w*\s+neolit\w*", "pozni neolit"),
    (r"neolit\w*", "neolit"),
    (r"praistorijsk\w*", "praistorija, faza nije određena"),
]

# Atoms that are prose fragments of the report title, not place names: anything
# starting lowercase, or with one of the words AP uses to head a report.
NOT_A_NAME = re.compile(
    r"(?:[a-zčćšžđ]|Iskopavan|Rekognoscir|Probna|Zaštitn|Izveštaj|Rezultat|"
    r"Sondažn|Sondaž|Arheološk|Istraživanj|Prethodn|Novi |Nova |Nalaz)",
    re.UNICODE)

SITETYPE = [(r"nekropol\w*", "nekropola"), (r"utvr[đd]en\w*", "utvrđeno naselje"),
            (r"nasel\w*", "naselje"), (r"pe[ćc]in\w*", "pećina"),
            (r"humk\w*|tumul\w*", "humka"), (r"ostava", "ostava"),
            (r"radionic\w*", "radionica")]

LOK = re.compile(r"(?i)(?:^|[\s,\-–])lok(?:alitet\w*|\.)\s*[\"'‚„«]{0,2}"
                 r"(?P<loc>[^,\"'”“»]{2,60})")
# "Popovića brdo u Zablaću", "Velika humka kod Batajnice": settlement in an
# oblique case, so the stem is recorded and the nominative left to the resolver.
IN_SET = re.compile(r"^[\"'‚„«]?(?P<loc>[^,]{2,60}?)[\"'”“»]?\s+(?:u|kod|pri|na)\s+"
                    r"(?P<set>[A-ZČĆŠŽĐ][\wčćšžđ]+)\w*$")


def strip_desc(title):
    """Split 'X, Y - naselje vincanske kulture' into locus part and description."""
    parts = re.split(r"\s+[-–]\s+", title)
    if len(parts) > 1 and re.search(
            r"(?i)nasel|nekropol|pe[ćc]in|humk|sloj|kultur|neolit|eneolit|"
            r"praistorij|istra[žz]|iskopav|rekognosc|sonda", parts[-1]):
        return " - ".join(parts[:-1]).strip(), parts[-1].strip()
    return title.strip(), ""


def parse_citation(cit, municipalities=()):
    out = {"authors": "", "title": cit, "volume": "", "place": "", "year": "",
           "pages": "", "locus_verbatim": "", "locality": "", "settlement": "",
           "culture_phase": "", "sitetype": "", "note": "",
           "atoms": [], "admin_atoms": []}
    m = CIT.match(cit)
    if not m:
        out["note"] = "citation string does not match the index pattern"
        return out
    g = m.groupdict()
    out.update(volume=re.sub(r"\s+", " ", g["vol"]).strip(),
               place=g["place"].strip(), year=g["year"],
               pages=re.sub(r"\s+", "", g["pages"]).strip(" ,"))

    # The authors field is non-greedy, so trailing co-authors land in the title.
    auth = [g["authors"].strip()]
    title = g["title"].strip()
    while True:
        bits = title.split(",", 1)
        head = bits[0].strip()
        if len(bits) > 1 and AUTH.match(head):
            auth.append(head)
            title = bits[1].strip()
            continue
        break
    # Some volumes join co-authors with a dash instead of a comma.
    dash = re.match(r"^([^,]+?)\s+[-–]\s+(.+)$", auth[-1])
    if dash and AUTH.match(dash.group(1).strip()) and AUTH.match(dash.group(2).strip()):
        auth[-1:] = [dash.group(1).strip(), dash.group(2).strip()]
    out["authors"], out["title"] = ", ".join(auth), title

    locus, desc = strip_desc(title)
    ctx = desc or title
    out["sitetype"] = next((v for p, v in SITETYPE if re.search(p, ctx, re.I)), "")
    out["culture_phase"] = next((v for p, v in CULTURE if re.search(p, ctx, re.I)), "")
    out["locus_verbatim"] = locus

    admin = admin_names()
    known = {norm_simple(x) for x in municipalities}
    # AP headings separate name elements with commas, slashes or spaced dashes.
    atoms = [s.strip(" .\"'‚„«»”“") for s in re.split(r"\s*[,/]\s*|\s+[-–]\s+", locus)
             if s.strip()]
    out["atoms"] = atoms
    out["admin_atoms"] = [a for a in atoms
                          if norm_simple(a) in admin or norm_simple(a) in known]
    segs = [a for a in atoms if a not in out["admin_atoms"] and not NOT_A_NAME.match(a)]

    mm = LOK.search(locus)
    if mm:
        out["locality"] = mm.group("loc").strip(" .-–")
        pre = locus[:mm.start()].strip(" ,-–")
        if pre and norm_simple(pre) not in known:
            out["settlement"] = pre
        return out
    if not segs:
        out["note"] = "heading names only administrative units, no findspot"
        return out
    if len(segs) == 1:
        mm = IN_SET.match(segs[0])
        if mm:
            out["locality"], out["settlement"] = mm.group("loc").strip(), mm.group("set")
            out["note"] = "settlement name is in an oblique case in the source"
        else:
            out["locality"] = segs[0]
            out["note"] = ("single name; it may be the settlement rather than a findspot"
                           if not out["admin_atoms"] else
                           "single name beside an administrative unit; may be "
                           "the settlement rather than a findspot")
        return out
    out["locality"], out["settlement"] = segs[0], segs[1]
    out["note"] = ("locality/settlement order inferred from AP house style"
                   if len(segs) == 2 else
                   "more than two name segments; check which is the findspot")
    return out


def norm_simple(s):
    return re.sub(r"[^a-z]", "", (s or "").lower()
                  .replace("š", "s").replace("č", "c").replace("ć", "c")
                  .replace("ž", "z").replace("đ", "d"))


def is_prehistoric(a):
    if a["chronology"]:
        return True
    return bool(re.search(r"(?i)vin[čc]an|star[čc]eva|neolit|eneolit|praistorij|"
                          r"plo[čc]ni|tordo[šs]|bubanj|salkuc|tiszapolg|baden",
                          a["citation"]))


if __name__ == "__main__":
    arts = load_all()
    pre = {k: v for k, v in arts.items() if is_prehistoric(v)}
    print(f"{len(arts)} articles in index, {len(pre)} neolithic/eneolithic/prehistoric")
    from collections import Counter
    print("chronology:", Counter(c for a in pre.values() for c in a["chronology"]))
    print("dig type:", Counter(c for a in pre.values() for c in a["dig_type"]))
    bad = sum(1 for a in pre.values()
              if parse_citation(a["citation"])["note"].startswith("citation string"))
    print(f"citations not matching pattern: {bad}")
    if "-v" in sys.argv:
        for a in list(pre.values())[:45]:
            p = parse_citation(a["citation"], a["municipality"])
            print(f"{a['ap_id']:>5} | loc={p['locality']!r} set={p['settlement']!r} "
                  f"ph={p['culture_phase']!r} au={p['authors']!r}")
