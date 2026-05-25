import os
import re

themes_dir = 'SalonGrowth_D1_Worker/src/themes'
theme_files = [f for f in os.listdir(themes_dir) if f.endswith('.ts') and f.startswith('theme_')]

print("Found theme files:", theme_files)

for fname in theme_files:
    fpath = os.path.join(themes_dir, fname)
    with open(fpath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # 1. Fix escaped single quotes inside interpolation, e.g. ${salon.primary_color || \'#4f378a\'} -> ${salon.primary_color || '#4f378a'}
    fixed_content = re.sub(r"\$\{([^}]+)\}", lambda m: "${" + m.group(1).replace("\\'", "'") + "}", content)
    
    # 2. Check if there are any other unescaped backticks inside the HTML template string (from line 10 to second to last line)
    # The template starts with: return `<!DOCTYPE html>
    # and ends with: `;
    # }
    match_start = fixed_content.find("return `")
    if match_start != -1:
        start_idx = match_start + 8
        end_idx = fixed_content.rfind("`;")
        
        if end_idx != -1:
            template_body = fixed_content[start_idx:end_idx]
            
            # Find any unescaped backticks in the body
            # A backtick is unescaped if it is not preceded by a backslash
            # We also need to make sure we don't match template interpolations' backticks (if any, though usually none)
            
            def escape_backtick(match):
                # If it's already escaped, keep it as is
                if match.group(0) == '\\`':
                    return '\\`'
                return '\\`'
                
            # Replace unescaped backticks with escaped ones
            # A negative lookbehind for backslash: (?<!\\)`
            fixed_body = re.sub(r'(?<!\\)`', '\\`', template_body)
            fixed_content = fixed_content[:start_idx] + fixed_body + fixed_content[end_idx:]
            
    if fixed_content != content:
        with open(fpath, 'w', encoding='utf-8') as f:
            f.write(fixed_content)
        print(f"Fixed formatting in {fname}")
    else:
        print(f"No changes needed for {fname}")
