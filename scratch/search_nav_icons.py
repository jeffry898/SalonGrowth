import glob
import re

themes = glob.glob('src/themes/*.ts')
for t in themes:
    with open(t, 'r', encoding='utf-8') as f:
        content = f.read()
    
    matches = re.findall(r'<button[^>]*camera_alt[^>]*>.*?</button>|<button[^>]*aria-label="chat"[^>]*>.*?</button>|<div class="flex gap-4">\s*<button[^>]*camera_alt.*?chat.*?</button>\s*</div>', content, re.DOTALL | re.IGNORECASE)
    if matches:
        print(f"File: {t}")
        for m in matches:
            print(f"  Match: {repr(m)}")
