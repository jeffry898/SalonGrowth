import urllib.request

url = "http://127.0.0.1:8787/proposal/aruni-abeywickrama-salon-kandana?lang=en"
response = urllib.request.urlopen(url)
html = response.read().decode("utf-8")

print(f"Fetched {url}. Size: {len(html)}")

# Check if the title/headline has been translated
if "Your Premium Website<br>Is Ready to Launch" in html:
    print("SUCCESS: Hero headline is in English!")
else:
    print("ERROR: Hero headline is NOT in English!")

# Let's inspect some of the tags in HTML
if "ගාස්තු සහ ඉන්වොයිසිය" in html:
    # Wait, the data-si attribute will always contain Sinhala. 
    # But does the visible text contain Sinhala? Let's check:
    # If the visible text is English, then it works.
    pass

# Check if the HTML tag has lang="en"
if 'lang="en"' in html:
    print("SUCCESS: HTML lang attribute is set to 'en'!")
else:
    print("ERROR: HTML lang attribute is NOT set to 'en'!")
