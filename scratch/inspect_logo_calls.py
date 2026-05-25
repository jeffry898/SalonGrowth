import os

themes_dir = "src/themes"
files = [f for f in os.listdir(themes_dir) if f.startswith("theme_") and f.endswith(".ts")]

for f in files:
    content = open(os.path.join(themes_dir, f), encoding="utf-8").read()
    has_build_logo = "buildLogoBlock" in content
    print(f"{f}: has buildLogoBlock = {has_build_logo}")
