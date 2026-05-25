import os
import re

proposal_path = "src/routes/proposal.ts"

with open(proposal_path, "r", encoding="utf-8") as f:
    lines = f.readlines()

print("Scanning proposal.ts for Sinhala text missing data-en/data-si attributes...")

in_html = False
for idx, line in enumerate(lines, 1):
    # Detect HTML template region
    if "return `<!DOCTYPE html>" in line:
        in_html = True
    if in_html and "</html>`" in line:
        in_html = False
    
    if not in_html:
        continue
        
    # Check if line contains Sinhala characters
    has_sinhala = any('\u0d80' <= char <= '\u0dff' for char in line)
    if has_sinhala:
        # Check if line contains data-en or is a comment/style/script
        is_ignored = any(k in line for k in ["/*", "*/", "data-en=", "data-si=", "console.log", "alert", "const ", "let ", "function "])
        # Skip if it is inside script tag
        if idx >= 1285:
            continue
        if not is_ignored:
            clean_line = line.strip().encode('ascii', 'replace').decode('ascii')
            print(f"Line {idx}: {clean_line}")
