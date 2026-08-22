"""Pick the field-survey and site-topography papers out of a harvested OAI cache.

The Archaeological Institute's repository (rai.ai.ac.rs) publishes the annual
`Arheologija u Srbiji` survey reports and a long run of regional topography
papers in full text. Those are the AP-style sources this project needs: each one
lists findspots by *potes* within a named municipality. This script finds the
candidates and resolves their PDF bitstream URLs.
"""
import json, os, re, sys, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, "_raw")
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120 Safari/537.36"}

# A paper is a candidate when it is about locating sites ...
ABOUT_PLACES = re.compile(
    r"(?i)топографиј|topografij|налазишт|nalazišt|nalazist|"
    r"рекогносцир|rekognoscir|локалитет|lokalitet|обрасци\s+насељ|"
    r"obrasci\s+nasel|arheološka\s+karta|археолошка\s+карт")
# ... and about a period this catalogue covers.
PREHISTORIC = re.compile(
    r"(?i)праистор|praistor|неолит|neolit|винчан|vinčan|vincan|"
    r"старчев|starčev|starcev|енеолит|eneolit|бакарн|bakarn")
# Excluded: same shape of paper, wrong millennium.
LATER = re.compile(
    r"(?i)антич|antičk|римск|rimsk|средњовек|srednjovek|"
    r"визант|vizant|бронзан|bronzan|гвозден|gvozden|"
    r"средњи\s+век|late\s+antique|roman|medieval|sakraln|сакралн")


def get(url):
    return urllib.request.urlopen(
        urllib.request.Request(url, headers=UA), timeout=90).read()


def bitstreams(handle_url):
    """PDF links on a DSpace item page."""
    try:
        h = get(handle_url).decode("utf-8", "replace")
    except Exception:
        return []
    out = []
    for m in re.findall(r'href="(/bitstream[^"]+?\.pdf[^"]*)"', h):
        out.append("https://rai.ai.ac.rs" + m.replace("&amp;", "&"))
    return sorted(set(out))


def main():
    recs = json.load(open(os.path.join(RAW, sys.argv[1] + ".json"), encoding="utf-8"))
    picks = []
    for r in recs:
        blob = " ".join(r["title"] + r.get("desc", []))
        if not (ABOUT_PLACES.search(blob) and PREHISTORIC.search(blob)):
            continue
        title = (r["title"] or [""])[0]
        # Keep a paper whose title is prehistoric even if the abstract wanders.
        if LATER.search(title) and not PREHISTORIC.search(title):
            continue
        url = next((i for i in r["ident"] if i.startswith("http")), "")
        picks.append({"title": title, "creator": r["creator"],
                      "date": (r["date"] or [""])[0][:10], "handle": url})
    print(f"{len(picks)} candidate papers")
    for p in picks:
        p["pdf"] = bitstreams(p["handle"]) if "-pdf" in sys.argv else []
        print(" -", p["title"][:104])
        print("   ", "; ".join(p["creator"])[:66], "|", p["handle"])
        for u in p["pdf"]:
            print("    PDF", u[:130])
    json.dump(picks, open(os.path.join(RAW, sys.argv[1] + "-picks.json"), "w",
                          encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
