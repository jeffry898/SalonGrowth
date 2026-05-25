import os
import re

themes_dir = 'SalonGrowth_D1_Worker/src/themes'
theme_files = [f for f in os.listdir(themes_dir) if f.endswith('.ts') and f.startswith('theme_')]

print("Scanning theme files for WhatsApp links:", theme_files)

# We search for the floating WhatsApp button near the bottom of each file (within the last 2000 characters)
# Typically it has class attributes containing "fixed bottom-" or "fixed " and a bg-[#25D366] or green bg,
# or has an image with alt="Chat on WhatsApp" or similar.
for fname in theme_files:
    fpath = os.path.join(themes_dir, fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Let's search for an anchor tag near the end of the file.
    # We look for a pattern like: <a [^>]*class="[^"]*fixed [^"]*"[^>]*>...</a>
    # Or an anchor tag containing "fixed" and "bottom-" in class list
    # We can match all <a> tags with class containing 'fixed' and 'bottom-'
    
    matches = list(re.finditer(r'<a\s+[^>]*?class=\"[^\"]*?fixed\s+[^>]*?bottom-[^\"]*?\"[^>]*?>.*?</a>', content, re.DOTALL | re.IGNORECASE))
    
    if not matches:
        # Try a fallback: match any <a> tag near the end of the file that has class containing "fixed"
        matches = list(re.finditer(r'<a\s+[^>]*?class=\"[^\"]*?fixed\s+[^\"]*?\"[^>]*?>.*?</a>', content, re.DOTALL | re.IGNORECASE))
        
    if matches:
        # We take the last match (closest to the bottom of the body)
        target_match = matches[-1]
        start, end = target_match.start(), target_match.end()
        tag_html = target_match.group(0)
        
        # Now let's modify the tag_html to have the correct href and class
        # 1. Replace href="..." with the dynamic WhatsApp link
        new_href = 'href="https://wa.me/${cleanPhone(salon.whatsapp_link || salon.phone_primary)}"'
        # If the tag has href="tel:..." or already has cleanPhone, we keep/clean it, but let's standardise to https://wa.me/${cleanPhone(...)}
        tag_html_fixed = re.sub(r'href=\"[^\"]*?\"', new_href, tag_html)
        
        # 2. Ensure class list contains "whatsapp-float"
        class_match = re.search(r'class="([^"]*)"', tag_html_fixed)
        if class_match:
            classes = class_match.group(1)
            if 'whatsapp-float' not in classes:
                new_classes = f"{classes} whatsapp-float".strip()
                tag_html_fixed = tag_html_fixed.replace(f'class="{classes}"', f'class="{new_classes}"')
        else:
            tag_html_fixed = tag_html_fixed.replace('<a ', '<a class="whatsapp-float" ')
            
        if tag_html_fixed != tag_html:
            content = content[:start] + tag_html_fixed + content[end:]
            with open(fpath, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"Fixed floating WhatsApp button in {fname}")
        else:
            print(f"Floating WhatsApp button already correct in {fname}")
    else:
        print(f"Warning: Could not find floating button in {fname}")
