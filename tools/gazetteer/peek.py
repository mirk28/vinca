"""Print a readable slice of a staging NDJSON file."""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
COLS = ["locality", "settlement", "municipality", "culture_phase", "in_catalog"]


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else "ap-index-sites.ndjson"
    if not os.path.isabs(path):
        path = os.path.join(HERE, path)
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 15
    cols = sys.argv[3].split(",") if len(sys.argv) > 3 else COLS
    recs = [json.loads(l) for l in open(path, encoding="utf-8")]
    print(f"# {len(recs)} records in {os.path.basename(path)}")
    for r in recs[:n]:
        print(" | ".join(f"{c}={r.get(c)!r}" for c in cols))


if __name__ == "__main__":
    main()
