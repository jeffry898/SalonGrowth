import re
import html

pattern = r'(<([a-zA-Z0-9\-]+)(?:[^>]*?\bdata-en="([^"]*)"[^>]*?\bdata-si="([^"]*)"|[^>]*?\bdata-si="([^"]*)"[^>]*?\bdata-en="([^"]*)")[^>]*>)([\s\S]*?)(</\2>)'

sample_html = """
<a href="#accept-now" class="topbar-cta" data-en="Accept Proposal" data-si="යෝජනාව ස්ථිර කරන්න">යෝජනාව ස්ථිර කරන්න</a>
<div class="salon-meta-label" data-en="Exclusive Proposal for" data-si="සුවිශේෂී වෙබ් අඩවි යෝජනාව">සුවිශේෂී වෙබ් අඩවි යෝජනාව</div>
<h1 class="hero-headline si-h" data-en="Your Premium Website<br>Is Ready to Launch" data-si="ඔබේ ව්‍යාපාරයට ගැලපෙන<br>Premium වෙබ් අඩවිය සූදානම්!">ඔබේ ව්‍යාපාරයට ගැලපෙන<br>Premium වෙබ් අඩවිය සූදානම්!</h1>
"""

def translate_match(match):
    opening_tag = match.group(1)
    tag_name = match.group(2)
    
    if match.group(3) is not None:
        data_en = match.group(3)
        data_si = match.group(4)
    else:
        data_en = match.group(6)
        data_si = match.group(5)
        
    inner_html = match.group(7)
    closing_tag = match.group(8)
    
    replacement = data_en
    replacement = html.unescape(replacement)
    
    return f"{opening_tag}{replacement}{closing_tag}"

replaced = re.sub(pattern, translate_match, sample_html)
print("=== Replaced sample ===")
print(repr(replaced))
