"""Parse the IS NKD (nasledje.gov.rs) register into structured records.

The type lists carry the coordinate, the detail pages carry municipality,
settlement, central-register number, dating, description and literature.
"""
import json, os, re, sys, html as ihtml

HERE = os.path.dirname(os.path.abspath(__file__))
NKD = os.path.join(HERE, "_raw", "nkd")

CYR2LAT = {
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


def translit(s):
    return "".join(CYR2LAT.get(c, c) for c in (s or ""))


def clean(s):
    s = re.sub(r"(?is)<(script|style)[^>]*>.*?</\1>", " ", s or "")
    s = re.sub(r"(?i)<br\s*/?>", " ", s)
    s = re.sub(r"(?i)</p>", "\n", s)
    s = re.sub(r"<[^>]+>", " ", s)
    s = ihtml.unescape(s)
    s = s.replace("\xa0", " ")
    return re.sub(r"[ \t]+", " ", s).strip()


ROW = re.compile(
    r'<td class="titleText">(?P<k>(?:(?!</td>).)*?)</td>\s*'
    r'<td class="text[^"]*"[^>]*>(?P<v>.*?)</td>', re.S)
BLOCK = re.compile(
    r'<td colspan="2" class="titleText">(?P<k>[^<]*?)</td>\s*</tr>\s*<tr>\s*'
    r'<td colspan="2" class="text[^"]*"[^>]*>(?P<v>.*?)</td>', re.S)

KEYS = {
    "Назив": "name_cyr", "Општина": "municipality_cyr", "Место": "settlement_cyr",
    "Надлежност": "authority_cyr", "Територијално надлежнизавод": "institute_cyr",
    "Број у централномрегистру": "register_no", "Категорија": "category_cyr",
    "Врста": "kind_cyr", "Период настанка / датовање": "dating_cyr",
    "Датум уписа уцентрални регистар": "registered_on",
}
BKEYS = {"Опис непокретног културног добра:": "description_cyr",
         "Литература линкови:": "literature_cyr",
         "Опис:": "description_cyr"}


def parse_detail(path):
    h = open(path, encoding="utf-8", errors="replace").read()
    rec = {}
    for m in ROW.finditer(h):
        k = re.sub(r"\s+", "", clean(m.group("k"))).rstrip(":")
        if k in KEYS:
            rec.setdefault(KEYS[k], clean(m.group("v")))
    for m in BLOCK.finditer(h):
        k = clean(m.group("k"))
        if k in BKEYS:
            rec.setdefault(BKEYS[k], clean(m.group("v")))
    return rec


def lists():
    """id -> {name, coords, category, kind} from the type list endpoints."""
    out = {}
    for v in ("1", "2", "3", "4", "5", "9"):
        p = os.path.join(NKD, f"list-vrsta{v}.json")
        if not os.path.exists(p):
            continue
        d = json.load(open(p, encoding="utf-8"))
        c = {n: i for i, n in enumerate(d["COLUMNS"])}
        for r in d["DATA"]:
            out[r[c["K_ID"]]] = {
                "nkd_id": r[c["K_ID"]],
                "name_cyr": (r[c["K_NAZIV"]] or "").strip(),
                "address": (r[c["K_ADRESA"]] or "").strip(),
                "coords_raw": (r[c["K_KOORDINATE"]] or "").strip(),
                "vrsta": v,
            }
    return out


COORD = re.compile(r"^\s*(-?\d{1,2}[.,]\d+)\s*[,;]\s*(-?\d{1,3}[.,]\d+)\s*$")


def parse_coords(raw):
    m = COORD.match((raw or "").replace("\xa0", " "))
    if not m:
        return None, None
    a, b = (float(x.replace(",", ".")) for x in m.groups())
    # Serbia: lat 41.8-46.2, lon 18.8-23.1. Reject anything outside.
    if 41.5 <= a <= 46.5 and 18.5 <= b <= 23.5:
        return a, b
    if 41.5 <= b <= 46.5 and 18.5 <= a <= 23.5:
        return b, a
    return None, None


def load():
    recs = lists()
    for sid, rec in recs.items():
        p = os.path.join(NKD, f"det-{sid}.html")
        if os.path.exists(p) and os.path.getsize(p) > 5000:
            rec.update(parse_detail(p))
            rec["has_detail"] = True
        else:
            rec["has_detail"] = False
        rec["lat"], rec["lon"] = parse_coords(rec.get("coords_raw"))
        for f in ("name", "municipality", "settlement", "kind", "category",
                  "dating", "description", "literature", "authority", "institute"):
            if rec.get(f + "_cyr"):
                rec[f] = translit(rec[f + "_cyr"])
    return recs


if __name__ == "__main__":
    recs = load()
    from collections import Counter
    print(f"{len(recs)} register records, "
          f"{sum(1 for r in recs.values() if r['has_detail'])} with detail page, "
          f"{sum(1 for r in recs.values() if r['lat'])} with usable coordinates")
    print("kinds:", Counter(r.get("kind", "?") for r in recs.values()).most_common(10))
    if "--muni" in sys.argv:
        muni = sorted({r["municipality"] for r in recs.values() if r.get("municipality")})
        p = os.path.join(HERE, "_raw", "municipalities.txt")
        open(p, "w", encoding="utf-8").write("\n".join(muni))
        print(f"{len(muni)} distinct municipalities -> {p}")
