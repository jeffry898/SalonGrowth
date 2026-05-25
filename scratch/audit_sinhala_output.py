import urllib.request
import re

url = "http://127.0.0.1:8787/proposal/aruni-abeywickrama-salon-kandana?lang=en"
output_file = "scratch/audit_sinhala_output.txt"
try:
    response = urllib.request.urlopen(url)
    html_content = response.read().decode("utf-8")
    
    sinhala_lines = []
    lines = html_content.splitlines()
    for idx, line in enumerate(lines, 1):
        has_sinhala = any('\u0d80' <= char <= '\u0dff' for char in line)
        if has_sinhala:
            clean_line = re.sub(r'data-si="[^"]*"', '', line)
            clean_line = re.sub(r"data-si='[^']*'", '', clean_line)
            has_visible_sinhala = any('\u0d80' <= char <= '\u0dff' for char in clean_line)
            if has_visible_sinhala:
                sinhala_lines.append((idx, line.strip()))
                
    with open(output_file, "w", encoding="utf-8") as f:
        f.write(f"Audit for {url}: Found {len(sinhala_lines)} lines with visible Sinhala characters in English mode.\n\n")
        for idx, line in sinhala_lines:
            f.write(f"Line {idx}: {line}\n")
    print(f"Audit completed. Found {len(sinhala_lines)} lines. Written to {output_file}")
except Exception as e:
    print(f"Error: {e}")
