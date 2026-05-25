import urllib.request
import urllib.parse
from bs4 import BeautifulSoup

url = "http://127.0.0.1:8787/proposal/aruni-abeywickrama-salon-kandana"
response = urllib.request.urlopen(url)
html = response.read().decode("utf-8")

print(f"Fetched {url}. Size: {len(html)} characters.")

# Parse with BeautifulSoup
soup = BeautifulSoup(html, "html.parser")

print("Checking [data-en][data-si] tags:")
tags = soup.find_all(attrs={"data-en": True, "data-si": True})
print(f"Total bilingual tags found: {len(tags)}")

# Find any tag that has Sinhala chars inside but has no data-en or data-si
print("\nChecking for raw Sinhala text that is NOT in bilingual tags:")
raw_si_count = 0
for element in soup.find_all(text=True):
    parent = element.parent
    if parent.name in ["script", "style"]:
        continue
    # Check if text contains Sinhala characters
    text = str(element).strip()
    if any('\u0d80' <= char <= '\u0dff' for char in text):
        # Trace up to see if any ancestor has data-en and data-si
        ancestor = parent
        has_bilingual_ancestor = False
        while ancestor and ancestor.name != '[document]':
            if ancestor.has_attr("data-en") and ancestor.has_attr("data-si"):
                has_bilingual_ancestor = True
                break
            ancestor = ancestor.parent
            
        if not has_bilingual_ancestor:
            print(f"Raw Sinhala: {repr(text)} inside <{parent.name}>")
            raw_si_count += 1

print(f"Total raw Sinhala text blocks without bilingual wrapper/ancestor: {raw_si_count}")
