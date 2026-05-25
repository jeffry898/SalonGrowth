import os
import re

themes_dir = "src/themes"
files = [f for f in os.listdir(themes_dir) if f.endswith(".ts") and f not in ["base.ts", "registry.ts"]]

for fname in files:
    path = os.path.join(themes_dir, fname)
    with open(path, "r", encoding="utf-8") as f:
        code = f.read()
    
    scripts = re.findall(r'<script>(.*?)</script>', code, re.DOTALL)
    if scripts:
        print(f"=== {fname} ===")
        for i, s in enumerate(scripts):
            print(f"  Script {i+1}:")
            print("\n".join("    " + line for line in s.strip().split("\n")[:15]))
            if len(s.strip().split("\n")) > 15:
                print("    ...")
