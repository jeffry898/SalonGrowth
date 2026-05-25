import os
import re

themes_dir = "src/themes"
files = [f for f in os.listdir(themes_dir) if f.startswith("theme_") and f.endswith(".ts")]

for f in files:
    path = os.path.join(themes_dir, f)
    content = open(path, encoding="utf-8").read()
    sections = re.findall(r'<section[^>]+id="([^"]+)"', content)
    print(f"{f}: {sections}")
