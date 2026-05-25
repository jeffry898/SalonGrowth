import os
import re

themes_dir = "src/themes"
files = [f for f in os.listdir(themes_dir) if f.endswith(".ts") and f not in ["base.ts", "registry.ts"]]

for fname in files:
    path = os.path.join(themes_dir, fname)
    with open(path, "r", encoding="utf-8") as f:
        code = f.read()
    
    print(f"=== {fname} ===")
    
    # 1. Check buildLogoBlock usage
    if "buildLogoBlock" in code:
        print("  - Uses buildLogoBlock: YES")
    else:
        print("  - Uses buildLogoBlock: NO")
        
    # 2. Check buildHeader usage
    if "buildHeader" in code:
        print("  - Uses buildHeader: YES")
    else:
        print("  - Uses buildHeader: NO")
        
    # 3. Check for any hash links or nav menus
    nav_links = re.findall(r'href=["\'](#[a-zA-Z0-9_-]+)["\']', code)
    print(f"  - Hash links found: {list(set(nav_links))}")
    
    # 4. Check for any custom click listeners
    listeners = re.findall(r'\.addEventListener\([\'"]click[\'"]', code)
    if listeners:
        print(f"  - Custom click listeners: YES ({len(listeners)})")
    else:
        print("  - Custom click listeners: NO")
