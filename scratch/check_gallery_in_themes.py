import os
import re

themes_dir = "src/themes"
files = [f for f in os.listdir(themes_dir) if f.startswith("theme_") and f.endswith(".ts")]

for fname in files:
    path = os.path.join(themes_dir, fname)
    with open(path, "r", encoding="utf-8") as f:
        content = f.readlines()
    
    print(f"=== {fname} ===")
    for idx, line in enumerate(content, 1):
        if 'gallery' in line.lower() and ('img' in line.lower() or 'src' in line.lower() or 'all-templates-gallery' in line.lower() or 'getgalleryimg' in line.lower()):
            clean_line = line.strip().encode('ascii', 'replace').decode('ascii')
            print(f"  Line {idx}: {clean_line}")
