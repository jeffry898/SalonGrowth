import glob
import re

themes = glob.glob('src/themes/*.ts')
for t in themes:
    with open(t, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Find navigation/header section
    nav_match = re.search(r'(?:<nav|<header).*?(?:</nav>|</header>)', content, re.DOTALL | re.IGNORECASE)
    if nav_match:
        nav_html = nav_match.group(0)
        # Search for any button or link containing material symbols or icons
        icons = re.findall(r'<button[^>]*>.*?</button>|<a[^>]*class="[^"]*icon[^"]*"[^>]*>.*?</a>|<span class="material-symbols-outlined"[^>]*>.*?</span>', nav_html, re.DOTALL | re.IGNORECASE)
        if icons:
            print(f"File: {t}")
            for icon in icons:
                if any(x in icon.lower() for x in ['camera', 'chat', 'mail', 'phone', 'icon']):
                    print(f"  Found Icon: {repr(icon)}")
