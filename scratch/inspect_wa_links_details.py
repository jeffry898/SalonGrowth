import os

files_to_check = [
    "src/routes/live.ts",
    "src/routes/outreach.ts",
    "src/routes/admin.ts"
]

for path in files_to_check:
    if os.path.exists(path):
        print(f"=== {path} ===")
        for i, line in enumerate(open(path, encoding="utf-8")):
            if "wa.me" in line:
                print(f"  {i+1}: {line.strip()}")
