"""Extract the site gazetteer from the appendix of Milanović, Starinar 69 (2019).

Appendix layout, one row per site:
    <n>. <Potes>, <Village>   <topography>/<altitude m>   <method>

The paper states the author held latitude/longitude for every site but printed
only the altitude, so no coordinate is produced here. `method` records how the
author himself established the position, which is the honest measure of how
firmly each name can be pinned down:
    1  position taken from topographic descriptions or published site plans
    2  position measured in the field with a hand-held GPS
    3  position reconstructed from the description and from toponyms read off
       1:25 000 topographic maps (the author calls this the least precise)
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import catalog_index
from ap_stage import match_tiers

PDF = os.path.join(HERE, "_raw", "milanovic-starinar69.pdf")
TXT = os.path.join(HERE, "_raw", "milanovic-mupdf.txt")
OUT = os.path.join(HERE, "milanovic-starinar69-sites.ndjson")

CITE = ("Milanović, D. R. 2019, „Insight into the regional distribution and "
        "geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements "
        "in the Central Balkans and its implications“, Starinar LXIX, 61–84; "
        "Appendix (Topographic characteristics, altitudes and methods by which "
        "the sites were registered), pp. 83–84, entry {phase} {n}")

METHOD = {
    "1": "position from topographic descriptions or published site plans",
    "2": "position measured in the field with a hand-held GPS",
    "3": "position reconstructed from the description and toponyms on "
         "1:25 000 topographic maps (author's least precise method)",
}
PHASE = {"LN": "vinčanska kultura (pozni neolit)",
         "EE": "Bubanj–Sălcuţa–Krivodol / rani eneolit"}

# Table 3 of the paper assigns the appendix numbers to six regions.
REGION = {
    "LN": [(1, 24, "donji tok Velike Morave i tok Mlave"),
           (25, 45, "gornji tok Velike Morave i donji tok Zapadne Morave"),
           (46, 55, "donji tok Južne Morave i tok Nišave"),
           (56, 60, "istočna Srbija"),
           (61, 79, "srednji tok Južne Morave"),
           (80, 88, "gornji tok Južne Morave")],
    "EE": [(1, 4, "gornji tok Velike Morave i donji tok Zapadne Morave"),
           (5, 12, "donji tok Južne Morave i tok Nišave"),
           (13, 43, "istočna Srbija"),
           (44, 49, "srednji tok Južne Morave"),
           (50, 54, "gornji tok Južne Morave")],
}


def region_of(phase, n):
    for a, b, name in REGION[phase]:
        if a <= n <= b:
            return name
    return ""

# Cyrillic homoglyphs the journal's font leaves inside Latin-script names.
HOMO = str.maketrans({"О": "O", "о": "o", "М": "M", "м": "m", "Р": "P", "р": "r",
                      "А": "A", "а": "a", "Е": "E", "е": "e", "С": "S", "с": "c",
                      "Т": "T", "В": "B", "К": "K", "Н": "H", "Х": "X", "У": "Y",
                      "І": "I", "Ј": "J"})

TOPO = re.compile(r"(?i)^(elevated plateau|dominant elevated|flat site|slope site|"
                  r"slope sites|slopes and|slope and flat|cave|plateau in front|"
                  r"kamenolom and|\?)")


def get_text():
    if not os.path.exists(TXT):
        import fitz
        d = fitz.open(PDF)
        open(TXT, "w", encoding="utf-8").write("".join(p.get_text("text") for p in d))
    return open(TXT, encoding="utf-8").read()


def rows(block):
    """Split an appendix column block into (number, raw lines) entries."""
    lines = [l.strip() for l in block.split("\n")]
    out, cur = [], None
    for l in lines:
        if not l:
            continue
        m = re.match(r"^(\d{1,3})\.\s*(.*)$", l)
        if m and (cur is None or int(m.group(1)) == cur[0] + 1):
            if cur:
                out.append(cur[1:])
            cur = (int(m.group(1)), int(m.group(1)), [m.group(2)] if m.group(2) else [])
        elif cur:
            cur[2].append(l)
    if cur:
        out.append(cur[1:])
    return out


TOPO_ANY = re.compile(r"(?i)(elevated plateau|dominant elevated|flat site|"
                      r"slope sites?|slopes and|slope and flat|cave|"
                      r"plateau in front|\?/)")


def parse_entry(num, lines, phase):
    # Some rows wrap the name onto its own line and some keep the topography on
    # the same line, so split on the first topography phrase in the joined text.
    joined = re.sub(r"\s+", " ", " ".join(lines)).strip()
    m = TOPO_ANY.search(joined)
    name = (joined[:m.start()] if m else joined).translate(HOMO)
    name = re.sub(r"\s+", " ", name).strip(" ,")
    blob = joined[m.start():] if m else ""
    method = ""
    mm = re.search(r"\b([123])\s*$", blob)
    if mm:
        method, blob = mm.group(1), blob[:mm.start()].strip()
    topo, alt = blob, ""
    if "/" in blob:
        topo, _, alt = blob.partition("/")
    alt = re.sub(r"\s+", "", alt).strip()
    topo = re.sub(r"\s+", " ", topo).strip()

    # "Potes, Village"; a bare name means the site and the village share a name.
    if "," in name:
        loc, _, village = name.rpartition(",")
        loc, village = loc.strip(), village.strip()
    else:
        loc, village = name, ""

    # Restore the capital the journal's font drops on some initial letters.
    note = []
    if loc and loc[0].islower():
        note.append("initial letter was lower-case in the PDF text layer; "
                    "capitalised here, verify against the printed page")
        loc = loc[0].upper() + loc[1:]
    if village and village[0].islower():
        village = village[0].upper() + village[1:]
    return {
        "n": num, "phase": phase, "locality": loc, "settlement": village,
        "topography": topo, "altitude_m": alt if alt not in ("?", "") else "",
        "method": method, "note": "; ".join(note),
    }


def slice_blocks(t):
    i = t.find("Topographic characteristics, altitudes and methods")
    if i < 0:
        raise SystemExit("appendix heading not found")
    j = t.find("EE Site", i)
    if j < 0:
        j = t.find("EE site", i)
    return t[i:j], t[j:]


def main():
    t = get_text()
    ln_block, ee_block = slice_blocks(t)
    entries = ([parse_entry(n, ls, "LN") for n, ls in rows(ln_block)] +
               [parse_entry(n, ls, "EE") for n, ls in rows(ee_block)])

    sites, idx = catalog_index.load()
    recs, n_new = [], 0
    for e in entries:
        full = ", ".join(x for x in (e["locality"], e["settlement"]) if x)
        strong, weak = match_tiers(idx, [full], [e["locality"], e["settlement"]])
        if not strong:
            n_new += 1
        recs.append({
            "source": "Milanović-Starinar69-appendix",
            "source_ref": f"appendix {e['phase']} entry {e['n']}",
            "site_name": ", ".join(x for x in (e["locality"], e["settlement"]) if x),
            "locality": e["locality"],
            "settlement": e["settlement"],
            "region": region_of(e["phase"], e["n"]),
            "municipality": [],
            "lat": None, "lon": None,
            "location_note": (
                "locality name, village and altitude only; the author states he "
                "held latitude/longitude for every site but the paper does not "
                "print them (they are in Милановић 2017, the PhD thesis)"),
            "altitude_m": e["altitude_m"],
            "topography": e["topography"],
            "position_method": METHOD.get(e["method"], ""),
            "position_method_code": e["method"],
            "culture_phase": PHASE[e["phase"]],
            "sitetype": "naselje",
            "bibliography": CITE.format(phase=e["phase"], n=e["n"]),
            "in_catalog": strong,
            "in_catalog_possible": weak,
            "parse_note": e["note"],
        })

    with open(OUT, "w", encoding="utf-8") as f:
        for r in recs:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    ln_new = sum(1 for r in recs
                 if r["source_ref"].startswith("appendix LN") and not r["in_catalog"])
    print(f"  of the new ones, Late Neolithic/Vinča: {ln_new}")
    ln = sum(1 for r in recs if r["source_ref"].startswith("appendix LN"))
    print(f"{len(recs)} records ({ln} Late Neolithic/Vinča, {len(recs) - ln} Early "
          f"Eneolithic) -> {os.path.relpath(OUT, HERE)}")
    print(f"  new to catalogue: {n_new}; already present: {len(recs) - n_new}")
    print(f"  with a named findspot distinct from the village: "
          f"{sum(1 for r in recs if r['locality'] and r['settlement'])}")
    print(f"  with an altitude: {sum(1 for r in recs if r['altitude_m'])}")
    print(f"  positioned by field GPS by the author (method 2): "
          f"{sum(1 for r in recs if r['position_method_code'] == '2')}")
    bad = [r["source_ref"] for r in recs if r["parse_note"]]
    print(f"  entries whose initial letter needs checking against print: {len(bad)}")


if __name__ == "__main__":
    main()
