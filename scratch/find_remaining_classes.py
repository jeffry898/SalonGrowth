import sys
sys.stdout.reconfigure(encoding='utf-8')

import re

with open('src/routes/proposal.ts', 'r', encoding='utf-8') as f:
    code = f.read()

# Let's find all HTML tags and inspect their class attributes
tags = re.findall(r'<[a-zA-Z0-9]+[^>]*>', code)
for i, line in enumerate(code.split('\n'), 1):
    # Skip style and script sections
    if i < 780 or i > 1290:
        continue
    # Check if the line has class="something" or class='something'
    classes = re.findall(r'class=["\']([^"\']+)["\']', line)
    for cls in classes:
        parts = cls.split()
        for p in parts:
            if p in ['en', 'si', 'si-inline', 'en-inline', 'gl-en', 'gl-si']:
                print(f"Line {i}: class '{cls}' contains translation class '{p}' -> {line.strip()}")
