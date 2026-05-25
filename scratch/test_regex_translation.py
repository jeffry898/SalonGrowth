import re
import html

default_lang = "en"

sample_html = """
<h1 class="hero-headline si-h" data-en="Your Premium Website<br>Is Ready to Launch" data-si="ඔබේ ව්‍යාපාරයට ගැලපෙන<br>Premium වෙබ් අඩවිය සූදානම්!">ඔබේ ව්‍යාපාරයට ගැලපෙන<br>Premium වෙබ් අඩවිය සූදානම්!</h1>
<div class="card-eyebrow" data-en="Pricing &amp; Invoice Summary" data-si="ගාස්තු සහ ඉන්වොයිසිය">ගාස්තු සහ ඉන්වොයිසිය</div>
<div class="accept-btn si-h" data-en="🎉 Accept Proposal &amp; Start" data-si="🎉 යෝජනාව ස්ථිර කරන්න">
  🎉 යෝජනාව ස්ථිර කරන්න
</div>
"""

# Let's write a regex that matches tags with data-en and data-si
# We match:
# 1. The opening tag up to the closing '>'
# 2. Inside the opening tag, we capture the data-en attribute value
# 3. Inside the opening tag, we capture the data-si attribute value
# 4. The inner HTML content
# 5. The closing tag
pattern = r'(<([a-zA-Z0-9\-]+)[^>]*\bdata-en="([^"]*)"\bdata-si="([^"]*)"[^>]*>)([\s\S]*?)(</\2>)'

def replacer(match):
    opening_tag_full = match.group(1)
    tag_name = match.group(2)
    data_en = match.group(3)
    data_si = match.group(4)
    inner_html = match.group(5)
    closing_tag = match.group(6)
    
    # Decode html entities to compare or just replace directly
    # Since we want to replace the innerHTML with the decoded/proper value matching the default lang:
    # Wait, the data-en attribute value is HTML-escaped inside double quotes (e.g. &amp; or &lt;).
    # When we put it as innerHTML, we want it to be HTML-unescaped? No, wait!
    # If the attribute value is "Your Premium Website<br>Is Ready to Launch", it contains raw <br> tags.
    # In the attribute, it was written as data-en="Your Premium Website<br>Is Ready to Launch" or with escapes?
    # Let's check how it is written in proposal.ts:
    # data-en="Your Premium Website<br>Is Ready to Launch" (it contains raw <br> and raw tags, or escaped?)
    # If it is raw, then match.group(3) will contain "Your Premium Website<br>Is Ready to Launch".
    # If it has html entities like &amp;, they will be in match.group(3) as well.
    # We should just insert it directly as inner_html.
    
    replacement_content = data_en if default_lang == "en" else data_si
    # Unescape html entities that might have been escaped specifically for attributes?
    # Wait! If the attribute uses single quotes internally, they might be written as &amp; or &#39;.
    # Let's unescape some basic attribute escapes if needed, but usually we can just insert it.
    # Actually, in HTML, innerHTML can contain the same escaped entities.
    # Let's unescape HTML entities for the innerHTML:
    # E.g. &amp; -> &, &lt; -> <, &gt; -> >, &quot; -> ", &#39; -> '
    # Wait, if we use html.unescape, it's safer. Let's see:
    replacement_content = html.unescape(replacement_content)
    
    # We reconstruct the tag
    return f"{opening_tag_full}{replacement_content}{closing_tag}"

replaced_html = re.sub(pattern, replacer, sample_html)
print("=== Replaced HTML ===")
print(replaced_html)
