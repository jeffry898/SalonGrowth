import os
import re

themes_dir = "src/themes"
files = [f for f in os.listdir(themes_dir) if f.startswith("theme_") and f.endswith(".ts")]

for f in files:
    path = os.path.join(themes_dir, f)
    content = open(path, encoding="utf-8").read()
    anchors = re.findall(r'href="#([^"]+)"', content)
    # unique anchors
    unique_anchors = sorted(list(set(anchors)))
    print(f"{f}: {unique_anchors}")
