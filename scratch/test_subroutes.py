import urllib.request
import urllib.parse
import json

BASE_URL = "http://127.0.0.1:8787"
SLUG = "aruni-abeywickrama-salon-kandana"

def make_request(url):
    try:
        response = urllib.request.urlopen(url)
        body = response.read().decode("utf-8")
        return response.getcode(), body
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8")
    except Exception as e:
        return 0, str(e)

subroutes = ["services", "gallery", "about", "contact"]

print("=== Testing Subroutes ===")
for sub in subroutes:
    url = f"{BASE_URL}/preview/{SLUG}/{sub}"
    code, body = make_request(url)
    print(f"GET {url}: Status {code}")
    assert code == 200, f"Subroute {sub} failed with status {code}"
    
    # Check that initialSection variable in HTML scripts is set correctly
    expected_js = f'const initialSection = "{sub}";'
    if expected_js in body:
        print(f"  [+] JS initialSection is correctly set to '{sub}'")
    else:
        print(f"  [-] JS initialSection is NOT set correctly for '{sub}'!")
        # Let's inspect the actual declaration
        import re
        matches = re.findall(r'const initialSection = [^\n;]+', body)
        print(f"  Found matches: {matches}")

print("=== Subroutes test complete ===")
