import os
import re

src_dir = "src"
for root, dirs, files in os.walk(src_dir):
    for f in files:
        if f.endswith(".ts"):
            path = os.path.join(root, f)
            content = open(path, encoding="utf-8").read()
            matches = re.findall(r'wa\.me/([^\s"\'`?#]+)', content)
            if matches:
                print(f"{path}: {matches}")
