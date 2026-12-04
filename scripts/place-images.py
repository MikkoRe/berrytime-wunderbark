"""Insert in-body images into posts before their anchor headings (docs/images-plan.json). Idempotent."""
import json, os
plan = json.load(open("docs/images-plan.json"))
for p in plan:
    if not p.get("anchor"):
        continue
    site, slug, key = p["site"], p["slug"], p["key"]
    if not os.path.exists(f"sites/{site}/src/assets/posts/{slug}/{key}.jpg"):
        print("missing image, skipped", site, slug, key); continue
    path = f"sites/{site}/src/content/posts/{slug}.md"
    t = open(path).read()
    rel = f"../../assets/posts/{slug}/{key}.jpg"
    if rel in t:
        continue
    anchor = "\n" + p["anchor"] + "\n"
    assert t.count(anchor) == 1, (path, p["anchor"])
    t = t.replace(anchor, f"\n![{p['alt']}]({rel})\n" + anchor)
    open(path, "w").write(t)
    print("placed", site, slug, key)
