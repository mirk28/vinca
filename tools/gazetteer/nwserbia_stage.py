"""Extract the 364-site appendix of Milanović, Antonijević & Živanović 2023.

Studia Praehistorica 17, 35–102: "The transition from the Late Neolithic to the
Early Eneolithic in northwestern Serbia". The appendix (pp. 75–102) is a seven
column table covering Mačva, Posavina, Pocerina, Tamnava, Jadar, Lešnica,
Rađevina and Azbukovica:

    Site No | Site name, municipality | Microregion | Location | Topography |
    Site area | References

The "Location" column is the authors' own statement of how well each site is
positioned ("precise" / "approximately" / "very approximately"), which is
carried through verbatim: it is the single most useful field for deciding which
findspots can be mapped and which cannot. No coordinates are printed.
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import catalog_index
from ap_stage import match_tiers

PDF = os.path.join(HERE, "_raw", "milanovic-nwserbia-stprae17.pdf")
TXT = os.path.join(HERE, "_raw", "milanovic-nwserbia.txt")
OUT = os.path.join(HERE, "nwserbia-364-sites.ndjson")
N_EXPECTED = 364

CITE = ("Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from "
        "the Late Neolithic to the Early Eneolithic in northwestern Serbia: "
        "Reconsideration and suggestions for future work“, Studia Praehistorica 17, "
        "35–102; Appendix, pp. 75–102, site No {n}")

# The appendix pairs several microregions in one cell; longest form first so the
# alternation does not stop at the second half. "Kolubra" is the PDF's own typo.
MICRO = ("Tamnava and Kolubara", "Tamnava and Kolubra", "Jadar and Lešnica",
         "Azbukovica and Rađevina", "Mačva", "Posavina", "Pocerina", "Tamnava",
         "Jadar", "Lešnica", "Rađevina", "Azbukovica")
LOCPREC = ("very approximately", "approximately", "precise", "undefined")

# Repeated column headers, running titles and page numbers to drop before parsing.
NOISE = re.compile(
    r"^(?:Site|No|Site name,|municipality|Microre-?|gion|Location|"
    r"Topography \(no\.|of sites or cop-?|per axe finds\)|area|References|"
    r"Appendix|\d{1,3}|Dragan Milanović, Marinko Antonijević, and Srećko Živanović|"
    r"The transition from the Late Neolithic to the Early Eneolithic in "
    r"northwestern Serbia\.*)$")

ROW = re.compile(
    r"^(?P<name>.+?)\s+(?P<micro>" + "|".join(MICRO) + r")\s+"
    r"(?P<loc>" + "|".join(LOCPREC) + r")\s+"
    r"(?P<topo>.+?)\s+(?P<area>[\d]+(?:[.,]\d+)?\s*ha|undefined)\s*"
    r"(?P<refs>.*)$")


def get_text():
    if not os.path.exists(TXT):
        import fitz
        d = fitz.open(PDF)
        open(TXT, "w", encoding="utf-8").write(
            "".join(p.get_text("text") for p in d))
    return open(TXT, encoding="utf-8").read()


def records(app):
    """Yield (site_no, joined row text) for each appendix row."""
    lines = [l.strip() for l in app.split("\n")]
    out, cur, want = [], None, 1
    for l in lines:
        if not l:
            continue
        if l == str(want):
            if cur:
                out.append(cur)
            cur = [want, []]
            want += 1
            continue
        if NOISE.match(l):
            continue
        if cur:
            cur[1].append(l)
    if cur:
        out.append(cur)
    for n, ls in out:
        # The PDF hyphenates across line breaks inside every narrow cell.
        s = ""
        for l in ls:
            if s.endswith("-"):
                s = s[:-1] + l
            else:
                s = (s + " " + l) if s else l
        yield n, re.sub(r"\s+", " ", s).strip()


AUTHORITY = ["Vasiljević 1972", "Trbuhović & Vasiljević 1983", "Chapman 1981",
             "Stojić & Cerović 2011", "Bulatović et al. 2017", "Živanović 2022"]
RANGE = re.compile(r"(\d{1,3})\s*(?:[-–]\s*(\d{1,3}))?\??")


def parse_table3(t):
    """Table 3 dates each appendix site number, source by source.

    It is the only route this task found to Chapman 1981's own attributions:
    Chapman is one of the six dating authorities tabulated, so his Vinča site
    list for northwestern Serbia is recoverable here by site number.
    """
    i = t.find("Vasiljević 1972\nLateVinča")
    j = t.find("Table 3. Relative dating")
    if i < 0 or j < 0:
        return {}
    block = t[i:j]
    # Drop page furniture that interrupts the table.
    block = re.sub(r"(?m)^(?:\d{1,3}|Dragan Milanović.*|The transition from.*)$",
                   "", block)
    out = {}
    cur_auth, cur_label, buf = "", "", []

    def flush():
        if not cur_label or not buf:
            return
        s = re.sub(r"\s+", " ", " ".join(buf))
        for m in RANGE.finditer(s):
            a = int(m.group(1))
            b = int(m.group(2)) if m.group(2) else a
            if b < a or b - a > 40:
                continue
            for n in range(a, b + 1):
                out.setdefault(n, []).append(
                    {"authority": cur_auth, "dating": cur_label})

    for line in block.split("\n"):
        line = line.strip()
        if not line:
            continue
        if line in AUTHORITY:
            flush()
            cur_auth, cur_label, buf = line, "", []
            continue
        if re.match(r"^[\d;,\s–-]+\??$", line):
            buf.append(line)
            continue
        flush()
        cur_label, buf = line, []
    flush()
    return out


VINCA_LABEL = re.compile(r"(?i)vin[čc]a|late neolithic|benske bare")


def split_name(name):
    """'Vukića njive in Trebljevine, Ravnje' -> findspot, settlement."""
    name = name.strip(" ,")
    if "," in name:
        loc, _, village = name.rpartition(",")
        return loc.strip(), village.strip()
    return name, ""


def main():
    t = get_text()
    i = t.rfind("Appendix")
    if i < 0:
        raise SystemExit("appendix not found in extracted text")
    rows, unparsed = [], []
    for n, s in records(t[i:]):
        m = ROW.match(s)
        if not m:
            unparsed.append((n, s))
            continue
        rows.append((n, m.groupdict()))

    dating = parse_table3(t)
    sites, idx = catalog_index.load()
    recs, n_new, n_precise = [], 0, 0
    for n, g in rows:
        dts = dating.get(n, [])
        spot, village = split_name(g["name"])
        full = ", ".join(x for x in (spot, village) if x)
        strong, weak = match_tiers(idx, [full], [spot, village])
        if not strong:
            n_new += 1
        if g["loc"] == "precise":
            n_precise += 1
        recs.append({
            "source": "Milanović-Antonijević-Živanović-2023-appendix",
            "source_ref": f"Studia Praehistorica 17 appendix, site No {n}",
            "site_no": n,
            "site_name": full,
            "locality": spot,
            "settlement": village,
            "microregion": g["micro"],
            "municipality": [],
            "lat": None, "lon": None,
            "location_note": (
                f"authors state the position of this site is known "
                f"\"{g['loc']}\"; no coordinate is printed in the appendix"),
            "position_precision": g["loc"],
            "topography": g["topo"],
            "site_area": g["area"],
            "culture_phase": "5. milenijum p.n.e. (pozni neolit / rani eneolit, "
                             "vinčanska kultura i prelazni horizont)",
            "dating_by_authority": dts,
            "dated_vinca_by": sorted({d["authority"] for d in dts
                                      if VINCA_LABEL.search(d["dating"])}),
            "in_chapman_1981_vinca_list": any(
                d["authority"] == "Chapman 1981" and VINCA_LABEL.search(d["dating"])
                for d in dts),
            "sitetype": ("gradina" if "Gradina" in g["topo"] else
                         "naselje tipa Obrovac" if "Obrovac" in g["topo"] else
                         "pećina" if "cave" in g["topo"] else "naselje"),
            "bibliography": CITE.format(n=n),
            "references_in_appendix": g["refs"],
            "in_catalog": strong,
            "in_catalog_possible": weak,
        })

    with open(OUT, "w", encoding="utf-8") as f:
        for r in recs:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    print(f"{len(recs)} of {N_EXPECTED} appendix rows parsed -> "
          f"{os.path.relpath(OUT, HERE)}")
    if unparsed:
        print(f"  rows not matching the column pattern: {len(unparsed)} "
              f"(nos {[n for n, _ in unparsed][:20]})")
    print(f"  new to catalogue: {n_new}; already present: {len(recs) - n_new}")
    print(f"  positioned 'precise' by the authors: {n_precise}")
    print(f"  with a findspot name distinct from the village: "
          f"{sum(1 for r in recs if r['locality'] and r['settlement'])}")
    from collections import Counter
    print("  microregions:", dict(Counter(r["microregion"] for r in recs)))
    print("  precision:", dict(Counter(r["position_precision"] for r in recs)))
    print(f"  dated by at least one authority: "
          f"{sum(1 for r in recs if r['dating_by_authority'])}")
    print(f"  called Vinča / Late Neolithic by at least one authority: "
          f"{sum(1 for r in recs if r['dated_vinca_by'])}")
    print(f"  on Chapman 1981's Vinča list (relayed by table 3): "
          f"{sum(1 for r in recs if r['in_chapman_1981_vinca_list'])}")


if __name__ == "__main__":
    main()
