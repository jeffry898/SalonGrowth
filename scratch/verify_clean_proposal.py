import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('src/routes/proposal.ts', 'r', encoding='utf-8') as f:
    for i, line in enumerate(f, 1):
        if 'class=' in line and any(x in line for x in ['"en"', '"si"', "'en'", "'si'"]):
            if any(k in line for k in ['/*', '*/', '{', '}', ':', 'style']):
                continue
            print(f"Line {i}: matched class pattern")
