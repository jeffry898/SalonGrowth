import os

themes_dir = "src/themes"
files = [f for f in os.listdir(themes_dir) if f.startswith("theme_") and f.endswith(".ts")]

for fname in files:
    path = os.path.join(themes_dir, fname)
    with open(path, "r", encoding="utf-8") as f:
        code = f.read()
    
    count = code.count("buildLogoBlock")
    print(f"{fname}: buildLogoBlock occurs {count} time(s)")
