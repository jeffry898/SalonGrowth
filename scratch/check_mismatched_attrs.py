import urllib.request
from bs4 import BeautifulSoup

url = "http://127.0.0.1:8787/proposal/aruni-abeywickrama-salon-kandana"
response = urllib.request.urlopen(url)
html = response.read().decode("utf-8")

soup = BeautifulSoup(html, "html.parser")

print("Checking for mismatched translation attributes:")
mismatched = []
for tag in soup.find_all():
    has_en = tag.has_attr("data-en")
    has_si = tag.has_attr("data-si")
    if (has_en and not has_si) or (has_si and not has_en):
        mismatched.append((tag.name, tag.attrs, tag.text.strip()))

if mismatched:
    for name, attrs, text in mismatched:
        print(f"Mismatched tag: <{name}>. Attributes: {attrs}. Text: {repr(text)}")
else:
    print("No mismatched translation attributes found!")
