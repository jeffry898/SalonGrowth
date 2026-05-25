import os
import re

for root, dirs, files in os.walk('src'):
    for file in files:
        if file.endswith('.ts'):
            path = os.path.join(root, file)
            with open(path, 'r', encoding='utf-8') as f:
                lines = f.readlines()
            for idx, line in enumerate(lines, 1):
                if 'wa.me' in line or '94719577777' in line or 'GENIUZLAB_WHATSAPP' in line:
                    clean_line = line.strip().encode('ascii', 'replace').decode('ascii')
                    print(f"{path}:{idx}: {clean_line}")
