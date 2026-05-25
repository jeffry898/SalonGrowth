import os

for root, dirs, files in os.walk("."):
    for f in files:
        if f.endswith(".sqlite") or "db" in f.lower() and f.endswith(".db"):
            print(os.path.join(root, f))
