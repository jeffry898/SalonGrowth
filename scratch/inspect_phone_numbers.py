import os
import re

src_dir = "src"
phone_pattern = re.compile(r'\b(?:94)?7\d{8}\b|\b07\d{8}\b')

for root, dirs, files in os.walk(src_dir):
    for f in files:
        if f.endswith(".ts"):
            path = os.path.join(root, f)
            for i, line in enumerate(open(path, encoding="utf-8")):
                matches = phone_pattern.findall(line)
                if matches:
                    print(f"{path}:{i+1}: {matches} -> {line.strip()}")
